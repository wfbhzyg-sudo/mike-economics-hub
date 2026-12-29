import {soundtrack} from './music.js'
import {readFile} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
import {gzip} from 'node:zlib'
import {promisify} from 'node:util'
import {installation,openDatabase,keyed} from './database.js'
import {jobs} from './jobs.js'
import {fresh} from '../src/game/architect.js'
import {modelCampus} from '../src/game/nebs.js'
import {accountName,playerName} from '../src/game/player.js'

const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/
const reject=status=>{throw Object.assign(Error('campus'),{status})}
async function body(req){
 if(req.headers['content-type']?.split(';')[0]!=='application/json')reject(415)
 const parts=[]
 let size=0
 for await(const part of req){
  if((size+=part.length)>98304)reject(413)
  parts.push(part)
 }
 try{return JSON.parse(Buffer.concat(parts).toString())}catch{reject(400)}
}
async function asset(file){
 const bytes=await readFile(new URL('../dist/'+file,import.meta.url))
 return {bytes,compressed:await promisify(gzip)(bytes)}
}
const nickname=r=>r.showcase?'新纪元 · 校长示范校':r.listed_name||'校园 '+r.slug.slice(0,8).toUpperCase()
const summary=r=>({slug:r.slug,label:nickname(r),score:r.score,showcase:r.showcase})
const metadata=r=>({...summary(r),shared:r.shared,revision:r.revision,nickname:r.nickname,listed:!!r.listed_name})
const status={400:'请检查操作',401:'请重新登录',403:'登录状态已变更，请重新登录',404:'校园未开放',409:'其他设备已更新，请重新载入',413:'操作过大，请分步建造',422:'操作未通过校验，请重新载入',429:'保存较频繁，请稍等',503:'云端暂时不可用'}
export function campusService({auth,demo,env=process.env,config}){
 const queue=jobs(),limits=new Map(),files=new Map()
 let opening,seeded
 const publicReads=new Map()
 // A guest can only read explicitly published layouts. Sessions, personal names
 // and account saves never participate in the public reader.
 async function database(seed){
  const install=config??installation(env)
  opening??=openDatabase(install).catch(e=>{opening=null;throw e})
  const db=await opening
  if(seed){
   seeded??=(async()=>{
    const id=env.HOMEWORK_OWNER_UNIVERSAL_ID||env.HOMEWORK_OWNER_BOOKSELF_ID
    if(!id)return
    const key=keyed(install.secret,'player:'+id)
    if(!(await db.query('SELECT 1 FROM campus WHERE player=$1',[key])).rowCount){
     const {state}=await queue.submit({owner:true,action:{type:'initial'}})
     await db.query('INSERT INTO campus(player,slug,school,showcase,shared) VALUES($1,$2,$3,true,true) ON CONFLICT DO NOTHING',[key,randomUUID(),state])
    }
   })().catch(e=>{seeded=null;throw e})
   await seeded
  }
  return db
 }
 async function readCommunity(route,guest){
  const board=/^board(?:\/\d{1,5})?$/.test(route)
  const slug=route.startsWith('visit/')?route.slice(6):''
  if(!board&&!uuid.test(slug))reject(404)
  const db=await database(!guest)
  // Old shares remain anonymous and member-only until the player opts in.
  const visibility=guest?'shared AND (showcase OR listed_name IS NOT NULL)':'shared'
  const columns='slug,score,showcase'+(guest?'':',listed_name')
  if(board){
   const page=Number(route.split('/')[1]||0)
   const {rows}=await db.query('SELECT '+columns+' FROM campus WHERE '+visibility+' AND NOT showcase ORDER BY score DESC,slug LIMIT 51 OFFSET $1',[page*50])
   if(!page){
    const model=await db.query('SELECT slug,score,showcase FROM campus WHERE shared AND showcase ORDER BY changed DESC LIMIT 1')
    if(model.rows[0])rows.unshift(model.rows[0])
   }
   return rows.map(summary)
  }
  const {rows:[r]}=await db.query("SELECT "+columns+",school->'items' items,school->'roads' roads,school->'covers' covers,school->'medals' medals FROM campus WHERE slug=$1 AND "+visibility,[slug])
  if(!r)reject(404)
  return {...summary(r),items:r.items,roads:r.roads,covers:r.covers||[],...(r.medals?{medals:r.medals}:{})}
 }
 async function handle(req,res,path){
  const json=(value,code=200)=>{
   res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store'})
   res.end(JSON.stringify(value))
  }
  try{
   const home=path==='/nebs/'
   const isGet=req.method==='GET'
   if(path==='/nebs/bwv846.mp3'||path==='/campus/bwv846.mp3'){
    if(!isGet&&req.method!=='HEAD')reject(405)
    return await soundtrack(req,res)
   }
   if(path==='/nebs/app.webmanifest'||path==='/nebs/school-192.png'||path==='/nebs/school-512.png'){
    if(!isGet&&req.method!=='HEAD')reject(405)
    const f=path.slice('/nebs/'.length),manifest=f==='app.webmanifest'
    res.setHeader('Cache-Control','public, max-age=3600')
    res.setHeader('Content-Type',manifest?'application/manifest+json':'image/png')
    if(!manifest&&!files.has(f))files.set(f,asset(f).catch(e=>{files.delete(f);throw e}))
    const bytes=manifest?JSON.stringify({
     name:'NEBS Simulator',short_name:'NEBS',id:'/nebs/',scope:'/nebs/',start_url:'/nebs/',display:'standalone',
     orientation:'landscape',theme_color:'#14493f',background_color:'#14493f',
     icons:[192,512].map(n=>({src:'/nebs/school-'+n+'.png',sizes:n+'x'+n,type:'image/png'}))
    }):(await files.get(f)).bytes
    return res.end(isGet?bytes:undefined)
   }
   if(home||path==='/nebs/game.js'||path==='/campus/game.js'){
    if(!isGet&&req.method!=='HEAD')reject(405)
    if(home&&(await auth.session(req))?.must_change_password)return auth.redirect(res,'/?account=password&next=%2Fnebs%2F')
    const f=home?'index.html':'game.js'
    if(!files.has(f))files.set(f,asset(f).catch(e=>{files.delete(f);throw e}))
    const {bytes,compressed}=await files.get(f),gzip=/\bgzip\b/.test(req.headers['accept-encoding'])
    res.setHeader('Cache-Control','private, no-store')
    res.setHeader('Content-Type',home?'text/html; charset=utf-8':'application/javascript; charset=utf-8')
    if(gzip)res.setHeader('Content-Encoding','gzip')
    return res.end(req.method==='HEAD'?undefined:gzip?compressed:bytes)
   }
   if(!path.startsWith('/api/campus/'))reject(404)
   const route=path.slice('/api/campus/'.length)
   if(route.startsWith('public/')){
    if(!isGet)reject(405)
    // Coalesce concurrent class visits without caching after a school goes private.
    if(!publicReads.has(route)){
     if(publicReads.size>=8)reject(429)
     publicReads.set(route,readCommunity(route.slice(7),true).finally(()=>publicReads.delete(route)))
    }
    return json(await publicReads.get(route))
   }
   const u=await auth.session(req)
   if(isGet&&route==='start'&&!u)return json({guest:true})
   if(!u)reject(401)
   if(u.must_change_password||!u.id||!['teacher','student'].includes(u.role))reject(403)
   const self=isGet&&(route==='me'||route==='start')
   const csrf=auth.csrf(req)
   if(demo(u)){
    if(self)return json({demo:true,state:fresh()})
    reject(403)
   }
   if(!isGet){
    if(req.method!=='POST'||route!=='action')reject(405)
    auth.checkOrigin(req,auth.portalOrigin)
    if(!csrf||req.headers['x-csrf-token']!==csrf)reject(403)
   }
   const install=config??installation(env)
   const player=keyed(install.secret,'player:'+u.id),owner=auth.platformOwner(u)
   const minute=Math.floor(Date.now()/60000)
   if(limits.size>2000)for(const [k,v] of limits)if(v.minute!==minute)limits.delete(k)
   if(limits.get(player)?.minute!==minute)limits.set(player,{minute,count:0})
   if(++limits.get(player).count>180)reject(429)
   if(isGet&&!self)return json(await readCommunity(route,false))
   const db=await database(true)
   const one=async(sql,args)=>(await db.query(sql,args)).rows[0]
   const fields=isGet?'slug,score,showcase,shared,revision,school,nickname,listed_name':'*'
   let r=await one('SELECT '+fields+' FROM campus WHERE player=$1',[player])
   if(isGet){
    if(!r){
     const state=owner?modelCampus():fresh()
     await db.query('INSERT INTO campus(player,slug,school,showcase,shared) VALUES($1,$2,$3,$4,$4) ON CONFLICT DO NOTHING',[player,randomUUID(),state,owner])
     r=await one('SELECT * FROM campus WHERE player=$1',[player])
    }
    return json({...metadata(r),accountName:accountName(u.name),owner,csrf,state:r.school})
   }
   const data=await body(req)
   if(!data||typeof data.request!=='string'||!uuid.test(data.request)||!data.action)reject(400)
   if(!r||r.slug!==data.slug)reject(409)
   if(r.last_action===data.request)return json(metadata(r))
   if(r.revision!==data.revision)reject(409)
   const a=data.action
   let shared=r.shared
   if(a.type==='profile'){
    const name=a.name===null?null:playerName(a.name)
    if(name==='')reject(422)
    r.nickname=name
    if(r.listed_name)r.listed_name=name||accountName(u.name)
   }else if(a.type==='share'){
    if(typeof a.on!=='boolean'||a.on&&!owner&&!r.school.history.length)reject(422)
    shared=a.on
    r.listed_name=shared&&a.listed===true?(r.nickname||accountName(u.name)):null
   }else{
    if(a.type==='reset'){shared=false;r.listed_name=null}
    const result=await queue.submit({state:r.school,trail:r.trail,owner,action:a})
    r.school=result.state;r.score=result.score;r.trail=result.trail
   }
   const updated=await one(`UPDATE campus SET school=$1,score=$2,score_version=2,trail=$3,shared=$4,nickname=$8,listed_name=$9,
     revision=revision+1,last_action=$5,changed=now() WHERE player=$6 AND revision=$7
     RETURNING slug,score,revision,showcase,shared,nickname,listed_name`,[r.school,r.score,JSON.stringify(r.trail),shared,data.request,player,r.revision,r.nickname,r.listed_name])
   if(!updated)reject(409)
   json(metadata(updated))
  }catch(e){
   const code=e.status||503
   if(code>=500)console.error('campus unavailable',e.code||e.name)
   if(!res.headersSent)json({error:status[code]||'操作不可用'},code)
  }
 }
 return {handle,async close(){queue.close();if(opening)await (await opening).end()}}
}
