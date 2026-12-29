// Rebuild the offline comparison after changing the balance or example.
import {writeFileSync} from 'node:fs'
import {example,schoolDay,network,settle,edit} from '../src/game/architect.js'
import {decide} from '../src/game/calendar.js'
const school=example()
settle(school,schoolDay(school,network(school)))
const covered=edit(school,{type:'cover',a:[13,23],b:[20,23]}).state
const cases=[school,covered].map(s=>['normal','coat','escort'].map(id=>{
 const state=decide(s,id).state
 const r=schoolDay(state,network(state)).report
 return {joy:r.joy,result:r.learning,balance:r.cash.closing,build:r.cash.construction,net:r.income-r.upkeep,
  walk:r.travel,exposed:r.event.uncovered,covered:r.event.sheltered,penalty:r.event.wetPenalty,fee:r.event.cost}
}))
writeFileSync('../校长抉择-雨天试算.html',`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NEBS Simulator · 雨天试算</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#faf6e9;color:#183b35;font:15px/1.6 system-ui,"PingFang SC",sans-serif}
main{width:min(1050px,92%);margin:auto;padding:24px 0 48px}
header,nav,.row{display:flex;align-items:center;justify-content:space-between;gap:8px}header{padding-bottom:17px;border-bottom:1px solid #b3bdae;font-weight:700}
a,button{font:inherit;font-weight:650;text-decoration:none;border-radius:9px;border:0;cursor:pointer;padding:9px 15px}
button{background:#e4e9dc;color:#1b4136}a,button[aria-pressed=true]{background:#1d6150;color:white}button:hover{outline:2px solid #a46923}
h1,h2{font-family:"Songti SC",serif;line-height:1.25}h1{text-wrap:balance;font-size:clamp(26px,4vw,45px);margin:24px 0 9px}p{margin:6px 0 16px;color:#425c57}
.layout{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:23px 0}
section,article{border-radius:16px;background:white;border:1px solid #d4d7c8;padding:21px}
article{background:#143d37;color:#f9f6e7;border-color:#143d37}
article .row{border-bottom:1px solid #ffffff33;padding:7px 0;flex-wrap:wrap}
.row b{font-variant-numeric:tabular-nums}article span{color:#c7e9d9}article strong{font-size:26px;color:#ffe4a2}
label{display:flex;align-items:center;gap:8px;font-size:16px;cursor:pointer;font-weight:650}input{width:20px;height:20px;accent-color:#1e674e}
nav{margin:8px 0 12px;justify-content:flex-start;flex-wrap:wrap}
h2{font-size:22px;margin:0 0 14px}
section small{display:block;color:#5b685d;margin:6px 0 18px}
#compare{color:#ffe8b6;font-size:13px;margin-top:14px}
figure{margin:12px 0}img{width:100%;border-radius:12px;display:block}
footer{color:#52675d;font-size:13px}
@media(max-width:760px){.layout{grid-template-columns:1fr;gap:12px}section,article{padding:16px}body{font-size:14px}main{padding-top:13px}button,a{padding:7px 10px}nav{gap:5px}img{max-width:390px;margin:auto}}
</style></head>
<body><main>
<header>NEBS Simulator　/　校长实验室<a href="NEBS Simulator-横屏校长版.html">进入游戏 ↗</a></header>
<h1>下雨了，买雨衣还是建雨棚？</h1>
<p>三层示例学校的第 2 天。你有 12 名学生和 ¥12,685。今天小雨，露天步行多用 45% 的时间，第 5 天还有大雨。</p>
<div class="layout"><section><h2>今天怎么安排</h2>
<nav id="options" aria-label="今日抉择"><button>照常上课</button><button>配发雨衣</button><button>教师护送</button></nav>
<p id="desc"></p>
<label><input type="checkbox" id="build">同时为操场通道加 8 格雨棚</label>
<small>一次支出 ¥880，之后每天计入维护费。雨棚可长期使用，投入使用后拆除可回收 ¥572。</small>
<div class="row">人均露天步行<b id="walk"></b></div><div class="row">人均棚下步行<b id="shelter"></b></div>
<div class="row">全天人均通行用时<b id="time"></b></div>
</section>
<article aria-live="polite"><div class="row"><span>放学后余额</span><strong id="cash"></strong></div>
<div class="row"><span>今日建设支出</span><b id="cost"></b></div>
<div class="row"><span>经营净额（已计活动费用）</span><b id="net"></b></div>
<div class="row"><span>淋雨扣分</span><b id="wet"></b></div>
<div class="row"><span>满意度</span><b id="joy"></b></div>
<div class="row"><span>学习成果</span><b id="result"></b></div>
<div id="compare"></div></article></div>
<h2>在校园里试一遍</h2>
<p>从右上角「？」进入三层示例。第 1 天照常上课，放学后点左下角日期看预报。用「铺路 → 加雨棚」沿教学楼至操场的横向道路拖画。</p>
<nav id="shots" aria-label="游戏实机"><button>通勤安排</button><button>避雨路线</button><button>拆除折旧</button><button>社团办展</button><button>日结</button></nav>
<figure><picture><source media="(max-width:760px)"><img alt="游戏实机画面"></picture></figure>
<footer>试算使用游戏模拟的六组独立结果，不读写游戏存档。实机截图演示不同操作，不随上方选项实时变化。</footer>
</main>
<script>
const scenarios=${JSON.stringify(cases)}
const q=s=>document.querySelector(s),money=x=>'¥'+x.toLocaleString('en-US')
let choice=0
function buttons(group,select){
 const items=q(group).children
 Array.from(items).forEach((b,i)=>b.onclick=()=>{
  for(const other of items)other.setAttribute('aria-pressed',String(other===b))
  select(i)
 })
 items[0].click()
}
function update(){
 const r=scenarios[Number(q('#build').checked)][choice],base=scenarios[0][0]
 const desc=['没有额外费用。露天通行时间变长，学生更容易疲惫。','每人 ¥65，共 '+money(r.fee)+'。雨衣抵消八成额外耗时和淋雨扣分，只管今天。','护送不收额外费用，额外耗时和淋雨扣分减半。教师备课时间减少，学习效率降低 3 个百分点。'][choice]
 const diff=r.joy-base.joy,change=r.balance-base.balance
 const vals={desc,walk:r.exposed+' 米',shelter:r.covered+' 米',time:r.walk+' 秒',cash:money(r.balance),cost:money(r.build),net:money(r.net),wet:r.penalty+' 分',joy:'73 → '+r.joy,result:r.result+' 分',
 compare:change||diff||choice?'与照常上课、无雨棚相比，余额'+(change?'减少 '+money(-change):'不变')+'，满意度'+(diff?'提高 '+diff+' 分':'不变')+'。':'当前为基准方案。试试看哪种安排能让满意度达到 80。'}
 for(const [id,val] of Object.entries(vals))q('#'+id).textContent=val
}
q('#build').onchange=update
buttons('#options',i=>{choice=i;update()})
buttons('#shots',i=>{
 const file=['02-雨天通勤','08-避雨路线','04-拆除折旧','07-社团办展','06-雨天日结'][i]+'.jpg'
 q('source').srcset='校务抉择实机预览/手机'+file
 q('img').src='校务抉择实机预览/'+file
})
</script></body></html>`)
