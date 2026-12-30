import {passwordHash} from '../homework-server/store.mjs';
import {weeklyDates} from '../homework/weekly-schedule.js';
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { mkdir, writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts } from "pdf-lib";
import sharp from "sharp";
import pg from "pg";
const schema = "hw_test_" + Date.now(),
  port = 8788,
  base = `http://localhost:${port}/api/homework/`;
const child = spawn(process.execPath, ["server.mjs"], {
  env: {
    ...process.env,
    HOMEWORK_DB_SCHEMA: schema,
    PORT: String(port),
    PUBLIC_ORIGIN: `http://localhost:${port}`,
  },
  stdio: ["ignore", "pipe", "pipe"],
});
let serverLog = "";
child.stderr.on("data", (b) => (serverLog += b.toString()));
let count = 0;
const checks = [];
const check = (name, fn) => {
  fn();
  checks.push(name);
  count++;
};
function client() {
  let cookie = "",
    csrf = "";
  return {
    async request(path, method = "GET", body, expected = 200, extra = {}) {
      const r = await fetch(base + path, {
        method,
        headers: {
          Cookie: cookie,
          "X-CSRF-Token": csrf,
          "Content-Type": "application/json",
          ...extra,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      if (r.headers.get("set-cookie"))
        cookie = r.headers.get("set-cookie").split(";")[0];
      const data = await r.json();
      assert.equal(
        r.status,
        expected,
        `${method} ${path}: ${JSON.stringify(data)}`,
      );
      if (data.csrf) csrf = data.csrf;
      return data;
    },
    async scanRequest(path,method,body,type='application/json'){
      return fetch(base+path,{method,headers:{Cookie:cookie,'X-CSRF-Token':csrf,'Content-Type':type},
        body:body===undefined?undefined:type==='application/json'?JSON.stringify(body):body});
    },
    async range(file,expected,query=''){
      const r=await fetch(base+'files/'+file.id+query,{headers:{Cookie:cookie,Range:'bytes=0-1023'}});
      assert.equal(r.status,expected);
      if(expected===206){
        assert.equal(r.headers.get('content-range'),'bytes 0-1023/'+file.size);
        assert.equal((await r.arrayBuffer()).byteLength,1024);
      }
    },
    async upload(name, bytes, purpose, expected=201) {
      const r = await fetch(
        base + `files?purpose=${purpose}&name=${encodeURIComponent(name)}`,
        {
          method: "POST",
          headers: { Cookie: cookie, "X-CSRF-Token": csrf },
          body: bytes,
        },
      );
      const data = await r.json();
      assert.equal(r.status, expected, JSON.stringify(data));
      return data.file;
    },
  };
}
const teacher = client(),
  student = client(),
  outsider = client();
const workerHeaders = {
  Authorization: "Bearer " + process.env.HOMEWORK_WORKER_SECRET,
};
const worker = async (path, data = {}, expected = 200, lease) => {
  const r = await fetch(base + "worker/" + path, {
    method: "POST",
    headers: {
      ...workerHeaders,
      "Content-Type": "application/json",
      ...(lease ? { "X-Job-Lease": lease } : {}),
    },
    body: JSON.stringify(data),
  });
  const b = await r.json();
  assert.equal(r.status, expected, JSON.stringify(b));
  return b;
};
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
try {
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(`http://localhost:${port}/health`)).ok) break;
    } catch {}
    await delay(200);
  }
  await teacher.request("login", "POST", {
    username: "mike",
    password: process.env.HOMEWORK_TEACHER_PASSWORD,
  });
  check("teacher login", () => assert.ok(true));
  await student.request("classes", "GET", undefined, 401);
  await student.request('student-home','GET',undefined,401);
  await student.request('learning?mistakeBook=1&view=mistakes','GET',undefined,401);
  await teacher.request('learning?mistakeBook=1&view=mistakes','GET',undefined,403);
  await teacher.request('student-home','GET',undefined,403);
  check("anonymous data denied", () => assert.ok(true));
  const cls = (
    await teacher.request("classes", "POST", { name: "验收测试班" }, 201)
  ).class;
  const other = (
    await teacher.request("classes", "POST", { name: "隔离测试班" }, 201)
  ).class;
  await student.request(
    "register",
    "POST",
    {
      username: "test_student",
      password: "test-password-2026",
      name: "测试学生",
      invite: cls.invite,
    },
    201,
  );
  await outsider.request(
    "register",
    "POST",
    {
      username: "other_student",
      password: "test-password-2026",
      name: "另一班学生",
      invite: other.invite,
    },
    201,
  );
  await student.request("classes", "POST", { name: "illegal" }, 403);
  check("student cannot create class", () => assert.ok(true));
  await teacher.request("classes", "POST", { name: "csrf" }, 403, {
    "X-CSRF-Token": "",
  });
  check("CSRF required", () => assert.ok(true));
  await student.request("assignment-defaults","GET",undefined,403);
  assert.equal((await teacher.request("assignment-defaults")).weekly,false);
  const actor = (await teacher.request("me")).user;
  {
    const {unit,sample,request}=await import('./fixtures/print-bank.mjs');
    const {openPDF}=await import('../homework-server/pdf-pages.mjs');
    const {raster}=await import('./fixtures/scan-bank.mjs');
    for(const [kind,row] of [['library-unit',{...unit,owner:actor.id}],['library-question',sample[0]],['library-question',sample[16]]])
      await pool.query('INSERT INTO '+schema+'.records(id,kind,data) VALUES ($1,$2,$3)',[row.id,kind,row]);
    const assembly={...request('sheets',[sample[16],sample[0]]),classIds:[],clientId:crypto.randomUUID(),draft:true};
    await teacher.request('library/publish','POST',{...assembly,versions:[1,2]},409);
    const {assignment:paperDraft}=await teacher.request('library/publish','POST',assembly,201);
    const reprint='library/assembled-papers/'+paperDraft.id;
    const before=await teacher.request(reprint);
    const items=[{key:sample[0].id,edits:{options:['','']}},{key:sample[16].id}];
    const next={editRevision:0,title:assembly.title,classIds:[],items};
    await teacher.request('library/drafts/'+paperDraft.id,'PUT',next);
    await teacher.request('library/drafts/'+paperDraft.id,'PUT',next,409);
    const print=revision=>teacher.scanRequest(reprint,'POST',{print:assembly.print,revision});
    assert.equal((await print(before.revision)).status,409);
    const revised=await teacher.request(reprint);
    assert.deepEqual(revised.items.map(q=>q.type),['choice','short']);
    const pdf=await print(revised.revision);
    check('Versioned bank assembly, edited draft, stale-tab protection and saved sheet reprint',()=>assert.notEqual(revised.revision,before.revision));
    assert.equal(pdf.status,200);
    await teacher.request('sheet-scans','GET',undefined,403,{'X-CSRF-Token':'previous-session'});
    const {layouts}=await teacher.request('sheet-scans');
    assert.equal(layouts.length,1);
    const key=crypto.randomUUID(),path='sheet-scans/'+key;
    const create={code:layouts[0].code,classId:cls.id,key};
    await student.request('sheet-scans','GET',undefined,403);
    await teacher.request('sheet-scans','POST',create,403,{'X-CSRF-Token':''});
    await teacher.request('sheet-scans','POST',create);
    // Generic sheets have no student tag. A leased worker only sees the name
    // field, returns a proposal, and cannot confirm or assign a student.
    // Synthetic cloud token. No network model call is made in this test.
    await teacher.request('device/settings','PUT',{provider:'deepseek',apiKey:'synthetic-test-only',cloudConsent:true});
    workerHeaders['X-Worker-Mode']='cloud';
    const tempKey=crypto.randomUUID(),temp='sheet-scans/'+tempKey;
    await teacher.request('sheet-scans','POST',{...create,key:tempKey});
    const generic=await openPDF(Buffer.from(await pdf.arrayBuffer()));
    const genericJPEG=await raster(generic,1,270);await generic.destroy();
    const unnamed=await (await teacher.scanRequest(temp+'/pages','POST',genericJPEG,'image/jpeg')).json();
    assert.equal(unnamed.page.state,'read');assert(!unnamed.page.student);
    const scope=(await teacher.request(temp)).batch;
    const optIn={consent:true,engine:scope.vision.key,version:scope.version};
    await student.request(temp+'/names','POST',optIn,403);
    await teacher.request(temp+'/names','POST',{...optIn,engine:'old'},409);
    assert.equal((await teacher.request(temp+'/names','POST',optIn)).queued,1);
    assert.equal((await worker('claim')).job,null,'old workers cannot claim new paper jobs');
    workerHeaders['X-Sheet-Protocol']='1';
    const vision=(await worker('claim')).job;
    assert.equal(vision.kind,'sheet-vision');
    assert(!JSON.stringify(vision).includes('测试学生'));
    const route='jobs/'+vision.id;
    const downloadVision=(fid,lease)=>fetch(base+'worker/'+route+'/files/'+fid,{headers:{...workerHeaders,'X-Job-Lease':lease}});
    const cropId=vision.payload.files[0];
    assert.equal((await downloadVision(cropId,'expired')).status,409);
    assert.equal((await downloadVision(unnamed.page.id,vision.lease)).status,403);
    workerHeaders['X-Worker-Mode']='local';
    assert.equal((await downloadVision(cropId,vision.lease)).status,409);
    workerHeaders['X-Worker-Mode']='cloud';
    const chip=await downloadVision(cropId,vision.lease);
    assert.equal(chip.status,200);
    assert.match(chip.headers.get('cache-control'),/no-store/);
    const chipInfo=await sharp(Buffer.from(await chip.arrayBuffer())).metadata();
    assert.equal(chipInfo.width,432);assert.equal(chipInfo.height,78);
    await worker(route+'/complete',{type:'signature',protocolVersion:1,name:'测试学生',clear:true},200,vision.lease);
    const hints=(await teacher.request(temp+'/names')).pages;
    assert.equal(hints[0].nameHint,scope.people[0].id);
    const done=(await teacher.request(temp)).batch;
    assert(!done.pages[0].approved&&!done.pages[0].student);
    const savedName=(await pool.query('SELECT result FROM '+schema+'.jobs WHERE id=$1',[vision.id])).rows[0];
    assert(!JSON.stringify(savedName.result).includes('测试学生'));
    await teacher.request(temp,'DELETE',{version:done.version});
    check('Opted-in field only, leased worker, private suggestion, explicit approval and cleanup',()=>{
      assert.equal(hints[0].nameStatus,'suggested');
    });
    const b=(await teacher.request(path)).batch;assert.equal(b.people.length,1);
    const ids=[b.people[0].id];
    // Route the same upload in parallel and verify the private draft in PostgreSQL.
    {
      const fastKey=crypto.randomUUID(),fast='sheet-scans/'+fastKey;
      await teacher.request('sheet-scans','POST',{...create,key:fastKey,flow:true});
      const copies=await teacher.scanRequest(fast+'/copies','POST',{ids});
      const pdf=await openPDF(Buffer.from(await copies.arrayBuffer()));
      const incoming='sheet-scans/intake/'+crypto.randomUUID();
      const page=await raster(pdf,1,90);
      const send=async bytes=>{
        const res=await teacher.scanRequest(incoming,'POST',bytes,'image/jpeg');
        const body=await res.json();assert.equal(res.status,200,body.error);
        return body;
      };
      const pair=await Promise.all([send(page),send(page)]);
      assert.equal(pair.filter(x=>x.duplicate).length,1);
      assert.equal(pair[0].page,pair[1].page);
      assert.equal(pair[0].key,fastKey);
      assert.equal((await teacher.request(fast+'/grades')).list.length,0);
      const second=await send(await raster(pdf,2));
      await pdf.destroy();
      assert(second.started);
      const {list}=await teacher.request(fast+'/grades');
      assert(list[0].blank);
      await teacher.request(fast+'/grades/confirm','POST',{targets:list},409);
      const result=(await teacher.request(fast)).batch;
      check('Mixed intake uses one receipt and holds blank sheets out of publication',()=>{
        assert.equal(result.pages.length,2);assert(!result.assignmentId);
      });
      await teacher.request(fast,'DELETE',{version:result.version});
    }
    const paper=await teacher.scanRequest(path+'/copies','POST',{ids});
    assert.equal(paper.status,200);
    const doc=await openPDF(Buffer.from(await paper.arrayBuffer()));
    const jpeg=await raster(doc,1,90);
    const upload=await teacher.scanRequest(path+'/pages','POST',jpeg,'image/jpeg');
    assert.equal(upload.status,200);
    const {page}=await upload.json();assert.equal(page.person,ids[0]);
    const url=path+'/pages/'+page.id;
    assert.equal((await student.scanRequest(url,'GET')).status,403);
    assert.equal((await student.scanRequest('files/'+page.id,'GET')).status,404);
    assert.equal((await teacher.scanRequest(url,'GET')).status,200);
    await teacher.request(url,'PATCH',{revision:1,approve:true,index:1,person:ids[0]});
    const after=(await teacher.request(path)).batch;
    assert.equal(after.pages[0].approved,true);
    const grades=path+'/grades/1';
    await student.request(grades,'GET',undefined,403);
    await teacher.request(grades,'POST',{},409);
    const img=await sharp(await raster(doc,2)).composite([{input:Buffer.from('<svg width="480" height="70"><rect width="360" height="35" fill="black"/></svg>'),left:180,top:350}]).jpeg().toBuffer();
    await doc.destroy();
    const {page:written}=await (await teacher.scanRequest(path+'/pages','POST',img,'image/jpeg')).json();
    await teacher.request(path+'/pages/'+written.id,'PATCH',{revision:1,approve:true,index:2,person:ids[0]});
    const initial=await teacher.request(grades,'POST',{});
    assert.deepEqual(initial.items[0].key,['B']);
    assert.equal(initial.running,1);
    assert.equal((await teacher.request(grades,'POST',{})).revision,initial.revision);
    const task=(await worker('claim')).job;
    assert.equal(task.kind,'grade');
    assert(!JSON.stringify(task).includes(ids[0]));
    assert(!JSON.stringify(task).includes(written.id));
    await teacher.request('jobs/'+task.id,'GET',undefined,404);
    const readCut=(file,lease=task.lease)=>fetch(base+'worker/jobs/'+task.id+'/files/'+file,{headers:{...workerHeaders,'X-Job-Lease':lease}});
    const fid=task.payload.files[0];
    assert.equal((await readCut(fid,'wrong')).status,409);
    assert.equal((await readCut(written.id)).status,403);
    const crop=await readCut(fid);
    assert.equal(crop.status,200);
    const info=await sharp(Buffer.from(await crop.arrayBuffer())).metadata();
    assert(info.height<300&&!info.exif);
    const grade={protocolVersion:3,questions:[{id:'2',score:1,mappingVerified:true,answerReadable:true,needsReview:false,pointResults:[{id:'1',earned:1,needsReview:false}]}]};
    await worker('jobs/'+task.id+'/complete',grade,200,task.lease);
    const detail=await teacher.request(grades);
    assert.equal(detail.items[1].score,1);
    assert.equal(detail.sum,null);
    detail.items[0].scores=[0];
    detail.items[0].note='TeacherOnly';detail.items[0].feedback='PublicAdvice';
    const review={items:detail.items,revision:detail.revision,action:'confirm'};
    await student.request(grades,'PATCH',review,403);
    const approved=await teacher.request(grades,'PATCH',review);
    assert.equal(approved.sum,1);assert(approved.final);
    await teacher.request(grades,'PATCH',review,409);
    await teacher.request(url,'DELETE',{revision:2},409);
    const fresh=(await teacher.request(path)).batch;
    assert(!JSON.stringify(fresh).includes('PrivateRubric'));
    // Keep testing unissued batch deletion, then replay the isolated review fixture.
    const saved=(await pool.query('SELECT id,kind,data FROM '+schema+'.records WHERE kind=ANY($1)',[['sheet-grade','sheet-batch','sheet-batch-header']])).rows;
    await teacher.request(path,'DELETE',{version:fresh.version});
    assert.equal((await pool.query('SELECT id FROM '+schema+'.jobs WHERE id=$1',[task.id])).rowCount,0);
    assert.equal((await pool.query("SELECT id FROM "+schema+".records WHERE kind IN ('sheet-grade','submission')")).rowCount,0);
    check('Private rubric-bound answer crop, scoped worker lease, teacher review and deletion without publication',()=>assert.ok(true));
    await teacher.request(path,'GET',undefined,404);
    for(const row of saved)await pool.query('INSERT INTO '+schema+'.records(id,kind,data) VALUES ($1,$2,$3)',[row.id,row.kind,row.data]);
    const issue=path+'/grades/publish',post={targets:[{n:1,revision:approved.revision}]};
    await student.request(issue,'POST',post,403);
    await teacher.request(issue,'POST',{targets:[{n:1,revision:detail.revision}]},409);
    assert.equal((await student.request('assignments')).assignments.length,0);
    const t=performance.now();
    const results=await Promise.all([teacher.request(issue,'POST',post),teacher.request(issue,'POST',post)]);
    const aid=results[0].assignmentId;
    console.log('sheet publication + parallel retry ms',Math.round(performance.now()-t));
    assert.deepEqual(results.map(r=>r.added).sort(),[0,1]);
    assert.equal(results[1].assignmentId,aid);
    const learn=await student.request('learning');
    const records=learn.submissions.filter(s=>s.assignmentId===aid);
    assert.equal(records.length,1);
    const receipt='submissions/'+records[0].id;
    const result=(await student.request(receipt+'?receipt=1')).submission;
    assert.equal(result.publishedGrade.total,1);
    assert.equal(result.publishedGrade.questions[0].feedback,'PublicAdvice');
    assert.equal(result.publishedGrade.questions[1].pointResults[0].earned,1);
    assert.doesNotMatch(JSON.stringify([learn,result]),/TeacherOnly|PrivateMark|PrivateRubric|SearchOnlyText|sheet-page-/);
    assert.equal(result.correctionSummary.open,1);
    const book=await student.request('learning?mistakeBook=1&view=mistakes');
    const home=await student.request('student-home');
    assert.equal(home.submissions.find(s=>s.assignmentId===aid).publishedGrade.total,1);
    assert.equal(home.mistakes.filter(s=>s.assignmentId===aid).length,1);
    const mistakes=book.mistakes;
    assert.deepEqual(mistakes.map(q=>[q.assignmentId,q.questionId,q.feedback]),[[aid,'1','PublicAdvice']]);
    assert.equal((await teacher.request('learning')).submissions.filter(s=>s.assignmentId===aid).length,1);
    assert.equal((await outsider.request('learning')).submissions.length,0);
    await outsider.request('assignments/'+aid,'GET',undefined,403);
    await outsider.request(receipt,'GET',undefined,403);
    await teacher.request(grades,'PATCH',{revision:approved.revision,action:'reopen'},409);
    await teacher.request(path,'DELETE',{version:fresh.version+1},409);
    const roster=await teacher.request('assignments/'+aid+'/roster?questionScores=1&view=overview');
    assert.equal(roster.assignment.sheetBatchKey,key);
    assert.equal(roster.assignment.libraryCourse,"micro");
    assert.equal(roster.rows.length,1);
    assert.equal(roster.rows[0].grade.total,1);
    assert(!JSON.stringify([home,learn,book,result]).includes(key));
    await teacher.request(receipt+'/return','POST',{},409);
    await teacher.request(receipt+'/regrade','POST',{},409);
    const edit='mistakes/'+aid+'/1';
    const {draft}=await student.request(edit+'/draft','PUT',{mutationId:'sheet-draft',correction:'DraftOnly',choice:'B'});
    assert.equal(draft.correction,'DraftOnly');
    assert(!JSON.stringify(await teacher.request('learning')).includes('DraftOnly'));
    const corrected=await student.request(edit,'PUT',{mutationId:'sheet-correction',draftRevision:draft.revision,correction:'新答案：B\nI checked the definition.',choice:'B'});
    assert.equal(corrected.note.corrections.length,1);
    const correctedHome=await student.request('student-home');
    assert.equal(correctedHome.mistakes.filter(m=>m.assignmentId===aid&&m.progressStatus==='todo').length,0);
    assert.equal(correctedHome.submissions.find(s=>s.id===result.id).publishedGrade.total,1);
    await teacher.request(receipt+'/publish','POST',{questions:[{id:'1',score:1},{id:'2',score:1}]});
    const updated=(await student.request(receipt+'?receipt=1')).submission.publishedGrade;
    assert.equal(updated.total,2);
    assert.equal(updated.questions[0].feedback,'PublicAdvice');
    assert.equal(updated.questions[1].pointResults[0].earned,1);
    assert.equal((await teacher.request(issue,'POST',post)).added,0);
    assert.equal((await student.request(receipt)).submission.publishedGrade.total,2);
    await pool.query("DELETE FROM "+schema+".records WHERE data->>'assignmentId'=$1",[aid]);
    check('Reviewed sheet release is atomic, isolated, idempotent, reflected in results, progress and corrections',()=>assert.ok(true));
    await pool.query("DELETE FROM "+schema+".records WHERE kind=ANY($1)",[['sheet-grade','sheet-batch','sheet-batch-header','assignment','submission','answer-version','review-links']]);
    await pool.query('DELETE FROM '+schema+'.records WHERE kind=ANY($1)',[['library-unit','library-question','sheet-layout','sheet-layout-header']]);
    await teacher.request('device/settings','PUT',{provider:'ollama',baseUrl:'http://127.0.0.1:11434',model:'fixture'});
    delete workerHeaders['X-Worker-Mode'];delete workerHeaders['X-Sheet-Protocol'];
    check('Private scan intake, typed print layout, CSRF, rotation, approval and cleanup',()=>assert.equal((after.pages).length,1));
  }
  const pref = {id:"weekly-homework:"+actor.id,enabled:true};
  await pool.query(`INSERT INTO ${schema}.records(id,kind,data) VALUES ($1,'weekly-homework',$2)`,[pref.id,pref]);
  const weekly=(await teacher.request("assignment-defaults")).weekly;
  check("only the enabled teacher sees weekly defaults",()=>assert.equal(weekly,true));
  const a = (
    await teacher.request(
      "assignments",
      "POST",
      {
        title: "AD–AS 验收",
        calculatorPolicy:"basic",
        dueAt: new Date(Date.now()+86400000).toISOString(),
        weeklySchedule: {autoDue:true,autoLate:true,allowLate:true},
        correctionDueAt: new Date(Date.now()+172800000).toISOString(),
        course: "AP 宏观经济学",
        instructions: "Explain the effect of increased consumer confidence.",
        classIds: [cls.id],
      },
      201,
    )
  ).assignment;
  const svg =
    '<svg width="1200" height="600" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="600" fill="white"/><text x="50" y="120" font-size="44" fill="black">Question 1</text><text x="50" y="220" font-size="36">Higher consumer confidence raises consumption.</text><text x="50" y="300" font-size="36">AD shifts right. Price level and real GDP rise</text><text x="50" y="380" font-size="36">in the short run.</text></svg>';
  const image = await sharp(Buffer.from(svg)).png().toBuffer();
  const pdf = await PDFDocument.create(),
    page = pdf.addPage([620, 400]),
    font = await pdf.embedFont(StandardFonts.Helvetica);
  page.drawText("Question 1", { x: 40, y: 340, font, size: 24 });
  page.drawText("Higher consumer confidence raises consumption.", {
    x: 40,
    y: 280,
    font,
    size: 16,
  });
  page.drawText("AD shifts right. Price level and real GDP rise", {
    x: 40,
    y: 240,
    font,
    size: 16,
  });
  page.drawText("in the short run.", { x: 40, y: 200, font, size: 16 });
  const pdfBytes = Buffer.from(await pdf.save());
  await mkdir("test-results/fixtures", { recursive: true });
  await writeFile("test-results/fixtures/answer.png", image);
  await writeFile("test-results/fixtures/answer.pdf", pdfBytes);
  const answer = await teacher.upload("教师参考答案.png", image, "answer");
  const answerText =
    "1. Higher consumer confidence increases consumption, shifting AD right. Price level and real GDP increase in the short run. 2 points: one for rightward AD shift, one for both PL and real GDP rising.";
  await teacher.request("assignments/" + a.id + "/source", "PUT", {
    answerText,
    answerFiles: [answer.id],
    questionFiles: [],
    instructions: a.instructions,
    sourceRevision: 0,
  });
  await teacher.request(
    "assignments/" + a.id + "/source",
    "PUT",
    { answerText: "stale", sourceRevision: 0 },
    409,
  );
  check("stale answer update rejected", () => assert.ok(true));
  await student.request(
    "files/" + answer.id + "?meta=1",
    "GET",
    undefined,
    404,
  );
  check("teacher answer files private", () => assert.ok(true));
  await teacher.request("assignments/" + a.id + "/parse", "POST", {});
  const parsed = (await worker("claim")).job;
  assert.equal(parsed.kind, "parse");
  await worker(`jobs/${parsed.id}/renew`, {}, 200, parsed.lease);
  const questions = [
    {
      id: "1",
      prompt: "Explain the short-run effects of increased consumer confidence.",
      answer: answerText,
      criteria:
        "1 point: AD shifts right as consumption rises. 1 point: both price level and real GDP rise.",
      maxPoints: 2,
      sourcePages: "答案第 1 页",
    },
  ];
  await worker(`jobs/${parsed.id}/complete`, { questions }, 200, parsed.lease);
  const initialPublication = (await teacher.request("assignments/" + a.id + "/confirm", "POST", {
    questions,
    sourceRevision: 1,
  })).assignment.publishedAt;
  assert.ok(Number.isFinite(Date.parse(initialPublication)));
  const publicA = (await student.request("assignments/" + a.id)).assignment;
  check("teacher calculator choice survives paper confirmation and student projection",()=>{
    assert.deepEqual(publicA.toolPolicy,{calculator:"basic"});
  });
  check("student sees both publication-week dates but no teacher scheduling settings",()=>{
    const expected=weeklyDates(initialPublication);
    assert.equal(publicA.dueAt,expected.dueAt);
    assert.equal(publicA.lateUntil,expected.lateUntil);
    assert.equal(publicA.weeklySchedule,undefined);
  });
  check("answer key absent from student response", () => {
    assert.equal(publicA.rubric, undefined);
    assert.equal(publicA.answerText, undefined);
    assert.equal(publicA.answerFiles, undefined);
    assert.equal(publicA.questions[0].answer, undefined);
  });
  await outsider.request("assignments/" + a.id, "GET", undefined, 403);
  check("class isolation enforced", () => assert.ok(true));
  {
    const path = "assignments/" + a.id, endpoint = path + "/individual-deadlines";
    const roster = async () => (await teacher.request(path + "/roster?view=overview")).rows;
    await student.request(endpoint, "GET", undefined, 403);
    const {students} = await teacher.request(endpoint);
    assert.deepEqual(students.map(s => s.username), ["test_student"]);
    const {id:studentId,revision} = students[0];
    const until = new Date(Date.now()+14*86400000).toISOString();
    const payload = {studentId,revision,changes:{extraLateUntil:until,extraCorrectionUntil:until}};
    await student.request(endpoint,"PUT",payload,403);
    await teacher.request(endpoint,"PUT",payload,403,{"X-CSRF-Token":""});
    const saved = await teacher.request(endpoint,"PUT",payload);
    await teacher.request(endpoint,"PUT",payload,409);
    const personal = (await student.request(path)).assignment;
    check("teacher can extend one recipient without exposing personal settings or moving the due date", () => {
      assert.equal(personal.dueAt,publicA.dueAt);
      assert.equal(personal.lateUntil,until);
      assert.equal(personal.correctionDueAt,until);
      assert.equal(personal.accommodations,undefined);
    });
    assert.equal((await roster())[0].extended,true);
    await teacher.request(endpoint,"PUT",{studentId,revision:saved.revision,changes:{extraLateUntil:null,extraCorrectionUntil:null}});
    const restored = (await student.request(path)).assignment;
    assert.equal((await roster())[0].extended,undefined);
    check("revoking individual deadlines restores class rules", () => {
      assert.equal(restored.lateUntil,publicA.lateUntil);
      assert.equal(restored.correctionDueAt,publicA.correctionDueAt);
      assert.equal(restored.allowLate,publicA.allowLate);
    });
  }
  const img = await student.upload("图片作业.png", image, "submission"),
    pd = await student.upload("PDF 作业.pdf", pdfBytes, "submission");
  check("image and PDF durable uploads", () => {
    assert.equal(img.mime, "image/jpeg");
    assert.equal(pd.pages, 1);
  });
  const rotated = (
    await student.request("files/" + img.id + "/rotate", "POST", {})
  ).file;
  check("rotation creates a new correctly oriented image", () => {
    assert.notEqual(rotated.id, img.id);
    assert.equal(rotated.width, img.height);
    assert.equal(rotated.height, img.width);
  });
  await outsider.request("files/" + img.id + "/rotate", "POST", {}, 403);
  check("foreign image rotation denied", () => assert.ok(true));
  await outsider.request("files/" + img.id + "?meta=1", "GET", undefined, 404);
  check("student files isolated", () => assert.ok(true));
  const payload = {
    assignmentId: a.id,
    clientId: "text-test",
    text: "AD shifts right and both price level and real GDP increase.",
    files: [img.id, pd.id],
  };
  await student.request(
    "submissions",
    "POST",
    { ...payload, draft: true },
    201,
  );
  const submission = (
    await student.request("submissions", "POST", payload, 201)
  ).submission;
  const duplicate = (await student.request("submissions", "POST", payload, 201))
    .submission;
  check("submission idempotent", () =>
    assert.equal(duplicate.id, submission.id),
  );
  const focusedPath='submissions/'+submission.id+'?view=review-focus&feedback=1&class=';
  const focused=await teacher.request(focusedPath+encodeURIComponent(cls.id));
  check('focused FRQ includes only its own versioned answer manifest',()=>{
    assert.equal(focused.initialFeedback.submissionId,submission.id);
    assert.equal(focused.initialFeedback.question,'1');
    assert.deepEqual(focused.initialFeedback.data.documents.answer.files.map(f=>f.id),submission.files);
    assert(focused.initialFeedback.data.documents.answer.files.every(f=>f.size>0));
    assert(focused.queue.some(row=>row.id===submission.id));
  });
  const reuse='&template='+focused.reviewTemplate;
  const compact=await teacher.request(focusedPath+encodeURIComponent(cls.id)+reuse);
  const fresh=await teacher.request(focusedPath+encodeURIComponent(cls.id)+'&template=outdated');
  check('review template only elides unchanged rubric and assignment, never student evidence',()=>{
    assert.match(focused.reviewTemplate,/^[a-f0-9]{64}$/);
    assert(compact.templateHit&&!compact.submission.rubricSnapshot&&!compact.submission.assignment);
    assert.deepEqual(compact.initialFeedback,focused.initialFeedback);
    assert.deepEqual(compact.submission.responses,focused.submission.responses);
    assert(!fresh.templateHit&&fresh.submission.assignment);
    assert.deepEqual(fresh.submission.rubricSnapshot,focused.submission.rubricSnapshot);
  });
  await teacher.request(focusedPath+encodeURIComponent(other.id)+reuse,'GET',undefined,404);
  await teacher.request(focusedPath+encodeURIComponent(other.id),'GET',undefined,404);
  const self=await student.request(focusedPath+encodeURIComponent(cls.id));
  assert(!self.initialFeedback && !self.queue && !self.reviewTemplate);
  const queuedStatus=await student.request('submissions/'+submission.id+'/status');
  check('poll status is small, stable and contains no answers or unpublished grades',()=>{
    assert.deepEqual(Object.keys(queuedStatus).sort(),['id','revision','status']);
    assert.equal(queuedStatus.status,'queued');assert(JSON.stringify(queuedStatus).length<200);
  });
  assert.deepEqual(await student.request('submissions/'+submission.id+'/status'),queuedStatus);
  await outsider.request('submissions/'+submission.id+'/status','GET',undefined,403);
  const job = (await worker("claim")).job;
  assert.equal(job.kind, "grade");
  await worker(`jobs/${job.id}/complete`, { questions: [] }, 400, job.lease);
  check("incomplete model result rejected", () => assert.ok(true));
  const result = {
    questions: [
      {
        id: "1",
        score: 2,
        evidence: "AD shifts right and both price level and real GDP increase.",
        feedback: "两个评分点均满足。",
        needsReview: false,
      },
    ],
  };
  await worker(`jobs/${job.id}/complete`, result, 200, job.lease);
  await worker(`jobs/${job.id}/complete`, result, 409, job.lease);
  check("duplicate completion rejected", () => assert.ok(true));
  const before = (await student.request("submissions/" + submission.id))
    .submission;
  check("AI grade hidden until teacher publishes", () => {
    assert.equal(before.status, "needs_review");
    assert.equal(before.suggestedGrade, undefined);
    assert.equal(before.publishedGrade, undefined);
  });
  await student.request(
    "submissions/" + submission.id + "/publish",
    "POST",
    result,
    403,
  );
  await teacher.request("submissions/" + submission.id + "/publish", "POST", {
    ...result,
    jobId: job.id,
  });
  const after = (await student.request("submissions/" + submission.id))
    .submission;
  check("teacher-reviewed grade published", () =>
    assert.equal(after.publishedGrade.total, 2),
  );
  const publishedStatus=await student.request('submissions/'+submission.id+'/status');
  check('publication changes the poll token and full detail carries the observed revision',()=>{
    assert.notEqual(publishedStatus.revision,queuedStatus.revision);
    assert.equal(publishedStatus.status,'published');assert.equal(after.pollRevision,publishedStatus.revision);
  });
  {
    const path='submissions/'+after.id+'/frq-feedback/1';
    const receipt=async()=>(await student.request('submissions/'+after.id+'?receipt=1')).submission;
    const first=await teacher.request(path);
    const pin={id:'anchor-0001',source:'answer',kind:'bad',comment:'标出新均衡',fileId:img.id,page:1,x:0.1,y:0.72};
    const save=async (revision,pins)=>teacher.request(path,'PUT',{action:'save',mutation:'anchor-write-'+revision,version:first.version,revision,pins});
    const publish=async info=>teacher.request('submissions/'+after.id+'/publish-feedback','POST',
      {feedbackDrafts:[{id:'1',version:first.version,revision:info.revision}]});
    const draft=await save(first.revision,[pin]);
    assert.deepEqual((await receipt()).frqFeedback,[]);
    await student.request(path,'GET',undefined,404);
    await outsider.request(path,'GET',undefined,403);
    await publish(draft);
    const visible=await receipt();
    assert.deepEqual(visible.frqFeedback,[{id:'1',count:1}]);
    assert.deepEqual(visible.publishedGrade,after.publishedGrade);
    const feedback=await student.request(path);
    assert.deepEqual(feedback.marks,[pin]);assert(!('revision' in feedback));
    await outsider.request(path,'GET',undefined,403);
    await student.request(path,'PUT',{},403);
    const next=await save((await teacher.request(path)).revision,[]);
    assert.deepEqual((await student.request(path)).marks,[pin]);
    await publish(next);
    assert.deepEqual((await receipt()).frqFeedback,[]);
    await student.request(path,'GET',undefined,404);
    check('FRQ published pins reach only their owner and changing a draft leaves the last release visible',()=>assert.ok(true));
  }
  const scorePath=`assignments/${a.id}/students/${after.studentId || (await student.request('me')).user.id}/score`;
  const edited=(await teacher.request(scorePath,'PATCH',{score:0,submissionId:after.id,revision:after.publishedGrade.revision})).submission;
  check('teacher can amend online total to zero without changing answers or item marks',()=>{
    assert.equal(edited.publishedGrade.total,0); assert.deepEqual(edited.text,after.text);
    assert.deepEqual(edited.publishedGrade.questions,after.publishedGrade.questions);
    assert.equal(edited.gradeHistory.at(-1).total,2);
  });
  await teacher.request(scorePath,'PATCH',{score:3,submissionId:after.id,revision:after.publishedGrade.revision},409);
  await student.request(scorePath,'PATCH',{score:3,submissionId:after.id,revision:edited.publishedGrade.revision},403);
  const cleared=(await teacher.request(scorePath,'PATCH',{score:null,submissionId:after.id,revision:edited.publishedGrade.revision})).submission;
  check('explicit blank stays null and student sees current revision',()=>assert.equal(cleared.publishedGrade.total,null));
  await teacher.request(scorePath,'PATCH',{score:2,submissionId:after.id,revision:cleared.publishedGrade.revision});
  const otherUser=(await outsider.request('me')).user;
  await teacher.request(`assignments/${a.id}/students/${otherUser.id}/score`,'PATCH',{score:0,submissionId:null,revision:0},403);
  const blankStudent=client(); await blankStudent.request('register','POST',{username:'blank_student',password:'test-password-2026',name:'Blank QA',invite:cls.invite},201);
  const blankId=(await blankStudent.request('me')).user.id;
  const blankPath=`assignments/${a.id}/students/${blankId}/score`;
  const entered=(await teacher.request(blankPath,'PATCH',{score:0,submissionId:null,revision:0})).submission;
  check('unsubmitted student gets a teacher score without fabricating an attempt',()=>{assert.equal(entered.manualScoreEntry,true);assert.equal(entered.submittedAt,undefined);assert.equal(entered.publishedGrade.total,0);});
  await teacher.request(blankPath,'PATCH',{score:1,submissionId:null,revision:0},409);
  const roster=await teacher.request(`assignments/${a.id}/roster`);
  check('teacher entry does not claim a student submitted; no confirmation required',()=>{const row=roster.rows.find(x=>x.id===blankId);assert.equal(row.state,'missing');assert.equal(row.grade.total,0);assert.equal(roster.counts.unconfirmed,0);});
  const overview=await teacher.request(`assignments/${a.id}/roster?questionScores=1&view=overview`);
  check('roster overview carries the header and fresh grades without the assignment paper',()=>{
    assert.equal(overview.assignment.id,a.id);
    assert.equal(overview.assignment.title,a.title);
    assert.deepEqual(overview.rows,roster.rows);
    for(const key of ['paper','publishedPaper','rubric','questions','recipients','answerFiles'])assert.equal(overview.assignment[key],undefined);
  });
  await student.request(`assignments/${a.id}/roster?view=overview`,'GET',undefined,403);
  for (const [name, file] of [
    ["image", img],
    ["pdf", pd],
  ])
    await student.request(
      "submissions",
      "POST",
      {
        assignmentId: a.id,
        clientId: name + "-test",
        text: "",
        files: [file.id],
      },
      201,
    );
  const leased = (await worker("claim")).job;
  await pool.query(
    `UPDATE ${schema}.jobs SET lease_until=now()-interval '1 second' WHERE id=$1`,
    [leased.id],
  );
  const reclaimed = (await worker("claim")).job;
  check("expired lease reclaimed with new token", () => {
    assert.equal(leased.id, reclaimed.id);
    assert.notEqual(leased.lease, reclaimed.lease);
  });
  await worker(`jobs/${leased.id}/complete`, result, 409, leased.lease);
  check("stale worker cannot publish result", () => assert.ok(true));
  await teacher.request(
    "device/settings",
    "PUT",
    { provider: "ollama", baseUrl: "http://192.168.1.1", model: "x" },
    400,
  );
  check("local model address restricted to loopback", () => assert.ok(true));
  await teacher.request(
    "device/settings",
    "PUT",
    {
      provider: "openai",
      baseUrl: "https://example.invalid/v1",
      model: "x",
      cloudConsent: false,
    },
    400,
  );
  check("external API requires explicit consent", () => assert.ok(true));
  await teacher.request("device/pause", "POST", { paused: true });
  await worker("claim", {}, 401);
  await teacher.request("device/pause", "POST", { paused: false });
  check("device pause revokes access", () => assert.ok(true));
  await teacher.request("assignments/" + a.id + "/confirm", "POST", {
    questions,
    sourceRevision: 1,
  });
  const listedAssignment = (await teacher.request("assignments")).assignments.find(item => item.id === a.id);
  check("changing the answer version preserves the first publication date", () =>
    assert.equal(listedAssignment.publishedAt, initialPublication));
  await teacher.request(
    "submissions/" + submission.id + "/regrade",
    "POST",
    {},
  );
  const retained = (await student.request("submissions/" + submission.id))
    .submission;
  check("published grade retained during regrade", () =>
    assert.equal(retained.publishedGrade.total, 2),
  );
  // Synthetic wrong answer in this run's disposable schema. Separate from the regrade fixture.
  const studentId=(await student.request('me')).user.id;
  const extra=client(),voiceWork={...publicA,id:'voice-a',type:'assignment',teacherId:actor.id,published:true,rubric:questions};
  const stamp=new Date().toISOString();
  for(const [kind,row] of [
    ['user',{id:'voice-t',role:'teacher',username:'voice_teacher',password:passwordHash('local-voice-2026')}],
    ['assignment',voiceWork],
    ['submission',{id:'voice-s',type:'submission',assignmentId:voiceWork.id,studentId,status:'published',submittedAt:stamp,rubricSnapshot:questions,publishedGrade:{total:1,maxPoints:2,publishedAt:stamp,questions:[{id:'1',type:'short',maxPoints:2,score:1}]}}]
  ])await pool.query(`INSERT INTO ${schema}.records(id,kind,data) VALUES ($1,$2,$3)`,[row.id,kind,row]);
  await extra.request('login','POST',{username:'voice_teacher',password:'local-voice-2026'});
  const wav=Buffer.alloc(32044);wav.write('RIFF');wav.writeUInt32LE(32036,4);wav.write('WAVEfmt ',8);
  wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(8000,24);wav.writeUInt32LE(16000,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(32000,40);
  {
    const work={...voiceWork,id:'frq-voice-paper',format:'upload',rubric:questions.map(q=>({...q,type:'short'}))};
    await pool.query(`INSERT INTO ${schema}.records(id,kind,data) VALUES ($1,$2,$3)`,[work.id,'assignment',work]);
    const req='assignments/'+work.id+'/lecture-request',input={version:work.version,classId:work.classIds[0],questionId:'1'};
    assert.equal((await student.request(req,'POST',input)).requested,true);
    const undo={...input,withdraw:true};
    assert.equal((await student.request(req,'POST',undo)).requested,false);
    assert.equal((await student.request(req,'POST',undo)).requested,false);
    const reload=async()=> (await student.request('assignments/'+work.id)).assignment.lectureReceipts;
    assert.ok(!(await reload()).some(r=>r.questions.includes('1')));
    const again=await student.request(req,'POST',input);
    check('Student can withdraw their own lecture request and request again',()=>assert.equal(again.requested,true));
    const audio=await student.upload('answer.wav',wav,'submission-audio&durationSec=2');
    const answer={assignmentId:work.id,clientId:'frq-audio',draft:true,writingDesk:true,voiceAnswers:{
      '1':[{fileId:audio.id,durationSec:2,mime:audio.mime}]
    }};
    const draft=(await student.request('submissions','POST',answer,201)).submission;
    assert.equal(draft.voiceAnswers['1'][0].fileId,audio.id);
    await teacher.range(audio,404);await outsider.range(audio,404);
    await student.request('submissions','POST',{...answer,voiceAnswers:{bad:[]}},400);
    const submitted=(await student.request('submissions','POST',{...answer,draft:false},201)).submission;
    assert.equal(submitted.status,'needs_review');
    const reviewed=(await teacher.request('submissions/'+submitted.id)).submission;
    assert.equal(reviewed.responses['1'].audioClips[0].fileId,audio.id);
    await teacher.range(audio,206);await extra.range(audio,404);await outsider.range(audio,404);
    check('FRQ audio stays private until submission, then only its own teacher can listen',()=>assert.deepEqual(submitted.files,[]));
  }
  const clip=await student.upload('test.wav',wav,'correction-audio&durationSec=2');
  assert.equal(clip.mime,'audio/wav');
  await student.range(clip,206);await teacher.range(clip,404);await outsider.range(clip,404);
  await outsider.request('files/'+clip.id+'/transcribe','POST',{},403);
  assert.equal((await student.request('files/'+clip.id+'/transcribe','POST',{})).source,'unavailable');
  const path='mistakes/voice-a/1',audioClips=[{fileId:clip.id,mime:clip.mime,durationSec:2,waveform:[0],transcript:''}];
  const {draft:voiceDraft}=await student.request(path+'/draft','PUT',{mutationId:'voice-draft',audioClips});
  assert.deepEqual(voiceDraft.audioClips,audioClips);
  await teacher.range(clip,404);await extra.range(clip,404);
  const voice=await student.request(path,'PUT',{draftRevision:voiceDraft.revision,mutationId:'voice-send',audioClips});
  assert.equal(voice.verification.status,'manual');
  assert.deepEqual((await student.request(path+'/history')).entries[0].audioClips,audioClips);
  const query='?'+new URLSearchParams({deskNote:voice.note.id,deskEntry:voice.note.corrections[0].id});
  await teacher.range(clip,206);await teacher.range(clip,206,query);await extra.range(clip,404,query);await extra.range(clip,404);await outsider.range(clip,404);
  check('Voice upload, private draft, manual review, history and authorized 206 ranges',()=>assert.deepEqual(voice.note.corrections[0].files,[]));
  const purpose='teacher-feedback&durationSec=2';
  await student.upload('bad.wav',wav,purpose,403);
  const totalVoice=await teacher.upload('total.wav',wav,purpose),questionVoice=await teacher.upload('q.wav',wav,purpose);
  const asClips=f=>[{fileId:f.id,mime:f.mime,durationSec:2,transcript:'',waveform:[]}];
  const send=(items,revision=0,status=200)=>teacher.request('submissions/voice-s/publish-feedback','POST',{feedbackDrafts:[],voiceFeedback:{revision,items}},status);
  await student.range(totalVoice,404);await teacher.range(totalVoice,206);
  await send([{questionId:'99',clips:asClips(totalVoice)}],0,400);
  await send([{questionId:'',clips:asClips(clip)}],0,403);
  const items=[{questionId:'',clips:asClips(totalVoice)},{questionId:'1',clips:asClips(questionVoice)}];
  await send(items);await send([],0,409);
  for(const f of [totalVoice,questionVoice]){
    await student.range(f,206);await outsider.range(f,404);await extra.range(f,404);await outsider.range(f,404,query);
  }
  const visible=(await student.request('submissions/voice-s?receipt=1')).submission;
  assert.equal(visible.publishedGrade.total,1);assert.deepEqual(visible.voiceFeedback.items,items);
  await send([],1);await student.range(totalVoice,404);await student.range(questionVoice,404);
  const reply=await teacher.upload('review.wav',wav,purpose);
  const decision=(f,status=200)=>teacher.request('correction-reviews/'+encodeURIComponent(voice.verification.id),'PUT',{status:'revise',revision:voice.verification.revision,teacherAudio:asClips(f)},status);
  await decision(totalVoice,409);await decision(reply);
  await student.range(reply,206);await outsider.range(reply,404);await extra.range(reply,404);
  assert.deepEqual((await student.request(path+'/history')).entries[0].teacherAudio,asClips(reply));
  check('Private teacher feedback, grade and question publication, withdrawal, revisions and correction history',()=>{});
  if (process.env.TEST_CONCURRENT_READS === '1') {
    const paths = ['student-home','learning?mistakeBook=1&reviewTools=1&view=mistakes'];
    const samples = paths.map(()=>[]);
    const cases = [];
    for (const who of [student,outsider]) {
      for (const [index,path] of paths.entries()) {
        const expected = await who.request(path);
        cases.push(async () => {
          const start = performance.now();
          const result = await who.request(path);
          samples[index].push(performance.now()-start);
          assert.deepEqual(result, expected);
        });
      }
    }
    for (let round = 0; round < 10; round++) {
      await Promise.all(Array.from({length:24}, (_,i) => cases[i % cases.length]()));
    }
    samples.forEach((times,index)=>{
      times.sort((a,b)=>a-b);
      const ms = p => Math.round(times[Math.ceil(p * times.length)-1]);
      console.log(paths[index], 'n',times.length,'p50 ms',ms(.5),'p95 ms',ms(.95));
    });
    check('Concurrent student reads stay within their class and account',()=>{});
  }
  for (const [who,name] of [[student,'student with submissions'],[outsider,'other class']]){
    const home=await who.request('student-home');
    const standalone=await who.request('self-practice/tasks');
    check('Startup mocks match the authorized standalone list for '+name,()=>{
      assert.deepEqual(home.mocks,standalone.tasks);
    });
    const [cards,submissions,classes,agenda,learning,book]=await Promise.all([
      'assignments?view=cards','submissions?view=cards','classes','student-agenda','learning?view=home','learning?view=home&mistakeBook=1'
    ].map(path=>who.request(path)));
    const [full,compact]=await Promise.all(['learning?mistakeBook=1&reviewTools=1','learning?mistakeBook=1&reviewTools=1&view=mistakes'].map(path=>who.request(path)));
    check('Private mistake view matches authorized book and omits submissions for '+name,()=>{
      assert.deepEqual(Object.keys(compact).sort(),['assignments','classes','mistakes','reviewTools']);
      for(const key of ['classes','mistakes','reviewTools'])assert.deepEqual(compact[key],full[key]);
      assert.deepEqual(compact.assignments.map(a=>a.id),full.assignments.map(a=>a.id));
      compact.assignments.forEach((a,i)=>{for(const [key,value] of Object.entries(a))assert.deepEqual(value,full.assignments[i][key],key);});
      assert(!JSON.stringify(compact).includes('"rubricSnapshot"'));
      assert(JSON.stringify(compact).length<JSON.stringify(full).length);
    });
    check('Student startup matches authorized projections for '+name,()=>{
      assert(!('mocks' in agenda));
      assert.equal(home.userId,agenda.userId);
      assert.deepEqual(home.assignments,cards.assignments);
      assert.deepEqual(home.submissions,submissions.submissions);
      assert.deepEqual(home.classes,classes.classes);
      assert.deepEqual(home.tasks,agenda.tasks);
      assert.deepEqual(home.mistakes,learning.mistakes);
      assert.equal(home.pendingCount,book.pendingCount);
      if(who===outsider)assert(!JSON.stringify(home).includes('voice-s'));
    });
  }
  const counts=async who=>(await who.request('learning?mistakeBook=1&reviewTools=1')).reviewTools;
  const beforeCounts=await counts(student),otherCounts=await counts(outsider);
  for(const [key,kind,props] of [['b1','correction-book',{}],['b2','correction-book',{archivedAt:stamp}],['bm1','question-bookmark',{}]]){
    await pool.query(`INSERT INTO ${schema}.records(id,kind,data) VALUES ($1,$2,$3)`,['count-'+key,kind,{studentId,...props}]);
  }
  assert.deepEqual(await counts(student),{books:beforeCounts.books+1,bookmarks:beforeCounts.bookmarks+1});
  assert.deepEqual(await counts(outsider),otherCounts);
  check('Review toolbar totals respect ownership and exclude archived books',()=>{});
  {
    const url='assignments/'+a.id;
    const read=async()=> (await pool.query(`SELECT data FROM ${schema}.records WHERE id=$1`,[a.id])).rows[0].data;
    const current=await read(),title='并发更新后的标题';
    await Promise.all([
      teacher.request(url+'/metadata','PUT',{title,classIds:[cls.id],editRevision:current.editRevision||0}),
      teacher.request(url+'/visibility','POST',{published:false}),
    ]);
    const updated=await read();
    check('Concurrent visibility and metadata writes preserve both changes',()=>{
      assert.equal(updated.title,title);
      assert.equal(updated.editRevision,(current.editRevision||0)+1);
      assert.equal(updated.published,false);
    });
  }
  await worker('heartbeat',{model:'fixture'});
  await teacher.request('device/pause','POST',{paused:true});
  await worker('heartbeat',{model:'paused'},401);
  const device=(await pool.query(`SELECT data FROM ${schema}.records WHERE id='device'`)).rows[0].data;
  check('Pausing the worker preserves the last heartbeat and blocks new writes',()=>{
    assert.equal(device.revoked,true);
    assert.equal(device.model,'fixture');
  });
  await teacher.request('device/pause','POST',{paused:false});
  await worker('heartbeat');
  const otherSession=client();
  await otherSession.request('login','POST',{username:'test_student',password:'test-password-2026'});
  await student.request('password','POST',{current:'test-password-2026',password:'replacement-password-2026'});
  await otherSession.request('me','GET',undefined,401);
  const changed=await student.request('me');
  check('Local password change rotates sessions for the same student',()=>assert.equal(changed.user.id,studentId));
  for(const file of ['lesson-focus','igcse-lesson-focus','psych-lesson-focus','chem-lesson-focus','apes-lesson-focus']){
    const response=await fetch(new URL('/homework/'+file+'.js',base));
    check('Course content stays server-only '+file,()=>assert.equal(response.status,404));
  }
  const {checkCoach}=await import('./fixtures/coach-flow.mjs');
  await checkCoach({teacher,student,outsider,pool,schema,cls,actor});
  check('Mike groups, scoped practice, no answer leak, automatic grading and zero average weight',()=>assert.ok(true));
  const {checkHistory}=await import('./fixtures/optional-history.mjs');
  await checkHistory({pool,schema,teacher,student,outsider,cls,actor,newcomer:blankStudent});
  check('Late joiner can submit expired homework without changing original obligations or access',()=>assert.ok(true));
  await writeFile(
    "test-results/integration.json",
    JSON.stringify(
      { passed: count, checks, at: new Date().toISOString() },
      null,
      2,
    ),
  );
  console.log(JSON.stringify({ passed: count, checks }, null, 2));
} catch (e) {
  console.error(serverLog);
  throw e;
} finally {
  child.kill();
  await pool.query(`DROP SCHEMA IF EXISTS ${schema} CASCADE`);
  await pool.end();
}
