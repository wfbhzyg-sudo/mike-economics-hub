// Only ui-preview. Simulate recognition results and verify the requests sent by the student UI.
import assert from 'node:assert/strict';
import sharp from 'sharp';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||19777);
const buffer=await sharp(Buffer.from('<svg width="700" height="800" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="white"/><g font-size="36" fill="#1b3951"><text x="30" y="120">1. Price increases</text><text x="30" y="240">B · demand shifts right</text><text x="30" y="520">2. Supply</text><text x="30" y="660">P rises as supply falls.</text></g></svg>')).png().toBuffer();
const photo={name:'订正.png',mimeType:'image/png',buffer};
async function check(browser,width,height,touch){
 const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
 p.setDefaultTimeout(5500);
 const errors=[],returns=[],segments=[{tag:'Q01',box:[0,0,1,.5],suggestedChoice:'B'},{tag:'Q02',box:[0,.5,1,.5]}];
 const items=segments.map(({tag},i)=>({tag,number:i+1,title:'课堂练习',type:i?'written':'choice',letters:['A','B','C','D']}));
 const book={id:'cb-demo',title:'课堂练习',items};
 let fail=false;
 const shot=async name=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+width+'-'+name+'.png'});};
 const at=s=>p.locator(s).first(),press=async s=>{if(touch)await at(s).tap();else await at(s).click();};
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/api/homework/files**',r=>r.request().method()==='POST'?r.fulfill({json:{file:{id:'test-page',mime:photo.mimeType,name:photo.name}}}):r.fulfill({body:buffer,contentType:'image/png'}));
 await p.route('**/api/homework/correction-books**',async r=>{
   const req=r.request(),action=new URL(req.url()).pathname.split('/').pop();
   if(action==='topics')return r.continue();
   if(action==='correction-books'){book.assignmentId=req.postDataJSON().assignmentId;assert(book.assignmentId);}
   if(action==='return')returns.push(req.postDataJSON());
   if(action==='segments'&&fail)return r.fulfill({status:503,json:{error:'暂时无法识别'}});
   return r.fulfill({json:{book,segments,pages:[{mode:'manual',page:1}],receipts:items.map(({tag})=>({tag,status:'passed'}))}});
 });
 const upload=async()=>{
   await press('[data-upload-corrections]');
   await at('[data-assignment]').waitFor();
   if(!await at('[data-assignment]').inputValue()){
     assert(await at('[data-upload]').isDisabled());await at('[data-assignment]').selectOption({index:1});
   }
   await shot('select');
   await at('[data-upload]').setInputFiles(photo);
   await at('[data-map]').waitFor();
   assert(await at('dialog[open]').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
 };
 try{
   await p.goto(origin+'/homework/#mistakes');
   await at('[data-upload-corrections]').waitFor();
   await p.waitForTimeout(260);
   assert(await at('[data-upload-corrections]').evaluate(e=>e.getBoundingClientRect().right<=innerWidth&&document.documentElement.scrollWidth<=innerWidth));
   await shot('mistakes');await upload();
   const answer='[data-pick-answer="Q01"]';
   assert(await at(answer+'[value=B]').isChecked());
   await p.waitForTimeout(210);await shot('map');
   assert.equal(returns.length,0);
   await at('[data-map="0"]').selectOption('');
   await at('[data-map="0"]').selectOption('Q01');
   assert.equal(await p.locator(answer+':checked').count(),0);
   assert(await at('[data-submit]').isDisabled());
   await press(answer+'[value=C]');
   await press('[data-submit]');
   await at('[data-receipt-tag]').waitFor();
   assert.deepEqual(returns,segments.map(({tag,box},i)=>({tag,choice:i?'':'C',parts:[{fileId:'test-page',page:1,box}]})));
   await press('.cb-dialog [data-close]');
   await p.waitForTimeout(180);
   assert(await at('[data-upload-corrections]').evaluate(e=>e===document.activeElement));
   fail=true;await upload();
   assert(await at('[data-submit]').isDisabled());
   await at('[data-map]').selectOption('Q02');await press('[data-crop]');
   await press('[data-save]');await press('[data-split]');
   assert.equal(await p.locator('[data-map]').count(),2);
   await press('.cb-dialog [data-close]');
   await at('.ui-decision [value=cancel]').waitFor();
   assert.equal(await p.locator('dialog:modal').count(),1);
   assert.equal(await at('.cb-dialog .cb-body').isVisible(),false);
   await press('.ui-decision [value=cancel]');
   assert.equal(await p.locator('[data-map]:visible').count(),2);
   assert.equal(await at('[data-map]').inputValue(),'Q02');
   assert.equal(returns.length,2);
   assert.deepEqual(errors,[]);
   console.log('PASS',width);
 }catch(e){await shot('error');console.error(width,errors);throw e;}finally{await p.close();}
}
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{for(const [w,h] of engine==='webkit'?[[390,844],[834,1194],[1194,834],[320,568],[844,390]]:[[1440,900]])await check(b,w,h,engine==='webkit');}
 finally{await b.close();}
}
