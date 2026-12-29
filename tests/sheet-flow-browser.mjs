import {PDFDocument,rgb} from 'pdf-lib';
import {H} from '../teacher/scan-geometry.js';
import {fixture} from './fixtures/scan-bank.mjs';
import {fixtureBank} from './fixtures/bank-route.mjs';
import {sample,unit} from './fixtures/print-bank.mjs';

import {teacher} from './fixtures/print-bank.mjs';
import assert from 'node:assert/strict';

const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18859),out=process.env.PRINT_OUTPUT;
for(const engine of ['chromium','webkit']){
 if(process.env.ONLY&&engine!==process.env.ONLY)continue;
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
 for(const [width,height] of [[1440,900],[834,1194],[390,844]]){
  if(process.env.SIZE&&width!==Number(process.env.SIZE))continue;
  const mobile=width!==1440;
  const p=await b.newPage({viewport:{width,height},screen:{width,height},hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'});
  const f=await fixture(),{send,original}=f;
  p.setDefaultTimeout(13000);
  const errors=[],times=[];
  const $=s=>p.locator(s),ui=s=>$('#sheet-review .sr-root '+s);
  const shot=async t=>{if(out)await p.screenshot({path:out+'/'+engine+width+t+'.png'});};
  const ready=async()=>ui('.sr-body:not([inert])').waitFor({state:'attached'});
  const check=async()=>{
    await p.waitForTimeout(150);
    const problems=await ui('.sr-body').evaluate((root,m)=>{
      const issues=[];
      if(root.scrollWidth>root.clientWidth+2)issues.push('overflow');
      for(const el of root.querySelectorAll('button,select,.sg-fields input,.sg-stage canvas,.sr-preview canvas,.sr-tools,.sr-check')){
        const r=el.getBoundingClientRect();
        if(!r.width)continue;
        if(r.x<0||r.right>innerWidth+1||el.matches('button,select,input')&&m&&r.height<43.9||
          el.matches('button,.sr-check,.sr-tools')&&el.scrollWidth>el.clientWidth+1)issues.push([el.outerHTML.slice(0,60),r.width,r.height,el.scrollWidth]);
      }
      return issues;
    },mobile);
    assert.deepEqual(problems,[]);
  };
  const file=async(button,name,mimeType,buffer)=>{
    const t=Date.now();
    const [fc]=await Promise.all([p.waitForEvent('filechooser'),ui(button).click()]);
    await fc.setFiles({name,mimeType,buffer});await ready();times.push(Date.now()-t);
  };
  p.on('pageerror',e=>errors.push(e.message+' '+e.stack?.slice(0,240)));
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()]);});
  try{
    await fixtureBank(p,[unit],sample);
    await p.route('**/api/homework/files/image-*',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="100" height="20"></svg>'}));
    await p.route('**/assets/pdfjs/**',r=>{
      const file=new URL(r.request().url()).pathname.slice(1);
      return r.fulfill({path:file,contentType:file.endsWith('.mjs')?'text/javascript':'application/octet-stream'});
    });
    await p.route('**/api/homework/library/assembled-papers',r=>r.fulfill({json:{papers:[]}}));
    let published=0;
    await p.route('**/api/homework/sheet-scans**',async r=>{
      const req=r.request(),url=new URL(req.url()),path=url.pathname.split('/sheet-scans')[1].replace(/^\//,'');
      const data=req.headers()['content-type']==='image/jpeg'?req.postDataBuffer():req.postDataJSON()||{};
      try{
        const result=await send(path,req.method(),data,teacher,req.headers());
        if(path.endsWith('/grades/publish')){
          published++;
          // Simulate losing only the response after the server committed.
          if(width===390)return r.abort('failed');
        }
        if(result?.layouts)result.layouts[0].title='收卷验收 · 逐点复核 · 第三次练习含选择题和计算题';
        await r.fulfill(Buffer.isBuffer(result)?{body:result,contentType:path.endsWith('copies')?'application/pdf':'image/jpeg'}:{json:result});
      }catch(e){console.log('api error',e.message);await r.fulfill({status:e.status||500,json:{error:e.message}});}
    });

    await p.route('**/api/homework/companion**',r=>r.fulfill({json:{profile:{student:false},messages:[],mode:'learning',scopes:[]}}));
    const key=await f.create({flow:true});
    const pdf=await PDFDocument.load(await send(key+'/copies','POST',{ids:['s0','s1']}));
    for(const r of f.map.pages[0].regions)for(const mark of r.bubbles){
      if((r.number===1?'B':'AC').includes(mark.label))pdf.getPage(0).drawCircle({x:mark.center[0],y:H-mark.center[1],size:7,color:rgb(.1,.1,.1)});
    }
    for(const n of [1,2])pdf.getPage(n).drawText('Answer with enough visible ink',{x:88,y:650,size:16});
    const buffer=Buffer.from(await pdf.save());
    await p.goto(base+'/teacher/#work/assignments');
    await $('[data-scans]:visible').click();
    await ui('[name=group]').waitFor();await check();
    await file('[data-quick-upload]','mock.pdf','application/pdf',buffer);
    const btn=s=>ui('[data-pf="'+s+'"]');
    await btn('review').waitFor();await check();await shot('roster');
    assert.equal(await ui('[data-send]').count(),0);
    assert.match(await ui('.pf-main').innerText(),/空白/);
    await btn('review').click();
    for(const n of [2,4]){
      await btn('score').waitFor();await check();await shot('grade'+n);
      assert.match(await ui('.pf-head').innerText(),new RegExp('第 '+n+' 题'));
      await btn('zoom').click();await check();await btn('zoom').click();
      if(n===2){
        await ui('[data-point]').first().fill('1');
        await ui('[data-feedback]').fill('核对草稿');
        await btn('item:3').click();await btn('item:2').click();await btn('score').waitFor();
        assert.equal(await ui('[data-point]').first().inputValue(),'1');
        assert.equal(await ui('[data-feedback]').inputValue(),'核对草稿');
      }
      for(const point of await ui('[data-point]').all())await point.fill('0');
      await btn('score').click();
      await p.waitForFunction(n=>!document.querySelector('.pf[aria-busy=true]')&&!document.querySelector('.pf-head').innerText.includes('第 '+n+' 题'),n);
    }
    await btn('confirm').waitFor();
    assert.equal(await ui('[data-send]').count(),1);
    await btn('person:1').click();await ui('[data-feedback]').fill('再次修改');
    await btn('reload').click();await btn('review').waitFor();
    assert.equal(await ui('[data-send]').count(),0);
    await btn('review').click();await btn('discard').click();
    await ui('[data-feedback]').waitFor();
    await p.waitForFunction(()=>!document.querySelector('.pf[aria-busy=true]'));
    assert.equal(await ui('[data-feedback]').inputValue(),'');
    await btn('reload').click();await btn('confirm').waitFor();
    await ui('[data-send]').uncheck();assert(await btn('confirm').isDisabled());
    await ui('[data-send]').check();await btn('confirm').click();
    await btn('issue').waitFor();await check();await shot('preview');
    assert(!(await send(key)).batch.assignmentId);
    assert.match(await ui('.pf-main').textContent(),/未匹配到答卷/);
    await btn('issue').evaluate(el=>{el.click();el.click()});
    await ui('[data-pf-status]').filter({hasText:width===390?'已重新读取并核实':'已核实'}).waitFor();
    assert.equal(published,1);
    assert.equal((await send(key+'/grades')).list.filter(r=>r.publishedAt).length,1);
    await ui('[data-close]').click();await $('#sheet-review').waitFor({state:'detached'});
    await $('#mike-companion[data-ready]').waitFor({state:'attached'});
    if(width===390){await $('#teacher-name').tap();await $('.tw-account [data-open-teacher-mike]').tap();}
    else await $('#mike-companion .mike-launcher').first().click();
    const chat=s=>$('#mike-companion '+s);
    await chat('form textarea').first().fill('帮我收卷并批阅，空白卷先放着');
    await chat('form [type=submit]').click();
    await chat('[data-pf=upload]').waitFor();
    await chat('[data-pdf]').setInputFiles({name:'class.pdf',mimeType:'application/pdf',buffer:original});
    await chat('[data-assign]').selectOption('a');await chat('[data-pf=assign]').click();
    await chat('[data-pf=identities]').click();
    await chat('[data-thumb] canvas').last().waitFor();await shot('mike');
    assert(await chat('.pf').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    for(const sel of await chat('[data-identity] select').all())await sel.selectOption('s2');
    for(const sel of await chat('[data-identity] select').all())assert((await sel.boundingBox()).height>=44);
    await chat('[data-action=close]').first().click();
    await p.waitForFunction(()=>!document.querySelector('#mike-companion').hasAttribute('data-chat-open'));
    if(width===390){await $('#teacher-name').tap();await $('.tw-account [data-open-teacher-mike]').tap();}
    else await $('#mike-companion .mike-launcher').first().click();
    await chat('form [type=submit]:enabled').waitFor();
    await chat('[data-pf=match]').waitFor();
    assert(!await chat('form textarea').first().evaluate(el=>el===el.getRootNode().activeElement));
    for(const sel of await chat('[data-identity] select').all())assert.equal(await sel.inputValue(),'s2');
    await chat('[data-pf=match]').click();await chat('.pf-row').waitFor();
    assert.match(await chat('.pf-main').innerText(),/空白/);
    assert.equal(await chat('[data-send]').count(),0);
    f.classes.push({id:'bookself-class:other',name:'另一班'});
    const mixed=[];
    for(const [classId,id] of [['a','s0'],['other','s3']]){
      const fresh=await f.create({classId,flow:true});
      const doc=await PDFDocument.load(await send(fresh+'/copies','POST',{ids:[id]}));
      for(const n of [1,2])doc.getPage(n).drawText('Independent working',{x:80,y:658,size:18});
      mixed.push({name:classId+'.pdf',mimeType:'application/pdf',buffer:Buffer.from(await doc.save())});
    }
    await chat('[data-pf=exit]').click();await chat('[data-pf=upload]').waitFor();
    await chat('[data-pdf]').setInputFiles(mixed);
    await chat('.pf-file').first().click();await chat('[data-pf=across]').click();
    const say=async text=>{
      await chat('form textarea').first().fill(text);await chat('form [type=submit]').click();
    };
    for(const label of ['测试班','另一班']){
      await chat('[data-pf="choice:B"]').waitFor();
      assert((await chat('.pf-main').innerText()).includes(label));
      await say('选B');
      await p.waitForFunction(label=>{
        const root=document.querySelector('#mike-companion').shadowRoot;
        return !root.querySelector('.pf[aria-busy=true]')&&(!root.querySelector('.pf-main').innerText.includes(label)||
          !root.querySelector('[data-pf="choice:B"]'));
      },label);
    }
    await chat('[data-point]').first().waitFor();await say('第2题给1分');
    assert.equal(await chat('[data-point]').first().inputValue(),'1');
    await say('保存并继续');
    await chat('.pf-line').filter({hasText:'另一班'}).first().waitFor();
    await chat('[data-pf=score]').waitFor();await shot('cross');
    await say('选B吗？');
    await chat('[data-pf-status]').filter({hasText:'未执行'}).waitFor();
    await say('不要发布成绩');
    await say('确认发布');
    await chat('[data-pf-status]').filter({hasText:'预览'}).waitFor();
    assert.equal(published,1);
    await say('发布成绩');
    assert.equal(await chat('[data-pf=issue]').count(),0);
    await chat('[data-pf=reload]').click();await chat('[data-pf=manual]').click();
    await ui('[data-resume]').waitFor();await ui('[data-resume]').click();
    await btn('review').waitFor();
    assert.deepEqual(errors,[]);
    console.log('OK',engine,width,times);
  }catch(e){
    console.log(engine,width,errors.slice(0,4),times,(await $('.sr-root,.pf').first().innerText({timeout:500}).catch(()=>'-')).slice(0,360));
    await shot('error');throw e;
  }finally{await p.close();}
 }
 }finally{await b.close();}
}
