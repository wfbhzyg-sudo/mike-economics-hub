// Run with scripts/ui-preview/server.mjs. Use synthetic answer pages and real PDF.js.
import assert from 'node:assert/strict';
import {PDFDocument,rgb} from 'pdf-lib';
import {fileURLToPath} from 'node:url';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.env.PREVIEW_PORT||18836);
const pdf=await PDFDocument.create();
for(let i=1;i<=12;i++){
 const page=pdf.addPage([400,i===3?400:600]);
 page.drawRectangle({x:0,y:0,width:400,height:600,color:rgb(i/12,.3,.5)});
}
const bytes=Buffer.from(await pdf.save());
const file={mime:'application/pdf',id:'ref-pdf',pages:12,size:bytes.length};
const pics=['ref-a','ref-b','ref-c'].map(id=>({id,mime:'image/svg+xml',size:250}));
const variants=[
 {scope:'question',files:pics},
 {scope:'question',files:[file],selected:[3,1]},
 {scope:'paper',files:[file]}
];
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of [[1366,768],[820,1180],[390,844]]){
   for(const ref of variants){
    const p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000});
    p.setDefaultTimeout(10000);
    const errors=[],reads=[];
    let failOnce=width===820&&ref.files===pics;
    p.on('pageerror',e=>errors.push(e.message));
    // The preview server does not serve the PDF worker.
    await p.route('**/assets/pdfjs/*.mjs*',r=>{
      const name=new URL(r.request().url()).pathname.split('/').pop();
      assert(['pdf.mjs','pdf.worker.mjs'].includes(name));
      return r.fulfill({contentType:'text/javascript',path:fileURLToPath(new URL('../assets/pdfjs/'+name,import.meta.url))});
    });
    const target=origin+'/teacher/#work/review/a/item-q1';
    await p.route('**/api/homework/**',async r=>{
      const path=new URL(r.request().url()).pathname.slice(14);
      if(path.startsWith('files/ref-')){
        reads.push(path);
        if(path==='files/ref-b'&&failOnce){failOnce=false;return r.abort();}
        if(path==='files/ref-pdf')return r.fulfill({contentType:file.mime,body:bytes});
        if(path==='files/ref-a')await new Promise(done=>setTimeout(done,90));
        return r.fulfill({contentType:'image/svg+xml',body:`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><text x="15" y="20">${path}</text></svg>`});
      }
      if(path.startsWith('submissions/a/frq-reference/'))return r.fulfill({json:ref});
      if(path==='submissions/a'){
        const row={id:'q1',type:'short',prompt:'Example',maxPoints:4};
        const data={version:'v',question:'q1',marks:[],revision:0,documents:{question:{text:'Example',files:[]},answer:{text:'Practice',files:[]}}};
        return r.fulfill({json:{queue:[{id:'a'}],submission:{id:'a',version:1,assignmentId:'paper',status:'needs_review',jobId:'job',studentName:'Sample',
          rubricSnapshot:[row],assignment:{id:'paper',version:1,title:'Practice',format:'mixed'},files:[]},
          initialFeedback:{submissionId:'a',question:'q1',data}}});
      }
      return r.continue();
    });
    const click=async s=>width<1000?p.locator(s).tap():p.locator(s).click();
    await p.goto(target);
    const guide='.fi-guide',view=guide+' .rv-viewport',tab='[data-fi-view=reference]';
    const fit=async mode=>{
      if(await p.locator(guide+' .rv-fit').isVisible())return click(guide+' .rv-fit');
      await click(guide+' .rv-gallery-more summary');
      await click(guide+' [data-gallery='+mode+']');
    };
    await p.locator(tab).waitFor();
    assert.equal(reads.length,0);
    await click(tab);
    const long=ref.scope==='paper';
    const surface=ref.files===pics?'img':'canvas';
    const items=p.locator(guide+' .rv-slice '+surface);
    await items.first().waitFor();
    if(width===820&&ref.files===pics)await click(guide+' .rv-slice button');
    assert.equal(await p.locator(guide+' [data-page]:visible,'+guide+' [data-gallery=next]:visible,'+guide+' [data-gallery=album]:visible').count(),0);
    if(long){
      assert(await items.count()<12);
      await p.locator(view).evaluate(el=>{el.scrollTop=el.scrollHeight;});
      await p.locator(guide+' canvas[aria-label*="第 12 页"]').waitFor();
      assert(await items.count()<12);
      assert.equal(await p.locator(guide+' canvas[aria-label*="第 1 页"]').count(),0);
    }else{
      await fit('page');
      await items.nth(ref.selected?1:2).waitFor();
      if(ref.selected){
        assert.deepEqual(await items.evaluateAll(arr=>arr.map(c=>c.getAttribute('aria-label'))),['参考答案 PDF，第 3 页','参考答案 PDF，第 1 页']);
        const pixel=await items.evaluateAll(arr=>arr.map(c=>c.getContext('2d').getImageData(1,1,1,1).data[0]));
        assert(Math.abs(pixel[0]-64)<2&&Math.abs(pixel[1]-21)<2);
      }else assert.deepEqual(await items.evaluateAll(arr=>arr.map(i=>i.src.split('/').pop())),pics.map(f=>f.id));
      const rects=await items.evaluateAll(arr=>arr.map(i=>i.getBoundingClientRect().toJSON()));
      for(let i=1;i<rects.length;i++)assert(Math.abs(rects[i-1].bottom-rects[i].top)<1);
      await fit('width');
      await click(guide+' [data-gallery=plus]');
      const top=await p.locator(view).evaluate(el=>{el.scrollTop=100;return el.scrollTop;});
      await click('[data-fi-view=question]');
      await click(tab);
      assert.equal(await p.locator(view).evaluate(el=>el.scrollTop),top);
      assert.equal(await p.locator(guide+' .rv-zoom').textContent(),'125%');
      await items.first().waitFor();
      await click(guide+' [data-gallery=fullscreen]');
      await p.locator('[data-image-only=true]').waitFor();
      await click(guide+' [data-gallery=fullscreen]');
      await items.first().waitFor();
    }
    assert.equal(reads.length,ref.files.length+(width===820&&ref.files===pics?1:0));
    assert.deepEqual(errors,[]);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    console.log(engine,width,surface,long?'long':'short','PASS',reads.length);
    await p.close();
   }
  }
 }finally{await b.close();}
}
