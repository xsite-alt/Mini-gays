'use strict';
// Shared, deterministic rules. Only the host commits a transition.
const isBoard55=t=>t==='ttt'||t==='four';
const presets55={
 ttt:{classic:['Классика',3,3,3],wide:['Расширенный',5,5,4],big:['Большое поле',10,10,5],fade:['Исчезающие',3,3,3],inverse:['Обратный',3,3,3],blitz:['Блиц',3,3,3],custom:['Свой режим',3,3,3]},
 four:{classic:['Классика',7,6,4],mini:['Мини',5,4,3],big:['Гигант',9,8,5],blitz:['Блиц',7,6,4],inverse:['Обратный',7,6,4],pop:['Pop Out',7,6,4],gravity:['Гравитация',7,6,4],custom:['Свой режим',7,6,4]}
};
function options55(t,x={}){
 const mode=Object.hasOwn(presets55[t],x.mode)?x.mode:'classic';
 let [,w,h,k]=presets55[t][mode];
 const pick=(v,xs,f)=>xs.includes(v)?v:f;
 if(mode==='custom'){
  w=pick(x.w,[3,4,5,6,7,8,9,10],w);
  h=t==='ttt'?w:pick(x.h,[3,4,5,6,7,8,9,10],h);
  k=Math.min(w,h,pick(x.k,[3,4,5,6],3))
 }
 return {mode,w,h,k,seconds:mode==='blitz'?10:pick(x.seconds,[0,10,15,30,60],0),goal:pick(x.goal,[1,2,3,4,5],1),
  level:pick(x.level,[0,1,2,3],1),first:pick(x.first,[0,1,2],0),period:pick(x.period,[3,4,5,6],4)}
}
function board55(type,o=options55(type),start=0){
 return {type,o,start,turn:start,b:Array(o.w*o.h).fill(null),win:null,winning:[],trail:[],order:[[],[]],tally:[0,0],offer:null,rematch:[],up:false,ply:0}
}
function slot55(g,col,pop=false){
 const {w,h}=g.o;
 if(!Number.isInteger(col)||col<0||col>=w)return -1;
 for(let j=0;j<h;j++){
  const i=(g.up?j:h-j-1)*w+col;
  if(pop)return g.o.mode==='pop'&&g.b[i]===g.turn?i:-1;
  if(g.b[i]===null)return i
 }
 return -1
}
function legal55(g){
 if(g.type==='ttt')return g.b.flatMap((c,i)=>c===null?[i]:[]);
 const moves=[];
 for(let i=0;i<g.o.w;i++){
  if(slot55(g,i)>=0)moves.push(i);
  if(slot55(g,i,true)>=0)moves.push(-i-1)
 }
 return moves
}
function advance55(g,m){
 if(g.win!==null||!Number.isInteger(m))return null;
 const {w,h,k,mode,period}=g.o,p=g.turn,four=g.type==='four',pop=m<0;
 const i=four?slot55(g,pop?-1-m:m,pop):m;
 if(i<0||(!four&&g.b[i]!==null))return null;
 const b=g.b.slice(),order=g.order.map(x=>x.slice());
 const r={...g,b,order,lastCell:i,turn:1-p,ply:g.ply+1,offer:null,flipped:false,popped:pop};
 if(pop){
  for(let j=i;j>=w;j-=w)b[j]=b[j-w];
  b[m*-1-1]=null
 }else{
  if(mode==='fade'){if(order[p].length===3)b[order[p].shift()]=null;order[p].push(i)}
  b[i]=p
 }
 if(mode==='gravity'&&r.ply%period===0){
  r.up=!r.up;r.flipped=true;
  for(let x=0;x<w;x++){
   const stack=[];
   for(let y=0;y<h;y++){const at=y*w+x;if(b[at]!==null)stack.push(b[at]);b[at]=null}
   stack.forEach((v,j)=>b[(j+(r.up?0:h-stack.length))*w+x]=v);
   if(x===m)r.lastCell=(r.up?0:h-1)*w+x
  }
 }
 const line=winningCells(b,w,h,k);
 if(line.length){
  const winner=b[line[0]];
  if((r.flipped||pop)&&winningCells(b.map(c=>c===winner?null:c),w,h,k).length)r.win='draw';
  else{r.winning=line;r.win=mode==='inverse'?1-winner:winner}
 }else if(r.ply>=200||!legal55(r).length)r.win='draw';
 return r
}
let alarm55;
function clock55(){
 clearTimeout(alarm55);
 const g=G;
 if(!isBoard55(g?.type)||!g.o)return;
 if(g.win!==null){
  if(!g.counted){if(g.win!=='draw')g.tally[g.win]++;g.counted=true}
  return
 }
 if(!g.o.seconds)return;
 g.deadline??=Date.now()+g.o.seconds*1000;
 if(g.deadline<=Date.now()){g.win=1-g.turn;g.reason='Время вышло';clock55();return}
 alarm55=setTimeout(()=>{if(owner&&G===g)sync()},g.deadline-Date.now()+5)
}
function act55(p,a){
 const g=G;
 if(a.round&&a.round!==g.id)return;
 if(a.k==='rules55'&&(!g.ply||g.win!==null||dev&&a.restart)&&p===0&&!evening.event&&a.rules&&typeof a.rules==='object'){
  const o=options55(g.type,a.rules);
  if(dev)pref('level552',o.level);
  G={...board55(g.type,o,o.first===2?rnd([0,1]):o.first),pl:g.pl};return
 }
 if(g.win!==null){
  if(evening.event)return;
  if(a.k==='decline'){g.rematch=[];return}
  if(a.k!=='again'||g.rematch.includes(p))return;
  g.rematch.push(p);
  if(g.rematch.length===2||bots.has(g.pl[1-p])){
   const next=board55(g.type,g.o,1-g.start);
   if(Math.max(...g.tally)<g.o.goal)next.tally=g.tally;
   G={...next,pl:g.pl}
  }
  return
 }
 if(g.deadline&&g.deadline<=Date.now()){clock55();return}
 if(a.k==='resign'){g.win=1-p;g.reason='Сдача';return}
 if(a.k==='decline'){g.offer=null;return}
 if(a.k==='draw'){
  if(g.offer===1-p||bots.has(g.pl[1-p])){g.win='draw';g.reason='По соглашению'}
  else g.offer=p;
  return
 }
 if(a.k!=='move'||p!==g.turn||(a.ply!=null&&a.ply!==g.ply))return;
 const next=advance55(g,a.i);
 if(next)G={...next,deadline:null,trail:[...g.trail,a.i]}
}
// Exact minimax for 3 × 3. Bigger boards use bounded search and a line heuristic.
function bot55(g){
 const {level,w,h,k,mode}=g.o,moves=legal55(g);
 if(level===0)return rnd(moves);
 if(level===1&&Math.random()<.27){
  const instant=moves.filter(m=>advance55(g,m).win===g.turn);
  return rnd(instant.length?instant:moves)
 }
 const exact=level===3&&w===3&&h===3&&g.type==='ttt'&&mode!=='fade';
 const memo=new Map(),dirs=[[1,0],[0,1],[1,1],[1,-1]];
 function estimate(s){
  let score=0;
  for(let i=0;i<w*h;i++)for(const [dx,dy] of dirs){
   const x=i%w,y=Math.floor(i/w);
   if(x+dx*(k-1)>=w||y+dy*(k-1)<0||y+dy*(k-1)>=h)continue;
   let a=0,b=0;
   for(let j=0;j<k;j++){const v=s.b[i+j*(dx+w*dy)];if(v===s.turn)a++;else if(v!==null)b++}
   if(!b)score+=6**a;if(!a)score-=6**b
  }
  return mode==='inverse'?-score:score
 }
 let nodes=0;
 const limit=level===3?18000:4500;
 function search(s,d,lo,hi){
  if(s.win!==null)return s.win==='draw'?0:(s.win===s.turn?1:-1)*(1e7+d);
  if(!d||(!exact&&++nodes>limit))return estimate(s);
  const key=exact?s.b.map(c=>c??2).join(''):null;
  if(exact&&memo.has(key))return memo.get(key);
  let best=-Infinity;
  for(const m of legal55(s)){
   const child=advance55(s,m);
   best=Math.max(best,-search(child,d-1,-hi,-lo));
   if(!exact){lo=Math.max(lo,best);if(lo>=hi)break}
  }
  if(exact)memo.set(key,best);
  return best
 }
 const depth=exact?9:level===1?2:moves.length>20?2:level===2?3:5;
 let best=-Infinity,choices=[];
 for(const m of moves){
  nodes=0;
  const result=advance55(g,m);
  const value=-search(result,depth-1,-Infinity,Infinity);
  if(value>best){best=value;choices=[]}
  if(value===best)choices.push(m)
 }
 return rnd(choices)
}

