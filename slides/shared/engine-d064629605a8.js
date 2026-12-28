const stage = document.getElementById('stage');
const badgeEl = document.getElementById('slideBadge');
const progEl = document.getElementById('progFill');
const hintEl = document.getElementById('stepHint');
let slideIdx = 0, stepIdx = 1;

function bi(en, zh) { return '<span class="t-en">' + en + '</span><span class="t-zh">' + zh + '</span>'; }
function isZh() { return document.documentElement.classList.contains('lang-zh'); }
function maxSteps(idx) { return Math.max(1, SLIDES[idx]?.steps || 1); }

function setLang(lang,persist=true) {
  document.documentElement.classList.toggle('lang-zh', lang === 'zh');
  document.documentElement.lang=lang;
  if(persist)try{localStorage.setItem('ap_econ_lang',lang)}catch{}
  go(slideIdx, stepIdx);
}

function buildSlides() {
  stage.innerHTML = SLIDES.map((s, idx) =>
    '<section class="slide" data-idx="' + idx + '"><div class="slide-inner">' + s.html + '</div></section>'
  ).join('');
}

function applyStep(slideEl, st) {
  slideEl.querySelectorAll('[data-step]').forEach((el) => {
    const need = Number(el.dataset.step);
    const exact = el.dataset.exact === '1';
    const show = exact ? (st === need) : (st >= need);
    el.classList.toggle('shown', show);
    if (el.classList.contains('spot-card')) {
      el.classList.toggle('current', st === need);
      el.classList.toggle('dimmed', st > need);
    }
  });
  const jumps = [...document.querySelectorAll('.jump-btn')];
  let activeJump = 0;
  jumps.forEach((b, i) => { if (slideIdx >= Number(b.dataset.jump)) activeJump = i; });
  jumps.forEach((b, i) => b.classList.toggle('active', i === activeJump));
}

let previousPage=-1;
function go(s, st = 1) {
  slideIdx = Math.max(0, Math.min(SLIDES.length - 1, s));
  stepIdx = Math.max(1, Math.min(maxSteps(slideIdx), st));
  const els = stage.querySelectorAll('.slide');
  els.forEach((el, i) => el.classList.toggle('active', i === slideIdx));
  const active = els[slideIdx];
  applyStep(active, stepIdx);
  const cur = SLIDES[slideIdx];
  badgeEl.textContent = (isZh() ? (cur.badgeZh || cur.badge) : cur.badge).replace(/^[0-9.]+ · /,'');
  progEl.style.width = (((slideIdx + (stepIdx / maxSteps(slideIdx))) / SLIDES.length) * 100).toFixed(1) + '%';
  document.getElementById('prevBtn').setAttribute('aria-label',isZh()?'上一步':'Previous step')
  document.getElementById('nextBtn').setAttribute('aria-label',isZh()?'下一步':'Next step')
  hintEl.textContent = isZh()
    ? ('第 ' + (slideIdx + 1) + '/' + SLIDES.length + ' 页 · 第 ' + stepIdx + '/' + maxSteps(slideIdx) + ' 步')
    : ('Slide ' + (slideIdx + 1) + '/' + SLIDES.length + ' · Step ' + stepIdx + '/' + maxSteps(slideIdx));
  const plot=active.querySelector('[data-model]');
  if(plot)draw(plot,stepIdx);
  if(penOn && previousPage!==slideIdx) togglePen(false);
  previousPage=slideIdx;
  panels();
}

function next() {
  if(mini.matches&&pieceIndex+1<pieces.length){showPart(pieceIndex+1);return}
  if (stepIdx < maxSteps(slideIdx)) go(slideIdx, stepIdx + 1);
  else if (slideIdx < SLIDES.length - 1) go(slideIdx + 1, 1);
}
function prev() {
  if(mini.matches&&pieceIndex){showPart(pieceIndex-1);return}
  if(slideIdx===0&&stepIdx===1)return;
  if (stepIdx > 1) go(slideIdx, stepIdx - 1);
  else if (slideIdx > 0) go(slideIdx - 1, maxSteps(slideIdx - 1));
  if(mini.matches&&pieces.length)showPart(pieces.length-1);
}

function parseHash() {
  const h = location.hash.slice(1);
  if (!h) return;
  const p = new URLSearchParams(h);
  if(['en','zh'].includes(p.get('lang')))setLang(p.get('lang'));
  if (p.get('theme') === 'dark') document.documentElement.classList.add('dark');
  const s = Number(p.get('s'));
  const st = Number(p.get('st'));
  if (Number.isInteger(s) && s >= 1) go(s - 1, Number.isInteger(st) && st >= 1 ? st : 1);
}

// Whiteboard Pen Overlay
const penCanvas = document.getElementById('penCanvas');
const pCtx = penCanvas.getContext('2d');
let penOn = false, drawing = false;
function resizePen() { penCanvas.width = window.innerWidth; penCanvas.height = window.innerHeight - 104; }
window.addEventListener('resize', resizePen);
resizePen();
function togglePen(force) {
  penOn = force !== undefined ? force : !penOn;
  penCanvas.classList.toggle('drawing', penOn);
  document.getElementById('penBtn').classList.toggle('on', penOn);
  if (!penOn) pCtx.clearRect(0, 0, penCanvas.width, penCanvas.height);
}
penCanvas.addEventListener('pointerdown', (e) => {
  if (!penOn) return;
  drawing = true;
  pCtx.strokeStyle = document.documentElement.classList.contains('dark') ? '#FACC15' : '#DC2626';
  pCtx.lineWidth = 3.5; pCtx.lineCap = 'round';
  pCtx.beginPath(); pCtx.moveTo(e.offsetX, e.offsetY);
});
penCanvas.addEventListener('pointermove', (e) => { if (drawing) { pCtx.lineTo(e.offsetX, e.offsetY); pCtx.stroke(); } });
window.addEventListener('pointerup', () => { drawing = false; });

buildSlides();

document.getElementById('nextBtn').onclick = next;
document.getElementById('prevBtn').onclick = prev;
document.getElementById('penBtn').onclick = () => togglePen();
document.getElementById('langBtn').onclick = () => setLang(isZh() ? 'en' : 'zh');
document.getElementById('themeBtn').onclick = () => document.documentElement.classList.toggle('dark');
document.getElementById('fsBtn').onclick = () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
};
document.querySelectorAll('.jump-btn').forEach((b) => { b.onclick = () => go(Number(b.dataset.jump), 1); });

stage.addEventListener('click', (e) => {
  const opt = e.target.closest('.mcq-opt');
  if (opt) {
    const slide = opt.closest('.slide');
    slide.querySelectorAll('.mcq-opt').forEach((o) => {
      o.classList.remove('correct', 'wrong');
      if (o===opt && o.dataset.correct === '1') o.classList.add('correct');
    });
    if (opt.dataset.correct !== '1') opt.classList.add('wrong');
    const exp = slide.querySelector('.mcq-exp');
    if (exp) exp.classList.add('shown');
    return;
  }
  const coachBtn = e.target.closest('[data-toggle-coach]');
  if (coachBtn) {
    const box = coachBtn.closest('.slide').querySelector('.mcq-coach');
    if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
    return;
  }
  const rubBtn = e.target.closest('[data-toggle-rubric]');
  if (rubBtn) {
    const box = rubBtn.closest('.slide').querySelector('.frq-rubric');
    if (box) box.classList.toggle('shown');
    return;
  }
  const clsBtn = e.target.closest('.cls-btn');
  if (clsBtn) {
    const row = clsBtn.closest('.cls-item');
    row.querySelectorAll('.cls-btn').forEach((b) => {
      b.classList.remove('ok', 'bad');
      if (b.dataset.ok === '1') b.classList.add('ok');
    });
    if (clsBtn.dataset.ok !== '1') clsBtn.classList.add('bad');
    const fb = row.querySelector('.cls-fb');
    if (fb) fb.style.display = 'block';
    return;
  }
});

