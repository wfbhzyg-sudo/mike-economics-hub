import pg from 'pg'
import {score} from '../src/game/ranking.js'
import {createHmac} from 'node:crypto'
const db='nebs_campus',user='nebs_campus_app'
export const keyed=(secret,value)=>createHmac('sha256',secret).update(value).digest('hex')
const schema=`CREATE TABLE IF NOT EXISTS campus (
 player text PRIMARY KEY, slug uuid UNIQUE NOT NULL, revision integer NOT NULL DEFAULT 0,
 school jsonb NOT NULL, trail jsonb NOT NULL DEFAULT '[]',
 score integer NOT NULL DEFAULT 0, shared boolean NOT NULL DEFAULT false,
 showcase boolean NOT NULL DEFAULT false, last_action uuid, changed timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE campus ADD COLUMN IF NOT EXISTS nickname text, ADD COLUMN IF NOT EXISTS listed_name text;
ALTER TABLE campus ADD COLUMN IF NOT EXISTS score_version smallint NOT NULL DEFAULT 1;
ALTER TABLE campus ALTER COLUMN score_version SET DEFAULT 2;
CREATE INDEX IF NOT EXISTS campus_board ON campus (score DESC,slug) WHERE shared`
// Only the one-time installer connects to the cluster's maintenance database.
// No connection to a classroom or identity database. No changes to existing roles.
async function provision(config,pw){
 const admin=new pg.Client({...config,database:'postgres'})
 await admin.connect()
 try{
  await admin.query('SELECT pg_advisory_lock(1241097281)')
  const exists=await admin.query('SELECT 1 FROM pg_roles WHERE rolname=$1',[user])
  if(!exists.rowCount)await admin.query(`CREATE ROLE ${user} LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT CONNECTION LIMIT 8 PASSWORD '${pw}'`)
  const found=await admin.query('SELECT pg_get_userbyid(datdba) AS owner FROM pg_database WHERE datname=$1',[db])
  if(!found.rowCount)await admin.query(`CREATE DATABASE ${db} OWNER ${user}`)
  else if(found.rows[0].owner!==user)throw Error('database name in use')
  await admin.query(`REVOKE ALL ON DATABASE ${db} FROM PUBLIC`)
 }finally{await admin.end()}
}
// Reprice cached scores only. Never resettle reports, change revisions or load entire saves.
// A simultaneous game action computes v2 itself and wins the revision check.
async function refreshScores(pool){
 let after='00000000-0000-0000-0000-000000000000'
 for(;;){
  const {rows}=await pool.query(`SELECT slug, revision,
   jsonb_build_array(h->-5,h->-4,h->-3,h->-2,h->-1) AS history
   FROM (SELECT slug,revision,school->'history' AS h FROM campus
    WHERE score_version<2 AND slug>$1 ORDER BY slug LIMIT 64) batch`,[after])
  if(!rows.length)return
  const updates=rows.map(({slug,revision,history})=>({slug,revision,score:score({history})}))
  await pool.query(`UPDATE campus c SET score=r.score,score_version=2
   FROM jsonb_to_recordset($1::jsonb) r(slug uuid,revision int,score int)
   WHERE c.slug=r.slug AND c.revision=r.revision AND c.score_version<2`,[JSON.stringify(updates)])
  after=rows.at(-1).slug
  if(rows.length<64)return
 }
}
export async function openDatabase({maintenance,secret}){
 if(!/^[a-f0-9]{64}$/.test(secret))throw Error('game secret missing')
 const password=keyed(secret,'database')
 const pool=new pg.Pool({host:maintenance.host,port:maintenance.port,user,password,database:db,
  max:2,idleTimeoutMillis:15000,connectionTimeoutMillis:4000,statement_timeout:4000,application_name:'nebs-campus'})
 pool.on('error',e=>console.error('campus pool',e.code))
 try{
  try{await pool.query('SELECT 1')}
  catch(e){
   if(!['3D000','28000','28P01'].includes(e.code))throw e
   await provision(maintenance,password)
  }
  await pool.query(schema)
  await refreshScores(pool)
  return pool
 }catch(e){await pool.end();throw e}
}
export function installation(env){
 const origin=new URL(env.IDENTITY_DATABASE_URL)
 return {secret:env.CAMPUS_SECRET,maintenance:{host:origin.hostname,port:Number(origin.port)||5432,
  user:decodeURIComponent(origin.username),password:decodeURIComponent(origin.password),connectionTimeoutMillis:5000}}
}
