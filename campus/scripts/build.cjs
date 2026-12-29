// Run from campus/. The web client uses the Portal's strict self-only CSP.
// Local play is a portable HTML file with no server, credentials or external assets.
const fs=require('node:fs'),esbuild=require('esbuild')
const read=f=>fs.readFileSync(f,'utf8')
const license='<!--\n'+read('THREE-LICENSE.txt')+'-->'
const styles=(...files)=>files.map(n=>read('src/styles/'+n+'.css')).join('\n')
function bundle(entry){
 return esbuild.buildSync({entryPoints:[entry],bundle:true,format:'iife',minify:true,write:false}).outputFiles[0].text
}
function page(template,css,js,filename){
 const html=read(template).replace('/*CSS*/',()=>css).replace('<!--Three-->',()=>license)
 if(filename==='横屏校长版'){
  fs.mkdirSync('dist',{recursive:true})
  fs.writeFileSync('dist/game.js',js)
  fs.copyFileSync('src/assets/audio/bwv846.mp3','dist/bwv846.mp3')
  for(const size of [192,512])fs.copyFileSync('src/assets/ui/school-'+size+'.png','dist/school-'+size+'.png')
  fs.writeFileSync('dist/index.html',html.replace('<title>','<link rel="manifest" href="/nebs/app.webmanifest"><link rel="apple-touch-icon" href="/nebs/school-192.png"><title>').replace('@@music@@','/nebs/bwv846.mp3').replaceAll('@@campus@@','/assets/bento/campus-model.webp').replace('<script>/*JS*/</script>','<script src="/nebs/game.js"></script>'))
 }
 if(filename==='横屏校长版'&&!process.argv.includes('--web')){
  // Retain the local Web Audio effects in the compact edition. Only the
  // high-fidelity piano recording is omitted. No requests in either edition.
  const lite=html.replace('@@music@@','').replaceAll('@@campus@@',()=> 'data:image/webp;base64,'+fs.readFileSync('src/assets/ui/campus-model.webp').toString('base64')).replace('<link rel="stylesheet" href="/assets/site-shield.css"><script type="module" src="/assets/site-shield.js"></script>','').replace('/*JS*/',()=>js.replaceAll('</script','<\\/script'))
  if(Buffer.byteLength(lite)>1100000)throw Error('Compact edition exceeds 1.1 MB')
  fs.writeFileSync('../NEBS Simulator-轻量版.html',lite)
 }
 if(!process.argv.includes('--web'))fs.writeFileSync('../NEBS Simulator-'+filename+'.html',html.replace('@@music@@',()=> 'data:audio/mpeg;base64,'+fs.readFileSync('src/assets/audio/bwv846.mp3').toString('base64')).replaceAll('@@campus@@',()=> 'data:image/webp;base64,'+fs.readFileSync('src/assets/ui/campus-model.webp').toString('base64')).replace('<link rel="stylesheet" href="/assets/site-shield.css"><script type="module" src="/assets/site-shield.js"></script>','').replace('/*JS*/',()=>js.replaceAll('</script','<\\/script')))
}
page('src/principal.html',styles('paper','principal','office','environment','calendar','panels','landscape','menu','showcase','growth','screen'),bundle('src/principal.js'),'横屏校长版')
if(process.argv.includes('--legacy')){
 page('legacy/index.html',styles('ui'),bundle('legacy/main.js'),'双院Demo')
 page('legacy/founder.html',styles('ui')+read('legacy/founder.css'),bundle('legacy/founder.js'),'固定地块旧版')
}
