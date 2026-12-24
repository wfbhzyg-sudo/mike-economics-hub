import { requireCorrectionSubmissionsOpen } from './correction-intake.mjs';
import { deskScope, canReadDeskFile } from './correction-desk.mjs';
import { MAX_AUDIO_FILE, transcribe } from './voice.mjs';
import { byteRange } from './file-range.mjs';
import { courseFileETag, matchesETag } from './file-cache.mjs';
import { hash, now } from './store.mjs';
import { readBody, MAX_FILE } from './files.mjs';
import { requireStudent, assert } from './validation.mjs';

export async function fileRoutes({
authorizeFile, availableClasses, availableStudents, body, db, extensionContext, files, method,
  rate, req, res, respond, route, selfPractice, studyWorkflow, teacher, url, user
}) {
  if(method==='POST' && route.length===2 && route[1]==='metadata'){
    const {ids}=await body(req);
    assert(Array.isArray(ids) && ids.length>0 && ids.length<=20 && ids.every(id=>typeof id==='string'&&id.length>0&&id.length<=256),'附件列表无效');
    const unique=[...new Set(ids)], records=await db.getMany(unique,undefined,'file');
    assert(records.length===unique.length,'附件不存在或无权查看',404);
    // Keep concurrent permission reads bounded for large galleries.
    for(let i=0;i<records.length;i+=4){
      const allowed=await Promise.all(records.slice(i,i+4).map(f=>f?.mime && authorizeFile(f,user,availableClasses)));
      assert(allowed.every(Boolean),'附件不存在或无权查看',404);
    }
    return respond({files:records});
  }
  if(route[1]&&route[2]==='reading'&&['GET','PUT'].includes(method)){
    const f=await db.get(route[1]);assert(f?.mime==='application/pdf'&&await authorizeFile(f,user,availableClasses),'附件不存在或无权查看',404);
    const key='reading:'+hash(user.id+':'+f.id);
    if(method==='GET')return respond({position:await db.get(key)||null});
    const b=await body(req);assert(Number.isInteger(b.page)&&b.page>=1&&b.page<=f.pages,'页码超出题纸范围');
    const position={id:key,userId:user.id,fileId:f.id,page:b.page,offset:Math.max(0,Math.min(1,Number(b.offset)||0)),updatedAt:now()};await db.put('reading-position',position);return respond({position});
  }

  if(method==='POST'&&route.length===3&&route[2]==='transcribe'){
    rate(req,'speech',24,user.id);
    const [file]=await db.getMany([route[1]],undefined,'file');
    return respond(await transcribe(file,user,files));
  }
  if (method === "POST" && route[1] && route[2] === "rotate") {
    const f = await db.get(route[1]);
    assert(
      f?.owner === user.id && f.mime.startsWith("image/"),
      "不能旋转此附件",
      403,
    );
    rate(req, "rotate", 60, user.id);
    return respond({ file: await files.rotate(f) });
  }
  if (method === "POST") {
    rate(req, "upload", 100, user.id);
    const purpose = url.searchParams.get("purpose");
    const audio=purpose==='submission-audio'||purpose==='correction-audio'||purpose==='teacher-feedback';
    if(purpose==='teacher-feedback')teacher();
    else if(purpose==='submission-audio')requireStudent(user,'仅学生可上传作答语音');
    else if(audio){requireStudent(user,'仅学生可上传订正语音');requireCorrectionSubmissionsOpen();}
    if(purpose === "correction-source" && user.role === "student") requireCorrectionSubmissionsOpen();
    assert(
      ["answer", "question", "submission", "board", "correction-source", "correction-audio", "submission-audio", "teacher-feedback"].includes(purpose),
      "附件用途不正确",
    );
    if (!audio&&!["submission","board","correction-source"].includes(purpose)) teacher();
    const bytes=await readBody(req, audio?MAX_AUDIO_FILE:MAX_FILE), uploadId=url.searchParams.get('uploadId');
    if(uploadId)assert(purpose==='submission'&&/^[a-f0-9-]{36}$/i.test(uploadId),'附件标识不正确');
    const f = await files.upload(bytes, {
      ...(uploadId?{evidenceKey:'student-file:'+hash(JSON.stringify([user.id,uploadId,hash(bytes)]))}:{}),
      owner: user.id,
      purpose,
      durationSec:Number(url.searchParams.get('durationSec')),
      name: url.searchParams.get("name"),
    });
    return respond({ file: f }, 201);
  }
  if (["GET", "HEAD"].includes(method) && route[1]) {
    const f = await db.get(route[1]);
    assert(
      f?.mime && (['teacher-feedback','submission-audio'].includes(f.purpose)?await authorizeFile(f,user,availableClasses):url.searchParams.has('deskNote') ? await canReadDeskFile(db,user,url.searchParams.get('deskNote'),url.searchParams.get('deskEntry'),f,()=>deskScope(availableClasses,availableStudents)) : await authorizeFile(f,user,availableClasses) || f.purpose!=='correction-audio'&&((url.searchParams.has('recall') && await selfPractice.canReadRecall(f,user,url.searchParams.get('recall'))) || (url.searchParams.has('mock') && await studyWorkflow.canReadMockImage(extensionContext,url.searchParams.get('mock'),f)) || (url.searchParams.has('issue') && await studyWorkflow.canReadIssueFile(extensionContext,url.searchParams.get('issue'),f)) || (url.searchParams.has('bookmark') && await studyWorkflow.canReadBookmarkFile(extensionContext,url.searchParams.get('bookmark'),f)))),
      "附件不存在或无权查看",
      404,
    );
    if (url.searchParams.get("meta") === "1")
      return respond({ file: f });
    if(url.searchParams.get('paperImage')==='1'){
      assert(f.purpose==='question' && f.mime==='application/pdf' && f.pages===1 && f.paperPreview?.key,'暂时没有整页预览',404);
      const image=f.paperPreview;
      const stream=method==='HEAD'?null:await files.read({id:image.key});
      res.writeHead(200,{'Content-Type':'image/png','Content-Length':image.size,'Cache-Control':'private, no-store'});
      if(stream){stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy?.());stream.pipe(res);}else res.end();
      return true;
    }
    const download = url.searchParams.has('download');
    const size = download ? (f.originalSize || f.size) : f.size;
    const range = method === 'GET' ? byteRange(req.headers.range, size) : null;
    if (range === false) {res.writeHead(416, {'Content-Range':`bytes */${size}`, 'Accept-Ranges':'bytes'}).end();return true;}
    const originalTag=courseFileETag(f,{download,range:Boolean(req.headers.range)});
    const thumbnail=url.searchParams.get('thumb')==='1' && !download && !req.headers.range && f.mime.startsWith('image/');
    const etag=thumbnail && originalTag ? originalTag.replace('"sha256-','"thumb-v1-') : originalTag;
    const cacheHeaders={'Cache-Control':'private, no-cache', 'Vary':'Cookie', ...(etag?{'ETag':etag}:{})};
    if(matchesETag(req.headers['if-none-match'],etag)){
      res.writeHead(304,cacheHeaders).end();return true;
    }
    if(method==='GET'&&!(range&&range.start>0)){
      rate(req,'file-read',420,user.id);
    }
    if(!download && !req.headers.range && f.mime.startsWith('image/') && (thumbnail || (method==='GET' && originalTag))){
      // If thumbnail creation is busy or the input is unsupported, fall through to the original.
      const bytes=await files.imageBytes(f,originalTag,thumbnail).catch(error=>{if(!thumbnail)throw error;return null;});
      if(bytes){
        res.writeHead(200,{...cacheHeaders,'Content-Type':thumbnail?'image/webp':f.mime,'Content-Length':bytes.length,
          'Accept-Ranges':'bytes','Content-Disposition':"inline; filename*=UTF-8''"+encodeURIComponent(f.name)}).end(method==='HEAD'?undefined:bytes);
        return true;
      }
      if(thumbnail){delete cacheHeaders.ETag;cacheHeaders['Cache-Control']='private, no-store';}
    }
    const downloadName=(download?(f.originalMime||f.mime):f.mime)==='application/pdf'&&!/\.pdf$/i.test(f.name)?f.name+'.pdf':f.name;
    const headers = {
      'Content-Type':download ? (f.originalMime || f.mime) : f.mime,
      'Content-Length':range ? range.length : size,
      'Accept-Ranges':'bytes', ...cacheHeaders,
      'Content-Disposition':`${download?'attachment':'inline'}; filename*=UTF-8''${encodeURIComponent(downloadName)}`,
      ...(range ? {'Content-Range':`bytes ${range.start}-${range.end}/${size}`} : {})
    };
    if(method === 'HEAD'){res.writeHead(200,headers).end();return true;}
    const stream = await (download ? files.readOriginal(f, range) : files.read(f, range));
    res.writeHead(range ? 206 : 200, headers);
    stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy?.());stream.pipe(res);
    return true;
  }
}
