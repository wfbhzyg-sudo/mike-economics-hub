// Standard normal CDF. For x >= 0 expand the integral about zero after factoring out φ(x).
export function normalCdf(x) {
  const a=Math.abs(x);
  if(a>9)return x<0?0:1;
  let sum=a, term=a;
  for(let i=1;i<180;i++){
    term*=a*a/(2*i+1);
    sum+=term;
    if(term<1e-16*sum)break;
  }
  const area=sum*Math.exp(-a*a/2)/Math.sqrt(2*Math.PI);
  return x<0 ? 0.5-area : 0.5+area;
}

// t substitution x=√df tan θ gives an integral of cos^(df-1) θ.
function cosIntegral(n,theta){
  const c=Math.cos(theta),s=Math.sin(theta);
  let value=n%2?s:theta;
  for(let i=n%2+2;i<=n;i+=2)value=((i-1)*value+s*c**(i-1))/i;
  return value;
}
function rightTail(kind,df,x){
  if(kind==='t')return .5-.5*cosIntegral(df-1,Math.atan(x/Math.sqrt(df)))/cosIntegral(df-1,Math.PI/2);
  // χ² survival for df=1,2 followed by the incomplete gamma recurrence.
  const u=x/2;
  let tail=df%2?2*normalCdf(-Math.sqrt(x)):Math.exp(-u);
  let term=Math.exp(-u)*(df%2?2*Math.sqrt(u/Math.PI):u);
  for(let k=df%2?1:2;k<df;k+=2){
    tail+=term;
    term*=u/(k/2+1);
  }
  return tail;
}
export function criticalValue(kind,df,p){
  if(!['t','chi'].includes(kind)||!Number.isInteger(df)||df<1||df>120||!probabilities.includes(p))throw RangeError('超出查表范围');
  let lo=0, hi=256;
  for(let i=0;i<36;i++){
    const mid=(lo+hi)/2;
    if(rightTail(kind,df,mid)>p)lo=mid;else hi=mid;
  }
  return (lo+hi)/2;
}
const probabilities=[.10,.05,.025,.01,.005];
const cache=new Map();
function rows(kind){
  if(!cache.has(kind)){
    const normal=kind==='z';
    cache.set(kind,Array.from({length:normal?80:120},(_,i)=>{
      const base=i-40;
      const label=normal?(base<0?'-':'')+((base<0?-base-1:base)/10).toFixed(1):i+1;
      const cells=normal?Array.from({length:10},(_,j)=>normalCdf((base<0?-1:1)*(Math.round(Math.abs(label)*10)*10+j)/100).toFixed(4))
        :probabilities.map(p=>criticalValue(kind,i+1,p).toFixed(3));
      return {label,cells};
    }));
  }
  return cache.get(kind);
}
export function mountDistributionPane(host){
  let kind='z';
  let paint;
  const observer=new ResizeObserver(()=>{
    cancelAnimationFrame(paint);
    paint=requestAnimationFrame(refresh);
  });
  let refresh;
  const names={z:'标准正态',t:'t 分布',chi:'χ² 分布'};
  function draw(){
    const normal=kind==='z';
    const headings=normal?Array.from({length:10},(_,i)=>(i/100).toFixed(2)):probabilities;
    host.innerHTML=`<div class="dist-tools"> <select aria-label="分布类型" data-distribution>${Object.entries(names).map(([id,name])=>`<option value="${id}" ${id===kind?'selected':''}>${name}</option>`).join('')}</select>
      <label>${normal?'z':'自由度'} <input type="number" data-index ${normal?'min="-3.99" max="3.99" step="0.01" value="1.96"':'min="1" max="120" step="1" value="10"'}></label>
      ${normal?'':`<label>右尾概率 <select data-tail>${probabilities.map(p=>`<option ${p===.05?'selected':''}>${p}</option>`).join('')}</select></label>`}
      </div><output aria-live="polite"></output><div class="dist-scroll" tabindex="0" aria-label="查表结果">
      <table><thead><tr><th>${normal?'z':'df'}</th>${headings.map(p=>`<th scope="col">${p}</th>`).join('')}</tr></thead>
      <tbody>${rows(kind).map(r=>`<tr><th scope="row">${r.label}</th>${r.cells.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const input=host.querySelector('input'), scroller=host.querySelector('.dist-scroll');
    function highlight(){
      if(!host.contains(input))return;
      host.querySelector('td.selected')?.classList.remove('selected');
      const v=input.valueAsNumber, out=host.querySelector('output');
      if(!Number.isFinite(v)||!input.validity.valid){
        out.textContent=normal?'输入 −3.99 至 3.99，最多两位小数':'输入 1 至 120 的整数自由度';
        return;
      }
      const p=Number(host.querySelector('[data-tail]')?.value);
      const index=Math.round(Math.abs(v)*100);
      const row=normal?(v<0?39-Math.floor(index/10):40+Math.floor(index/10)):v-1;
      const col=normal?index%10:probabilities.indexOf(p);
      const cell=host.querySelector('tbody').rows[row].cells[col+1];
      out.textContent=normal?`左尾 P(Z ≤ ${v}) ≈ ${cell.textContent}`:`P(${kind==='t'?'t':'χ²'} ≥ ${cell.textContent}) ≈ ${p}`;
      cell.classList.add('selected');
      if(!cell.offsetWidth)return; // Hidden while switching tools or rotating.
      scroller.scrollTop=cell.offsetTop-scroller.clientHeight/2;
      // Align to complete cells; otherwise a sticky row label can hide leading digits.
      const pinned=cell.parentElement.cells[0].offsetWidth;
      const visible=Math.max(1,Math.floor((scroller.clientWidth-pinned)/cell.offsetWidth));
      const first=Math.max(0,Math.min(headings.length-visible,col-Math.floor(visible/2)));
      scroller.scrollLeft=cell.parentElement.cells[first+1].offsetLeft-pinned;
    }
    host.querySelector('[data-distribution]').onchange=e=>{kind=e.target.value;draw();host.querySelector('select').focus()};
    input.oninput=highlight;
    host.querySelector('[data-tail]')?.addEventListener('change',highlight);
    refresh=highlight;
    observer.disconnect();
    observer.observe(scroller);
  }
  draw();
  return ()=>{observer.disconnect();cancelAnimationFrame(paint)};
}
