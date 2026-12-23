import {bankQuery} from '../../homework-server/bank-query.mjs';

// Exercise the same server page, restore, and bulk filters as the real teacher tab.
export async function fixtureBank(page,units,questions,delay,uses=[]){
 const db={
  list:async kind=>kind==='library-unit'?units:kind==='assignment'?uses:[],
  find:async()=>questions,
  getMany:async ids=>questions.filter(q=>ids.includes(q.id)),
  query:async()=>({rows:[0,2].map(i=>({id:'biology'+i,unitId:'biology-unit-1',correct:i+1,total:10,version:'1'}))}),
 };
 await page.route('**/api/homework/library/catalog*',r=>r.fulfill({json:{units}}));
 await page.route('**/api/homework/library/questions?*',async r=>{
  const query=new URL(r.request().url()).searchParams;
  if(query.has('maxAccuracy'))await delay;
  const cartIds=query.get('op')==='cart'?r.request().postDataJSON().ids:undefined;
  const json=await bankQuery({db,user:{id:'tester'},query,cartIds,canTeach:()=>true,canEdit:()=>true,forTeacher:q=>q});
  await r.fulfill({json});
 });
}

export async function settledBank(page){
 await page.waitForFunction(()=>document.querySelector('#bank-list')?.getAttribute('aria-busy')==='false'&&
  document.querySelector('#bank-select-all')?.textContent==='全选题目');
}
