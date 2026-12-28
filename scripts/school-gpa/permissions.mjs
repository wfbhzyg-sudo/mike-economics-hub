import {managedWriter} from './merge-scope.mjs';
import {isDemo} from '../../homework-server/demo-access.mjs';
export const grantId=id=>'school-grant:'+id;
export function pilotId(){
 return process.env.SCHOOL_GPA_PILOT?JSON.parse(process.env.SCHOOL_GPA_PILOT).teacherId:null;
}
export function permission(teacher,record){
 const pilot=pilotId()===teacher;
 const blocked=pilot||isDemo({id:teacher})||process.env.SCHOOL_GPA_MANAGED==='0';
 const granted=record?record.teacherId===teacher&&record.enabled===true:managedWriter(teacher);
 return {pilot,blocked,enabled:!blocked&&granted,revision:record?.revision||0};
}
export async function checkGrant(client,id,table='homework.records'){
 const {rows}=await client.query("SELECT data FROM "+table+" WHERE kind='school-grant' AND id=$1",[grantId(id)]);
 return permission(id,rows[0]?.data);
}
export const accountKey=id=>'school-account:'+id;
export const lockAccount=(c,id)=>c.query('SELECT pg_advisory_xact_lock(hashtext($1))',[accountKey(id)]);
