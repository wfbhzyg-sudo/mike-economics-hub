import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {randomUUID} from 'node:crypto'
import {campusService} from '../../server/api.js'
import {network,schoolDay,fresh,edit} from '../../src/game/architect.js'
import {modelCampus} from '../../src/game/nebs.js'
import {transition} from '../../server/rules.js'
import {points} from '../../src/game/ranking.js'
import pg from 'pg'
import {openDatabase} from '../../server/database.js'
const socket=process.env.NEBS_TEST_SOCKET
const add=(kind,x,z,w,d,props={})=>({type:'edit',op:{type:'add',box:{kind,x,z,w,d,...props}}})
test('model runs as an editable, connected campus',()=>{
 const s=modelCampus(),net=network(s)
 assert.deepEqual(net.blocked,[])
 const {report}=schoolDay(s,net)
 assert.equal(report.meals,48)
 assert.equal(report.slept,48)
 assert.ok(points(report)>0&&points(report)<=1000)
 assert.ok(edit(s,{type:'add',box:{kind:'tree',x:2,z:12,w:1,d:1}}).state)
})
test('only normal construction and operations can change the balance',()=>{
 const run=(action,state=fresh())=>transition({state,trail:[],action})
 const stage=run(add('stage',8,14,2,3,{rot:1,cost:-9000})).state
 assert.equal(stage.items[0].rot,1)
 assert.equal(stage.funds,80000-6*155)
 assert.throws(()=>run(add('stage',8,14,3,5)))
 assert.throws(()=>run(add('shell',8,14,4,4,{tiles:[-1,0,1,3]})))
 assert.throws(()=>run({type:'settle',day:1}))
 assert.throws(()=>run({type:'score',score:1e6}))
 assert.throws(()=>run({type:'undo'}))
})
test('guest startup and private route rejection do not require a game database',async t=>{
 const game=campusService({auth:{session:()=>null},demo:()=>false,env:{}})
 const server=createServer((req,res)=>game.handle(req,res,req.url))
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(async()=>{server.close();await game.close()})
 const get=(route,method='GET')=>fetch('http://127.0.0.1:'+server.address().port+'/api/campus/'+route,{method})
 const app=await fetch('http://127.0.0.1:'+server.address().port+'/nebs/app.webmanifest')
 assert.equal((await app.json()).start_url,'/nebs/')
 assert.deepEqual(await (await get('start')).json(),{guest:true})
 for(const route of ['me','board','visit/'+randomUUID()])assert.equal((await get(route)).status,401)
 assert.equal((await get('action','POST')).status,401)
 assert.equal((await get('public/action','POST')).status,405)
 assert.equal((await get('public/me')).status,404)
})
test('isolated Postgres, identity, requests, save conflict and private visits',{skip:!socket},async t=>{
 assert.ok(socket.startsWith('/tmp/nebsdb.'),'Use a disposable private PostgreSQL test socket')
 const owner=randomUUID(),id=randomUUID(),peer=randomUUID()
 const maintenance={host:socket,port:57953,user:'postgres'}
 let display='林同学'
 const auth={
  session:req=>req.headers.user&&{role:req.headers.user===owner?'teacher':'student',id:req.headers.user,name:display,username:'private-login'},
  redirect:(res,url)=>res.writeHead(302,{location:url}).end(),csrf:()=> 'csrf',
  checkOrigin:()=>{},platformOwner:u=>u.id===owner
 }
 const game=campusService({auth,demo:u=>u.id==='demo',env:{HOMEWORK_OWNER_UNIVERSAL_ID:owner},config:{maintenance,secret:'a'.repeat(64)}})
 const server=createServer((req,res)=>game.handle(req,res,req.url))
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(async()=>{server.close();await game.close()})
 const req=async(user,route,body,expected=200,token='csrf')=>{
  const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/campus/'+route,{headers:{user,'content-type':'application/json','x-csrf-token':token},redirect:'manual',...(body?{method:'POST',body:JSON.stringify(body)}:{})})
  assert.equal(res.status,expected,route+' '+JSON.stringify(body))
  return res.json()
 }
 assert.deepEqual(await req('','start'),{guest:true})
 await req('','me',null,401)
 assert.equal((await req('demo','me')).demo,true)
 await req('demo','board',null,403)
 const me=await req(id,'start')
 assert.equal(me.accountName,display)
 assert.equal(me.nickname,null)
 assert.equal(me.username,undefined)
 assert.equal(me.shared,false)
 assert.equal(me.state.items.length,0)
 const initial=await req(id,'board'),admin=await req(owner,'me')
 assert.ok(admin.showcase&&initial.some(r=>r.showcase&&r.slug===admin.slug))
 assert.ok(admin.state.items.length>180)
 assert.notEqual(admin.slug,me.slug)
 const other=await req(peer,'me')
 const visit=()=> 'visit/'+me.slug
 await req(peer,visit(),null,404)
 const payload=action=>({action,slug:me.slug,revision:me.revision,request:randomUUID()})
 const apply=async action=>{
  const data=payload(action)
  const meta=await req(id,'action',data)
  assert.equal(meta.revision,me.revision+1)
  Object.assign(me,meta)
  return data
 }
 const op=add('shell',8,15,12,10)
 await req(peer,'action',payload(op),409)
 await req(id,'action',payload(op),403,'wrong')
 await req(id,'action',payload({type:'share',on:true}),422)
 const retry=await apply(op)
 assert.equal((await req(id,'action',retry)).revision,1)
 await req(id,'action',{...retry,request:randomUUID()},409)
 await apply(add('class',9,16,5,3))
 await apply({type:'office',op:{type:'admit',count:12}})
 await apply({type:'office',op:{type:'hire',id:'ye'}})
 await apply({type:'undo'})
 await apply({type:'decide',id:'tour'})
 await apply({type:'settle',day:1,score:999999})
 assert.ok(me.score>0&&me.score<=1000)
 await apply({type:'share',on:true})
 const campus=await req(peer,visit())
 assert.deepEqual(Object.keys(campus).sort(),['covers','items','label','roads','score','showcase','slug'])
 assert.equal(campus.items.length,2)
 assert.ok((await req(peer,'board')).some(r=>r.slug===me.slug))
 assert.equal((await req(peer,'me')).revision,other.revision)
 // A pre-upgrade opt-in doesn't reveal a name or publish to non-members.
 assert.match(campus.label,/^校园 /)
 await req('','public/'+visit(),null,404)
 assert.equal((await req('','public/board')).some(r=>r.slug===me.slug),false)
 await apply({type:'share',on:false})
 await apply({type:'share',on:true,listed:true})
 assert.equal((await req(peer,visit())).label,display)
 const pointsBefore=me.score
 const reopen=()=>openDatabase({maintenance,secret:'a'.repeat(64)})
 const old=await reopen()
 await old.query('UPDATE campus SET score=4999,score_version=1 WHERE slug=$1',[me.slug])
 await old.end()
 const updated=await reopen()
 try{
  const {rows}=await updated.query('SELECT score,revision,score_version FROM campus WHERE slug=$1',[me.slug])
  assert.deepEqual(rows,[{score:pointsBefore,revision:me.revision,score_version:2}])
 }finally{await updated.end()}
 for(const name of ['','    ','<>','a'.repeat(17),'\u202e小王',{},false]){
  await req(id,'action',payload({type:'profile',name}),422)
 }
 const rename=await apply({type:'profile',name:'  知行 & 星河  ',score:900000})
 assert.equal(me.score,pointsBefore)
 assert.equal(me.nickname,'知行 & 星河')
 assert.equal((await req(id,'action',rename)).revision,me.revision)
 assert.equal((await req(id,'start')).nickname,me.nickname)
 assert.equal((await req(peer,'board')).find(v=>v.slug===me.slug).label,me.nickname)
 assert.equal((await req(peer,visit())).label,me.nickname)
 const anon=await req('','public/'+visit())
 assert.deepEqual(anon.items,campus.items)
 assert.match(anon.label,/^校园 /)
 const publicBoard=await req('','public/board/0')
 assert.equal(publicBoard.find(v=>v.slug===me.slug).label,anon.label)
 assert.doesNotMatch(JSON.stringify([anon,publicBoard]),/知行|林同学|private-login|nickname|listed_name|csrf|新芽学校/)
 await req('','action',payload({type:'profile',name:'guest'}),401)
 await req('','action',payload({type:'share',on:true,listed:true}),401)
 assert.equal((await req(id,'me')).revision,me.revision)
 display='林小满'
 await apply({type:'profile',name:null})
 assert.equal((await req(id,'me')).nickname,null)
 assert.equal((await req(peer,visit())).label,display)
 const start=performance.now()
 await Promise.all(Array.from({length:32},(_,i)=>req(peer,i%2?'board':visit())))
 t.diagnostic('32 local board/visit requests in '+Math.round(performance.now()-start)+' ms')
 await apply({type:'share',on:false})
 await req(peer,visit(),null,404)
 await req('','public/'+visit(),null,404)
 await apply({type:'profile',name:'小满'})
 await apply({type:'reset'})
 assert.equal((await req(id,'me')).nickname,'小满')
 assert.equal(me.listed,false)
 const client=new pg.Client({...maintenance,database:'postgres'})
 await client.connect()
 try{
  assert.equal((await client.query("select to_regclass('public.campus') as tab")).rows[0].tab,null)
  const {rows}=await client.query("SELECT pg_get_userbyid(datdba) as owner FROM pg_database WHERE datname='nebs_campus'")
  assert.equal(rows[0].owner,'nebs_campus_app')
 }finally{await client.end()}
})
test('undo stores only changes and recovers a demolished block with its rooms',async()=>{
 const before=modelCampus(),item=before.items[0]
 const result=transition({state:before,trail:[],action:{type:'edit',op:{type:'remove',id:item.id}}})
 assert.ok(result.state.items.length<before.items.length)
 assert.deepEqual(transition({...result,action:{type:'undo'}}).state,before)
 const office=transition({state:before,trail:[],action:{type:'office',op:{type:'fee',fee:800}}})
 assert.ok(JSON.stringify(office.trail).length<512)
 assert.deepEqual(transition({...office,action:{type:'undo'}}).state,before)
})
