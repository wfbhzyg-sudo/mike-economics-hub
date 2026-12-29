const fs=require('fs')
function writeBook(title,filename,brief,list,pre,headings){
const notes='若 Gemini 仅返回图片，仍需建模、减面、材质、绑定和 GLB 导出。正式接入时由程序端添加 GLTFLoader，按 ID 替换并复测。请保留程序模型作加载失败时的备用。提交前检查尺寸、原点、通道、俯视辨识度和授权，别把整批 Prompt 一起发给生成器。'
const prompt=([b,id,n,where,p])=>brief+'\n\n本单 '+id+' / '+n+'\n'+p

const md='# '+title+'\n\n'+pre+'\n\n'+notes+'\n\n'+list.map(a=>'## 第 '+a[0]+' 批 · '+a[1]+' '+a[2]+'\n\n接入点 `'+a[3]+'`\n\n```text\n'+prompt(a)+'\n```').join('\n\n')
fs.writeFileSync('../'+filename+'.md',md)
let html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>body{max-width:900px;margin:4vw auto;background:#faf6ec;color:#292f2e;font:16px/1.8 system-ui;padding:0 5vw}h1{font-family:"Songti SC",serif;line-height:1.25}h2{font-size:18px;color:#ac4128;margin-top:35px}section{background:#fffefa;border:1px solid #d8d0bd;border-radius:12px;padding:16px 20px;margin:13px 0}small{color:#49645c}button{float:right;background:#265b4e;color:white;border:0;border-radius:8px;font:600 14px system-ui;padding:9px 14px;cursor:pointer}b{display:block;font-size:18px}summary{cursor:pointer;font-weight:600;color:#286250}pre{white-space:pre-wrap;font:14px/1.7 system-ui;user-select:all}@media(max-width:510px){button{float:none;margin-bottom:10px}}</style><h1>'+title+'</h1><p>'+pre+'</p><p>'+notes+'</p>'
for(let [i,a] of list.entries()){
 if(a[0]!==list[i-1]?.[0])html+='<h2>第 '+a[0]+' 批　'+headings[+a[0]-1]+'</h2>'
 html+='<section><button>复制完整提示词</button><b>'+a[1]+'　'+a[2]+'</b><small>'+a[3]+'</small><p>'+a[4]+'</p><details><summary>查看完整提示词</summary><pre>'+prompt(a)+'</pre></details></section>'
}
html+='<script>document.querySelectorAll("button").forEach(b=>b.onclick=async()=>{let s=b.parentNode,p=s.querySelector("pre");try{await navigator.clipboard.writeText(p.textContent);b.textContent="已复制"}catch{ s.querySelector("details").open=true;let r=document.createRange();r.selectNodeContents(p);let t=getSelection();t.removeAllRanges();t.addRange(r);b.textContent=document.execCommand("copy")?"已复制":"请手动复制选区"}setTimeout(()=>b.textContent="复制完整提示词",2200)})</script></html>'
fs.writeFileSync('../'+filename+'.html',html)
}
const brief=`你是《NEBS Simulator》校园模拟经营游戏的三维美术。只制作本单列出的一个原创资产或一组变体。参考本次 Demo 截图的模型比例与结构。目标是适合 Three.js 正交俯视的手绘微缩建筑，哑光低多边形、清楚剪影、暖褐细边、浅色高光。阳光在左上方，实机控制光照、投影和轮廓，不把高光、阴影或描线烘进贴图。红砖 #C75D42、浅石 #FFEDCD、深灰屋顶 #50526A、墨绿 #247358、蜂蜜黄 #FFC541、制服 #243458。远景仍需读得清，不做写实高频材质。避免品牌、校徽、可读文字、真实学生肖像、其他游戏的模型或图标。
场景单位米，Y 朝上，正面 +Z，物件原点在底面中心，变换归一。尺寸一律宽 × 深 × 高。对齐 2 m 放置格，内部细节可以小于一格。碰撞和导航由程序负责。材质尽量 1–2 种，优先顶点色或共享 1024² 图集。每件按任务 ID 命名。
若支持三维交付，请输出可编辑源文件、独立 GLB 2.0、正交预览图和含尺寸、三角面数、材质、挂点、动画与授权来源的清单。若只能生成图片，请交一张无透视的正面、背面、右侧、顶部四视图设计板，浅暖灰纯底，四视图严格一致，另附一张俯角 42° 的三分之四预览。不要声称图片是可导入的模型。`
const list=[
['01','ARC_01','红砖连拱','campus.js · arch','做 4 × 0.58 × 4 m 的校园外廊单跨。两侧各半柱，红砖拱圈突起，顶心一块浅色梯形石，石基高 0.4 m。中间通行净宽 3.1 m，拱洞真实镂空。楼上深色栏杆单独节点，可隐藏。加一张连续三跨、上下三层拼接检查图。上限 1800 三角面。'],
['01','STU_01','校服学生','people.js · part','虚构学生，身高 1.78 m 为游戏显示比例，约三头身，肩宽 0.5 m，深色短发、靛蓝制服、米白衬衣、红色领结。背包独立，提供黄、青、橙三色。不要真人脸或校徽。脚下中心为原点，骨架含双臂、腿、背包挂点 backpack 和右手挂点 hand_R。原地循环 Idle、Walk，另交 HoldUmbrella，脚步不滑。近景 2200、远景 450 三角面。'],
['01','STALL_ART','美术社摊位','art · booth','占地 4 × 2 m，最高 2.95 m。木柜、珊瑚橙与米白条纹棚、四幅不同色块小画和画笔筒，棚下通透。柜台朝 +Z，两侧各一根木柱，正面前方留交互点 service。遮篷独立节点，底面不得超格。上限 1400 三角面。'],
['01','TREE_01','香樟树池','tree · tree','树池必须收在 2 × 2 m 内，高 0.45 m，陶红圆形。树高约 5 m，树冠可从离地 2.6 m 处起向两侧伸展，最大直径 3.5 m。用 5–8 组错落的块面表现圆冠，双色叶片体积，粗细分枝，避免透明叶片。提供春绿、秋黄两种色板，近景 950、远景 180 三角面。'],
['02','WALL_01','窗间与绿篷','campus.js · windowBay','单段 4 × 0.3 × 4 m，浅石窗楣、突出窗台、深棕色窗棂、分三扇的蓝灰窗面。上层红砖与首层浅灰横缝石墙两个变体。绿篷单独节点，外挑 1.3 m。可重复横向拼接，避免每块都画相同污迹。每个变体 800 三角面。'],
['02','GATE_01','双院中央门洞','campus.js · central','单跨 6 × 4 × 8 m，沿局部 Z 轴穿过，导入会旋转 90°。首层大拱跨净宽 5.34 m，中心高约 4.8 m，上层双窗。正反两面可见，洞内有砖券和浅石腰线。请将 0.8 m 墙脚、主体、屋顶分开以支持剖视。上限 3200 三角面。'],
['02','CLOCK_01','游戏钟楼','campus.js · central','这是为游戏加的视觉地标。4.45 × 3.1 × 15 m，窄高红砖体，四坡深灰尖屋顶，入口墨绿双门。三个外立面的米色钟盘直径 2.4 m，时针与分针各以轴心作原点并独立命名。屋顶小旗用纯色。保留三层比例，钟盘在远景仍清楚。上限 3200 三角面。'],
['02','STALL_STAR','天文社摊位','star · booth','与 STALL_ART 相同的 4 × 2 m 占地、2.95 m 高度和木制框架。蓝白条纹棚，台上一个可辨认的带环行星和三颗小行星，旁边加短筒望远镜。正面交互点 service，顶棚可隐藏。不要文字。上限 1700 三角面。'],
['02','BENCH_01','花箱长椅','seat · bench','总占地 4 × 2 m。长 2.7 m 的蜂蜜木三条座板、两条靠背，墨绿金属支脚，左端一只陶盆黄花。座高 0.52 m，最高 1.15 m。两个 seat 挂点朝 +Z，窄扶手，四视图标明地面投影。上限 650 三角面。'],
['02','PAV_01','读书凉亭','tent · asset','4 × 4 × 3.55 m，浅青绿双坡雨篷、四根细钢柱、两排面对面长椅与一张原木桌。屋面和棚内桌椅分组，支持俯视剖开。屋顶禁止文字。上限 1500 三角面。'],
['02','LAB_01','创作工坊','lab · asset','可独立放置的一层工作室，地基 8 × 6 m，最高约 5.4 m。红砖两侧墙、浅色窗边、深灰双坡顶、墨绿雨篷。朝 +Z 一侧开放，可见四组双人工作台、蓝黄椅、黑板与画架。屋面、前墙、家具独立，入口锚点 entry 在前沿中央。近景 5200、远景 950 三角面。'],
['03','PLAY_01','活动院滑梯','campus.js · play','12 × 10 m 薄荷绿软垫，中心橄榄色区域。中央柠檬绿攀爬柱、银灰色滑道、暖黄小顶、侧面橙色绳网，设备高 3.8 m。软垫与设施分开，整体方向滑向 +Z，控制绳网面数。上限 2300 三角面。'],
['03','PHONE_01','蓝色电话亭','campus.js · play','亮青蓝色复古方形校园电话亭，1.6 × 1.6 × 3.2 m。深蓝灰玻璃、细浅蓝格栅、微弧顶、空白米色标牌。门独立、原点沿门铰链。远景避免玻璃反光噪点。上限 850 三角面。'],
['03','GARDEN_01','沙坑套件','campus.js · play','分别交付直径 6.3 m 的圆沙坑和 5 × 3 m 的长方沙坑，高度均为 0.45 m。浅黄细沙，深浅交错短木桩边框，圆坑不超过 28 段，长方坑用木板。独立文件和原点，无人物。合计 1400 三角面。'],
['03','UMB_01','雨伞','people.js · umbrella','小型八片折伞，打开后直径 1.18 m，全高 1 m，握柄作原点，对接 STU_01 的 hand_R。暖黄、珊瑚红、蓝绿和海蓝四个纯色变体，共用网格。提供撑开和收起两态，近景 380、远景 80 三角面。'],
['03','STAFF_01','花园值班老师','people.js · 成人变体','虚构成年教师，约 2 m 高的游戏显示比例，四头身，棕色针织外套、深蓝裤、米色衬衫和文件夹。和学生轮廓区分明显，与 STU_01 尽量共用骨架，原地 Idle 与 Walk。上限 2200 三角面。']
]
const pre='Demo 已可独立运行。这份清单用于替换程序几何，首批只需 4 个样品。后续按批次继续。所有尺寸为游戏单位，非学校测绘尺寸。'
writeBook('双院 Demo · Gemini 资产与提示词','Gemini-双院资产与提示词',brief,list,pre,['比例与画风样品','可交互建筑与设施','校园地标与角色补件'])
const campusBrief=brief.replace('场景单位米','全校模型按平面图比例建模，下列数字使用全校视图的相对单位').replace('对齐 2 m 放置格，内部细节可以小于一格。','保留标注占地和相对高度。只做外观，不加周边场地、人物、校名、校徽或文字。')
const extras=[
 ['01','HALL_09','综合楼主屋顶','plan.js · hall','制作综合楼中部的 54 × 25 × 1 深灰大跨屋顶组件，中央排布 6 道长度 21、宽 3.85 的蓝灰条形天窗，长轴沿 Z，窗条间距 9。浅米收边和细钢肋。只替换中央屋盖，台阶状场馆各翼由程序定位。上限 2400 三角面。'],
 ['01','DORM_67','学生宿舍标准楼','plan.js · residence','制作 6、7 号楼共用的 53 × 20 × 16.5 四层宿舍。长边沿 X，青灰双坡顶，屋脊沿 X，屋顶小窗可隐藏。首层米色石材，其余红砖，每层 14 开间。两条长立面中轴分别开门，保留入口雨篷。两翼不能扩宽，楼间花园与连廊另做。上限 6500 三角面。'],
 ['01','CANTEEN','学生食堂','plan.js · residence','一座低矮两层红砖食堂，主体 51 × 21 × 7.2，中心位于原点。正面沿 X，左侧保留小凸间，门厅在 +Z 方向，宽 36、外挑 3、高 3.6，深绿米白条纹篷独立。横窗、米白檐口、灰色平顶。上限 4800 三角面。'],
 ['02','COURT_GAZEBO','宿舍花园亭','plan.js · residence','单座轻巧的木亭，屋面直径 9，整体高 6.7。六根细木柱分布在直径 6 的圆上，浅石圆台直径 8.6，青绿色六边攒尖顶和一枚小金顶。两侧可通行，不含小路和树。上限 1500 三角面。'],
 ['02','WATER_BRIDGE','跨水步桥','plan.js · water','跨水方向 X，桥面 14 × 10 × 0.41，米色石板，沿长边各七根赭红立柱、米色压顶，整体高 1.56。面板和栏杆分别命名，支持沿 Z 缩至宽 9 的第二种规格，两个端点与路面无缝相接。上限 1200 三角面。'],
 ['02','FIELD_LIGHT','运动场灯杆','sports.js · sports','一根立在足球场边的灯杆，整体高 14.1，深蓝灰圆柱灯杆直径 0.38。顶部 4.9 × 0.85 × 2.2 灯箱，五块米白灯面朝 +Z，灯面独立材质，由程序决定是否发光。在远景下保持简洁的直线轮廓。上限 600 三角面。']
]
writeBook('全校地图 · Gemini 增补资产','Gemini-全校增补资产与提示词',campusBrief,extras,'先做第一批建筑样件，第二批补景观。与双院清单配套使用。尺寸来自游戏中的 300 × 280 相对格网，不对应学校实测尺寸。地块、桥位、道路、跑道线与广场高差由 Three.js 保持，生成时只需附相应实机截图。',['主体建筑','景观与设施'])

const modularBrief=brief.replace('2 m 放置格','3 m 放置格')+'\n校长模式让玩家自己画楼体与房间。只做可重复拼装的独立件，室内家具禁止附带整间房、地板或墙。每件保留俯视图可辨的主色。'
writeBook('校长模式 · Gemini 模块资产','Gemini-校长模式资产与提示词',modularBrief,[
 ['01','WALL_3','红砖窗墙','drafting.js · wall','单跨 3 × 0.24 × 3.78 m，窗洞居中，白色窗楣和窗台、深棕十字窗框、蓝灰玻璃，底部 0.5 m 为灰白横纹石。左右端面平直，横拼 6 跨检验接缝。外立面朝 +Z。另交同尺寸无窗米白内隔墙，完整和 0.72 m 高剖视节点分开。每跨 450 三角面以内。'],
 ['01','ENTRY_3','可换位门洞','drafting.js · wall','外门单跨 3 × 0.28 × 3.78 m。居中留 2 × 2.9 m 通行净空，两侧砖垛，米白过梁，墨绿窄雨棚独立节点。附同宽室内浅木门框变体。剖视只保留短墙、门槛标识，不放门扇。每件 500 三角面以内。'],
 ['01','DESK_PAIR','双人课桌','drafting.js · furniture · class','放进一个 3 × 3 m 格。桌面宽 2.16 m，桌心在 z = −0.45 m，顶高 1.26 m。两把墨绿椅子朝 −Z，座位中心 x = ±0.59 m，z = 0.53 m。桌上放一本蓝书和一张没有文字的纸，桌腿深灰。总计 350 三角面以内。'],
 ['01','CAFE_3','三人餐桌','drafting.js · furniture · cafe','直径 1.62 m 的米白圆桌，桌心向右偏 0.29 m，顶高 1.2 m。珊瑚色圆凳三个，中心坐标 x,z 分别为 (0.29,1.08)、(0.29,−1.08)、(−0.88,0)，用餐盘区分于课桌。总计 500 三角面以内。'],
 ['02','DORM_PAIR','双层床','drafting.js · furniture · dorm','一组双层床占 3 × 3 m 单格。床宽 1.3 m、长 2.25 m，床心 x = 0.56 m，木质护栏和海蓝被褥。左侧保留过道与一盏小夜灯。上铺可隐藏，俯视仍能看到两套不同色的枕头。上限 650 三角面。'],
 ['02','LAB_PAIR','双人工坊桌','drafting.js · furniture · lab','宽 2.16 m 的工作台，紫色椅背，两把椅子与 DESK_PAIR 位置一致。青色显示屏、原木零件盒和小型积木样品，整体高度不超过 1.9 m，避免细电线。上限 480 三角面。'],
 ['02','BRIDGE_3','拼装桥面','drafting.js · architecture','3 × 3 × 0.35 m 的模块，浅色木板，底部深棕横梁。板缝沿 Z 方向，没有固定护栏。提供沿 X 方向连续铺两格和四格的拼接预览。上限 160 三角面。']
],'以本版 3 米格为准。先将校长实机预览中的室内图附给 Gemini，再分单复制。程序已内置基础模型，这些美术件可后续替换。',['楼体和基本教学','住宿、工坊和过河'])
