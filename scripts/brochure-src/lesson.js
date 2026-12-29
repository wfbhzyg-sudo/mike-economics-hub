// All votes and individual examples belong to this one local demonstration.
export const prices = [22, 24, 26];
export const letters = ['A', 'B', 'C'];
const names = ['小禾','阿南','小乔','小夏'];
export function ticket(price) {
  if (!prices.includes(price)) throw new RangeError('Invalid ticket price');
  // Supply P=10+Q/2, demand P=50-Q/2.
  const supply = 2*(price-10), demand = 2*(50-price);
  return {price, supply, demand, options:[supply,40,demand]};
}

export function start(price=24) {
  return {q:ticket(price), step:0, voted:false, pick:2, corrected:false, focus:0, retry:null, hint:false, queue:false};
}

export function roster(state) {
  // The 28th student's answer is the visitor's. Eight of the first 27
  // have corrected their work by the time the teacher checks back.
  const others = Array.from({length:27}, (_,i)=> i<16 ? 0 : i<19 ? 1 : 2);
  return [state.pick,...others.slice(-3),...others.slice(0,-3)].map((choice,i)=>({
    id:i, name:names[i]||'同学 '+(i+1), choice, first:Number(choice===0),
    gain:Number(choice!==0 && (i===0 ? state.corrected : i>=4))
  }));
}
export function report(state) {
  const rows=roster(state);
  const votes=letters.map((_,k)=>rows.filter(r=>r.choice===k).length);
  const pending=rows.filter(r=>!r.first&&!r.gain);
  return {rows, votes, pending, gained:rows.filter(r=>r.gain).length};
}
export function update(s, action, value) {
  switch(action) {
    case 'price': return s.step===0 && s.q.price!==value ? start(value) : s;
    case 'next': return s.step<6 && (s.step!==3 || s.voted) ? {...s, step:s.step+1} : s;
    case 'back': return {...s,step:Math.max(0,s.step-1)};
    case 'vote':
      if(s.step!==3 || !letters[value])return s;
      if(s.voted&&s.pick===value)return {...s,voted:true};
      return {...s,voted:true,pick:value,retry:null,corrected:false,focus:0,hint:false,queue:false};
    case 'retry':
      if(s.corrected || s.pick===0 || !letters[value])return s;
      return {...s,retry:value,corrected:value===0,focus:0};
    case 'record':return roster(s)[value] ? {...s,focus:value} : s;
    case 'hint':return {...s,hint:!s.hint};
    case 'queue':return {...s,queue:!s.queue};
    case 'reset':return start(s.q.price);
    default:return s;
  }
}
