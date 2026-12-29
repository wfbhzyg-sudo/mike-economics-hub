// Keep normal fragment/history behaviour. Use the same header edge for
// anchor landing, scroll spy and orientation changes.
export function initNavigation() {
  const header=document.getElementById('local-nav');
  const links=[...header.querySelectorAll('[data-nav-link]')];
  const sections=links.map(a=>document.getElementById(a.dataset.navLink));
  let frame=0;
  function refresh(){
    frame=0;
    const edge=header.getBoundingClientRect().bottom+3;
    let current=0;
    sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<=edge) current=i;});
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)current=links.length-1;
    links.forEach((a,i)=>{
      if(i===current)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(refresh)}
  // On history traversal WebKit sometimes applies the sticky inset twice.
  // Correct near-anchor restores only. Preserve a reader's position further down.
  window.addEventListener('popstate',()=>{
    const target=document.getElementById(location.hash.slice(1));
    if(!target)return;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const edge=header.getBoundingClientRect().bottom;
      // On tall tablets the last anchor stops at the end of the document.
      const remaining=document.documentElement.scrollHeight-innerHeight-scrollY;
      const inset=Math.min(target.getBoundingClientRect().top-edge,remaining);
      if(inset>2 && inset<=edge+1)target.scrollIntoView({block:'start',behavior:'instant'});
      schedule();
    }));
  });
  const observer=new ResizeObserver(schedule);
  for(const el of [header,...sections])observer.observe(el);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  function alias(){
    const ids={'#highlights':'live','#slides':'live','#mike':'workflow'};
    const target=document.getElementById(ids[location.hash]);
    if(target)target.scrollIntoView({block:'start'});
    schedule();
  }
  window.addEventListener('hashchange',alias);
  alias();
}
