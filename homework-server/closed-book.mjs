import {createHash} from 'node:crypto';
import pg from 'pg';
import {HttpError} from './validation.mjs';

const channel='homework_mock_policy';
const key=id=>createHash('sha256').update(id).digest('hex');
export const closedAI='教师布置的模考进行中，交卷后可继续使用 Mike。';
export const closedFocus='本章节在当前模考范围内，交卷后可查看学习重点。';

export async function mockScopes(db,user){
  return user.role==='student'?db.activeMockScopes(user.id):[];
}
export async function requireAssistant(db,user){
  if((await mockScopes(db,user)).some(scope=>scope.personalPractice!==true))throw Object.assign(new HttpError(423,closedAI),{assessment:true});
}
// PostgreSQL only delivers this notification after the transition commits.
export async function notifyMockChange(db,client,studentId){
  if(db.pool)await client.query('SELECT pg_notify($1,$2)',[channel,key(studentId)]);
}

// All browser streams on a replica share one listener, outside the request pool.
export function mockEvents(db){
  const clients=new Map();
  let listener=null,ready,pending=0;
  function releaseIdle(){
    if(!clients.size&&!pending&&listener){
      const conn=listener;listener=null;void conn.end().catch(()=>{});
    }
  }
  function connect(){
    if(listener)return ready;
    const conn=new pg.Client(db.pool.options);
    listener=conn;
    conn.on('notification',event=>{
      for(const res of clients.get(event.payload)||[])res.write('event: change\ndata: {}\n\n');
    });
    const disconnect=()=>{
      if(listener!==conn)return;
      listener=null;
      for(const group of clients.values())for(const res of group)res.end();
      void conn.end().catch(()=>{});
    };
    conn.on('error',disconnect);conn.on('end',disconnect);
    ready=conn.connect().then(()=>conn.query('LISTEN '+channel)).catch(e=>{disconnect();throw e;});
    return ready;
  }
  return async function subscribe(res,user){
    pending++;
    try{await connect();}finally{pending--;}
    if(res.destroyed){releaseIdle();return;}
    const id=key(user.id),group=clients.get(id)||new Set();
    clients.set(id,group);group.add(res);
    res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'private, no-store','X-Accel-Buffering':'no'});
    res.write('retry: 3000\nevent: change\ndata: {}\n\n');
    const ping=setInterval(()=>res.write(': ping\n\n'),20000);
    const renew=setTimeout(()=>res.end(),240000);
    res.once('close',()=>{
      clearInterval(ping);clearTimeout(renew);group.delete(res);
      if(!group.size&&clients.get(id)===group)clients.delete(id);
      releaseIdle();
    });
  };
}
