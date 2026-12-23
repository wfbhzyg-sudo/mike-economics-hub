// Never re-sign edited items from counts, file sizes, or document-wide page ranges.
// Only a separately reviewed, pinned release can transition Phase 4 items to ready.
import {createStore} from '../../homework-server/store.mjs';
import {requirePublishable} from '../../homework-server/library-model.mjs';
import {phase4Binding,verifyPhase4} from '../../homework-server/phase4-integrity.mjs';
import {pathToFileURL} from 'node:url';
export function inspectReviewed(items){
  let alreadyConfirmed=0;
  for(const q of items){
    if(!phase4Binding(q)||q.deletedAt)continue;
    verifyPhase4(q);
    if(q.status==='ready'){
      requirePublishable(q);
      if(q.type==='short')alreadyConfirmed++;
    }
  }
  return {confirmedNow:0,alreadyConfirmed,readOnly:true};
}
export async function confirmVerifiedPhase4WrittenFrqs({dbUrl=process.env.DATABASE_URL||'postgres://127.0.0.1:55439/postgres',schema=process.env.HOMEWORK_DB_SCHEMA||'homework_dev',owner=process.env.AP_BANK_OWNER_ID||'adcf3de6-5a8a-4df1-8764-ecac93ac5702'}={}){
  if(new URL(dbUrl).hostname!=='127.0.0.1'||schema!=='homework_dev')throw Error('只允许本地验收');
  const db=createStore(dbUrl,schema);
  try{return inspectReviewed(await db.find('library-question',{owner}));}
  finally{await db.pool.end();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log(await confirmVerifiedPhase4WrittenFrqs());
