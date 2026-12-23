import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { PDFDocument } from "pdf-lib";
import {audioMeta} from './voice.mjs';
import sharp from "sharp";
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
export function createFiles(store) {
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
  const cachedImage=imageByteCache();
  return {
    async upload(bytes, { owner, purpose, name, evidenceKey, durationSec },client) {
      if(purpose==='submission-audio'||purpose==='correction-audio'||purpose==='teacher-feedback'){
        const file={id:id(),owner,purpose,size:bytes.length,createdAt:now(),...audioMeta(bytes,durationSec)};
        if(purpose==='submission-audio')file.name=file.name.replace('订正录音','作答录音');
        if(purpose==='teacher-feedback')file.name=file.name.replace('订正录音','老师反馈');
        await s3.send(new PutObjectCommand({Bucket,Key:file.id,Body:bytes,ContentType:file.mime}));
        await store.put('file',file,client);
        return file;
      }
      if(evidenceKey){
        const existing=await store.get(evidenceKey,client);
        if(existing?.owner===owner&&existing.purpose===purpose)return existing;
      }
      assert(
        bytes.length > 0 && bytes.length <= MAX_FILE,
        "单个文件最多 20 MB",
      );
      const originalBytes=bytes;
      let originalMime;
      let mime,
        pages = 1,
        width,
        height;
      if (bytes.subarray(0, 5).toString() === "%PDF-") {
        let pdf;
        try {
          pdf = await PDFDocument.load(bytes, { ignoreEncryption: false });
        } catch {
          assert(false, "PDF 无法读取，请检查是否加密或损坏");
        }
        pages = pdf.getPageCount();
        assert(pages > 0 && pages <= (purpose==="correction-source"?160:20), purpose==="correction-source"?"订正 PDF 最多 160 页":"每份 PDF 最多 20 页");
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
        ...(mime.startsWith("image/") ? {sha256:hash(bytes)} : {}),
        originalSize: originalBytes.length, originalMime,
        ...(purpose==="correction-source"?{digest:hash(originalBytes)}:{}),
        createdAt: now(),
      };
      await s3.send(new PutObjectCommand({Bucket,Key:file.id+"/original",Body:originalBytes,ContentType:originalMime}));
      await s3.send(
        new PutObjectCommand({
          Bucket,
          Key: file.id,
          Body: bytes,
          ContentType: mime,
        }),
      );
      await store.put("file", file,client);
      return file;
    },
    async rotate(file) {
      const source = await s3.send(
        new GetObjectCommand({ Bucket, Key: file.id }),
      );
      const rotated = await sharp(
        Buffer.from(await source.Body.transformToByteArray()),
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
      return (await s3.send(new GetObjectCommand({Bucket,Key:file.originalKey||(file.originalSize?file.id+"/original":file.id),...(range?{Range:`bytes=${range.start}-${range.end}`}:{})}))).Body;
    },
    async read(file, range) {
      return (await s3.send(new GetObjectCommand({ Bucket, Key: file.id,...(range?{Range:`bytes=${range.start}-${range.end}`}:{}) })))
        .Body;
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
