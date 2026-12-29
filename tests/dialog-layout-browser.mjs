// Only the loopback UI fixture is used. No real posts, uploads or grades.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
  const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    for(const [width,height] of [[390,844],[320,568],[844,390],[834,1194],[1024,768],[1280,650],[1440,900]]){
      const touch=width<=1024;
      const p=await b.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
      const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
      await p.route('**/api/homework/question-discussion/**',route=>route.fulfill({status:204}));
      const at=s=>p.locator(s).first();
      const press=async s=>touch?at(s).tap():at(s).click();
      const check=async (sel,compact=false)=>{
        await at(sel).waitFor();
        const box=await at(sel).evaluate(d=>{
          const r=d.getBoundingClientRect();
          return [r.left,r.top,innerWidth-r.right,innerHeight-r.bottom,d.clientWidth-d.scrollWidth];
        });
        assert(box.every(v=>v>=-1),sel+' '+width+' '+box);
        assert.equal(await p.locator('dialog:modal').count(),1);
        if(compact)assert(box[1]+box[3]>height*.3,sel+' oversized '+box);
      };
      try{
        await p.goto(origin+'/homework/#assignments');
        await at('.v2-toolbar').waitFor();
        await p.evaluate(()=>{
          const scopes=['macro','micro','psychology','chemistry','statistics','biology'].map(course=>({course}));
          window.dispatchEvent(new CustomEvent('mike:student-locked',{detail:{scopes}}));
        });
        await check('dialog.ui-decision[data-mike-locked]');
        const links=p.locator('dialog.ui-decision[data-mike-locked] > form > footer > button:visible');
        assert.equal(await links.count(),7);
        assert(await links.evaluateAll(nodes=>nodes.every(el=>el.offsetWidth>=144 && el.scrollWidth<=el.clientWidth+1)));
        await links.last().scrollIntoViewIfNeeded();
        assert(await links.last().evaluate(el=>{
          const r=el.getBoundingClientRect();
          return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        }));
        await press('dialog.ui-decision[data-mike-locked] [autofocus]');
        await p.evaluate(async()=>{
          const {confirmAction}=await import('/homework/workspace-dialogs.js');
          window.confirmed=confirmAction('确认删除测试记录？',{confirmLabel:'删除记录',destructive:true});
        });
        await check('dialog.ui-decision',true);
        await press('.ui-decision [value=cancel]');
        assert.equal(await p.evaluate(()=>window.confirmed),false);
        await p.evaluate(async()=>{
          const {openDiscussion}=await import('/homework/study-workflow.js');
          const post={id:'p',mine:true,item:'1',up:1,down:0,version:1,revision:1,body:'示例思路',createdAt:Date.now()};
          const api=async (path,options)=>{
            if(options?.method==='POST')throw Error('测试网络错误');
            if(path==='question-blocks')return {items:[{id:'s',alias:'LONG'.repeat(20)}]};
            return {revision:'r',items:[post]};
          };
          openDiscussion({api,user:{id:'fixture'},assignmentId:'demo',item:'1',version:1,
            classes:[{id:'c',name:'AP 微观经济学 '+'SpringTerm'.repeat(10)}]});
        });
        const compose='.study-sheet > form textarea';
        await at(compose).fill('保留草稿');
        await check('dialog.study-sheet');
        await press('[data-blocked]');await check('.blocked-list');
        await p.keyboard.press('Escape');await at(compose).waitFor();
        assert.equal(await at(compose).inputValue(),'保留草稿');
        await press('.study-feed [popovertarget]');
        await press('.study-post-actions [data-edit]');
        await check('.study-edit-dialog');
        await at('.study-edit-dialog textarea').fill('仍可修改');
        await press('.study-edit-dialog [type=submit]');
        await at('.study-edit-dialog [role=status]:has-text("测试网络错误")').waitFor();
        assert.equal(await at('.study-edit-dialog textarea').inputValue(),'仍可修改');
        await press('.study-edit-dialog [data-cancel]');
        assert.equal(await at(compose).inputValue(),'保留草稿');
        await press('.study-sheet [data-close]');
        assert.equal(await p.locator('dialog:modal').count(),0);
        // Narrow group selectors must not wrap into two clipped lines. The
        // full group name remains in the heading after changing selection.
        const groups=['区分生产者与消费者剩余','选择最优产量与售价'].map((title,i)=>({
          i,title,count:1,total:1,topic:'4.2',options:[],members:[{name:'测试同学',rows:[]}]
        }));
        const cls={id:'demo',name:'测试班',version:'demo',total:2,results:[],history:[],unobserved:[],groups};
        await p.route('**/api/homework/coach*',r=>r.fulfill({json:{
          classes:[cls],prefs:{count:3},due:new Date(Date.now()+86400000).toISOString()
        }}));
        await p.goto(origin+'/teacher/#guide');
        await press('[data-coach] [data-ca=details]');
        await at('.ca-dialog .ca-panel').waitFor();
        await check('.ca-dialog');
        if(touch){
          const targets=p.locator('.ca-dialog :is(header button,.ca-picker button,.ca-picker select,.ca-person summary,footer button):visible');
          assert(await targets.evaluateAll(els=>els.length>0 && els.every(el=>el.offsetHeight>=44)));
        }
        if(await at('.ca-picker select').isVisible()){
          assert.equal(await at('.ca-picker select').evaluate(el=>getComputedStyle(el).whiteSpace),'nowrap');
          await press('.ca-picker [data-ca=next]');
          assert.equal(await at('.ca-panel .ca-bar b').innerText(),groups[1].title);
        }
        await press('.ca-dialog .ca-close');
        assert.equal(await p.locator('dialog:modal').count(),0);
        assert.deepEqual(errors,[]);
        console.log('PASS',engine,width,height);
      }finally{await p.close()}
    }
  }finally{await b.close()}
}
