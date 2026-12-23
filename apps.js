// Add an item here to add another application. A custom app may provide logo and image.
window.HUB_APPS = [
  { id: 'homework-submit', shortName: '作业提交', name: '电子作业工作台', entryLabel: '进入作业工作台', url: '/homework/', theme: 'course', template: 'course-art', subject: 'macro', kind: 'homework', caption: '图片 · PDF · 文字', description: '提交作业、查看教师反馈', artLabels: { subject: '电子作业', kind: '工作台', english: 'MIKE HOMEWORK', wordmark: 'Review.', 'book-kind': 'Every thought matters', companion: 'AI', note: '本地批改 · 教师复核' }, contents: ['图片与 PDF 提交', '文字作答', '逐题反馈', '学习记录'] },
  { id: 'bookself', caption: '阅读 · 思考 · 推演', shortName: 'Bookself', name: 'Bookself', url: '/enter/bookself', template: 'bookself-art', theme: 'bookself', description: '阅读、解释与经济学模型' },
  { id: 'econquest', caption: '在冒险中理解经济学', shortName: 'Econquest', name: 'Econquest', url: '/enter/econquest', template: 'econquest-art', theme: 'econquest', description: '三绳推导与经济学探索' },
  { id: 'resources', caption: '课程 · 真题 · 竞赛', shortName: '资料库', name: '资料库', entryLabel: '进入资料库', url: 'https://www.wolai.com/onHKAyrYS27ZWDVfHAUna1', template: 'resources-art', theme: 'resources', description: 'AP、IGCSE、历年真题与经济竞赛资料' },
  { id: 'nebs', caption: '模拟实战 · 智赢未来', shortName: 'NEBS', name: 'NEBS 模拟股票大赛', entryLabel: '进入 NEBS 比赛', url: 'https://moni.10jqka.com.cn/mnweb/match-platform/outShare.html?competition_id=2060290&competition_categories=156_001&backwash_type=hexin&client_userid=WUcEY&back_source=wxhy&share_hxapp=isc&fontzoom=no', template: 'nebs-art', theme: 'nebs', description: '第三期模拟股票交易大赛' },
  { id: 'micro-materials', shortName: '微观材料', name: 'AP 微观学习材料', entryLabel: '进入微观学习材料', url: 'https://www.wolai.com/8bZk12F5qDGB5bw9EzJS26', theme: 'course', template: 'course-art', subject: 'micro', kind: 'materials', caption: '考纲 · PPT · 复习笔记', description: '白皮书、考纲、PPT 与复习笔记' },
  { id: 'macro-materials', shortName: '宏观材料', name: 'AP 宏观学习材料', entryLabel: '进入宏观学习材料', url: 'https://www.wolai.com/2ePCpWjmYeWXzuCp3xS1Mn', theme: 'course', template: 'course-art', subject: 'macro', kind: 'materials', caption: '考纲 · PPT · 复习笔记', description: '教案、白皮书、考纲、PPT 与复习笔记' }
];

// One catalog feeds both the flat view and the notebook, including in-place sign-in.
window.readClassroomApps=async function({signal,strict=false}={}){
  const base=window.HUB_APPS;
  const general=base.filter(app=>!['micro-materials','macro-materials','econquest','nebs'].includes(app.id));
  try{
    const response=await fetch('/api/portal/my-courses',{cache:'no-store',signal});
    if(!response.ok)throw Error('课程暂不可用');
    const {role,courses}=await response.json();
    if(role!=='student')return base;
    const ids=new Set(courses.map(c=>c.id));
    const visible=base.filter(app=>{
      if(app.id==='micro-materials'||app.id==='macro-materials')return ids.has(app.subject);
      if(app.id==='econquest'||app.id==='nebs')return ids.has('micro')||ids.has('macro');
      return true;
    });
    return [...visible,...courses.map(c=>({id:'pack-'+c.id,name:c.name,shortName:c.name,
      entryLabel:'进入课程',url:'/homework/#library/course/'+encodeURIComponent(c.id)}))];
  }catch(error){if(strict)throw error;return general;}
};
