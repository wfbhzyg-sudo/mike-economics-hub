import { createReadStream } from "node:fs";
import { buffer } from "node:stream/consumers";
import fs from "node:fs/promises";
import path from "node:path";
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { PDFDocument } from "pdf-lib";
import {audioMeta} from './voice.mjs';
import sharp from "sharp";
import { openPDF } from "./pdf-pages.mjs";
import {imageByteCache} from "./image-cache.mjs";
import { id, now, hash } from "./store.mjs";
import { assert, text } from "./validation.mjs";
export const MAX_FILE = 20 * 1024 * 1024,
  MAX_TOTAL = 50 * 1024 * 1024;
export async function readBody(req, limit = 256 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    assert(size <= limit, "文件或内容过大", 413);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
function isValidMp3(bytes) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 128) return false;
  let offset = 0;
  if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) {
    if (bytes[3] >= 0xff || bytes[4] >= 0xff || (bytes[6] | bytes[7] | bytes[8] | bytes[9]) & 0x80) return false;
    const tagSize = ((bytes[6] & 0x7f) << 21) | ((bytes[7] & 0x7f) << 14) | ((bytes[8] & 0x7f) << 7) | (bytes[9] & 0x7f);
    offset = 10 + tagSize + (bytes[5] & 0x10 ? 10 : 0);
  }
  const scanEnd = Math.min(bytes.length - 4, offset + 2048);
  for (let i = offset; i <= scanEnd; i++) {
    if (bytes[i] === 0xff && (bytes[i + 1] & 0xe0) === 0xe0) {
      const mpegVer = (bytes[i + 1] >> 3) & 0x03;
      const layer = (bytes[i + 1] >> 1) & 0x03;
      const bitrateIdx = (bytes[i + 2] >> 4) & 0x0f;
      const sampleIdx = (bytes[i + 2] >> 2) & 0x03;
      if (mpegVer !== 0x01 && layer === 0x01 && bitrateIdx !== 0x0f && sampleIdx !== 0x03) return true;
    }
  }
  return false;
}
export function createFiles(store, config = {}) {
  const s3 = new S3Client({
    region: process.env.S3_REGION || "auto",
    endpoint: process.env.S3_ENDPOINT,
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== "false",
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
    },
  });
  const Bucket = process.env.S3_BUCKET;
  const localDir = config.localDir ?? (process.env.HOMEWORK_LOCAL_FILES_DIR
    ? path.resolve(process.env.HOMEWORK_LOCAL_FILES_DIR)
    : "");
  const localBlobPath = (key) =>
    path.join(localDir, Buffer.from(String(key)).toString("base64url"));
  async function putBlob(key, body, contentType) {
    if (localDir) {
      await fs.mkdir(localDir, { recursive: true });
      await fs.writeFile(localBlobPath(key), body);
      return;
    }
    await s3.send(
      new PutObjectCommand({ Bucket, Key: key, Body: body, ContentType: contentType }),
    );
  }
  async function getBlob(key, range) {
    if (localDir) {
      // Match both the Node HTTP response path and the SDK byte reader.
      const stream=createReadStream(localBlobPath(key), range ? {start:range.start,end:range.end} : {});
      stream.transformToByteArray=async()=>buffer(stream);
      return stream;
    }
    return (
      await s3.send(
        new GetObjectCommand({
          Bucket,
          Key: key,
          ...(range ? { Range: `bytes=${range.start}-${range.end}` } : {}),
        }),
      )
    ).Body;
  }
  const cachedImage=imageByteCache();
  return {
    // Private scan blobs have no generic file record or public attachment route.
    async saveScan(key,bytes) {
      assert(/^sheet-page-[a-f0-9-]{36}$/.test(key),'无效的答题纸标识');
      await putBlob(key,bytes,'image/jpeg');
    },
    async removeScan(key) {
      assert(/^sheet-page-[a-f0-9-]{36}$/.test(key),'无效的答题纸标识');
      if(localDir)await fs.rm(localBlobPath(key),{force:true});
      else await s3.send(new DeleteObjectCommand({Bucket,Key:key}));
    },
    async saveVoice(key,owner,bytes,c) {
      const file={id:key,owner,purpose:'oral-response',mime:'audio/wav',originalMime:'audio/wav',
        originalHash:hash(bytes),size:bytes.length,originalSize:bytes.length,name:'口语作答.wav',createdAt:now(),pages:0};
      await putBlob(key,bytes,file.mime);
      await store.put('file',file,c);
      return file;
    },
    async discardUncommitted(keys) {
      // Callers own these IDs exclusively and have checked that no row committed.
      for(const id of keys) for(const key of [id,id+'/original']){
        if(localDir)await fs.rm(localBlobPath(key),{force:true});
        else await s3.send(new DeleteObjectCommand({Bucket,Key:key}));
      }
    },
    async upload(bytes, { owner, purpose, name, evidenceKey, durationSec, stagedFiles },client) {
      if(purpose==='submission-audio'||purpose==='correction-audio'||purpose==='teacher-feedback'){
        const file={id:id(),owner,purpose,size:bytes.length,createdAt:now(),...audioMeta(bytes,durationSec)};
        if(purpose==='submission-audio')file.name=file.name.replace('订正录音','作答录音');
        if(purpose==='teacher-feedback')file.name=file.name.replace('订正录音','老师反馈');
        await putBlob(file.id,bytes,file.mime);
        await store.put('file',file,client);
        return file;
      }
      if(evidenceKey){
        const existing=await store.get(evidenceKey,client);
        if(existing){
          assert(existing.owner===owner&&existing.purpose===purpose,'文件标识归属冲突',409);
          if(existing.originalHash)assert(existing.originalHash===hash(bytes),'文件内容已变更，需要新版本',409);
          else if(evidenceKey.startsWith('ap-')){
            const old=await this.readOriginal(existing);
            assert(hash(Buffer.from(await old.transformToByteArray()))===hash(bytes),'原件内容冲突',409);
          }
          return existing;
        }
      }
      const isLibraryPdfPurpose = purpose === "library" || purpose === "answer";
      const isLibraryAudioPurpose = purpose === "question-audio";
      const maxBytes = isLibraryPdfPurpose ? 200 * 1024 * 1024 : isLibraryAudioPurpose ? 50 * 1024 * 1024 : MAX_FILE;
      assert(
        bytes.length > 0 && bytes.length <= maxBytes,
        isLibraryPdfPurpose ? "单个题库原卷最多 200 MB" : isLibraryAudioPurpose ? "单个题库音频最多 50 MB" : "单个文件最多 20 MB",
      );
      const originalBytes=bytes;
      let originalMime;
      let mime,
        pages = 1,
        width,
        height;
      if (isLibraryAudioPurpose) {
        assert(isValidMp3(bytes), "题库音频仅支持有效的 MP3 文件");
        mime = "audio/mpeg";
        originalMime = mime;
        pages = 0;
      } else if (bytes.subarray(0, 5).toString() === "%PDF-") {
        if (isLibraryPdfPurpose) {
          let doc;
          try {
            doc = await openPDF(bytes);
            pages = doc.numPages;
          } catch {
            assert(false, "PDF 无法读取，请检查是否加密或损坏");
          } finally {
            await doc?.destroy?.();
          }
        } else {
          try {
            const pdf = await PDFDocument.load(bytes, { ignoreEncryption: false });
            pages = pdf.getPageCount();
          } catch {
            assert(false, "PDF 无法读取，请检查是否加密或损坏");
          }
        }
        const maxPages = isLibraryPdfPurpose ? 500 : purpose === "correction-source" ? 160 : 20;
        assert(
          pages > 0 && pages <= maxPages,
          purpose === "correction-source"
            ? "订正 PDF 最多 160 页"
            : isLibraryPdfPurpose
              ? "题库 PDF 最多 500 页"
              : "每份 PDF 最多 20 页",
        );
        mime = "application/pdf"; originalMime=mime;
      } else {
        let meta;
        try {
          meta = await sharp(bytes, { limitInputPixels: 40000000 }).metadata();
        } catch {
          assert(false, "请上传 JPG、PNG、WebP 图片或 PDF");
        }
        assert(
          ["jpeg", "png", "webp"].includes(meta.format) && !meta.pages,
          "暂支持静态 JPG、PNG、WebP 图片和 PDF；HEIC 请先转为 JPG",
        );
        originalMime="image/"+(meta.format==="jpeg"?"jpeg":meta.format);
        bytes = await sharp(bytes)
          .rotate()
          .resize({
            width: 3000,
            height: 3000,
            fit: "inside",
            withoutEnlargement: true,
          })
          .jpeg({ quality: 90 })
          .toBuffer();
        const converted = await sharp(bytes).metadata();
        width = converted.width;
        height = converted.height;
        mime = "image/jpeg";
      }
      const file = {
        id: evidenceKey || id(),
        owner,
        purpose,
        name: text(name, 180) || "作业附件",
        mime,
        pages,
        width,
        height,
        size: bytes.length,
        ...(mime.startsWith("image/") || mime === "audio/mpeg" ? {sha256:hash(bytes)} : {}),
        originalSize: originalBytes.length, originalMime, originalHash:hash(originalBytes),
        ...(purpose==="correction-source"?{digest:hash(originalBytes)}:{}),
        createdAt: now(),
      };
      if(stagedFiles)stagedFiles.push(file);
      config.onStage?.(file.id);
      await putBlob(file.id + "/original", originalBytes, originalMime);
      await putBlob(file.id, bytes, mime);
      if(!stagedFiles)await store.put("file", file,client);
      return file;
    },
    async rotate(file) {
      const sourceBody = await getBlob(file.id);
      const rotated = await sharp(
        Buffer.from(await sourceBody.transformToByteArray()),
      )
        .rotate(90)
        .jpeg({ quality: 90 })
        .toBuffer();
      const copy = await this.upload(rotated, {
        owner: file.owner,
        purpose: file.purpose,
        name: file.name,
      });
      copy.originalKey=file.originalKey||(file.originalSize?file.id+"/original":file.id);copy.originalSize=file.originalSize||file.size;copy.originalMime=file.originalMime||file.mime;
      await store.put("file",copy);return copy;
    },
    async imageBytes(file, tag, thumb) {
      if(!['image/png','image/jpeg','image/webp'].includes(file.mime) || !(file.size>0)
        || file.size>(thumb?4*1024*1024:512*1024) || (!thumb&&!tag))return null;
      return cachedImage(tag && (thumb?'thumb-v1:':'original:')+tag,async()=>{
        const body=await this.read(file);
        const bytes=Buffer.from(await body.transformToByteArray());
        return thumb ? sharp(bytes,{limitInputPixels:30000000}).resize({width:256,height:256,fit:'inside',withoutEnlargement:true}).webp({quality:78}).toBuffer() : bytes;
      });
    },
    async readOriginal(file, range) {
      return getBlob(file.originalKey||(file.originalSize?file.id+"/original":file.id), range);
    },
    async read(file, range) {
      return getBlob(file.id, range);
    },
    async validate(ids, owner, purpose, c) {
      assert(Array.isArray(ids) && ids.length <= 20, "最多上传 20 个附件");
      assert(new Set(ids).size === ids.length, "附件不能重复");
      const files = await Promise.all(ids.map((x) => store.get(x, c)));
      assert(
        files.every((f) => f && f.owner === owner && f.purpose === purpose),
        "附件不存在或无权使用",
        403,
      );
      assert(
        files.reduce((s, f) => s + (f.originalSize||f.size), 0) <= MAX_TOTAL,
        "附件合计最多 50 MB",
      );
      assert(
        files.reduce((s, f) => s + f.pages, 0) <= 20,
        "附件合计最多 20 页",
      );
      return files;
    },
  };
}
