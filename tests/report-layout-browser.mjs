// Run against scripts/ui-preview/server.mjs. All report data is synthetic.
import assert from 'node:assert/strict';
import {renderSample} from './fixtures/report-layout.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const pages=await Promise.all([renderSample(),renderSample({subjects:4})]);
const teacher=await renderSample({readOnly:false});

function layout(){
  const issues=[],box=el=>el.getBoundingClientRect(),all=s=>[...document.querySelectorAll(s)];
  if(document.documentElement.scrollWidth>innerWidth+1)issues.push('document scroll');
  if(/undefined|NaN/.test(document.body.innerText))issues.push('bad fixture');
  if(!document.querySelector('.foot')||!document.querySelector('#tasks .proof'))issues.push('missing footer or tasks');
  for(const el of all('main :is(section,article,.rr-unit,.rr-card,td,.badge,button,.metrics>div,.rate-label,.rr-key,.rr-weak strong,.foot)')){
    if(!el.clientWidth||el.closest('thead'))continue;
    if(el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2)
      issues.push([el.className||el.tagName,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight]);
  }
  for(const unit of all('.rr-unit>div')){
    const widths=[...unit.children].map(b=>b.offsetWidth);
    if(Math.max(...widths)-Math.min(...widths)>1)issues.push('unequal topics');
  }
  const runs=all('.mock-line').map(l=>l.querySelectorAll('.run-point').length);
  if(runs.join()!=='4,3')issues.push('unbalanced attempts');
  const labels=all('.trend text');
  for(let i=0;i<labels.length;i++){
    const a=box(labels[i]),svg=box(labels[i].ownerSVGElement);
    if(a.left<svg.left-1||a.right>svg.right+1||a.top<svg.top-1||a.bottom>svg.bottom+1)issues.push(['outside chart',labels[i].textContent]);
    for(const other of labels.slice(i+1)){
      const b=box(other);
      const dx=Math.min(a.right,b.right)-Math.max(a.left,b.left);
      const dy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
      if(dx>1&&dy>1)issues.push(['label overlap',labels[i].textContent,other.textContent,dx,dy]);
    }
  }
  const peer=all('.run-point time,.run-point .rate-label,.rr-axis span');
  for(const el of peer){
    const rect=box(el),parent=box(el.closest('.mock-line,.rr-axis'));
    if(rect.x<parent.left-1||rect.right>parent.right+1||rect.top<parent.top-1||rect.bottom>parent.bottom+1)issues.push(['outside axis',el.className,el.textContent]);
  }
  if(all('.badge').length===4&&innerWidth>=744&&innerWidth<980){
    const tops=all('.badge').map(b=>b.offsetTop);
    if(tops[0]!==tops[1]||tops[2]!==tops[3]||tops[1]===tops[2])issues.push('uneven badges');
  }
  return issues;
}

for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    for(const [width,height] of [[320,568],[390,844],[834,1194],[1024,768],[1366,768]]){
      const touch=width<1100;
      const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      p.setDefaultTimeout(7000);
      await p.route('**/api/**',async r=>{
        const path=new URL(r.request().url()).pathname;
        if(path.endsWith('/homeroom-view'))return r.fulfill({json:{
          room:'模拟班',students:[{id:'s',name:'示例同学'}],periods:[['term','本学期']],html:pages[width===834?1:0]
        }});
        if(path.endsWith('/me'))return r.fulfill({json:{csrf:'mock-token'}});
        if(path.endsWith('/test-report'))return r.request().method()==='GET'?
          r.fulfill({contentType:'text/html; charset=utf-8',body:teacher}):r.fulfill({json:{revision:0}});
        return r.abort();
      });
      await p.goto(base+'/assets/homeroom/index.html#sample');
      await p.selectOption('#student','s');await p.click('#viewer button');
      await p.locator('#exports summary').waitFor();
      const frame=p.frames().find(f=>f.url()==='about:srcdoc');
      assert.deepEqual(await frame.evaluate(layout),[],engine+width+' reader');
      assert(await p.evaluate(()=>{
        const f=document.getElementById('report');
        return f.clientHeight>=f.contentDocument.querySelector('main').offsetHeight;
      }));
      await p.emulateMedia({media:'print'});
      await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
      assert(await p.evaluate(()=>{
        const host=document.getElementById('print-report');
        return host?.offsetHeight>500&&!document.getElementById('viewer').offsetHeight;
      }));
      await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      await p.emulateMedia({media:'screen'});
      assert.equal(await p.locator('#print-report').count(),0);
      await p.goto(base+'/api/homework/test-report');
      await p.waitForSelector('[data-report-topic]');
      assert.deepEqual(await p.evaluate(layout),[],engine+width+' teacher');
      await p.locator('.rr-cell').first().click();await p.waitForSelector('dialog[open]');
      await p.keyboard.press('Escape');
      await p.locator('#tasks button.proof').first().click();await p.waitForSelector('#proof-dialog[open]');
      await p.click('#proof-dialog #close');
      await p.click('#edit-opening');await p.waitForSelector('#opening-dialog[open]');
      await p.click('#close-opening');
      assert.deepEqual(errors,[]);
      console.log('PASS',engine,width);
      await p.close();
    }
  }finally{await browser.close()}
}
