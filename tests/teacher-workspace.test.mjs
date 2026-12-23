import test from 'node:test';import assert from 'node:assert/strict';
import {teacherRouteAllowed,createTeacherGateway} from '../teacher-server.mjs';
import {Readable} from 'node:stream';
function response(){return {status:0,headers:{},writeHead(status,headers){this.status=status;this.headers=headers;return this;},end(body){this.body=JSON.parse(body);}};}
const auth={portalOrigin:'http://portal.test',coreOrigin:'https://core.test',cookieName:'session',token:()=> 'private-token',csrf:()=> 'csrf',session:async()=>({id:'teacher',role:'teacher'}),checkOrigin:()=>{}};
const request=(path,method='GET',body)=>{const r=Readable.from(body?[Buffer.from(JSON.stringify(body))]:[]);r.url=path;r.method=method;r.headers={'x-csrf-token':'csrf'};r.socket={remoteAddress:'127.0.0.1'};return r;};
test('Gateway permits only named teacher operations and no destructive class deletion',()=>{assert(teacherRouteAllowed('teacher/workspace','GET'));assert(teacherRouteAllowed('teacher/students','DELETE'));assert(teacherRouteAllowed('teacher/students/account','PATCH'));assert(teacherRouteAllowed('teacher/students/account','POST'));assert(!teacherRouteAllowed('teacher/students/account','DELETE'));assert(!teacherRouteAllowed('teacher/students/account','GET'));for(const [path,method]of[['teacher/classes','DELETE'],['auth/reset','POST'],['quest/profile','PATCH'],['https://evil.test','GET'],['teacher/workspace/../classes','GET']])assert(!teacherRouteAllowed(path,method));});
test('Gateway rejects signed-out, student and stale CSRF before upstream access',async()=>{let called=false;const upstream=async()=>{called=true;};for(const [user,csrf,expected]of [[null,'csrf',401],[{role:'student'},'csrf',403],[{role:'teacher'},'invalid',403]]){const gateway=createTeacherGateway({...auth,session:async()=>user},{},upstream),req=request('/api/teacher-portal/core/teacher/classes','POST',{name:'test'}),res=response();req.headers['x-csrf-token']=csrf;assert(await gateway(req,res));assert.equal(res.status,expected);}assert(!called);});
test('Gateway uses fixed core origin, forwards only its session and makes cooperation reads read-only',async()=>{let captured;const gateway=createTeacherGateway(auth,{CORE_INTERNAL_ORIGIN:'http://core.internal:8080'},async(url,options)=>{captured={url,options};return new Response('{"activity":null}',{headers:{'Content-Type':'application/json'}});}),req=request('/api/teacher-portal/core/quest/learning/cooperation?classId=own&readonly=0'),res=response();req.headers.authorization='Bearer must-not-forward';await gateway(req,res);assert.equal(res.status,200);assert.equal(captured.url.origin,'http://core.internal:8080');assert.equal(captured.url.searchParams.get('readonly'),'1');assert.equal(captured.options.headers.Cookie,'session=private-token');assert(!captured.options.headers.Authorization);assert.equal(captured.options.redirect,'manual');});
test('Source outage is explicit and never reported as empty successful data',async()=>{const gateway=createTeacherGateway(auth,{},async()=>{throw Error('private diagnostic');}),res=response();await gateway(request('/api/teacher-portal/core/teacher/workspace'),res);assert.equal(res.status,503);assert(!JSON.stringify(res.body).includes('private diagnostic'));});

test('guide participation returns only verified counts and no upstream records',async()=>{
  for(const [data,status] of [[{attempted:2,total:5},200],[{attempted:5,total:1},503],[{},503]]){
    const gateway=createTeacherGateway(auth,{},async()=>Response.json({...data,groups:[{}],drafts:['private']}));
    const res=response();
    await gateway(request('/api/teacher-portal/core/quest/learning/diagnostics?view=participation&classId=abc&course=micro'),res);
    assert.equal(res.status,status);
    if(status===200)assert.deepEqual(res.body,data);
    assert(!JSON.stringify(res.body).includes('private'));
  }
});

test('teacher creation sends name and class IDs only, admin-only preview supports a mixed roster', async()=>{
  const sent=[];
  const gateway=createTeacherGateway({...auth,platformOwner:()=>true},{},async(url,opts)=>{
    sent.push(JSON.parse(opts.body.toString()));
    return Response.json({ok:true});
  });
  for(const [path,body] of [
    ['students/account',{classIds:['a','b'],name:'李一',confirm:true}],
    ['platform/preview',{classId:'a',rows:[{name:'李一'},{name:'吴一',username:'old-login'}]}]
  ]){
    const res=response();
    await gateway(request('/api/teacher-portal/core/teacher/'+path,'POST',body),res);
    assert.equal(res.status,200);
    assert.deepEqual(sent.at(-1),body);
  }
  const denied=response();
  await createTeacherGateway({...auth,platformOwner:()=>false},{},async()=>assert.fail('unauthorized enrollment'))
    (request('/api/teacher-portal/core/teacher/platform/enroll','POST',{rows:[]}),denied);
  assert.equal(denied.status,403);
});
