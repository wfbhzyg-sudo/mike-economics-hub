// The same preview, commit, management and simulation functions as free play.
// Only the temporary school's state is mutated.
export const steps=[
 ['选一块地','在地图上拖动可以画楼。点下方按钮，在校门附近试画一栋 12 × 8 格的教学楼。','试画楼体','shell'],
 ['看清预算','绿色区域是施工预览。按每格 ¥260 计价，确认后扣 ¥24,960。','确认建造','confirm'],
 ['安排教室','点「教室」后在楼内拖画。试把教室靠外墙放，让课桌能接收到自然光。','画一间教室','class'],
 ['留出过道','第一排给学生通行，其余位置自动排课桌。确认后看看顶栏的学位数。','确认教室','confirm'],
 ['解决午餐','在教室旁放食堂，留出中间通道。路太远时，学生可能赶不上热餐。','建设食堂','cafe'],
 ['连通校门','通道可以缩短通勤时间。这次给路面加雨棚，减少雨天疲劳。','铺设带棚道路','road'],
 ['准备开学','点「招生」可以调整学费并分批录取。先招 12 人组成第一个班。','录取 12 人','admit'],
 ['聘任教师','叶青擅长语文和数学。校务里能比较教师日薪和代课支出，签约会立即扣款。','聘请叶青','hire'],
 ['安排课程','选学术课表，安排语文、数学、英语和科学。还没聘到老师的课程由代课教师接手。','排好四节课','plan'],
 ['调整视角','电脑用 WASD 移动，Q / E 旋转，＋ / − 缩放。触屏双指平移、捏合或旋转。','看看屋顶','roof'],
 ['开学第一天','学生从校门走到教室、食堂。开课后，点「跟随学生」可以查看每一段行程。','开始上课','start'],
 ['观察路线','跟着第一位学生走。留意行走路线和午餐排队时间。','跟随学生','follow'],
 ['核对结果','快进至放学。点当天报告里的满意度明细，就能找到影响体验的因素。','快进到放学','finish']
]
export function explain(el,i){
 const [title,description,label]=steps[i]
 el.innerHTML='<div><small>建校实习　'+(i+1)+' / '+steps.length+'</small><button data-a="lobby">退出</button></div><h3>'+title+'</h3><p>'+description+'</p><button class="next" data-a="coach">'+label+'　→</button>'
}
