'use strict';
const multi24={domino:4,nines:4,blackjack:6,boxes:4,durak:6};
const square24=t=>t==='chess'||t==='draughts';
const card24=t=>['durak','nines','blackjack'].includes(t);
const variants24={
 durak:{fiveFirst:['Первый отбой до пяти',false],ride:['Проездной козырем при переводе',false],review:['Показывать последний отбой',false],counter:['Считать вышедшие козыри',false]},
 nines:{deck:['Колода',[36,52]],center:['Начальная карта',[[9,'Девятка'],[8,'Восьмёрка'],[10,'Десятка']]],autoPass:['Автопропуск',false]},
 domino:{closed:['Без базара',false],market:['Выбирать костяшку с базара',false]},
 blackjack:{classic:['Очко · 36 карт',false],packs:['Колод',[1,2,4,6]],rounds:['Раздач',[1,3,5]]},
 chess:{variant:['Правила',['Классика','Три шаха']],autoQueen:['Всегда превращать в ферзя',false]},
 draughts:{variant:['Правила',['Русские','Поддавки','Английские']]},
 corridor:{stock24:['Стен на игрока',[[0,'По размеру поля'],[5,'5'],[10,'10'],[15,'15']]],break24:['Снести одну стену',false],scatter:['Препятствия на старте',false],path24:['Показывать путь',false]},
 sudoku:{mini24:['Мини-судоку 4 × 4',false],coop24:['Общее решение',false],lives24:['Три жизни',false],help24:['Разрешить подсказки',false]},
 boxes:{height24:['Высота',[[0,'Как ширина'],...[3,4,5,6,7,8,9,10].map(n=>[n,String(n)])]],again24:['Повторный ход за квадрат',true],gold24:['Золотые квадраты · +2',false],red24:['Красные квадраты · −1',false],danger24:['Предупреждать о третьей стороне',false],seed24:['Линии на старте',false]},
 ember:{piles24:['Кучки',[1,2,3]],vary24:['Случайный лимит хода',false],gift24:['Вернуть одну искру',false],curse24:['Скрытая искра · пропуск соперника',false],wins24:['До побед',[1,3,5]]},
 orbit:{mirror24:['Симметрия',false],holes24:['Чёрные дыры',false],warp24:['Пара порталов',false],gold24:['Золотые звёзды',false],jump24:['Один прыжок',false],coop24:['Вместе',false]},
 chain:{skip24:['Один пропуск',false],long24:['Только длиннее',false],need24:['Обязательная буква',['','А','О','Е','И','С','Т','Р','П']],end24:['Заканчивать на',['','А','О','Е','И','С','Т','Р','П']]}
};
function fields24(t){
 const d={...variants24[t]};
 if(multi24[t])d.all24=['Все за столом · до '+multi24[t],false];
 if(table19(t))d.clock24=square24(t)?['Часы',['Без часов','1+0','3+2','5+0','10+0','15+10']]:['На ход',[[0,'Без таймера'],[15,'15 с'],[30,'30 с'],[60,'60 с']]];
 return d
}
function config24(t,r){
 const out={};
 for(const [k,[,a]] of Object.entries(fields24(t))){
  if(typeof a==='boolean')out[k]=typeof r[k]==='boolean'?r[k]:a;
  else{const values=a.map(x=>Array.isArray(x)?x[0]:x);out[k]=values.includes(r[k])?r[k]:values[0]}
 }
 return out
}
function advanced24(t,r,edit,set){
 const box=el('details',{className:'more24',open:expanded24===t},el('summary',{},'Дополнительно',el('small',{},'Правила матча')));
 box.ontoggle=()=>{if(box.isConnected)expanded24=box.open?t:''};
 for(const [k,[title,a]] of Object.entries(fields24(t))){
  if(k==='clock24'&&r.all24||k==='ride'&&!r.transfer||k==='market'&&r.closed||k==='packs'&&r.classic)continue;
  if(typeof a==='boolean')box.append(switch9(title,r[k],()=>set(k,!r[k]),!edit));
  else{
   const pairs=a.map(x=>Array.isArray(x)?x:[x,String(x||'Нет')]);
   box.append(el('label',{className:'line9'},title,el('select',{ariaLabel:title,disabled:!edit,onchange:e=>set(k,pairs[+e.target.value][0])},...pairs.map(([x,title],i)=>el('option',{value:String(i),selected:x===r[k]},title)))))
  }
 }
 return box
}
let expanded24='';
function expand24(g){
 const z=g.setup9,max=multi24[g.type];
 if(!max||evening.event)return;
 const limit=z.config.all24?Math.min(max,g.type==='durak'?Math.floor((z.config.deck-1)/6):max):2;
 const fixed=g.pl.slice(0,2);
 if(!fixed.includes(z.by))fixed[1]=z.by;
 g.pl=[...fixed,...seats().filter(i=>!fixed.includes(i))].slice(0,limit);z.ids=[...g.pl];
 z.ok=z.ids.filter(i=>bots.has(i))
}
const next24=(g,p=g.turn)=>(p+1)%(g.pl?.length||g.hands?.length||2);
const isPublic24=t=>['chess','draughts','boxes','corridor','sudoku'].includes(t);
function timer24(g){
 const c=g.rule19.clock24;
 if(g.rule19.all24||!c||c==='Без часов')return;
 const [min,inc]=String(c).split('+').map(Number);
 g.time24={inc:(inc||0)*1000,budget:g.pl.map(()=>min*(square24(g.type)?60000:1000)),since:Date.now()}
}
function remaining24(g){
 const t=g.time24;
 return t?.budget.map((v,i)=>Math.max(0,v-(i===g.turn&&!g.paused24&&g.win===null?Date.now()-t.since:0)))
}
let alarm24;
function timeout24(g){
 if(!g?.time24||g.win!==null||g.setup9||g.paused24)return false;
 if(remaining24(g)[g.turn]>0)return false;
 g.time24.budget[g.turn]=0;g.win=g.pl.length===2?1-g.turn:'draw';g.reason='Время вышло · '+players[g.pl[g.turn]];return true
}
function arm24(){
 clearTimeout(alarm24);
 if(!G?.time24||G.setup9||G.paused24||G.win!==null||timeout24(G))return;
 alarm24=setTimeout(sync,remaining24(G)[G.turn]+20)
}
function frame24(g){
 const {frames24,history,undo24,log19,key20,rule19,setup9,...state}=g;
 return JSON.parse(JSON.stringify(state))
}
function before24(g,p){
 if(isPublic24(g.type)){
  g.undo24={state:frame24(g),history:{...g.history}};
  if(square24(g.type)){g.frames24??=[];g.frames24.push(g.board.slice())}
 }
 if(g.time24&&square24(g.type))g.time24.budget[p]=remaining24(g)[p]+g.time24.inc;
 g.offer24=null
}
function control24(g,p,a){
 if(timeout24(g))return true;
 if(a.k==='control24'){
  if(g.pl.length!==2)return true;
  const op=a.op;
  if(op==='resume'&&g.paused24){g.paused24=false;if(g.time24)g.time24.since=Date.now();g.seq19++;return true}
  if(g.paused24)return true;
  if(op==='cancel'&&g.offer24){g.offer24=null;g.seq19++;return true}
  if(op==='accept'&&g.offer24&&g.offer24.p!==p){
   const k=g.offer24.op;g.offer24=null;
   if(k==='draw'){g.win='draw';g.reason='Ничья по соглашению'}
   if(k==='pause'){
    if(g.time24)g.time24.budget=remaining24(g);
    g.paused24=true
   }
   if(k==='undo'&&g.undo24){
    const u=g.undo24,seq=g.seq19;
    for(const key of Object.keys(frame24(g)))delete g[key];
    Object.assign(g,u.state,{history:u.history,seq19:seq,undo24:null,offer24:null});
    g.log19.pop();g.frames24?.pop();if(g.time24)g.time24.since=Date.now()
   }
   g.seq19++;return true
  }
  if(!g.offer24&&(['draw','pause'].includes(op)||op==='undo'&&g.undo24))g.offer24={p,op};
  return true
 }
 return !!g.paused24
}
function actions24(v,box){
 const act=op=>send({k:'control24',op,id:v.roundId,seq:v.seq19});
 if(v.time24){
  const clocks=node('row clocks24'),start=Date.now();
  const update=()=>clocks.replaceChildren(...v.time24.map((ms,i)=>{
   const n=Math.ceil(Math.max(0,ms-(i===v.turn&&!v.paused24?Date.now()-start:0))/1000);
   return el('b',{className:n<=10?'bad6':''},v.players[v.pl[i]]+'  '+Math.floor(n/60)+':'+String(n%60).padStart(2,'0'))
  }));
  update();timer=setInterval(update,250);box.append(clocks)
 }
 if(v.p<0||v.pl.length!==2||v.pl.some(i=>v.botIds9?.includes(i)))return;
 const o=v.offer24;
 if(v.paused24)box.append(btn('Продолжить',()=>act('resume'),'primary'));
 else if(o)box.append(node('row',v.players[v.pl[o.p]]+' · '+({pause:'Пауза',draw:'Ничья',undo:'Отменить ход'})[o.op],o.p!==v.p?btn('Принять',()=>act('accept'),'primary'):null,btn(o.p===v.p?'Отменить':'Отклонить',()=>act('cancel'))));
 else box.append(el('details',{},el('summary',{},'Договориться'),node('row',btn('Пауза',()=>act('pause')),btn('Ничья',()=>act('draw')),v.undoable24?btn('Вернуть ход',()=>act('undo')):null)))
}
// Number of solutions, capped at two. Always restores the supplied board.
function solutions24(b,n=9,diag=false){
 const k=Math.sqrt(n);
 function solve(){
  let target=-1,best;
  for(let i=0;i<b.length;i++)if(!b[i]){
   let mask=(1<<n)-1;
   const x=i%n,y=i/n|0;
   for(let j=0;j<n;j++){
    for(const idx of [x+j*n,y*n+j,Math.floor(y/k)*k*n+Math.floor(x/k)*k+(j%k)+Math.floor(j/k)*n])
     if(b[idx])mask&=~(1<<(b[idx]-1));
    if(diag&&x===y&&b[j*n+j])mask&=~(1<<(b[j*n+j]-1));
    if(diag&&x+y===n-1&&b[j*n+n-j-1])mask&=~(1<<(b[j*n+n-j-1]-1))
   }
   if(!mask)return 0;
   if(target<0||pop(mask)<pop(best)){target=i;best=mask;if(!(mask&(mask-1)))break}
  }
  if(target<0)return 1;
  let found=0;
  for(let d=1;d<=n&&found<2;d++)if(best&(1<<(d-1))){b[target]=d;found+=solve();b[target]=0}
  return Math.min(2,found)
 }
 function pop(x){let a=0;while(x){a++;x&=x-1}return a}
 return solve()
}
function sudoku24(g,r){
 const n=g.n24=r.mini24?4:9,k=Math.sqrt(n),seq=sequence20(k);
 const order=()=>shuffled5(seq).flatMap(a=>shuffled5(seq).map(b=>a*k+b));
 const rows=order(),cols=order(),digits=shuffled5(sequence20(n).map(x=>x+1));
 g.key20=rows.flatMap(y=>cols.map(x=>digits[(x+k*y+Math.floor(y/k))%n]));
 g.cells=g.key20.slice();g.points=[0,0];g.by=Array(n*n).fill(0);g.lives=[3,3];
 let left=n===4?8:r.blanks||24;
 for(const i of shuffled5(sequence20(n*n))){
  g.cells[i]=0;
  if(solutions24(g.cells,n)!==1)g.cells[i]=g.key20[i];else if(!--left)break
 }
}
function sameUnit24(i,j,n){
 const k=Math.sqrt(n);
 return i%n===j%n||Math.floor(i/n)===Math.floor(j/n)||
 (Math.floor(i/(k*n))===Math.floor(j/(k*n))&&Math.floor(i%n/k)===Math.floor(j%n/k))
}
let hot24;
window.addEventListener('keydown',e=>{
 if(!hot24||!hot24.box.isConnected||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target?.matches?.('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]'))return;
 if(hot24.run(e.key))e.preventDefault()
});
function bind24(box,run){hot24={box,run}}
function drag24(source,data){
 source.draggable=true;source.ondragstart=e=>{e.dataTransfer.setData('text/plain',String(data));e.dataTransfer.effectAllowed='move'}
}
function drop24(target,cb){
 target.ondragover=e=>e.preventDefault();
 target.ondrop=e=>{e.preventDefault();const raw=e.dataTransfer.getData('text/plain');if(/^\d+$/.test(raw))cb(+raw)}
}
function replay24(v,box){
 const frames=v.frames24.concat([v.board]),end=frames.length-1,grid=node('grid19 replay24'),title=el('b',{});
 const draw=i=>{
  title.textContent='Ход '+i+' / '+end;
  grid.replaceChildren(...frames[i].map((k,j)=>node('sq19'+((j+(j>>3))%2?' dark19':''),k?el('span',{className:(k>0?'light19':'black19')+(v.type==='chess'?' piece19':' disk19')},v.type==='chess'?icons19[Math.abs(k)]:Math.abs(k)===2?'♛':''):null)))
 };
 draw(0);box.append(el('details',{className:'viewer24'},el('summary',{},'Повтор партии'),title,grid,el('input',{type:'range',min:0,max:end,value:0,ariaLabel:'Ход',oninput:e=>draw(+e.target.value)})))
}
function path24(v,p){
 const queue=[[v.pos[p]]],seen=new Set(queue[0]),n=v.size;
 for(const steps of queue){
  const i=steps.at(-1);
  if(Math.floor(i/n)===(p?n-1:0))return steps;
  for(const j of [i-n,i+n,i% n?i-1:-1,i%n<n-1?i+1:-1]){
   if(j<0||j>=n*n||seen.has(j))continue;
   if(v.walls.some(w=>[w.i,w.i+(w.x?n:1)].some(a=>a===Math.min(i,j)&&Math.abs(i-j)===(w.x?1:n))))continue;
   seen.add(j);queue.push([...steps,j])
  }
 }
 return []
}
function looks24(v,box){
 const cards=card24(v.type),key=cards?'deck24':'board24',items=cards?['Сукно','Полночь','Бордо']:['Сирень','Орех','Море'];
 const pick=pref(key)||items[0];
 box.classList.add('skin24'+items.indexOf(pick));
 const settings=el('details',{},el('summary',{},'Оформление'),node('row',...items.map(a=>btn(a,()=>{pref(key,a);render()},a===pick?'primary':''))));
 if(v.type==='durak')settings.append(switch9('Сортировать по старшинству',pref('rank24')==='yes',()=>{pref('rank24',pref('rank24')==='yes'?'no':'yes');render()},false));
 box.append(settings)
}
