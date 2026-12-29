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
  fs.writeFileSync('dist/index.html',html.replace('@@music@@','/campus/bwv846.mp3').replaceAll('@@campus@@','/assets/bento/campus-model.webp').replace('<script>/*JS*/</script>','<script src="/campus/game.js"></script>'))
 }
 if(!process.argv.includes('--web'))fs.writeFileSync('../NEBS Simulator-'+filename+'.html',html.replace('@@music@@',()=> 'data:audio/mpeg;base64,'+fs.readFileSync('src/assets/audio/bwv846.mp3').toString('base64')).replaceAll('@@campus@@',()=> 'data:image/webp;base64,'+fs.readFileSync('src/assets/ui/campus-model.webp').toString('base64')).replace('<link rel="stylesheet" href="/assets/site-shield.css"><script type="module" src="/assets/site-shield.js"></script>','').replace('/*JS*/',()=>js.replaceAll('</script','<\\/script')))
}
page('src/principal.html',styles('paper','principal','office','environment','calendar','panels','landscape','menu','showcase'),bundle('src/principal.js'),'横屏校长版')
if(process.argv.includes('--legacy')){
 page('legacy/index.html',styles('ui'),bundle('legacy/main.js'),'双院Demo')
 page('legacy/founder.html',styles('ui')+read('legacy/founder.css'),bundle('legacy/founder.js'),'固定地块旧版')
}