// Build the worker from the same pure rules for both file:// and hosted play.
function workerSource55(){
 return ['"use strict";','const rnd='+rnd.toString()+';',winningCells,slot55,legal55,advance55,bot55,'self.onmessage=e=>self.postMessage(bot55(e.data));'].join('\n')
}
let job55=null;
function stopJob55(){
 if(job55){job55.worker.terminate();URL.revokeObjectURL(job55.url);job55=null}
}
function botTurn55(g,seat){
 const commit=i=>{if(G===g&&g.win===null){act(seat,{k:'move',i});sync()}};
 if(job55?.game===g)return;
 if(typeof Worker==='undefined'||g.o.level===0)return commit(bot55(g));
 stopJob55();
 let url;
 try{
  url=URL.createObjectURL(new Blob([workerSource55()],{type:'text/javascript'}));
  const worker=new Worker(url);
  job55={worker,url,game:g};
  worker.onmessage=event=>{if(job55?.worker===worker){stopJob55();commit(event.data)}};
  worker.onerror=()=>{if(job55?.worker===worker){stopJob55();if(G===g)commit(bot55(g))}};
  worker.postMessage(g)
 }catch{
  if(job55)stopJob55();else if(url)URL.revokeObjectURL(url);
  commit(bot55(g))
 }
}
