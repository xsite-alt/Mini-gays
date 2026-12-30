'use strict';
// A gate blocks two edges. After placement both runners must retain a route.
const routes19=(()=>{
 function init(g,r){
  const n=g.size=r.size||9;
  g.pos=[n*n-1-(n>>1),n>>1];g.walls=[];g.stock=Array(2).fill(r.stock24||n+1);g.demolish=[!!r.break24,!!r.break24];
  g.boost=[+!!r.boost,+!!r.boost];
  if(r.scatter)for(let k=0;k<2;k++){
   const {i,x}=rnd(list(g).filter(m=>m.lengths));g.walls.push({i,x})
  }
 }
 function graph(g){
  const n=g.size;
  const links=Array.from({length:n*n},(_,i)=>[i-n,i+n,i% n?i-1:-1,i%n===n-1?-1:i+1].filter(j=>j>=0&&j<n*n));
  for(const {i,x} of g.walls){
   for(const k of [i,i+(x?n:1)]){
    const j=k+(x?1:n);
    links[k]=links[k].filter(a=>a!==j);links[j]=links[j].filter(a=>a!==k)
   }
  }
  return links
 }
 function distance(g,p,links=graph(g)){
  const n=g.size,queue=[g.pos[p]],d=new Map([[queue[0],0]]);
  for(const i of queue){
   if(Math.floor(i/n)===(p?n-1:0))return d.get(i);
   for(const j of links[i])if(!d.has(j)){d.set(j,d.get(i)+1);queue.push(j)}
  }
  return Infinity
 }
 function list(g){
  const links=graph(g),p=g.turn,i=g.pos[p],enemy=g.pos[1-p],out=[];
  for(const j of links[i]){
   const k=2*j-i;
   if(j!==enemy){
    out.push({j});
    if(g.boost[p]&&k!==enemy&&links[j].includes(k))out.push({j:k,dash:true})
   }else if(links[j].includes(k))out.push({j:k});
   else for(const a of links[j])if(a!==i)out.push({j:a})
  }
  if(g.demolish?.[p])g.walls.forEach((m,remove)=>out.push({remove,label:'Снести '+coord19(m.i,g.size)+(m.x?' ↕':' ↔')}));
  if(g.stock[p])for(let a=0;a<g.size*(g.size-1);a++){
   if(a%g.size===g.size-1)continue;
   for(const x of [0,1]){
    if(g.walls.some(w=>w.i===a||w.x===x&&Math.abs(w.i-a)===(x?g.size:1)))continue;
    const wall={i:a,x},map=graph({...g,walls:[...g.walls,wall]});
    const lengths=[distance(g,0,map),distance(g,1,map)];
    if(lengths.every(Number.isFinite))out.push({...wall,lengths})
   }
  }
  return out
 }
 function play(g,m){
  const p=g.turn;g.last=m;
  if(m.j!=null){
   g.pos[p]=m.j;if(m.dash)g.boost[p]--;
   if(!distance(g,p))g.win=p
  }else if(m.remove!=null){g.walls.splice(m.remove,1);g.demolish[p]=false}else{g.stock[p]--;g.walls.push({i:m.i,x:m.x})}
  g.turn=1-p
 }
 function bot(g,moves,level){
  const p=g.turn,q=1-p;
  const steps=moves.filter(m=>m.j!=null);
  const len=m=>distance({...g,pos:p?[g.pos[0],m.j]:[m.j,g.pos[1]]},p);
  const best=steps.sort((a,b)=>len(a)-len(b))[0];
  const gain=m=>m.lengths[q]-m.lengths[p];
  const wall=moves.filter(m=>m.lengths).sort((a,b)=>gain(b)-gain(a))[0];
  if(len(best)&&wall&&gain(wall)>distance(g,q)-len(best)&&Math.random()<.45+level*.18)return wall;
  return level===0&&Math.random()<.22?rnd(steps):best
 }
 return {init,list,play,bot,distance}
})();
const durak19=(()=>{
 function init(g,r){
  const n=r.deck||36,deck=shuffled5(Array.from({length:n},(_,i)=>52-n+i));
  g.hands=sequence20(g.pl?.length||2).map(()=>deck.splice(0,6));g.deck=deck;
  g.bottom=deck[0];g.trump=g.bottom%4;g.table=[];g.attack=g.turn;
  g.rides=[];g.outCards=[];g.cap=r.fiveFirst?5:6;g.taking=false;g.transfer=!!r.transfer;g.discard=0;
  if(r.low){
   const mins=g.hands.map(h=>Math.min(...h.filter(i=>i%4===g.trump)));
   if(mins.some(Number.isFinite))g.attack=g.turn=mins.indexOf(Math.min(...mins))
  }
 }
 function list(g){
  const p=g.turn,h=g.hands[p],out=[],a=g.table[0]?.[0];
  const same=(x,y)=>(x>>2)===(y>>2);
  if(g.attack===p){
   if(g.table.length<g.cap)for(const i of h)if(!g.table.length||g.table.flat().some(j=>same(i,j)))out.push({i,kind:'attack'});
   if(g.table.length)out.push({kind:g.taking?'give':'end'})
  }else{
   out.push({kind:'take'});
   const pending=g.table.find(pair=>pair.length===1)[0];
   for(const i of h){
    if(i%4===pending%4?i>pending:i%4===g.trump)out.push({i,kind:'beat'});
    if(g.transfer&&same(i,a)&&g.table.every(pair=>pair.length===1)){
     const limit=Math.min(g.cap===5&&!g.round24?5:6,g.hands[next24(g)].length);
     if(g.table.length<limit)out.push({i,kind:'pass'});
     if(g.rule19.ride&&i%4===g.trump&&!g.rides.includes(i)&&g.table.length<=limit)out.push({i,kind:'ride',label:'Проездной '+name19(i)})
    }
   }
  }
  return out
 }
 function play(g,m){
  const p=g.turn,q=next24(g),h=g.hands[p];g.last=m;
  if(m.kind==='ride'){g.rides.push(m.i);g.attack=p;g.cap=Math.min(!g.round24&&g.rule19.fiveFirst?5:6,g.hands[q].length);g.turn=q;return}
  if(m.i!=null)h.splice(h.indexOf(m.i),1);
  if(m.kind==='take'){g.taking=true;g.turn=g.attack;return}
  if(m.kind==='beat'){
   g.table.find(pair=>pair.length===1).push(m.i);
   if(g.table.every(pair=>pair.length===2))g.turn=g.attack;
   return
  }
  if(m.kind==='pass'||m.kind==='attack'){
   if(m.kind==='pass'){g.attack=p;g.cap=Math.min(!g.round24&&g.rule19.fiveFirst?5:6,g.hands[q].length)}
   g.table.push([m.i]);if(!g.taking)g.turn=q;return
  }
  if(g.taking)g.hands[q].push(...g.table.flat());else{
   g.lastDiscard=g.table.flat();g.outCards.push(...g.lastDiscard);g.discard+=g.lastDiscard.length
  }
  g.round24=true;
  for(const j of [p,...sequence20(g.hands.length).filter(j=>j!==p&&j!==q),q])while(g.hands[j].length<6&&g.deck.length)g.hands[j].push(g.deck.pop());
  g.attack=g.turn=g.taking?next24(g,q):q;g.table=[];g.taking=false;
  g.cap=Math.min(6,g.hands[next24(g)].length);
  const empty=g.hands.flatMap((h,i)=>h.length?[]:[i]);
  if(empty.length){g.win=empty.length>1?'draw':empty[0];g.reason='Колода закончилась · первым сбросил карты'}
 }
 function bot(g,moves,level){
  if(!level)return rnd(moves);
  const cost=m=>m.i==null?100:(m.i>>2)+(m.i%4===g.trump?15:0)-(m.kind==='pass'?6:0);
  return moves.sort((a,b)=>cost(a)-cost(b))[0]
 }
 return {init,list,play,bot}
})();
// Девятка. Один ряд на масть, ранг 7 — девятка.
const nines19={
 init(g,r){
  const cards=shuffled5(Array.from({length:r.deck||36},(_,i)=>52-(r.deck||36)+i));
  g.hands=sequence20(g.pl?.length||2).map(()=>[]);cards.forEach((c,i)=>g.hands[i%g.hands.length].push(c));g.rank24=(r.center||9)-2;g.rows=[[],[],[],[]];
  g.opening=r.anyNine?null:g.rank24*4+1;
  if(g.opening!=null)g.turn=g.hands.findIndex(h=>h.includes(g.opening))
 },
 list(g){
  const moves=g.hands[g.turn].filter(i=>{
   const row=g.rows[i%4];
   if(g.opening!=null)return i===g.opening;
   return row.length?row[0]-4===i||row.at(-1)+4===i:(i>>2)===g.rank24
  }).map(i=>({kind:'lay',i}));
  return moves.length?moves:[{kind:'skip'}]
 },
 play(g,m){
  if(m.i!=null){
   g.opening=null;
   const h=g.hands[g.turn];h.splice(h.indexOf(m.i),1);
   const row=g.rows[m.i%4];row.push(m.i);row.sort((a,b)=>a-b);
   if(!h.length)g.win=g.turn
  }
  g.turn=next24(g);
  if(g.rule19.autoPass&&g.win===null)for(let j=0;j<g.pl.length&&this.list(g)[0].kind==='skip';j++)g.turn=next24(g)
 },
 bot(g,moves,level){
  const h=g.hands[g.turn],value=m=>h.filter(i=>Math.abs(i-m.i)===4).length;
  return level?moves.sort((a,b)=>value(b)-value(a))[0]:rnd(moves)
 }
};
