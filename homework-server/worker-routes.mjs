import { assignmentCourse } from '../homework/course-scope.js';
import { combineScores } from './mcq-model.mjs';
import { timingSafeEqual } from 'node:crypto';
import { token, hash, now } from './store.mjs';
import { HttpError, assert, text, rubric, grade, automaticGrade } from './validation.mjs';
import { publishedResult } from './learning.mjs';

const isPaper=job=>job.kind==='sheet-vision'||job.target.startsWith('sheet-grade:');
async function checkPaper(db,job,mode,c){
  const {engineFor}=await import('./sheet-vision.mjs');
  const type=job.payload.type,engine=await engineFor(db,c);
  const targetOK=job.kind==='grade'?job.target.startsWith('sheet-grade:'):
    job.kind==='sheet-vision'&&(type==='signature'&&job.target.startsWith('sheet-batch:')||
      type==='marks'&&job.target.startsWith('sheet-grade:'));
  assert(mode==='cloud'&&engine&&targetOK&&engine.key===job.payload.engine,'云端批阅服务或任务已变化，请重新提交',409);
}

export async function workerRoutes({
  body, db, decrypt, files, method, req, res, respond, route
}) {
  const device = await db.get("device"),
    provided = (req.headers.authorization || "").replace(/^Bearer /, "");
  assert(
    device &&
      !device.revoked &&
      provided &&
      timingSafeEqual(
        Buffer.from(hash(provided)),
        Buffer.from(device.secretHash),
      ),
    "设备未配对或已停用",
    401,
  );
  const workerMode = req.headers["x-worker-mode"] === "cloud" ? "cloud" : "local";
  if (route[1] === "heartbeat" && method === "POST") {
    const b = await body(req);
    // Serialize with pause. A heartbeat started before revocation must not undo it.
    const result = await db.tx(async c => {
      const current = await db.get("device", c);
      assert(current && !current.revoked && current.secretHash === device.secretHash, "设备未配对或已停用", 401);
      const settings = await db.get("model-settings", c);
      if ((settings.execution || "local") !== workerMode) return { ok: true, standby: true };
      Object.assign(current, {
        execution: workerMode, lastSeen: now(), modelReady: Boolean(b.modelReady),
        model: text(b.model, 100), busy: Boolean(b.busy), lastError: text(b.error, 300),
      });
      await db.put("device", current, c);
      return { ok: true };
    }, "device");
    return respond(result);
  }
  if (route[1] === "settings" && method === "GET") {
    const s = await db.get("model-settings");
    return respond({
      ...s,
      apiKey: decrypt(s.apiKeyEncrypted),
      apiKeyEncrypted: undefined,
    });
  }
  if (route[1] === "claim" && method === "POST") {
    const job = await db.tx(async (c) => {
      const settings = await db.get("model-settings", c);
      if ((settings.execution || "local") !== workerMode ||
          (settings.provider === "openai" && (!settings.apiKeyEncrypted || !settings.cloudConsent))) return null;
      await c.query(
        `UPDATE ${db.jobs} SET status=CASE WHEN attempts>=3 THEN 'failed' ELSE 'queued' END,lease=NULL,lease_until=NULL,error='设备中断，等待重试' WHERE status='running' AND lease_until<now()`,
      );
      const failed = await c.query(
        `SELECT id,target,kind FROM ${db.jobs} WHERE status='failed' AND finished IS NULL`,
      );
      for (const j of failed.rows) {
        const target = await db.get(j.target, c);
        if (target?.jobId === j.id) {
          target.status = "needs_review";
          target.error = "批改服务多次中断，请检查后重新批改";
          await db.put(
            j.kind === "grade" ? "submission" : "assignment",
            target,
            c,
          );
        }
        await c.query(
          `UPDATE ${db.jobs} SET finished=now() WHERE id=$1`,
          [j.id],
        );
      }
      // A previous worker can still be online during a rolling release.
      // Only a cloud worker advertising the paper protocol can claim these jobs.
      const paper=workerMode==='cloud'&&req.headers['x-sheet-protocol']==='1';
      const selected = (
        await c.query(
          `SELECT * FROM ${db.jobs} WHERE status='queued' AND (lease_until IS NULL OR lease_until<now()) AND ($1::boolean OR (kind<>'sheet-vision' AND target NOT LIKE 'sheet-grade:%')) ORDER BY created FOR UPDATE SKIP LOCKED LIMIT 1`,[paper],
        )
      ).rows[0];
      if (!selected) return null;
      const lease = token();
      await c.query(
        `UPDATE ${db.jobs} SET status='running',lease=$2,lease_until=now()+interval '120 seconds',attempts=attempts+1 WHERE id=$1`,
        [selected.id, hash(lease)],
      );
      const target = await db.get(selected.target, c);
      if (target?.jobId === selected.id) {
        target.status = selected.kind === "grade" ? "grading" : "parsing";
        await db.put(
          selected.kind === "grade" ? "submission" : "assignment",
          target,
          c,
        );
      }
      return {
        id: selected.id,
        kind: selected.kind,
        target: selected.target,
        payload: selected.payload,
        lease,
      };
    });
    return respond({ job });
  }
  if (route[1] === "jobs" && route[2]) {
    const job = (
      await db.query(`SELECT * FROM ${db.jobs} WHERE id=$1`, [route[2]])
    ).rows[0];
    assert(
      job &&
        job.status === "running" &&
        job.lease === hash(String(req.headers["x-job-lease"] || "")) &&
        new Date(job.lease_until) > new Date(),
      "任务租约已失效",
      409,
    );
    if (route[3] === "files" && route[4] && method === "GET") {
      assert(
        job.payload.files?.includes(route[4]),
        "此附件不属于当前任务",
        403,
      );
      if(isPaper(job)){
        await checkPaper(db,job,workerMode);
        const bytes=job.kind==='sheet-vision'&&job.payload.type==='signature'
          ?await (await import('./sheet-vision.mjs')).nameCrop(files,await db.get(job.target),job)
          :await (await import('./sheet-grading.mjs')).workerCrop(db,files,job,route[4]);
        res.writeHead(200,{'Content-Type':'image/jpeg','Content-Length':bytes.length,
          'Cache-Control':'private, no-store','X-File-Name':'answer.jpg'}).end(bytes);
        return true;
      }
      const f = await db.get(route[4]);
      res.writeHead(200, {
        "Content-Type": f.mime,
        "Content-Length": f.size,
        "X-File-Name": encodeURIComponent(f.name),
      });
      (await files.read(f)).on("error", () => res.destroy()).pipe(res);
      return true;
    }
    if (route[3] === "renew" && method === "POST") {
      const r = await db.query(
        `UPDATE ${db.jobs} SET lease_until=now()+interval '120 seconds' WHERE id=$1 AND lease=$2 AND status='running' AND lease_until>now()`,
        [job.id, job.lease],
      );
      assert(r.rowCount, "任务已过期", 409);
      return respond({ ok: true });
    }
    if (route[3] === "complete" && method === "POST") {
      const b = await body(req);
      await db.tx(async (c) => {
        const current = (
          await c.query(
            `SELECT * FROM ${db.jobs} WHERE id=$1 FOR UPDATE`,
            [job.id],
          )
        ).rows[0];
        assert(
          current?.status === "running" &&
            current.lease === job.lease &&
            new Date(current.lease_until) > new Date(),
          "任务已过期",
          409,
        );
        if(isPaper(job)){
          await checkPaper(db,job,workerMode,c);
          if(job.kind==='grade')assert(b.protocolVersion===3,'需要逐点评分协议',409);
        }
        let result;
        if(job.kind==='sheet-vision'){
          result=(await import('./sheet-vision.mjs')).visionResult(job.payload,b);
        }else if (job.kind === "parse")
          result = { questions: rubric(b.questions) };
        else if (job.kind === "grade")
          result = [2,3].includes(b.protocolVersion) ? automaticGrade(b, job.payload.rubric) : grade(b, job.payload.rubric);
        else
          result = { ok: Boolean(b.ok), message: text(b.message, 1000) };
        await c.query(
          `UPDATE ${db.jobs} SET status='complete',result=$2,finished=now(),lease=NULL WHERE id=$1`,
          [job.id, result],
        );
        const target = await db.get(job.target, c);
        // Sheet jobs are teacher-private drafts, even if an unrelated submission
        // handler changes its publication policy.
        if (job.kind!=='sheet-vision'&&!job.target.startsWith('sheet-grade:') && target?.jobId === job.id) {
          if (job.kind === "parse") {
            target.draftRubric = result.questions;
            target.status = "answer_review";
          } else if (job.kind === "grade") {
            if(target.choiceGrade)result=combineScores(target.choiceGrade,result);
            target.suggestedGrade = result;
            target.status = "needs_review";
            const assignment=await db.get(target.assignmentId,c);
            const resolvedCourse=assignment && assignmentCourse(assignment);
            const teacherValidation=assignment?.courseId && !['micro','macro'].includes(resolvedCourse);
            if(!teacherValidation && [2,3].includes(b.protocolVersion) && !result.needsReview && Number.isFinite(result.total)){
              const settings=await db.get('model-settings',c);
              publishedResult(target,result,'worker',now(),'','automatic',settings?.model,assignment);
              await db.audit('worker','auto_publish_grade',target.id,c);
            }
          }
          await db.put(
            job.kind === "grade" ? "submission" : "assignment",
            target,
            c,
          );
        }
      });
      return respond({ ok: true });
    }
    if (route[3] === "fail" && method === "POST") {
      const b = await body(req);
      await db.tx(async (c) => {
        const r = await c.query(
          `UPDATE ${db.jobs} SET status=CASE WHEN attempts>=3 THEN 'failed' ELSE 'queued' END,error=$3,lease=NULL,lease_until=now()+interval '30 seconds',finished=CASE WHEN attempts>=3 THEN now() ELSE NULL END WHERE id=$1 AND lease=$2 AND status='running' AND lease_until>now() RETURNING status`,
          [job.id, job.lease, job.kind==='sheet-vision'?'识别失败，请核对服务后重试':text(b.error, 300) || "本地处理失败"],
        );
        assert(r.rowCount, "任务已过期", 409);
        const target = await db.get(job.target, c);
        if (target?.jobId === job.id) {
          target.status =
            r.rows[0].status === "failed" ? "needs_review" : "queued";
          target.error = text(b.error, 300);
          await db.put(
            job.kind === "grade" ? "submission" : "assignment",
            target,
            c,
          );
        }
      });
      return respond({ ok: true });
    }
  }
  throw new HttpError(404, "没有这个设备接口");
}
