// Run with scripts/ui-preview/server.mjs. Synthetic data, real bank queries and PDF handler.
import {fixture} from './fixtures/scan-bank.mjs';
import {rememberLayout} from '../homework-server/sheet-scans.mjs';
import {openPDF} from '../homework-server/pdf-pages.mjs';
import {teacher} from './fixtures/print-bank.mjs';
import {fixtureBank} from './fixtures/bank-route.mjs';
import {unit,sample,printFixture} from './fixtures/print-bank.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18857);
const out=process.env.PRINT_OUTPUT;
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
 for(const [mode,width,height] of [['desktop',1440,900],['tablet',834,1194],['phone',390,844]]){
  const mobile=mode!=='desktop',p=await b.newPage({viewport:{width,height},screen:{width,height},hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'});
  const $=s=>p.locator(s),kit=s=>$('.pk-shell '+s),pb=s=>$('.paper-builder '+s);
  p.setDefaultTimeout(8000);
  const errors=[],requests=[];
  p.on('pageerror',e=>errors.push(e.message+' '+e.stack?.slice(0,400)));
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()]);});
  const shot=async tag=>{if(out)await p.screenshot({path:out+'/'+engine+width+tag+'.png'});};
  const check=async selector=>{
    await p.waitForTimeout(150);
    const bad=await $(selector).evaluate((root,mobile)=>{
      const issues=[];
      if(root.scrollWidth>root.clientWidth+1||root.getBoundingClientRect().right>innerWidth+1)issues.push('dialog');
      for(const el of root.querySelectorAll('button,select,input:not([type=checkbox]),summary,.pk-check')){
        const r=el.getBoundingClientRect();
        if(!r.width)continue;
        if(r.x<0||r.right>innerWidth+1||(mobile&&r.height<43.9)||(el.tagName==='BUTTON'&&el.scrollWidth>el.clientWidth+1))issues.push([el.outerHTML.slice(0,70),r.x,r.width,r.height]);
      }
      return issues;
    },mobile);
    assert.deepEqual(bad,[]);
  };
  const download=async(btn,name)=>{
    const [file]=await Promise.all([p.waitForEvent('download'),btn.click()]);
    const bytes=await fs.readFile(await file.path());
    assert.equal(bytes.subarray(0,2).toString(),name.endsWith('.zip')?'PK':'%P');
    if(out)await file.saveAs(out+'/'+engine+width+name);
    return bytes.length;
  };
  try{
    await p.route('**/api/homework/files/image-*',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="100" height="20"></svg>'}));
    await fixtureBank(p,[unit],sample);
    await p.route('**/assets/pdfjs/**',async r=>{
      const file=new URL(r.request().url()).pathname.slice(1);
      await r.fulfill({path:file,contentType:file.endsWith('.mjs')?'text/javascript':'application/octet-stream'});
    });
    const f=await fixture();
    await p.route('**/api/homework/sheet-scans**',async route=>{
      const r=route.request(),path=new URL(r.url()).pathname.split('/sheet-scans')[1].replace(/^\//,'');
      const result=await f.send(path,r.method(),r.postDataJSON()||{});
      await route.fulfill(Buffer.isBuffer(result)?{body:result,contentType:'application/pdf'}:{json:result});
    });
    await p.route('**/api/homework/library/print-pdf',async r=>{
      const body=r.request().postDataJSON();requests.push(body);
      let spec;
      const bytes=await printFixture(body,{inspect:({paper})=>spec=paper.print});
      if(body.print.format==='sheets'){
        const pdf=await openPDF(bytes);
        const map=JSON.parse(new TextDecoder().decode((await pdf.getAttachments())['response-map.json'].content));
        await pdf.destroy();await rememberLayout(f.db,teacher,spec,map);
      }
      await r.fulfill({body:bytes,contentType:'application/pdf'});
    });
    await p.goto(base+'/');
    await p.evaluate(m=>localStorage.setItem('mike-ui-device-mode',m),mode);
    await p.goto(base+'/teacher/#bank');
    await $('#bank-build').click();
    await pb('[name=kind]').selectOption('mixed');
    await pb('[name=total]').fill('10');await pb('[name=frq]').fill('3');
    await pb('[data-whole]').first().check();
    await pb('[data-config] [type=submit]').click();await pb('[data-print]').waitFor();
    await pb('[data-swap]').first().click();await pb('[data-print]').click();
    await kit('details:not([data-print-class]) summary').click();
    await kit('[data-template]').first().selectOption('combined');
    await kit('[data-template]').nth(1).selectOption('calculate');
    await kit('[data-size]').last().selectOption('double');
    await kit('[name=minutes]').fill('35');
    await kit('[name=cover]').selectOption('formal');
    await shot('settings');await check('.pk-shell');
    assert.equal(requests.length,0);
    const start=Date.now();
    await kit('[data-preview]').click();await kit('canvas:visible').waitFor();
    const ms=Date.now()-start;
    await shot('preview');await check('.pk-shell');
    await kit('[data-next]').click();await kit('[data-prev]').click();
    const pages=await kit('[data-page] option').count();
    assert(pages>=6&&pages%2===0);
    await kit('[data-page]').selectOption('5');
    if(mobile){
      await p.setViewportSize({width:height,height:width});
      await shot('rotated');await check('.pk-shell');
      assert.equal(await kit('[data-page]').inputValue(),'5');
      await p.setViewportSize({width,height});await check('.pk-shell');
    }
    const size=await download(kit('[data-download]'),'student.pdf');
    assert.equal(requests.length,1);assert.equal(requests[0].print.minutes,35);
    if(width===390)await kit('[data-preview]').click();
    if(!mobile)await download(kit('[data-zip]'),'bundle.zip');
    await kit('[name=duplex]').uncheck();
    await kit('[name=format]').selectOption('sheets');
    await download(kit('[data-download]'),'sheets.pdf');
    assert.equal(requests.at(-1).print.duplex,false);
    await kit('[data-print-class] summary').click();
    await kit('[data-print-group]').selectOption('a');
    await check('.pk-shell');
    await download(kit('[data-roster]'),'roster.pdf');
    const batch=(await f.send()).batches.find(b=>b.flow);
    assert(batch&&batch.classId==='a'&&batch.total===0);
    await kit('[data-close]').click();
    await pb('[data-use]').click();await $('[data-bank-pdf]').waitFor();
    const modal=async selector=>{
      assert.equal(await $('dialog:modal').count(),1);
      assert(await $(selector+':modal').isVisible(),selector);
    };
    await modal('.bank-publish-dialog');
    const title=$('.bank-publish-dialog [name=title]');
    await title.fill('保留刚才的标题');
    await $('[data-bank-pdf]').click();
    await $('.pk-shell').waitFor();await modal('.pk-dialog');
    await kit('[name=format]').selectOption('teacher');
    await download(kit('[data-download]'),'teacher.pdf');
    assert.deepEqual(requests[0].questionIds,requests.at(-1).questionIds);
    await kit('[data-close]').click();await $('[data-bank-cancel]').waitFor();
    await modal('.bank-publish-dialog');
    assert.equal(await title.inputValue(),'保留刚才的标题');
    await $('[data-bank-cancel]').click();
    await pb('[data-print]').waitFor();await modal('.paper-builder');
    assert.deepEqual(errors,[]);
    console.log(engine,width,pages,ms,size,requests.length);
  }catch(e){
    await shot('error');
    console.log(engine,width,errors.slice(0,4),(await $('dialog[open]').last().innerText({timeout:900}).catch(()=>'')).slice(-240));
    throw e;
  }finally{await p.close();}
 }
 }finally{await b.close();}
}
