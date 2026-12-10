const element=id=>document.getElementById(id);
const make=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el;};
export function showMergeClasses(work,classes,primary){
  const host=element('merge-classes');host.replaceChildren(make('legend','同列登记的其他教学班'));
  const current=classes.find(c=>c.id===primary);
  const others=classes.filter(c=>c.id!==primary&&current?.term&&c.term===current.term&&c.course===current.course&&work?.classIds?.includes(c.id));
  host.hidden=!others.length;
  for(const c of others){
    const label=make('label',''),check=document.createElement('input');check.type='checkbox';check.value=c.id;
    label.append(check,document.createTextNode(c.name));host.append(label);
  }
}
export function bindingValues(form){
  const data=Object.fromEntries(new FormData(form));
  const others=[...element('merge-classes').querySelectorAll('input:checked')].map(c=>c.value);
  if(others.length)data.classIds=[data.classId,...others].sort();
  return data;
}
export async function showMergeInbox(api,run){
  const host=element('merge-inbox');host.hidden=false;
  async function refresh(){
    const data=await api('school-connection/requests');
    const list=element('merge-pending');list.replaceChildren();
    if(!data.requests.length){list.textContent='暂无待审批申请';return;}
    for(const request of data.requests){
      const p=make('article','');p.append(make('h3',request.title));
      p.append(make('p',[request.teacher,request.term,request.schoolCourse,'学校开课 '+request.courseId,'模块 '+request.typeId,'满分 '+request.maximum,'权重 '+request.weight,request.scorePolicy==='raw'?'按实分登记':'等比换算'].join(' · ')));
      p.append(make('p',request.classCounts.map(c=>c.name+' '+c.matched+' 人').join('、')+'；合并后 '+request.matched+' 人，其中跨班重复 '+request.duplicate+' 人'));
      const detail=make('details','');detail.append(make('summary','核对逐人名单'));
      const ul=make('ul','');detail.append(ul);p.append(detail);
      let fetching=false;
      detail.ontoggle=run(async()=>{
        if(!detail.open||fetching||ul.childElementCount)return;
        fetching=true;ul.textContent='正在读取名单…';
        try{
          const {members}=await api('school-connection/inspect',{id:request.id,version:request.version});
          ul.replaceChildren(...members.map(s=>make('li',[s.name,s.number,s.classes.join('、')].join(' · '))));
        }catch(e){ul.textContent='合起再展开可重试';throw e;}finally{fetching=false;}
      });
      const label=make('label','审批意见'),note=make('textarea','');note.maxLength=400;label.append(note);p.append(label);
      for(const [decision,title] of [['approved','批准合列范围'],['rejected','退回申请']]){
        const btn=make('button',title);btn.type='button';btn.onclick=run(async()=>{
          await api('school-connection/decide',{id:request.id,version:request.version,decision,note:note.value});
          await refresh();element('status').textContent=decision==='approved'?'已批准合列范围，学校写入权限需另行开启':'申请已退回';
        });p.append(btn);
      }
      list.append(p);
    }
  }
  element('refresh-merges').onclick=run(refresh);
}
