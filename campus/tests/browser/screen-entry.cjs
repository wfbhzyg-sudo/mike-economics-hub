// The unnumbered trial account and portal demos share this read-only game response.
// Exercise both browser launch signals independently. Neither means a page is fullscreen.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict')
const wk=process.argv.includes('--webkit')
;(async()=>{
 const b=await (wk?webkit.launch():chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}))
 try{
  for(const signal of ['browser','navigator','media']){
   const portrait=signal==='media'
   const p=await b.newPage({viewport:portrait?{width:390,height:844}:{width:844,height:334},hasTouch:true,isMobile:true})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.setDefaultTimeout(6000)
   await p.addInitScript(kind=>{
    localStorage.setItem('nebs.music.v1','off')
    if(kind==='navigator')Object.defineProperty(navigator,'standalone',{value:true})
    if(kind==='media'){
     const match=window.matchMedia.bind(window)
     window.matchMedia=q=>q==='(display-mode: standalone)'?match('all'):match(q)
    }
    for(const key of ['fullscreenEnabled','webkitFullscreenEnabled'])Object.defineProperty(document,key,{value:false})
   },signal)
   await p.route('**/*',route=>{
    const req=route.request(),path=new URL(req.url()).pathname
    if(req.method()!=='GET')errors.push(req.method()+' '+path)
    if(path==='/nebs/')return route.fulfill({path:'dist/index.html'})
    if(path==='/nebs/game.js')return route.fulfill({path:'dist/game.js'})
    if(path==='/api/campus/start')return route.fulfill({json:{demo:true}})
    if(path==='/assets/bento/campus-model.webp')return route.fulfill({path:'src/assets/ui/campus-model.webp'})
    if(path==='/nebs/app.webmanifest')return route.fulfill({json:{display:'standalone'}})
    return route.fulfill({body:'',contentType:path.endsWith('.css')?'text/css':'application/javascript'})
   })
   await p.goto('https://game.invalid/nebs/')
   if(portrait)await p.setViewportSize({width:844,height:310})
   await p.locator('#resume').filter({hasText:'演示 · 不存档'}).waitFor()
   await p.locator('html.short-screen').waitFor({state:'attached'})
   for(const scope of ['menu','lens']){
    if(scope==='lens')await p.locator('#menu [data-a=play]').tap()
    const btn=p.locator('#'+scope+' [data-screen]')
    assert(await btn.isVisible(),signal+' '+scope+' button missing')
    await btn.tap()
    await p.locator('dialog[open][data-kind=fullscreen]').waitFor()
    const tip=await p.locator('dialog').innerText()
    assert.match(tip,/指南针.*Safari.*添加到主屏幕/)
    assert.doesNotMatch(tip,/游客/)
    await p.locator('dialog [data-a=close]').tap()
    assert.equal(await btn.getAttribute('aria-pressed'),'false')
   }
   assert.deepEqual(errors,[])
   await p.close()
   console.log('trial',signal,'menu + lens ok')
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
