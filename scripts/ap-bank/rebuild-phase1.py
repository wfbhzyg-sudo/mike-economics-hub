"""Regenerate the four reviewed AP forms from immutable PDF hashes and reviewed
layout evidence. Never infer a missing number from the nearest page.
Requires PyMuPDF. Output is a new staging tree, with no database access.
"""
import argparse, json, re, hashlib, collections
from pathlib import Path
import fitz

ROOT = Path(__file__).resolve().parents[2] / 'local-data/ap-bank'
COURSES = {'calculus-ab','calculus-bc','statistics','precalculus'}
def check(ok, info):
    if not ok: raise ValueError(info)
def read(path): return json.loads(path.read_text())
def dump(p, data):
    p.write_text(json.dumps(data, ensure_ascii=False, indent=2))
def digest(buf): return hashlib.sha256(buf).hexdigest()
def pdf(path, expected):
    check(digest(path.read_bytes()) == expected, f'PDF changed: {path.name}')
    return fitz.open(path)
def render(doc, regions, folder, files):
    ids, boxes, text = [], [], []
    for n,x,y,u,v in regions:
        check(0 <= x < u <= 1000 and 0 <= y < v <= 1000 and 1 <= n <= len(doc), regions)
        p = doc[n-1]
        w,h = p.rect.width/1000, p.rect.height/1000
        box = fitz.Rect(x*w,y*h,u*w,v*h) & p.rect
        scale = min(2.25,2000/box.width,3200/box.height)
        pix = p.get_pixmap(matrix=fitz.Matrix(scale,scale),clip=box,alpha=False)
        # Short continuations may contain just a single option. Test the
        # full resolution image rather than dismissing them by height.
        grey = fitz.Pixmap(fitz.csGRAY,pix)
        dark = grey.samples.translate(bytes([1]*180+[0]*76)).count(1)
        check(dark >= 25, f'blank slice at page {n} in {folder.parent.name}')
        buf = pix.tobytes('png')
        sha = digest(buf)
        fid = 'ap-img-'+sha
        name = fid+'.png'
        if fid not in files:
            (folder/name).write_bytes(buf)
            files[fid] = dict(id=fid,name=name,mime='image/png',size=len(buf),sha256=sha,purpose='question')
        ids.append(fid)
        boxes.append(dict(page=n,bbox=list(box),shared=False))
        text.append(p.get_text(clip=box))
    return ids,boxes,' '.join(' '.join(text).split())
