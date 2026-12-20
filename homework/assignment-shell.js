// Panels can share a host (the roster and paper entry share filters).
// A registered tab owns its label, controls relationship and activation.
export function detailShell({head,h,title,meta,back,actions='',tabs,initial}) {
  const active=tabs.find(t=>t.key===initial)||tabs[0];
  const panels=new Map();
  const buttons=tabs.map(({key,label,panel=key,content=''})=>{
    if(!panels.has(panel))panels.set(panel,content);
    return '<button type="button" role="tab" data-detail="'+key+'" id="detail-'+key+
      '" aria-controls="assignment-'+panel+'" aria-selected="'+(key===active.key)+
      '" tabindex="'+(key===active.key?0:-1)+'">'+h(label)+'</button>';
  });
  const body=[...panels].map(([key,html])=>{
    const selected=(active.panel||active.key)===key;
    const tab=selected?active:tabs.find(t=>(t.panel||t.key)===key);
    return '<section role="tabpanel" id="assignment-'+key+'" aria-labelledby="detail-'+tab.key+'"'+(selected?'':' hidden')+'>'+html+'</section>';
  });
  return head('',title,meta.filter(Boolean).join(' · '),back+actions)+
    '<div class="assignment-detail-tabs" role="tablist" aria-label="作业详情">'+buttons.join('')+'</div>'+body.join('');
}

export function bindDetailTabs(root,onSelect=()=>{}) {
  const bar=root.querySelector('.assignment-detail-tabs');
  const buttons=[...bar.querySelectorAll('[role=tab]')];
  const panels=[...root.querySelectorAll(':scope > [role=tabpanel]')];
  const select=button=>{
    if(button.getAttribute('aria-selected')==='true')return;
    for(const item of buttons){
      item.setAttribute('aria-selected',String(item===button));
      item.tabIndex=item===button?0:-1;
    }
    for(const panel of panels){
      panel.hidden=panel.id!==button.getAttribute('aria-controls');
      if(!panel.hidden)panel.setAttribute('aria-labelledby',button.id);
    }
    root.dataset.rosterView=button.dataset.detail;
    return onSelect(button.dataset.detail);
  };
  for(const [index,button] of buttons.entries()){
    button.onclick=()=>select(button);
    button.onkeydown=e=>{
      const next={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:buttons.length-1}[e.key];
      if(next==null)return;
      e.preventDefault();
      const target=buttons[(next+buttons.length)%buttons.length];
      target.focus();select(target);
    };
  }
}

export function detailTable(labels,rows,h) {
  if(!rows.length)return '<p class="hint">暂无学生记录。</p>';
  const heading=labels.map(x=>'<th scope="col">'+h(x)+'</th>').join('');
  const body=rows.map(([name,...cells])=>'<tr><th scope="row">'+h(name)+'</th>'+
    cells.map((cell,i)=>'<td data-label="'+h(labels[i+1])+'">'+cell+'</td>').join('')+'</tr>').join('');
  return '<table class="assignment-detail-table"><thead><tr>'+heading+'</tr></thead><tbody>'+body+'</tbody></table>';
}

// Labels and attributes here come from the two static filter registries.
export function assignmentFilters(items,label,current,attribute,counts=false) {
  const buttons=items.map(([value,text])=>{
    const counter=counts?`<span data-count="${value}"></span>`:'';
    return `<button type="button" data-${attribute}="${value}" aria-pressed="${current===value}">${text}${counter}</button>`;
  });
  return `<div class="filter-tabs" role="group" aria-label="${label}">${buttons.join('')}</div>`;
}

export function bindAssignmentFilters(root,attribute,select){
  const attr='data-'+attribute;
  const buttons=root.querySelectorAll('['+attr+']');
  for(const button of buttons)button.onclick=()=>{
    for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
    select(button.getAttribute(attr));
  };
}
