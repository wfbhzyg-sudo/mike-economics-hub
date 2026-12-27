import assert from 'node:assert/strict';
// Start scripts/ui-preview/server.mjs on the same loopback port before running.
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const root='http://127.0.0.1:'+Number(process.env.PREVIEW_PORT||18836);
const browser=await chromium.launch({channel:'chrome',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
try{
for(const width of [1440,834,390]){
 const page=await browser.newPage({viewport:{width,height:width===390?844:width===834?1194:900},hasTouch:width<1024});
 page.setDefaultTimeout(6500);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const roster='work/overview/roster-fixture/submitted/bookself-class%3Ac2/published';
 const header={id:'roster-fixture',title:'4.2 FRQ 课堂练习（模拟）',classIds:['bookself-class:c1','bookself-class:c2'],format:'mixed',published:true,version:1,hasQuestions:true,hasRubric:true};
 const people=[['a','同学甲','c2'],['b','同学乙','c1'],['c','同学丙 Alexandra Taylor','c2']];
 const rubric=[{id:'q1',type:'short',maxPoints:5,prompt:'解释需求变化。'}];
 const score={total:2,maxPoints:5,questions:[{id:'q1',score:2,maxPoints:5}]};
 const feedback={question:'q1',version:'v1',marks:[],revision:0,unpublished:false,documents:{question:{files:[],text:'解释需求变化。'},answer:{files:[],text:'需求增加。'}}};
 const questionImage={id:'demo-graph',mime:'image/svg+xml',pages:1};
 let markData=structuredClone(feedback),value=2,published=false,failPublish=true;
 const calls=[], detail=[], posts=[],uploads=[];
 let outcome;
 async function record(){
   const area=page.locator('dialog.tv-dialog');
   await area.locator('.vc-toggle:visible,.vc-lock:visible').first().click();
   await area.locator('.vc-hud').waitFor();await page.waitForTimeout(1800);
   await area.locator('[data-finish]').click();await area.locator('.vc-clip textarea').waitFor();
   assert(await area.evaluate(d=>d.scrollWidth<=d.clientWidth+1));
 }
 const shot=async name=>{if(process.env.CAPTURE_DIR)await page.screenshot({path:process.env.CAPTURE_DIR+'/'+width+'-'+name+'.png'})};
 await page.route('**/api/homework/**',async route=>{
   const req=route.request(),url=new URL(req.url()),path=url.pathname.slice(14),method=req.method();
   calls.push(path);
   if(path==='files'&&method==='POST'){
     assert.equal(url.searchParams.get('purpose'),'teacher-feedback');
     assert(req.headers()['x-csrf-token']);assert(req.postDataBuffer().length>200);
     const file={id:'test-'+uploads.length,mime:'audio/mp4',durationSec:Number(url.searchParams.get('durationSec'))};
     uploads.push(file);return route.fulfill({json:{file}});
   }
   if(path.startsWith('correction-desk/')&&method==='PUT'){
     outcome=req.postDataJSON();return route.fulfill({json:{review:{status:outcome.status}}});
   }
   if(path==='assignments/roster-fixture/roster'){
     assert.equal(url.searchParams.get('view'),'overview');
     return route.fulfill({json:{assignment:header,classes:header.classIds.map((id,i)=>({id,name:'教学班 '+(i+1)})),rows:people.map(([id,name,cls])=>({id,name,extended:id==='c',classIds:['bookself-class:'+cls],submissionId:'s-'+id,state:'submitted',status:id==='a'&&published?'published':'needs_review',needsReview:!(id==='a'&&published),scoreReady:true,grade:id==='a'&&published?{total:value,maxPoints:5}:null}))}});
   }
   if(path==='assignments/roster-fixture'){
     return route.fulfill({json:{assignment:{...header,rubric,questionFiles:[]}}});
   }
   const m=/^submissions\/(s-[abc])(?:\/(.+))?$/.exec(path);
   if(!m)return route.continue();
   const [,id,action]=m;
   if(!action){detail.push(id);return route.fulfill({json:{submission:{id,studentId:id,studentName:people.find(row=>'s-'+row[0]===id)[1],assignmentId:header.id,assignment:header,jobId:'job',files:[],status:published&&id==='s-a'?'published':'needs_review',suggestedGrade:score,publishedGrade:published&&id==='s-a'?{...score,total:value,questions:[{id:'q1',score:value}]}:null,rubricSnapshot:rubric},queue:people.map(([id])=>({id:'s-'+id})),initialFeedback:{submissionId:id,question:'q1',data:{...markData,documents:{...markData.documents,question:{...markData.documents.question,files:id==='s-a'?[questionImage]:[]}}}}}});}
   const body=req.postDataJSON();
   if(action==='frq-reference/q1')return route.fulfill({json:{files:[]}});
   if(action==='frq-feedback/q1'){
     if(method==='PUT'){markData={...markData,marks:body.pins,revision:markData.revision+1,unpublished:true};}
     return route.fulfill({json:markData});
   }
   if(action==='review-draft')return route.fulfill({json:{draft:{revision:body.revision+1}}});
   if(action==='publish'||action==='publish-feedback'){
     posts.push({id,body,action});
     if(failPublish){failPublish=false;return route.fulfill({status:409,json:{error:'模拟发布冲突'}});}
     if(action==='publish')value=body.questions[0].score;
     published=true;markData.unpublished=false;
     return route.fulfill({json:{ok:true}});
   }
   throw Error(path);
 });
 await page.goto(root+'/teacher/#'+roster);
 const first=page.locator('[data-student="a"] a');
 await first.waitFor();
 assert.equal(await page.locator('.student-submission-row').count(),2);
 const checkDeadlines=async()=>{
   const controls=page.locator('.student-submission-row > [data-extend-for]');
   assert.deepEqual(await controls.allTextContents(),['延期','已延期']);
   const positions=await controls.evaluateAll(buttons=>buttons.map(b=>{
     const r=b.getBoundingClientRect(),row=b.parentElement;
     const gap=r.left-row.querySelector('.roster-action').getBoundingClientRect().right;
     return {x:r.x,w:r.width,h:r.height,gap,overflow:row.scrollWidth-row.clientWidth};
   }));
   assert.equal(positions[0].x,positions[1].x);
   assert.equal(positions[0].w,positions[1].w);
   assert(positions.every(p=>p.gap>=7.9&&p.overflow<=1&&p.h>=(width===390?44:36)));
 };
 await checkDeadlines();
 await first.click();
 await page.locator('.rv-publish').waitFor({state:'attached'});
 const question=page.locator('[data-document-source="question"]');
 await question.locator('.rv-stage img').waitFor();
 assert.equal(await question.getByText(rubric[0].prompt).count(),0);
 assert.match(page.url(),/roster\/roster-fixture\/submitted/);
 await page.locator('[data-student=next]').click();
 await page.waitForFunction(()=>location.hash.startsWith('#work/review/s-c/'));
 const prompt=question.getByText(rubric[0].prompt,{exact:true});
 await prompt.waitFor();
 assert.equal(await question.getByText('本题没有原题图片').count(),0);
 await question.locator('[data-fi-view=reference]').click();
 assert(!await prompt.isVisible());
 await question.locator('[data-fi-view=question]').click();
 await prompt.waitFor();
 await page.locator('[data-student=prev]').click();
 await page.waitForFunction(()=>location.hash.startsWith('#work/review/s-a/'));
 await page.reload();
 await page.getByRole('button',{name:'返回作答名单'}).waitFor();
 await page.locator('.tv-open').click();await record();
 await page.locator('.tv-dialog select').selectOption('');await record();await shot('voice');
 await page.locator('.tv-dialog > footer > button').click();
 await page.reload();await page.locator('.tv-open').waitFor();
 assert.match(await page.locator('.tv-open').innerText(),/2/);
 await page.locator('[data-mode=good]').click();
 await page.locator('[aria-label="学生文字作答"]').press('Enter');
 await page.getByLabel('本处评语').fill('需求曲线判断正确。');
 const input=page.getByRole('spinbutton',{name:'第 1 题得分'});
 if(width===390)await page.locator('.rv-expand').click();
 await input.fill('4');
 const submit=page.locator('.rv-mobile-release:visible,.rv-publish:visible').first();
 await submit.click();
 await page.getByText('模拟发布冲突').waitFor();
 assert.match(page.url(),/review\/s-a/);
 const last=calls.length,t=Date.now();
 await submit.click();
 await first.waitFor();
 const elapsed=Date.now()-t;
 assert.equal(new URL(page.url()).hash,'#'+roster);
 await checkDeadlines();
 assert.equal(await page.locator('#roster-class').inputValue(),'bookself-class:c2');
 assert.equal(await page.locator('[data-student="a"] .roster-score').textContent(),'4 / 5');
 assert.equal(posts.at(-1).id,'s-a');assert.equal(posts.at(-1).body.feedbackDrafts[0].revision,markData.revision);
 assert.equal(markData.marks[0].comment,'需求曲线判断正确。');
 assert.deepEqual(posts.at(-1).body.voiceFeedback.items.map(v=>[v.questionId,v.clips[0].fileId]),[['q1','test-0'],['','test-1']]);
 assert.equal(calls.slice(last).filter(p=>p.endsWith('/roster')).length,1);
 assert(!calls.slice(last).includes('assignments/roster-fixture'));
 await first.click();
 await page.getByRole('combobox',{name:'本题批注'}).selectOption(markData.marks[0].id);
 await page.getByLabel('本处评语').fill('补充反馈。');
 await page.locator('.rv-mobile-release:visible,.rv-publish:visible').first().click();
 await first.waitFor();
 assert.equal(posts.at(-1).action,'publish-feedback');
 assert.equal(markData.marks[0].comment,'补充反馈。');
 await first.click();
 await page.getByRole('button',{name:'返回作答名单'}).click();
 await first.waitFor();
 assert.equal(new URL(page.url()).hash,'#'+roster);
 assert(!detail.includes('s-b'));
 await page.locator('[data-detail="paper"]').click();
 await page.waitForFunction(()=>document.querySelector('#assignment-paper')?.textContent.includes('解释需求变化'));
 await page.goto(root+'/teacher/#corrections');
 await page.locator('.cd-row').first().waitFor({state:'attached'});
 if(!await page.locator('.cd-decisions .tv-open').isVisible()&&await page.locator('.cd-row').first().isVisible())await page.locator('.cd-row').first().click();
 await page.locator('.cd-decisions .tv-open').click();await record();
 await page.locator('.tv-dialog > footer > button').click();await shot('correction');
 await Promise.all([page.waitForResponse(r=>r.request().method()==='PUT'&&r.url().includes('correction-desk/')),page.locator('.cd-primary[value=passed]').click()]);
 assert.equal(outcome.teacherAudio[0].fileId,'test-2');
 assert.equal(calls.filter(path=>path.endsWith('/transcribe')).length,0);
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({width,elapsed,detail,publish:posts.map(p=>p.id),rosterRequests:1,fullAssignmentOnReturn:0}));
 await page.close();
}
}finally{await browser.close();}