def build(job, evidence, dest):
    sid, course = job['jobId'], job['courseId']
    check(evidence['courseId']==course and job['year']==evidence['year'] and course in COURSES, sid)
    folder = dest/'batches'/sid
    (folder/'slices').mkdir(parents=True)
    files, records, seen = {}, [], set()
    qp = pdf(Path(job.get('qpPath') or job['pdfPath']),evidence['sourceHash'])
    aux = job.get('sgPath') or job.get('answerPdfPath')
    sg = pdf(Path(aux),evidence['keyHash']) if aux else qp
    used_sg = set()
    for it in evidence['items']:
        k, typ = it['number'], it['type']
        mc = typ == 'choice'
        qid = f"{sid}-{'mcq' if mc else 'frq'}-{k}"
        check(typ in ('choice','short') and (not mc or k not in evidence['excluded']), qid)
        ids, boxes, text = render(qp,it['rects'],folder/'slices',files)
        check(ids and tuple(ids) not in seen, 'duplicate image set: '+qid)
        seen.add(tuple(ids))
        q = dict(unitId=course+'-unit-1',topic='',skill='',relatedTopics=[],maxPoints=1 if mc else (4 if course=='statistics' else 6 if course=='precalculus' else 9))
        q.update(it['meta'])
        q.update(id=qid,course=course,sourceId=sid,number=k,type=typ,source=job['title'],collection='exam',
                 questionImages=ids,regions=boxes,sourcePages=list(dict.fromkeys(b['page'] for b in boxes)),
                 version=1,apBankPhase=1,sharedMaterial=False,status='needs_review',reviewFlags=[])
        q['searchText']=(text if job['pipeline']!='vlm_scanned_exam' else '')[:4000] or f"{job['title']} · {k}"
        if it.get('scope'): q['examScope']=it['scope']
        flags=q['reviewFlags']
        if it.get('unsafe'):
            flags.append(it['unsafe'])
            q['publicationHold']=it['unsafe']
        if mc:
            labels,key,pn=it['labels'],it['key'],it['keyPage']
            check((not key or key in labels) and (not pn or 1<=pn<=len(sg)), qid)
            q.update(optionLabels=labels,options=[dict(label=l,text='') for l in labels],
                     answer=key,answerPages=[pn] if pn else [],answerProvenance=it['method'],
                     answerSource=('paired-key' if aux else 'source-page-key') if pn else it['method'])
            if not key: flags.append('no_reliable_key')
            if not it['trusted']: flags.append('verify_source_and_answer')
            if it['method']=='vector':
                off=it.get('sectionOffset',0)
                printed=k-off if k>off else k
                check(re.search(r'(?<!\d)'+str(printed)+r'\.',text), 'missing anchor '+qid)
                if not all('('+l+')' in text for l in labels): flags.append('inspect_options')
                if re.search(r'\b(graph|diagram|table|figure|shown|pictured|shaded|scatterplot|histogram|field|above|below)\b',text,re.I):
                    flags.append('inspect_figure')
                if it.get('visuallyChecked') and it['trusted']:
                    flags[:]=[f for f in flags if f not in ('inspect_figure','inspect_options')]
            if it.get('scope')=='check-ab-eligibility':flags.append('verify_course')
        else:
            pages=it['sg']
            check(all(1<=p<=len(sg) and p not in used_sg for p in pages),qid)
            used_sg.update(pages)
            # The complete scoring document stays attached. A page reference
            # is not a criterion and must not satisfy automaticGradeReady.
            q.update(answer='',criteria='',scoringPoints=[],answerPages=pages,manualOnly=True,
                     answerSource='source-page-key' if sg is qp else 'paired-key')
            if it.get('sgLastPageBottom'):
                # A scoring appendix can share a physical page with the next
                # prompt. Keep a teacher-only excerpt, never crop the original.
                with fitz.open() as excerpt:
                    for pageNo in pages:
                        page=sg[pageNo-1]
                        clip=fitz.Rect(page.rect)
                        if pageNo==pages[-1]: clip.y1=clip.height*it['sgLastPageBottom']
                        target=excerpt.new_page(width=clip.width,height=clip.height)
                        target.insert_image(target.rect,pixmap=page.get_pixmap(matrix=fitz.Matrix(2,2),clip=clip))
                    raw=excerpt.tobytes(garbage=3,deflate=True,no_new_id=True)
                sha=digest(raw)
                (folder/(sha+'.pdf')).write_bytes(raw)
                q.update(answerExcerptHash=sha,sourceAnswerPages=pages,answerPages=list(range(1,len(pages)+1)))
            flags.append('manual_rubric_required' if pages else 'missing_question_rubric')
        if not flags: q['status']='ready'
        q['surfaceVerified']=not flags
        q['evidenceHash']=digest(json.dumps([ids,q['answer'],q['answerPages'],evidence['sourceHash'],evidence['keyHash']]).encode())
        records.append(q)
    check(len({q['id'] for q in records})==len(records),sid)
    counts=collections.Counter(q['status'] for q in records)
    qa=dict(sourceId=sid,sourceHash=evidence['sourceHash'],answerHash=evidence['keyHash'],
            contractCheck=dict(passed=True,expectedTotal=len(evidence['items']),actualTotal=len(records)),
            excludedNumbers=evidence['excluded'],totalQuestions=len(records),mcqCount=sum(q['type']=='choice' for q in records),
            frqCount=sum(q['type']=='short' for q in records),autoReadyCount=counts['ready'],needsReviewCount=counts['needs_review'])
    dump(folder/'import-batch.json',dict(units=evidence['units'],files=list(files.values()),questions=records))
    qa['batchHash']=digest((folder/'import-batch.json').read_bytes())
    dump(folder/'qa-report.json',qa)
    if sg is not qp: sg.close()
    qp.close()
    return qa
def run():
    args=argparse.ArgumentParser()
    args.add_argument('--out',required=True,type=Path)
    args.add_argument('--only',nargs='*')
    opts=args.parse_args()
    dest=opts.out.resolve()
    plan=read(ROOT/'phase1-jobs.json')
    data=read(ROOT/'phase1-evidence.json')
    check(len(plan['jobs'])==len(data)==70 and set(data)=={j['jobId'] for j in plan['jobs']},'incomplete plan')
    check(ROOT.resolve()!=dest and (opts.only or not (dest/'phase1-jobs.json').exists()),'use a new staging directory')
    dest.mkdir(parents=True,exist_ok=True)
    reports=[]
    for j in plan['jobs']:
        sid=j['jobId']
        if opts.only and sid not in opts.only:continue
        print(sid,flush=True)
        reports.append(build(j,data[sid],dest))
    if not opts.only:
        counts={name:sum(r[key]for r in reports)for name,key in [('totalQuestions','totalQuestions'),('totalReady','autoReadyCount'),('totalNeedsReview','needsReviewCount')]}
        dump(dest/'phase1-batch-summary.json',dict(plannedJobs=70,completedJobsOnDisk=len(reports),jobs=reports,**counts))
        dump(dest/'phase1-jobs.json',plan)
        (dest/'phase1-evidence.json').write_bytes((ROOT/'phase1-evidence.json').read_bytes())
if __name__=='__main__': run()
