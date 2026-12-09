const el=id=>document.getElementById(id);
const node=(tag,text)=>{const element=document.createElement(tag);if(text!=null)element.textContent=text;return element;};
export async function setupReviews({api,run,select}){
  const {classes}=await api('co-review/classes');if(!classes.length)return;
  const picker=el('review-classes'),list=el('review-list'),next=el('next-reviews'),detail=el('submission-review');
  select(picker,classes,c=>c.term+' · '+c.name);el('collaboration').hidden=false;
  let offset=0,view=0,selected='';
  function path(action,query){return 'co-review/'+action+'?'+new URLSearchParams({class:picker.value,...query});}
  async function open(id){
    const version=++view;selected=id;detail.replaceChildren();
    const sub=await api(path('detail',{submission:id}));if(view!==version)return;
    detail.append(node('h3',sub.title+' · '+sub.name));if(sub.text)detail.append(node('p',sub.text));
    for(const q of sub.questions){
      const article=node('article');article.append(node('h4',q.id+' · '+(q.prompt||'查看题图')));
      if(q.criteria)article.append(node('p','评分依据 · '+q.criteria));
      if(q.answer)article.append(node('p','学生作答 · '+q.answer));
      q.files.forEach((file,i)=>{const link=node('a','附件 '+(i+1));link.href='/api/homework/'+path('file',{submission:id,question:q.id,file});link.target='_blank';link.rel='noopener';article.append(link,document.createTextNode('　'));});
      const form=node('form');
      function field(tag,title,value){const label=node('label',title),input=node(tag);input.value=value??'';label.append(input);form.append(label);return input;}
      const score=field('input','得分（本题满分 '+q.max+'）',q.draft?.score);score.type='number';score.step='any';score.required=true;score.min='0';
      const evidence=field('textarea','作答依据',q.draft?.evidence),feedback=field('textarea','给学生的反馈',q.draft?.feedback);
      evidence.maxLength=feedback.maxLength=4000;form.append(node('button','保存本题批阅草稿'));
      form.onsubmit=run(async()=>{
        if(version!==view||selected!==id)return;
        const sent=sub.revision;
        await api(path('draft',{submission:id}),{question:q.id,revision:sent,jobId:sub.jobId,score:Number(score.value),evidence:evidence.value,feedback:feedback.value});
        if(view===version){sub.revision=sent+1;el('status').textContent='已保存草稿，任课教师可继续复核并发布';}
      });
      article.append(form);detail.append(article);
    }
  }
  async function page(){
    const key=picker.value,start=offset;
    const result=await api(path('queue',{offset:start}));if(picker.value!==key||start!==offset)return;
    if(!start&&!result.rows.length)list.textContent='当前没有可协作批阅的作答';
    for(const row of result.rows){const button=node('button',row.name+' · '+row.title);button.onclick=run(()=>open(row.id));list.append(button);}
    offset+=result.rows.length;next.hidden=!result.more;
  }
  next.onclick=run(page);picker.onchange=run(async()=>{view++;offset=0;selected='';next.hidden=true;list.replaceChildren();detail.replaceChildren();if(picker.value)await page();});
}
