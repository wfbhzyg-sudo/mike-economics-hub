// Isolated rules replay, same prebuilt 60-pupil campus and fee policy in both runs.
import assert from 'node:assert/strict'
import {showcaseExample} from '../src/game/nebs.js'
import {network} from '../src/game/architect.js'
import {progress} from '../src/game/growth.js'
import {agenda} from '../src/game/calendar.js'
import {brief,projects} from '../src/game/projects.js'
import {archive,readArchive} from '../src/game/archive.js'
import {transition} from '../server/rules.js'
console.log('strategy,day,students,funds,score,plan,won,medals')
for(const engaged of [false,true]){
 let a={state:showcaseExample(),trail:[]}
 a.state.count=60
 progress(a.state,network(a.state),true)
 const go=action=>{a=transition({...a,action})}
 const office=op=>go({type:'office',op})
 for(let day=1;day<=125;day++){
  if(day>5&&day%5===1){
   const id=projects[Math.floor((day-6)/5)%6].id
   const low=brief(a.state,id).partner?.id==='aid'||id==='aid'
   office({type:'fee',fee:low?400:600})
   office({type:'project',id})
  }
  if(day>65&&engaged){
   const {key,choices}=agenda(day)
   const id={storm:'gear',rain:'coat',visit:'evening',club:'sponsor',grant:'mentor'}[key]
   const choice=choices.find(x=>x.id===id)||choices[1]
   if(a.state.office.fee!==400||!['storm','rain','lesson'].includes(key))go({type:'decide',id:choice.id})
  }
  go({type:'settle',day})
  if(day%5)continue
  const s=a.state,p=s.history.at(-1).project
  assert(a.score<=5000&&s.history.length<=100)
  assert.equal(readArchive(archive(s)).day,s.day)
  console.log([engaged?'active':'fees',day,s.count,s.funds,a.score,p?.id,p?.won,Object.values(s.medals||{}).reduce((x,y)=>x+y,0)].join(','))
 }
}