window.addEventListener('keydown', (e) => {
  if ((e.key===' '||e.key==='Enter')&&e.target.closest('button,a'))return;
  if (e.ctrlKey||e.metaKey||e.altKey||e.isComposing||['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
  if(e.key.toLowerCase()==='c')pCtx.clearRect(0,0,penCanvas.width,penCanvas.height);
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') { e.preventDefault(); next(); }
  else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') { e.preventDefault(); prev(); }
  else if (e.key === 'l' || e.key === 'L') setLang(isZh() ? 'en' : 'zh');
  else if (e.key === 't' || e.key === 'T') document.documentElement.classList.toggle('dark');
  else if (e.key === 'd' || e.key === 'D') togglePen();
  else if (e.key === 'f' || e.key === 'F') document.getElementById('fsBtn').click();
});

const COMPACT_SUB_RE=/\b(?:(Q)(d|s|m|c|e|mc|opt|soc|mkt)|(P)(m|c|e|w|d|LR)|(Y)(f|1|2)|(CS)(m|c)|(PL)(1|2)|(AD|SRAS|LRAS|SRPC|LRPC|MS|MD|MC|ATC|MR|MPC|MSC|MPB|MSB)(1|2)|(E)(d|s|xy|i)|(r|i)(1|2))\b/g;
function model(key,mode=0,v=0,step=4){
 // A second diagram replaces the first on the last reveal. The practice lab retains its own inputs.
 const linked=key.endsWith(':read')
 if(linked)key=key.slice(0,-5)
 const funds=linked&&key==='macro:5.7'&&step<4,spending=linked&&key==='macro:6.5'&&step===4
 if(funds)key='macro:4.7'
 const round=x=>String(+x.toFixed(2)),m=mode,t=v/100
 const B=(a,b)=>'<span class="t-en">'+a+'</span><span class="t-zh">'+b+'</span>'
 const C=['var(--accent)','var(--warm)','var(--green)','var(--violet)','var(--muted)']
 let xmax=100,ymax=100,xlab='Q',ylab='P',body='',points='',labels=[],roof=[],xt=[],yt=[],stats=[],facts=[],lower=0
 let base=79,span=360,market=''
 const X=x=>base+span*x/xmax,Y=y=>300-235*(y-lower)/(ymax-lower)
 const txt=(x,y,s,a='start',c='var(--ink)')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" data-label="${String(s).includes('<')?'':s}">${String(s).replace(/([_^])([a-zA-Z0-9€$]+)/g,(_,op,r)=>'<tspan dy="'+(op==='_'?5:-5)+'" font-size="16">'+r+'</tspan><tspan dy="'+(op==='_'?-5:5)+'">&#8203;</tspan>')}</text>`
 const line=(x,y,z,w,c='var(--muted)',d=false)=>`<path d="M${x} ${y} L${z} ${w}" stroke="${c}" stroke-width="${d?1.7:2}" ${d?'stroke-dasharray="5 5"':''} fill="none"/>`
 function plot(a,b,c='Q',d='P',low=0){xmax=a;ymax=b;xlab=c;ylab=d;lower=low}
 function curve(label,f,i=0,x0=0,x1=xmax,dashed=false){
  if(step<2)return
  let path='',x,y,on=false
  for(let j=0;j<=140;j++){
   const q=x0+(x1-x0)*j/140,u=f(q)
   if(!Number.isFinite(u)||u<lower-1e-6||u>ymax+1e-6){on=false;continue}
   x=X(q);y=Y(u);path+=(on?'L':'M')+round(x)+' '+round(y)+' ';on=true
  }
  if(!path)return
  body+=`<path d="${path}" fill="none" stroke="${C[i]}" stroke-width="3.4" ${dashed?'stroke-dasharray="8 5"':''}/>`
  if(label)labels.push({label,x,y,c:C[i]})
 }
 function vertical(label,q,i=2){
  if(step<2)return
  body+=line(X(q),Y(lower),X(q),Y(ymax),C[i])
  roof.push({label,x:X(q),c:C[i]})
 }
 function dot(q,p,a=round(q),b=round(p),i=3){
  if(step<3)return
  if(q< -1e-6||q>xmax+1e-6||p<lower-1e-6||p>ymax+1e-6)throw Error('Out of plot '+[key,mode,v,q,p])
  if(a!==null){xt.push({x:X(q),label:a});body+=line(X(q),Y(p),X(q),300,C[4],true)}
  if(b!==null){yt.push({y:Y(p),label:String(b).length>5&&Number.isFinite(+b)?String(+Number(b).toFixed(1)):b});body+=line(base,Y(p),X(q),Y(p),C[4],true)}
  points+=`<circle cx="${X(q)}" cy="${Y(p)}" r="5" fill="${C[i]}" stroke="var(--card)" stroke-width="1.6"/>`
 }
 function shade(points,i=2){
  if(step>=4)body=`<polygon points="${points.map(([x,y])=>X(x)+','+Y(y)).join(' ')}" fill="${C[i]}" opacity=".29"/>`+body
 }
 function fill(a,b,f,g,i){const r=Array.from({length:51},(_,j)=>a+(b-a)*j/50);shade([...r.map(q=>[q,f(q)]),...r.reverse().map(q=>[q,g(q)])],i)}
 function read(en,zh){stats.push(B(en,zh))}
 function fact(a,b,c){facts.push([B(a,b),c])}
 const add=(a,b,c,d)=>{read(a,b);read(c,d)}
 function root(f,a,b){for(let i=0;i<65;i++){let h=(a+b)/2;if(f(h)>0)b=h;else a=h}return (a+b)/2}
 const is=(...ids)=>ids.includes(key)
 if(is('ppc-bowed-points','micro:1.3','macro:1.2')){
  plot(34,36,B('Consumer goods','消费品'),B('Capital goods','资本品'))
  const h=key.startsWith('ppc')?1:1+.15*t,f=x=>(30-.4*x-.02*x*x)*h
  if(h!==1)curve('PPC_0',x=>30-.4*x-.02*x*x,4,0,30,true)
  curve('PPC',f,0,0,30)
  dot(0,f(0),null);dot(10,f(10),'B:10');dot(20,f(20),'C:20');dot(30,0,'30',null)
  dot(10,12,null,'U:12',1);dot(25,20,'W:25',null,1)
  add('B → C: +10 consumer goods.','B → C：多出 10 件消费品。','Capital given up: '+round(f(10)-f(20))+'.','放弃资本品 '+round(f(10)-f(20))+' 件。')
 }else if(is('market-surplus','price-ceiling-calc','excise-tax-calc','world-tariff-calc')){
  if(is('market-surplus')){plot(14,11);curve('D',x=>10-x/2);curve('S',x=>2+x/2,1);dot(8,6);dot(0,10,null);dot(0,2,null);shade([[0,10],[8,6],[0,6]]);shade([[0,2],[8,6],[0,6]],1)}
  if(is('price-ceiling-calc')){plot(72,16);curve('D',x=>14-.15*x);curve('S',x=>2+.15*x,1);curve('P_c',()=>5,2);dot(40,8);dot(20,5);dot(60,5);dot(20,11)}
  if(is('excise-tax-calc')){plot(66,19);curve('D',x=>17.5-.15*x);curve('S',x=>5+.1*x,1);curve('S_tax',x=>10+.1*x,2);dot(50,10);dot(30,13);dot(30,8)}
  if(is('world-tariff-calc')){plot(94,24);curve('D',x=>22-.2*x);curve('S',x=>2+.2*x,1);curve('P_w',()=>6,2);curve('P_t',()=>8,3);dot(50,12);dot(20,6);dot(80,6);dot(30,8);dot(70,8)}
 }else if(is('micro:2.1','macro:1.4','micro:2.2','macro:1.5','micro:2.3','micro:2.4','micro:2.6','micro:2.7','micro:2.8','micro:2.9','macro:1.6')){
  const supply=is('micro:2.2','macro:1.5','micro:2.4'),solo=supply||is('micro:2.1','macro:1.4','micro:2.3')
  if(solo){
   const e=is('micro:2.3','micro:2.4'),u=supply?1:-1,h=e?[.4,supply?1:.75,1.1][m]:.75,p=50+t*14,q=50+u*(p-50)/h+(e?0:(m-1)*15)
   if(!e&&m!==1)curve((supply?'S':'D')+'_0',x=>50+u*.75*(x-50),4,0,100,true)
   curve(supply?'S':'D',x=>p+u*h*(x-q),supply?1:0);dot(q,p)
   read('P = '+round(p)+' · Q = '+round(q),'价格 '+round(p)+' · 数量 '+round(q))
   if(e){
    dot(50,50)
    let el=round((p+50)/(h*(q+50)))
    read(t?'Midpoint |elasticity| = '+el:'Move price away from 50.',''+(t?'中点法弹性绝对值 = '+el:'从 50 改变价格。'))
    if(!supply)read('Total revenue = '+round(q*p),'总收益 = '+round(q*p))
   }else read('Price moves the point. A nonprice determinant moves the curve.','自身价格改变点的位置，其他决定因素改变整条曲线。')
  }else{
   const trade=is('micro:2.9'),policy=is('micro:2.8'),ds=!trade&&!policy
   const a=90+(ds&&m===0?25*t:0),b=10-(ds&&m===1?10*t:0),tax=policy&&m===2?12+12*t:0
   const d=x=>a-.8*x,s=x=>b+.8*x,q=(a-b-tax)/1.6,p=d(q)
   plot(108,119)
   if(ds&&t&&m!==2)curve(m?'S_0':'D_0',x=>m?10+.8*x:90-.8*x,4,0,108,true)
   curve('D',d);curve('S',s,1);dot(q,p)
   if(ds&&t&&m!==2)dot(50,50,'50','50',4)
   if(trade||policy&&m<2||is('micro:2.7','macro:1.6')&&m===2){
    const pw=trade?26:50,c=trade?pw+(m?10+10*t:0):m===2?50+20*t:m?65+12*t:35+12*t,Qd=(a-c)/.8,Qs=(c-b)/.8
    curve(trade?(m&&c>pw?'P_t':'P_w'):policy?(m?'P_f':'P_c'):'P',()=>c,2);dot(Qd,c);dot(Qs,c)
    if(trade&&m&&c>pw){
     curve('P_w',()=>pw,3)
     dot(20,pw);dot(80,pw)
     shade([[Qs,pw],[Qs,c],[Qd,c],[Qd,pw]])
     shade([[20,pw],[Qs,c],[Qs,pw]],1);shade([[Qd,pw],[Qd,c],[80,pw]],1)
    }
    read('At '+round(c)+': Q_d = '+round(Qd)+', Q_s = '+round(Qs),'价格 '+round(c)+'：需求量 '+round(Qd)+'，供给量 '+round(Qs))
    let desc=trade?['Imports','进口量']:Qd>Qs?['Shortage','短缺']:Qd<Qs?['Surplus','过剩']:['Market clears','出清']
    read(desc[0]+' · '+round(Math.abs(Qd-Qs))+(trade&&m?' · Tariff per unit '+round(c-pw):''),desc[1]+' · '+round(Math.abs(Qd-Qs))+(trade&&m?' · 单位关税 '+round(c-pw):''))
    if(trade||policy){
     const sold=Math.min(Qd,Qs),r=trade?(c-pw)*(Qd-Qs):0
     const cs=(a-c)*(trade?Qd:sold)-.4*(trade?Qd:sold)**2
     const ps=(c-b)*(trade?Qs:sold)-.4*(trade?Qs:sold)**2
     const loss=trade?.5*(c-pw)*(Qs-20+80-Qd):.8*(50-sold)**2
     if(!trade)fill(sold,50,d,s,1)
     read('CS '+round(cs)+' · PS '+round(ps)+(trade?' · Revenue '+round(r):' · Efficient rationing'),'消费者剩余 '+round(cs)+' · 生产者剩余 '+round(ps)+(trade?' · 关税收入 '+round(r):' · 按效率配给'))
     read((trade?'Free trade: Q_s 20, Q_d 80':'No public purchases')+' · DWL '+round(loss),(trade?'自由贸易：供给 20，需求 80':'政府不收购')+' · 无谓损失 '+round(loss))
    }
   }else if(policy){
    if(tax){
     curve('S_tax',x=>s(x)+tax,3);dot(q,s(q));dot(50,50,'50','50',4)
     shade([[0,s(q)],[q,s(q)],[q,p],[0,p]])
     fill(q,50,d,s,1)
    }
    const side=round(.4*q*q)
    read('CS '+side+' · PS '+side,'消费者剩余 '+side+' · 生产者剩余 '+side)
    add('Buyer '+round(p)+' · Seller '+round(s(q)),'买方支付 '+round(p)+' · 卖方实收 '+round(s(q)),'Tax revenue '+round(q*tax)+' · DWL '+round(.5*tax*(50-q)),'税收 '+round(q*tax)+' · 无谓损失 '+round(.5*tax*(50-q)))
   }else{
    add('Q = '+round(q)+' · P = '+round(p),'均衡量 '+round(q)+' · 均衡价 '+round(p),'D: P = '+round(a)+' − 0.8Q · S: P = '+round(b)+' + 0.8Q','需求：P = '+round(a)+' − 0.8Q · 供给：P = '+round(b)+' + 0.8Q')
    if(is('micro:2.6')){shade([[0,a],[q,p],[0,p]],0);shade([[0,b],[q,p],[0,p]],1);read('Consumer surplus = '+round(.5*q*(a-p))+' · Producer surplus = '+round(.5*q*(p-b)),'消费者剩余 '+round(.5*q*(a-p))+' · 生产者剩余 '+round(.5*q*(p-b)))}
   }
  }
 }
 else if(is('micro:3.1')){
  plot(6,82,'L','TP');const a=[0,12,28,48,64,75,72],q=Math.round(3.5+2.5*t)
  for(let j=1;j<=6;j++)curve(j===6?'TP':'',x=>a[j-1]+(x-j+1)*(a[j]-a[j-1]),0,j-1,j)
  dot(q,a[q]);add('MP = '+a[q]+' − '+a[q-1]+' = '+(a[q]-a[q-1]),'边际产量 = '+a[q]+' − '+a[q-1]+' = '+(a[q]-a[q-1]),'AP = '+a[q]+' / '+q+' = '+round(a[q]/q),'平均产量 = '+round(a[q]/q))
 }else if(is('micro:3.3')){
  const q=50+40*t,fn=x=>10+.005*(x-50)**2
  // SRATC(q,K) = LRATC(q) + an avoidable mismatch cost. K=q attains the envelope.
  const plant=[25,50,75][m],unit=x=>fn(x)+.004*(x-plant)**2
  plot(100,40,'Q',B('Cost per unit','单位成本'))
  curve('LRATC',fn);curve('SRATC',unit,1)
  dot(q,fn(q));dot(q,unit(q),null);dot(plant,fn(plant),null,null,2)
  read('Q = '+round(q)+' · Plant '+plant+' · Unit cost '+round(unit(q)),'产量 '+q+' · 厂房规格 '+plant+' · 单位成本 '+round(unit(q)))
  read(q<50?'Economies of scale':q===50?'Long-run minimum = 10':'Diseconomies of scale',q<50?'规模经济':q===50?'长期平均成本最低为 10':'规模不经济')
  read('With fixed input prices, the selected plant attains the envelope at Q = '+plant+'.','要素价格不变。所选厂房在产量 '+plant+' 处与长期平均成本曲线相切。')
 }else if(is('micro:3.2','micro:3.5','micro:3.6','micro:3.7','cost-shutdown-calc')){
  const quiz=is('cost-shutdown-calc'),inspect=is('micro:3.2','micro:3.5'),industry=is('micro:3.7')&&m===2
  // The quiz requires a $10 minimum ATC and $11 ATC at Q=20. The minimum
  // cannot be at 15 if MC rises to $14 by Q=20. Integrate MC from 12.5.
  const vc=x=>x<=10?x*(6+.08*(x-10)**2):x<=12.5?60+6*(x-10)+.8*(x-10)**2:x<=20?80+10*(x-12.5)+4*(x-12.5)**2/7.5-4*(x-12.5)**3/(3*7.5**2):175+14*(x-20)+(x-20)**3/6
  const unit=x=>x<=10?6+.08*(x-10)*(3*x-10):x<=12.5?6+1.6*(x-10):x<=20?14-4*((20-x)/7.5)**2:14+.5*(x-20)**2
  const av=x=>quiz?(x?vc(x)/x:14):12-1.2*x+.08*x*x,mc=x=>quiz?unit(x):12-2.4*x+.24*x*x,F=45,at=x=>F/x+av(x)
  const a=quiz?10:7.5,b=root(x=>mc(x)-at(x),a,24),price=quiz?14:m===1?av(a):m===2||industry?at(b):13+7*t,q=inspect?9+5*t:root(x=>mc(x)-price,5,24)
  plot(quiz?25:16,quiz?22:inspect?28:24,'Q',B('Cost / price','成本 / 价格'))
  if(is('micro:3.7')){
   // Price passes through both panels at exactly the same y-coordinate.
   span=164;base=75;xmax=100;ymax=26
   const Q=50+(price-at(b))/.23
   curve('D',x=>price-.23*(x-Q));curve('S',x=>at(b)+.23*(x-50),1)
   dot(Q,price,round(Q))
   for(const a of labels)market+=txt(250,a.y+5,a.label,'start',a.c)
   labels=[];market+=line(75,55,75,300)+line(75,300,244,300)+txt(75,35,B('Market · P','市场 · 价格'))+txt(237,373,'Q','end')
   base=316;span=166;xmax=16
   if(step>=3)market+=line(283,Y(price),316,Y(price),C[3],true)
  }
  curve('MC',mc,1);if(!market)curve('AVC',av,2);curve('ATC',at)
  if(quiz){dot(10,6);dot(12.5,10);dot(20,11);dot(20,14);curve('P',()=>14,3)}
  else if(inspect){
   dot(q,mc(q));dot(a,av(a));dot(b,at(b))
   read('Q = '+round(q)+' · MC = '+round(mc(q))+' · ATC = '+round(at(q)),'产量 '+round(q)+' · 边际成本 '+round(mc(q))+' · 平均总成本 '+round(at(q)))
   if(is('micro:3.5')){curve('MR',()=>14,3);read(mc(q)<14?'MR > MC. Expand.':'MC ≥ MR. Do not expand.',mc(q)<14?'边际收益高于边际成本，增加产量。':'边际成本不低于边际收益，不再增产。')}
   else read('MC crosses AVC at 7.5 and ATC at ≈10.20.','MC 分别穿过 AVC 和 ATC 的最低点，产量为 7.5 和约 10.20。')
  }else{
   curve(market?'MR':'P = MR',()=>price,3)
   const stop=price<av(a),profit=stop?-F:(price-at(q))*q
   if(!stop){dot(q,price,round(q),market?null:round(price));dot(q,at(q),null,market?null:round(at(q)));fill(0,q,()=>price,()=>at(q),profit>0?2:1)}else if(!market)dot(a,av(a));else read('Shut down: P below minimum AVC.','价格低于最低平均可变成本，停产。')
   read('P = '+round(price)+(market?' · q = ':' · Q = ')+(stop?0:round(q))+' · π = '+round(profit),'价格 '+round(price)+' · 产量 '+(stop?0:round(q))+' · 利润 '+round(profit))
   if(m===1)read('At minimum AVC, Q = 0 and Q = 7.5 both lose $45.','停产与生产 7.5 单位均亏损 $45。')
   else if(industry||is('micro:3.7'))read('Market price = firm MR. '+(Math.abs(profit)<1e-6?'No incentive to enter or exit.':profit>0?'Entry shifts market supply right.':'Exit shifts market supply left.'),'市场价格等于企业边际收益。'+(Math.abs(profit)<1e-6?'无进出动机。':profit>0?'进入使市场供给右移。':'退出使市场供给左移。'))
   else read(stop?'Shut down. Fixed cost remains.':Math.abs(profit)<1e-6?'P = minimum ATC. Break even.':'Operate where rising MC meets price.',stop?'停产仍承担固定成本。':Math.abs(profit)<1e-6?'价格等于最低平均总成本，恰好保本。':'在边际成本上升段与价格交点生产。')
  }
 }else if(is('bridge','bridgePolicy')){
  const d=x=>30-x,mr=x=>30-2*x,mc=x=>6.5072+8.4928*Math.exp(-.55*x)+.0034581*x**3
  const policy=is('bridgePolicy'),sub=policy&&m===1?4:0,fee=policy&&m===2?30:0
  const tc=x=>50.9043+fee+6.5072*x+8.4928*(1-Math.exp(-.55*x))/.55+.0034581*x**4/4
  const at=x=>tc(x)/x,efficient=root(x=>mc(x)-d(x),0,25),opt=root(x=>mc(x)-sub-mr(x),0,20)
  const q=policy||m===1?opt:m===2?efficient:m===3?root(x=>at(x)-d(x),14,19):10+6*t
  plot(21,32,'Q',B('P / cost','价格 / 成本'));curve('D',d);curve('MR',mr,3,0,15);curve('MC',mc,1);curve('ATC',at,2)
  if(sub)curve('MC − 4',x=>mc(x)-4,4)
  dot(q,d(q));dot(q,mc(q)-sub);dot(efficient,d(efficient))
  fill(q,efficient,d,mc,1)
  add('Q = '+round(q)+' · P = '+round(d(q))+' · π ≈ '+round((d(q)+sub)*q-tc(q)),'产量 '+round(q)+' · 价格 '+round(d(q))+' · 利润约 '+round((d(q)+sub)*q-tc(q)),'DWL ≈ '+round(30*(efficient-q)-(efficient**2-q**2)/2-tc(efficient)+tc(q)),'无谓损失约 '+round(30*(efficient-q)-(efficient**2-q**2)/2-tc(efficient)+tc(q)))
 }else if(is('micro:4.4')){
  const a=x=>30-x+.1*(x-6)**2,d=x=>30-x+(m?0:4+t*3),mr=x=>d(x)-x,mc=x=>a(x)+x*(-1+.2*(x-6)),q=root(x=>mc(x)-mr(x),5,18)
  plot(18,40,'Q',B('P / cost','价格 / 成本'));curve('ATC',a,2);curve('D',d);curve('MR',mr,3);curve('MC',mc,1);dot(q,d(q));dot(q,mc(q))
  fill(0,q,()=>d(q),()=>a(q),2)
  add('P = '+round(d(q))+' · ATC = '+round(a(q))+' · Q = '+round(q),'价格 '+round(d(q))+' · 平均总成本 '+round(a(q))+' · 产量 '+round(q),m?'Tangent at Q = 6. Minimum ATC is at 11.':'Profit attracts entry. Demand per firm falls.',m?'在 Q = 6 相切，平均总成本在 Q = 11 最低。':'利润吸引新企业进入，每家企业需求下降。')
 }else if(is('micro:4.1','micro:4.3','micro:6.4','water','monopoly-profit-calc')){
  const tax=is('micro:6.4')&&m===4?4:0,permit=is('micro:6.4')&&m===3?20:0
  const quiz=is('monopoly-profit-calc'),pd=is('micro:4.3')&&m===1,reg=is('water','micro:6.4'),f=reg?64+permit:40,d=x=>28-x,a=x=>8+tax+f/x,q=pd?20:reg?[10,16,20,10,8][m]:is('micro:4.1')?9+5*t:10,p=d(q)
  plot(25,32,'Q',B('P / cost','价格 / 成本'));curve('D',d);if(!pd)curve('MR',x=>28-2*x,3);curve('MC',()=>8+tax,1);curve('ATC',a,2)
  dot(q,p);dot(q,a(q));dot(20,8);dot(q,8+tax)
  if(is('micro:4.1')){if(q<=14)dot(q,28-2*q);read('P = '+p+' · MR = '+(28-2*q),'价格 '+p+' · 边际收益 '+(28-2*q));read('Lowering the price affects earlier units too.','降价也影响原本能卖出的单位。')}else if(!quiz){
   if(pd)fill(0,20,d,()=>8,2);else fill(q,20,d,()=>8,1)
   read(pd?'PS = 200 · π = 200 − 40 = 160':'Q = '+q+' · P = '+p+' · π = '+round(q*(p-a(q))),pd?'生产者剩余 200，利润扣除固定成本后为 160。':'产量 '+q+' · 价格 '+p+' · 利润 '+round(q*(p-a(q))))
   read(tax?'A $4 unit tax raises MC to $12. Output falls.':permit?'A $20 fixed fee leaves MC unchanged. Profit drops $20.':pd?'Each unit sells at willingness to pay. MR follows demand.':q===16?'P = ATC. The firm covers all costs.':q===20?'P = MC. A $64 subsidy covers the loss.':'Set MR = MC, then read price on D.',tax?'单位税 4 美元使边际成本升至 12，产量下降。':permit?'定额收费 20 美元不改边际成本，利润减少 20。':pd?'每单位按支付意愿收费，边际收益沿需求线。':q===16?'价格等于平均总成本，恰好保本。':q===20?'边际成本定价，需补贴 64 弥补亏损。':'先找 MR = MC，再从需求线上读价格。')
  }
 }else if(is('micro:5.4','monopsony-wage-calc')){
  const w=x=>x<=20?4+.5*x:14+.2*(x-20)+6*(1-20/x),mp=x=>36-.6*x
  plot(38,42,'L',B('Wage / cost','工资 / 成本'));curve('S_L',w);curve('MFC',x=>w(x)+x*(x<=20?.5:.2+120/x**2),1);curve('MRP',mp,2)
  dot(20,24);dot(20,14);dot(30,18)
  read(m?'Competition: L = 30, wage = 18.':'Monopsony: L = 20, wage = 14.',m?'竞争：雇用 30 人，工资 18。':'买方垄断：雇用 20 人，工资 14。')
  read(m?'In competition, hiring firms take the wage as given.':'One buyer must raise the wage for existing workers too.',m?'竞争性市场中企业接受市场工资。':'单一买方多雇一人时还要给原有工人加薪。')
 }else if(key.startsWith('micro:5.')){
  const a=40+(m?0:8*t),b=4+(m?4*t:0),firm=is('micro:5.3'),q=firm?(a-18)/.6:(a-b)/1.1
  plot(60,52,'L',B('Wage','工资'))
  if(t&&!firm){
   curve(m?'S_L1':'D_L1',x=>m?4+.5*x:40-.6*x,4,0,60,true)
   dot(36/1.1,4+18/1.1,'32.73','20.36',4)
  }
  curve(firm?'MRP':!m&&t?'D_L2':'D_L',x=>a-.6*x)
  curve(firm?'MFC':m&&t?'S_L2':'S_L',x=>firm?18:b+.5*x,1);dot(q,a-.6*q)
  read('L = '+round(q)+' · W = '+round(a-.6*q),'劳动量 '+round(q)+' · 工资 '+round(a-.6*q))
  if(firm)read('Hire while MRP exceeds the wage.','边际收益产品高于工资时增聘。')
  else if(m)read(t>0?'Fewer workers at each wage: supply shifts left.':t<0?'More workers at each wage: supply shifts right.':'Hold demand fixed. Change workers’ willingness to work.',t>0?'同一工资下愿意工作的人减少，供给左移。':t<0?'同一工资下愿意工作的人增加，供给右移。':'固定需求，改变劳动者的工作意愿。')
  else read(t>0?'Higher productivity raises labor demand.':t<0?'Lower productivity reduces labor demand.':'Hold supply fixed. Change labor productivity.',t>0?'生产率提高，劳动需求上升。':t<0?'生产率降低，劳动需求下降。':'固定供给，改变劳动生产率。')
 }else if(is('micro:6.1','micro:6.2','externality-msc-calc')){
  const pos=m===1,h=is('externality-msc-calc')?6:6+4*t,d=x=>14+(50-x)*4/15,s=x=>14+(x-50)*2/15,q=50+(pos?1:-1)*2.5*h
  plot(86,34,'Q',B('Benefit / cost','收益 / 成本'))
  curve('MPB',d);curve('MPC',s,1);curve(pos?'MSB':'MSC',x=>(pos?d:s)(x)+h,2)
  dot(50,14);dot(50,14+h);dot(q,pos?s(q):d(q));fill(q,50,x=>pos?d(x)+h:d(x),x=>pos?s(x):s(x)+h,1)
  add('Q* = '+q+' · DWL = '+round(1.25*h*h),'社会最优量 '+q+' · 无谓损失 '+round(1.25*h*h),pos?'Subsidize the external benefit.':'Tax the external cost.',''+(pos?'按边际外部收益补贴。':'按边际外部成本征税。'))
 }else if(is('micro:6.5','lorenz-gini-calc')){
  plot(100,100,B('Households (%)','家庭累计占比'),B('Income (%)','收入累计占比'))
  const h=35+15*t
  curve('45°',x=>x,4);curve('A',x=>x<=60?h*x/60:h+(100-h)*(x-60)/40);curve('B',x=>x<=60?.25*x:15+85*(x-60)/40,1)
  dot(60,h);dot(60,15);dot(100,100)
  read('Bottom 60% in A: '+h+'% of income.','A 国最低收入的 60% 家庭占收入的 '+h+'%。')
  read('Top 40% in A: '+(100-h)+'%.','A 国最高收入的 40% 家庭占收入的 '+(100-h)+'%。')
 }
 else if(is('macro:4.6','reserve-market-ample-fig','policy')){
  const limited=m===1,base=limited?1800:3200,r=base+(limited?1040:600)*t,ior=4+(is('policy')?t*.75:0),R=is('policy')?3200:r
  const demand=(x,f)=>Math.max(f,Math.min(5.5,4+(2500-x)*1.5/1300)),p=demand(R,ior),before=demand(base,4)
  plot(4100,6,B('Reserves ($bn)','准备金（十亿美元）'),B('Rate (%)','利率（%）'),2.8)
  if(is('policy')&&t){dot(3200,4,null,'4',4);curve('D_R0',x=>demand(x,4),4,0,4100,true)}
  curve('D_R',x=>demand(x,ior));vertical('S_R',R);dot(R,p);dot(0,5.5,null);dot(4100,ior,null)
  read('DR 5.5% · IOR '+ior+'%','贴现率 5.5% · 准备金利率 '+ior+'%')
  read('Policy rate: '+round(before)+'% → '+round(p)+'%','政策利率：'+round(before)+'% → '+round(p)+'%')
  read('AD '+(p<before?'shifts right':p>before?'shifts left':'unchanged')+' (expected inflation fixed)','总需求'+(p<before?'右移':p>before?'左移':'不变')+'（预期通胀不变）')
 }else if(is('macro:2.7')){
  plot(100,125,B('Time','时间'),B('Real GDP','实际 GDP'))
  const f=x=>65+.4*x+14*Math.cos(.1*x),q=50+40*t
  curve('Y_f',x=>65+.4*x,4);curve('Y',f);dot(q,f(q))
  read('Output gap = '+round(f(q)-65-.4*q),'产出缺口 = '+round(f(q)-65-.4*q))
  read(f(q)>65+.4*q?'Output exceeds potential.':'Output is below potential.',f(q)>65+.4*q?'高于潜在产出。':'低于潜在产出。')
 }else if(is('macro:3.1','macro:3.3','macro:3.4','macro:3.5','macro:3.6','macro:3.7','macro:3.8','macro:5.1','macro:5.7','output-gap')||spending){
  let a=200,b=0,z=100
  if(spending)a-=40
  if(is('macro:3.1'))a+=t*40
  if(is('macro:3.3'))b+=t*40
  if(is('macro:3.4','macro:5.7'))z+=t*25
  if(is('output-gap','macro:3.5'))a-=40-40*t
  if(is('macro:3.6')){if(m)b+=t*40;else a+=t*40}
  if(is('macro:3.7')){a+=m?40:-40;b+=(m?40:-40)*(t+1)/2}
  if(is('macro:3.8'))a=160+40*(t+1)
  if(is('macro:5.1'))a+=([40,-40,0,0][m]+t*15)
  const x=(a-b)/2,p=x+b
  plot(178,190,is('output-gap')?B('Real GDP ($bn)','实际产出（十亿美元）'):B('Real GDP','实际 GDP'),B('Price level','价格水平'))
  if(spending||is('macro:3.6','macro:3.7','macro:3.8','macro:5.1')){
   const originalA=is('macro:3.8')?160:is('macro:3.7')?a:200
   const sMove=b!==0
   if(a!==originalA||sMove){
    curve(sMove?'SRAS_0':'AD_0',x=>sMove?x:originalA-x,4,0,xmax,true)
    dot(originalA/2,originalA/2,round(originalA/2),round(originalA/2),4)
   }
  }
  if(t&&is('macro:3.1','macro:3.3'))curve(is('macro:3.1')?'AD_0':'SRAS_0',x=>is('macro:3.1')?200-x:x,4,0,xmax,true)
  if(!is('macro:3.3','macro:3.4','macro:5.7'))curve('AD',x=>a-x)
  if(!is('macro:3.1','macro:3.4','macro:5.7'))curve('SRAS',x=>b+x,1)
  if(is('macro:3.1','macro:3.3')){if(t)dot(100,100,'100','100',4);if(is('macro:3.1'))dot(a-100,100);else dot(100,b+100);if(is('macro:3.1'))read(t>0?'Higher autonomous spending shifts AD right.':t<0?'Lower autonomous spending shifts AD left.':'Start at the initial level of spending.',t>0?'自主支出增加，总需求右移。':t<0?'自主支出减少，总需求左移。':'从初始支出水平出发。')
   else read(t>0?'Higher input costs shift SRAS left.':t<0?'Lower input costs shift SRAS right.':'Start at the initial input cost.',t>0?'投入成本上升，短期总供给左移。':t<0?'投入成本下降，短期总供给右移。':'从初始投入成本出发。')}
  else{
   vertical('LRAS',z)
   if(is('macro:3.4','macro:5.7')){if(z!==100)vertical('LRAS_0',100,4);dot(z,lower,round(z),null);read('Potential GDP: 100 → '+z,'潜在产出：100 → '+z);read(linked?'With more productive capital, potential output rises. This scale is illustrative.':is('macro:5.7')?'A change in productive infrastructure changes output per worker and future capacity.':'Productivity or available inputs shift capacity.',linked?'生产性资本增加，潜在产出提高。幅度仅作示意。':is('macro:5.7')?'基础设施存量改变劳动生产率，进而改变未来生产能力。':'生产率或可用要素改变生产能力。')}
   else{
    dot(x,p);dot(z,0,round(z),null)
    read('Y = '+round(x)+' · PL = '+round(p)+' · Y_f = '+z,'实际产出 '+round(x)+' · 价格水平 '+round(p)+' · 潜在产出 '+z)
    if(spending)read('Euro area: lower net exports reduce output and the price level in the short run.','欧元区净出口减少，短期实际产出和价格水平下降。')
    else if(is('macro:5.1')){
     read(['Both raise AD.','Both lower AD.','Fiscal expansion vs monetary contraction.','Fiscal contraction vs monetary expansion.'][m],['两者都扩大总需求。','两者都收缩总需求。','扩张财政对紧缩货币。','紧缩财政对扩张货币。'][m])
     read(m<2?'Interest rate ambiguous.':'Output depends on relative strength. Real rate '+(m===2?'↑':'↓'),m<2?'利率方向不确定。':'产出看相对力度，实际利率'+(m===2?'上升':'下降'))
    }else if(is('macro:3.7'))read(t===1?'At potential: wage pressure subsides.':m?'Low unemployment → wages and costs rise → SRAS left.':'High unemployment → wages and costs fall → SRAS right.',t===1?'恢复潜在产出，工资调整压力消退。':m?'失业率偏低 → 工资与成本上升 → 短期总供给左移。':'失业率偏高 → 工资与成本下降 → 短期总供给右移。')
    else read('Output gap = '+round(x-z),'产出缺口 = '+round(x-z))
   }
  }
 }else if(is('macro:5.4')){
  const net=25*t
  fact('Opening debt','期初债务',500)
  fact('Net borrowing','净借款',net)
  fact('Closing debt','期末债务',500+net)
  read(net>0?'Deficit: debt increases.':net<0?'Surplus: debt falls.':'Balanced budget: debt unchanged.',net>0?'赤字使债务上升。':net<0?'盈余使债务下降。':'预算平衡，债务不变。')
  read('Ignore other debt adjustments.','假设没有其他债务调整。')
 }else if(is('macro:4.5','macro:4.7','macro:5.5','macro:6.3','macro:6.4','macro:6.5','macro:6.6','forex-euro-shift')){
  let money=is('macro:4.5'),fx=key.startsWith('macro:6.')||is('forex-euro-shift'),quiz=is('forex-euro-shift'),amt=quiz?30:25*t
  const a=160+(m||money?0:amt),b=60-(m&&!money?amt:0),x=money?50+amt:(a-b)/2,p=a-x
  plot(104,189,fx?B('Euros (bn)','欧元（十亿）'):money?'M':B('Loanable funds','可贷资金'),fx?'$/€':money?'i (%)':'r (%)')
  const scale=fx?100:20
  if(amt&&money)vertical('MS_0',50,4)
  if(amt&&!money)curve(quiz?'D_1':(m?'S_':'D_')+(fx?'€':'LF')+'1',x=>m?60+x:160-x,4,0,104,true)
  curve(quiz?'D_2':money?'MD':'D_'+(fx?'€':'LF')+(!m&&amt?2:''),x=>a-x)
  if(money)vertical('MS',x)
  else curve('S_'+(fx?'€':'LF')+(m&&amt?2:''),x=>b+x,1)
  dot(x,p,round(x),round(p/scale))
  if(amt)dot(50,110,'50',round(110/scale),4)
  read(fx?'$/€: 1.10 → '+round(p/100):'Rate: 5.5% → '+round(p/20)+'%',fx?'每欧元美元价：1.10 → '+round(p/100):'利率：5.5% → '+round(p/20)+'%')
  if(is('macro:6.4')&&linked)read('Lower US real returns raise demand for euro assets.','美国实际回报下降，欧元资产需求增加。')
  else if(is('macro:6.4'))read(!amt?'Try changing US or euro area imports.':m?(amt>0?'Euro area imports rise → euro supply rises.':'Fewer euro area imports → euro supply falls.'):(amt>0?'US imports rise → euro demand rises.':'Fewer US imports → euro demand falls.'),!amt?'试着改变两地的进口额。':m?(amt>0?'欧元区进口增加，欧元供给增加。':'欧元区进口减少，欧元供给减少。'):(amt>0?'美国进口增加，欧元需求增加。':'美国进口减少，欧元需求减少。'))
  if(is('macro:6.6'))read('Assume stable risk and expectations. Net inflows to Europe '+(amt===0?'unchanged':(m?-amt:amt)>0?'rise.':'fall.'),'假设风险和预期不变，流入欧洲的净金融资本'+(amt===0?'不变。':(m?-amt:amt)>0?'增加。':'减少。'))
  if(is('macro:6.5'))read(p>110?'Euro area AD tends to shift left.':p<110?'Euro area AD tends to shift right.':'AD unchanged.',p>110?'欧元区总需求趋于左移。':p<110?'欧元区总需求趋于右移。':'总需求不变。')
  if(fx)read(p>110?'Euro appreciates. Euro area NX tends to fall.':p<110?'Euro depreciates. Euro area NX tends to rise.':'No change.',p>110?'欧元升值，欧元区净出口趋于减少。':p<110?'欧元贬值，欧元区净出口趋于增加。':'无变动。')
  else if(is('macro:4.7'))read(m?'More saving lowers the rate. Less saving raises it.':'More borrowing raises the rate. Less borrowing lowers it.',m?'储蓄增加使利率下降，储蓄减少使利率上升。':'借款需求增加使利率上升，需求减少使利率下降。')
  else read(money?'Money market: nominal rate.':p>110?'Higher real rates reduce private investment, other things equal.':p<110?'Lower real rates raise private investment, other things equal.':'Initial real rate. Hold investment demand fixed.',money?'货币市场看名义利率。':p>110?'其他条件不变，实际利率上升会挤出私人投资。':p<110?'其他条件不变，实际利率下降会促进私人投资。':'初始实际利率，假设私人投资需求曲线不变。')
 }else if(is('macro:5.2','phillips-curve-points')){
  const f=x=>x<5?3+1.5*(5-x):3-2/3*(x-5),quiz=is('phillips-curve-points'),h=quiz?5:m?3+2*t:0
  plot(10,12,B('Unemployment (%)','失业率（%）'),B('Inflation (%)','通胀率（%）'));vertical('LRPC',5)
  curve('SRPC_1',f);if(h)curve('SRPC_2',x=>f(x)+h,1)
  if(quiz){dot(3,6,'A:3');dot(5,3,'B:5');dot(8,1,'C:8');dot(8,6,null,null,1);if(step>=3)points+=line(X(8),Y(6)-6,X(8),53,C[1],true)+txt(X(8),37,'D:8','middle',C[1])}
  else {let x=m?6+t*.75:5+3*t;if(h||t)dot(5,3,'5','3',4);dot(x,f(x)+h);read('u = '+round(x)+'% · π = '+round(f(x)+h)+'%','失业率 '+round(x)+'% · 通胀率 '+round(f(x)+h)+'%');read(m?'Adverse supply shock shifts SRPC up.':'A demand shock moves along SRPC.',m?'不利供给冲击使短期菲利普斯曲线上移。':'需求冲击导致沿短期曲线移动。')}
 }else{
  let n=10+8*t
  if(is('micro:1.4','macro:1.3')){
   fact('A: 12 wheat or 6 cloth','甲：12 麦或 6 布',B('1 cloth = 2 wheat','1 布 = 2 麦'))
   fact('B: 8 wheat or 8 cloth','乙：8 麦或 8 布',B('1 cloth = 1 wheat','1 布 = 1 麦'))
   fact('Wheat per cloth','每匹布换小麦',round(n/6))
   read(n>6&&n<12?'Both gain: A exports wheat, B exports cloth.':'Both must beat their own opportunity cost.',n>6&&n<12?'甲出口小麦，乙出口布，双方受益。':'只有交换比率严格在两国机会成本之间，双方都获益。')
  }else if(is('micro:1.6')){
   let x=Math.round(4+3*t)
   fact('Apples at $2','苹果每个 $2',x);fact('Pears at $2','梨每个 $2',8-x)
   fact('Total utility','总效用',80-(4-x)**2*2)
   read('Budget $16. Exchange one fruit at a time and compare total utility.','预算 $16，每次替换一个水果，比较总效用。')
  }else if(is('micro:3.4')){
   fact('Revenue','总收益',120);fact('Explicit costs','显性成本',80);fact('Forgone wages','放弃的工资',n*4)
   read('Accounting profit = 40. Economic profit = '+(40-n*4),'会计利润 = 40，经济利润 = '+(40-n*4))
  }else if(is('micro:4.5')){
   let u=[['6, 6','1, 8'],['8, 1','3, 3']]
   fact('A / B','甲 / 乙',B('High　 Low','高价　低价'));fact('A high','甲高价',u[0].join('　 '));fact('A low','甲低价',u[1].join('　 '))
   read(m===0?'If B prices high, A earns 8 rather than 6 by cutting.':'If B prices low, A earns 3 rather than 1 by cutting.',m===0?'乙高价时，甲降价收益从 6 升至 8。':'乙低价时，甲降价收益从 1 升至 3。')
   read('Payoffs: (A, B). Both choose low in equilibrium.','收益顺序为（甲，乙），均衡时双方均选低价。')
  }else if(is('macro:2.4','macro:2.6')){
   let p=5+2*t,x=m?12:10
   if(is('macro:2.4')){
    fact('Basket: two A, four B','固定篮子：2 份甲、4 份乙','2 × '+p+' + 4 × 5')
    fact('Base cost → today','基期成本 → 本期成本','30 → '+(2*p+20))
    fact('Price index','价格指数',round((2*p+20)/.3))
    read('Inflation since base period: '+round((2*p+20)/.3-100)+'%','相对基期的涨幅 '+round((2*p+20)/.3-100)+'%')
   }else{
    fact('One final product','一种最终产品','P = '+p+' · Q = '+x)
    fact('Nominal GDP','名义国内生产总值',p*x);fact('Real GDP at $5','基期单价 $5 的实际产出',5*x)
    read('Only quantity changes real GDP here.','本例中只有数量变化改变实际产出。')
   }
  }else if(is('macro:3.2')){
   let c=.7+.2*t,d=m?-10:10
   fact('MPC','边际消费倾向',round(c));fact(m?'Tax change':'Spending change',m?'税收变动':'支出变动',d)
   fact('Maximum ΔY','最大产出变化',round(m?-d*c/(1-c):d/(1-c)))
   read(m?'Tax multiplier = −MPC / (1 − MPC)':'Spending multiplier = 1 / (1 − MPC)',m?'税收乘数 = −MPC / (1 − MPC)':'支出乘数 = 1 / (1 − MPC)')
  }else if(is('macro:4.1','macro:4.2')){
   if(is('macro:4.1')){
    const p=100+10*t;fact('Price today','今日价格',p);fact('Paid in one year','一年后收回',110);fact('Yield','持有到期收益率',round((110/p-1)*100)+'%')
    read('Zero-coupon bond. Fixed payoff, higher price, lower yield.','零息债券到期支付固定，买价越高，收益率越低。')
   }else{
    fact('Nominal rate','名义利率','6%');fact(m?'Actual inflation':'Expected inflation',m?'实际通胀率':'预期通胀率',n/2+'%');fact(m?'Realized real rate':'Expected real rate',m?'事后实际利率':'预期实际利率','≈ '+(6-n/2)+'%')
    read('Approximation: real rate ≈ nominal rate − inflation.','近似：实际利率 ≈ 名义利率 − 通胀率。')
   }
  }
  else if(is('macro:4.3')){
   const x=50+v/2
   fact('Public cash','公众现金',100-x);fact('Checking deposit','活期存款',x);fact('M1 change','M1 变化','0')
   read('Moving cash to checking changes composition only.','现金转入活期账户只改变构成。')
  }else if(is('macro:4.4')){
   const rr=15+t*10,net=10000/rr-(m===1?100:0)
   fact('Bank assets','银行资产',m===0?B('Reserves +100 · Bonds −100','准备金 +100 · 债券 −100'):B('Reserves +100','准备金 +100'))
   fact('Bank liabilities','银行负债',m===0?'Δ = 0':B('Deposits +100','存款 +100'))
   fact('Immediate effect','即时影响','ΔMB '+(m===1?0:'+100')+' · ΔM1 '+(m===2?'+100':0))
   read('rr = '+rr+'% · Max Δ deposits = '+round(10000/rr)+' · Max ΔM1 = '+round(net),'准备金率 '+rr+'% · 最大新增存款 '+round(10000/rr)+' · 最大净增 M1 '+round(net))
   read('Simple model: no cash leakage, all excess reserves lent and redeposited.','简单模型：无现金漏损，所有超额准备金贷出，贷款全部再存入银行。')
  }else if(is('macro:5.3','macro:5.6')){
   if(is('macro:5.3')){
    fact('Money growth','货币增速',n+'%');fact('Real growth','实际产出增速','4%');fact('Inflation','通胀率','≈ '+(n-4)+'%')
    read('Constant velocity. Exact rate = '+round((n-4)/1.04)+'%.','流通速度固定，精确值 '+round((n-4)/1.04)+'%。')
   }else{
    const g=100*((1+n/100)*(m?1.02:.98)-1);fact('Productivity','生产率',n+'%');fact('Real GDP growth','实际产出增速',round(g)+'%');fact('Per capita growth','人均实际产出增速',round((g-4)/1.04)+'%')
    read('Output = hours × output per hour. Population grows 4%.','产出 = 工时 × 每小时产量。人口增加 4%。')
   }
  }else if(is('macro:6.2')){
   const p=1.2+.4*t;fact('Dollars per euro','每欧元美元价',round(p));fact('Euros per dollar','每美元欧元价',round(1/p));fact('Cost of €100','100 欧元折合美元','$'+round(100*p))
   read('The two quotations are reciprocals.','两种报价互为倒数。')
  }else throw Error('Unknown model: '+key)
 }
 function arrange(items,field,gap,min,max){
  const list=items.filter((e,i)=>items.findIndex(x=>x.label===e.label&&Math.abs(x[field]-e[field])<.001)===i).sort((a,b)=>a[field]-b[field])
  if(field==='x'&&items===xt){
   // Center close ticks around the measured positions. Never move the point or its projection.
   const groups=[]
   for(const [i,a] of list.entries()){
    groups.push({start:i,n:1,mean:a.x-i*gap})
    while(groups.length>1&&groups.at(-1).mean<groups.at(-2).mean){
     const tail=groups.pop(),g=groups.at(-1)
     g.mean=(g.mean*g.n+tail.mean*tail.n)/(g.n+tail.n);g.n+=tail.n
    }
   }
   for(const g of groups)for(let i=g.start;i<g.start+g.n;i++)list[i].pos=Math.max(min,Math.min(max-gap*(list.length-1),g.mean))+i*gap
   return list
  }
  let last=min-gap
  for(const a of list){last=a.pos=Math.max(last+gap,a[field])}
  last=max+gap
  for(const a of list.reverse()){last=a.pos=Math.min(last-gap,a.pos)}
  return list
 }
 let guide=''
 const big=is('lorenz-gini-calc','reserve-market-ample-fig','forex-euro-shift')
 for(const a of arrange(labels,'y',big?45:38,70,287))guide+=line(a.x,a.y,market?496:464,a.pos,a.c,true)+txt(market?504:475,a.pos+6,a.label,'start',a.c)
 for(const a of arrange(roof,'x',108,253,437))guide+=line(a.x,65,a.pos,50,a.c)+txt(a.pos,37,a.label,'middle',a.c)
 for(const a of arrange(yt,'y',big?43:36,71,286))guide+=line(79,a.y,70,a.pos)+txt(64,a.pos+6,a.label,'end')
 for(const a of arrange(xt,'x',69,85,market?481:430))guide+=line(a.x,300,a.pos,big?305:312)+txt(a.pos,big?336:340,a.label,'middle')
 const axes=market?market+line(316,55,316,300)+line(316,300,489,300)+txt(316,35,B('Firm · P = MR','企业 · 价格 = 边际收益'))+txt(483,373,'q','end'):line(79,52,79,300)+line(79,300,453,300)+txt(16,37,ylab)+txt(552,376,xlab,'end')
 const figure=facts.length?'<div class="factlist">'+facts.map(([k,u],i)=>'<div '+(step<Math.min(i+1,3)?'style="visibility:hidden"':'')+'>'+k+'<b>'+u+'</b></div>').join('')+'</div>':('<svg viewBox="-12 0 590 390" role="img">'+body+axes+points+guide+'</svg>').replaceAll('<span ','<tspan ').replaceAll('</span>','</tspan>')
 return {figure,stats:stats.map(x=>'<div class="metric">'+x+'</div>').join('')}
}
function typeset(s,labor=false) {
 // PL is the macro price level. Only labor-input prices use P sub L.
 if(labor)s=s.replace(/\bPL\b/g,'P<sub>L</sub>')
 return s.replace(/\bpi(?=\b|_)/g,'π')
  .replace(/([₀₁₂₃₄₅₆₇₈₉]+)/g,(_,x)=>'<sub>'+[...x].map(c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('')+'</sub>')
  .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(_,x)=>'<sup>'+[...x].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')+'</sup>')
  .replace(/\b([DS])(LF|L)\b/g,'$1<sub>$2</sub>').replace(/\b([LW])(m|c|f)\b/g,'$1<sub>$2</sub>')
  .replace(/\b(MRP|MRC|MFC)([1-9])\b/g,'$1<sub>$2</sub>').replace(/\bP(opt|soc|mkt|t|f)\b/g,'P<sub>$1</sub>')
  .replace(/\b([DS])([$€])(?![\d])/g,'$1<sub>$2</sub>').replace(/\b(MP|AP|MRP)([LK])\b/g,'$1<sub>$2</sub>')
  .replace(/\bPK\b/g,'P<sub>K</sub>')
  .replace(/_{2,}/g,'□').replace(/([_^])(?:\{([^{}]+)\}|([A-Za-z0-9$]+(?:_[A-Za-z0-9$]+)*|[\u4e00-\u9fff]+))/g,
  (_,op,a,b)=>{const tag=op==='_'?'sub':'sup';return '<'+tag+'>'+(a||b).replaceAll('_',' ')+'</'+tag+'>'})
  .replace(COMPACT_SUB_RE, (token)=>token.replace(/(mc|opt|soc|mkt|LR|xy|[dcmes12iw])$/, '<sub>$1</sub>'))
}
function draw(el,step){
 const key=el.dataset.model,mode=+el.dataset.mode,val=+el.dataset.value,
 frame=el.querySelector('.figure'),area=el.querySelector('.metric-grid'),isLab=!area.dataset.step
 const hash=[mode,val,isLab?4:step].join(':')
 if(hash===el.dataset.hash)return
 const data=model(key,mode,val,isLab?4:step)
 frame.innerHTML=data.figure
 area.innerHTML=typeset(data.stats,key==='micro:5.3')
 el.querySelectorAll('button[data-mode]').forEach(b=>{b.classList.toggle('active',+b.dataset.mode===mode);b.setAttribute('aria-pressed',+b.dataset.mode===mode)})
 const control=el.querySelector('input')
 if(control){
  control.value=val
  control.disabled=mode!==0&&['micro:3.6','micro:3.7','bridge','micro:4.4'].includes(key)||mode===0&&key==='micro:2.9'
 }
 window.refreshDeckKey?.(el.closest('.slide'))
 el.dataset.hash=hash
}
function start(){
 document.addEventListener('input',e=>{
  if(!e.target.matches('[data-model] input'))return
  const el=e.target.closest('[data-model]')
  el.dataset.value=e.target.value
  draw(el,4)
 })
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-mode]')
  if(!b)return
  const el=b.closest('[data-model]')
  el.dataset.mode=b.dataset.mode
  if(el.dataset.model==='macro:4.6')el.dataset.value='0'
  draw(el,4)
 })
}
start();(function handlers(){
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-board-choice]')
  if(!b)return
  const scope=b.closest('.split-stage')||b.closest('.p-plot'),id=b.dataset.boardChoice
  for(const a of scope.querySelectorAll('[data-board-choice]'))a.setAttribute('aria-pressed',String(a===b))
  for(const x of scope.querySelectorAll('[data-board]'))x.classList.toggle('p-active',x.dataset.board===id)
  window.remeasureDeck?.(b)
 })
})();(function independentKeys(){
 document.addEventListener('DOMContentLoaded',()=>{
  if(!window.refreshDeckKey)return
  for(const figure of document.querySelectorAll('[data-board] .figure,.figure[data-exact]')){
   const plot=figure.querySelector('svg')
   if(!plot)continue
   figure.querySelector('.abbr-svg-key')?.remove()
   delete plot.dataset.abbrKeyed
   window.refreshDeckKey(figure)
  }
  window.remeasureDeck?.()
 },{once:true})
})();
// Only mini-screens paginate the active build step into measured cards.
// Keep original nodes so selection, typed answers and slider positions survive.
const mini=matchMedia('(max-width:1023px),(max-height:639px)');
const partsButton=document.getElementById('partBtn')
let pieces=[],pieceIndex=0,pieceKey=''
function showPart(n){
 if(!pieces.length)return
 pieceIndex=Math.max(0,Math.min(n,pieces.length-1))
 for(const [i,list] of pieces.entries())for(const el of list)el.toggleAttribute('data-inactive-part',i!==pieceIndex)
 partsButton.hidden=pieces.length<2
 partsButton.textContent=(innerWidth<320?'':isZh()?'分屏 ':'Panel ')+(pieceIndex+1)+'/'+pieces.length+' ↻'
 partsButton.setAttribute('aria-label',isZh()?'切换本步内容':'Cycle panels in this step')
}
function panels(target){
 const root=stage.children[slideIdx]
 // Smallest embedded frames may need a continuation for a single long prompt.
 // Recreate only the read-only text runs. Never duplicate an input, diagram or event target.
 for(const el of root.querySelectorAll('[data-continuation]'))el.remove()
 for(const el of root.querySelectorAll('[data-long-source]'))el.removeAttribute('data-long-source')
 for(const svg of root.querySelectorAll('.figure svg')){
  const box=innerWidth<320?'-12 0 590 404':'-12 0 590 390'
  if(svg.getAttribute('viewBox')!==box)svg.setAttribute('viewBox',box)
 }
 for(const el of root.querySelectorAll('.overflow-plot'))el.classList.remove('overflow-plot')
 for(const table of root.querySelectorAll('table.split-rows'))table.classList.remove('split-rows')
 if(!mini.matches){
  if(pieces.length){pieces=[];partsButton.hidden=true;document.querySelectorAll('[data-inactive-part]').forEach(e=>e.removeAttribute('data-inactive-part'))}
  return
 }
 hintEl.textContent=(slideIdx+1)+'/'+SLIDES.length+' · '+stepIdx+'/'+maxSteps(slideIdx)
 const inner=root.firstElementChild
 const initial=pieceKey===slideIdx+':'+stepIdx?pieceIndex:0
 pieceKey=slideIdx+':'+stepIdx
 const limit=root.clientHeight-24
 const children=[]
 for(const el of inner.querySelectorAll('[data-inactive-part]'))el.removeAttribute('data-inactive-part')
 function splitProse(el){
  if(el.querySelector('button, input, textarea, svg, table, [data-model]'))return false
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  const spans=[]
  while(walker.nextNode()){
   const node=walker.currentNode
   if(node.parentElement.closest(isZh()?'.t-en':'.t-zh'))continue
   for(const part of node.data.matchAll(/[^\s\u3400-\u9fff]{1,26}\s*|[\u3400-\u9fff]\s*|\s+/gu))spans.push([node,part.index,part.index+part[0].length])
  }
  if(!spans.length)return false
  const fill=(panel,a,b)=>{
   const r=document.createRange()
   r.setStart(spans[a][0],spans[a][1])
   r.setEnd(spans[b-1][0],spans[b-1][2])
   panel.replaceChildren(r.cloneContents())
  }
  const chunks=[]
  let off=0
  while(off<spans.length){
   const panel=document.createElement('div')
   panel.setAttribute('data-continuation','')
   if(el.matches('.frq-rubric,.mcq-exp'))panel.classList.add('continued-feedback')
   el.before(panel)
   let lo=off+1,hi=spans.length
   while(lo<hi){
    const mid=Math.ceil((lo+hi)/2)
    fill(panel,off,mid)
    if(panel.getBoundingClientRect().height<=limit-6)lo=mid
    else hi=mid-1
   }
   fill(panel,off,lo)
   chunks.push(panel)
   off=lo
  }
  if(target===el||target&&el.contains(target))target=chunks[0]
  el.setAttribute('data-long-source','')
  children.push(...chunks)
  return true
 }
 function flatten(el){
  if(el.matches('.figure') && el.offsetHeight>limit && el.querySelector('svg,.factlist'))el.classList.add('overflow-plot')
  const style=getComputedStyle(el)
  if(style.display==='none')return
  if(style.display==='contents'){for(const e of [...el.children])flatten(e);return}
  const height=el.getBoundingClientRect().height
  if(height>limit&&el.matches('.question-brief>div:first-child,.frq-prompt,.frq-rubric,.story-card,.mcq-exp,.metric,.cls-item>div:first-child')&&splitProse(el))return
  if(height>0)children.push(el)
 }
 for(const table of inner.querySelectorAll('table')){
  if(table.getBoundingClientRect().height>limit)table.classList.add('split-rows')
  const heads=[...table.querySelectorAll('th')].map(c=>c.querySelector(isZh()?'.t-zh':'.t-en')?.textContent||c.textContent)
  for(const row of table.querySelectorAll('tbody tr'))[...row.cells].forEach((c,i)=>c.dataset.col=heads[i])
 }
 for(const e of [...inner.children])flatten(e)
 let height=0,focus=-1
 pieces=[[]]
 for(const el of children){
  const cs=getComputedStyle(el),h=el.getBoundingClientRect().height+parseFloat(cs.marginTop)+parseFloat(cs.marginBottom)
  if(height&&h+height>limit){pieces.push([]);height=0}
  if(target&&el.contains(target))focus=pieces.length-1
  pieces.at(-1).push(el);height+=h+7
 }
 // WebKit can reflow long table cells and options after neighbouring rows disappear.
 // Recheck the visible piece, preserving the target and keeping the last card above the dock.
 const wanted=focus>=0?focus:initial
 for(let i=0;i<pieces.length;i++){
  showPart(i)
  while(pieces[i].length>1&&inner.getBoundingClientRect().height>limit){
   const moved=pieces[i].pop()
   if(!pieces[i+1])pieces.push([])
   pieces[i+1].unshift(moved)
   moved.setAttribute('data-inactive-part','')
  }
 }
 const locate=target?pieces.findIndex(group=>group.some(el=>el.contains(target))):-1
 showPart(locate>=0?locate:wanted)
}
partsButton.onclick=()=>showPart((pieceIndex+1)%pieces.length)
window.addEventListener('resize',()=>panels())
document.addEventListener('click',e=>{
 if(!mini.matches||!e.target.closest('.slide'))return
 const zone=e.target.closest('.slide')
 let target=e.target
 if(e.target.closest('.mcq-opt'))target=zone.querySelector('.mcq-exp')
 if(e.target.closest('[data-toggle-coach]'))target=zone.querySelector('.mcq-coach')
 if(e.target.closest('[data-toggle-rubric]'))target=zone.querySelector('.frq-rubric')
 panels(target)
})
document.addEventListener('input',e=>{if(mini.matches&&e.target.matches('input[type=range]'))panels(e.target)})
window.remeasureDeck=panels



try{setLang(localStorage.getItem('ap_econ_lang')==='zh'?'zh':'en')}catch{go(0,1)};
parseHash();
