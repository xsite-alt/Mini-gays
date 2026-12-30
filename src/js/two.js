'use strict';
const sequence20=n=>Array.from({length:n},(_,i)=>i);
function score20(g){
 const top=Math.max(...g.points);g.win=g.points.indexOf(top)===g.points.lastIndexOf(top)?g.points.indexOf(top):'draw'
}
function total20(hand){
 let sum=0,aces=0;
 for(const c of hand){const r=c>>2;sum+=Math.min(r+2,10);if(r===12){aces++;sum++}}
 while(sum>21&&aces-->0)sum-=10;
 return sum
}
function value24(hand,r){
 if(r.classic)return hand.reduce((s,c)=>s+((c>>2)<9?(c>>2)+2:[2,3,4,11][(c>>2)-9]),0);
 return total20(hand)
}
function deal24(g,r){
 const count=g.pl?.length||2;
 g.deck=shuffled5(sequence20(r.classic?36:52*(r.packs||1)).map(i=>r.classic?i+16:i%52));
 g.hands=sequence20(count).map(()=>g.deck.splice(0,2));g.house=r.house?g.deck.splice(0,2):[];
 g.done=g.hands.map(()=>false)
}
const blackjack20={
 init(g,r){deal24(g,r);g.round24=1;g.wins24=g.hands.map(()=>0)},
 list(g){
  if(g.inter24)return [{label:'Следующая раздача',next:true}];
  return [{label:'Хватит'},...value24(g.hands[g.turn],g.rule19)<21&&g.deck.length?[{label:'Ещё карту',hit:true},{label:'Последняя карта',last:true}]:[]]
 },
 play(g,m){
  const p=g.turn,r=g.rule19;
  if(m.next){g.inter24=false;g.round24++;g.turn=g.start=next24(g,g.start);deal24(g,r);return}
  if(m.hit||m.last){g.hands[p].push(g.deck.pop());if(m.hit&&value24(g.hands[p],r)<21&&g.deck.length)return}
  g.done[p]=true;
  if(g.done.includes(false)){g.turn=next24(g);return}
  if(g.house.length)while(value24(g.house,r)<17&&g.deck.length)g.house.push(g.deck.pop());
  const value=h=>value24(h,r)>21?0:value24(h,r)+(h.length===2&&value24(h,r)===21?0.5:0);
  g.points=g.hands.map(h=>!g.house.length?value(h):!value(h)?-1:Math.sign(value(h)-value(g.house)));
  const top=Math.max(...g.points);
  g.wins24=g.wins24.map((x,i)=>x+Number(g.points[i]===top&&top>0));
  if(g.round24<r.rounds){g.inter24=true;return}
  if(r.rounds>1)g.points=g.wins24;
  score20(g);g.reason=g.win==='draw'?'Ничья':g.points.includes(21.5)?'Блэкджек':'Победа по очкам'
 },
 view(g,p){
  const open=g.win!==null||g.inter24;
  return {wins24:g.wins24,round24:g.round24,hands:g.hands.map((h,i)=>p===i||open?h:h.map(()=>-1)),house:!open&&g.house.length?[g.house[0],-1]:g.house}
 },
 bot(g,a){return value24(g.hands[g.turn],g.rule19)<17&&a[1]?a[1]:a[0]},
 ui(v,box,play){
  const r=v.rule19;
  const hand=(title,h)=>{
   const sum=value24(h,r),soft=!r.classic&&h.some(i=>i>=48)&&h.reduce((s,i)=>s+Math.min(10,(i>>2)+2)+(i>=48?1:0),0)-10*(h.filter(i=>i>=48).length-1)===sum;
   return node('felt20',el('b',{},title+(h.includes(-1)?'':' · '+(soft?(sum-10)+' / ':'')+sum+(sum>21?' · перебор':sum===21?' ✦':''))),node('row',...h.map(c=>node('card19'+(c<0?' back20':c%2?' red19':''),c<0?'✦':name19(c)))))
  };
  if(r.classic)box.append(el('small',{},'Очко · валет 2, дама 3, король 4, туз 11'));
  if(r.rounds>1)box.append(el('b',{},'Раздача '+v.round24+' / '+r.rounds+' · '+v.wins24.join(' : ')));
  if(v.house.length)box.append(hand('Дилер',v.house));
  for(const p of sequence20(v.hands.length).sort((a,b)=>Number(a===v.p)-Number(b===v.p)))box.append(hand(v.players[v.pl[p]],v.hands[p]));
  if(v.actions[0]&&!v.actions[0].next){
   const sum=value24(v.hands[v.p],r);
   box.append(el('b',{},sum>=21?'Нажми «Хватит»':(21-sum)+' до 21'));
  }
  box.append(node('row',...v.actions.map(m=>btn(m.label,()=>play(m),m.hit?'primary':''))))
 }
};
const domino20={
 init(g){
  g.deck=shuffled5(sequence20(7).flatMap(a=>sequence20(a+1).map(b=>[a,b])));
  g.hands=sequence20(g.pl?.length||2).map(()=>g.deck.splice(0,g.pl?.length>2?5:7));if(g.rule19.closed)g.deck=[];g.line=[];g.skips=0
 },
 list(g){
  const a=[],l=g.line[0]?.[0],r=g.line.at(-1)?.[1];
  g.hands[g.turn].forEach((tile,i)=>{
   if(tile.includes(l))a.push({label:'← '+tile.join('·'),i,left:true});
   if(r==null||tile.includes(r))a.push({label:tile.join('·')+' →',i})
  });
  if(a.length)return a;
  return g.deck.length&&g.rule19.market?sequence20(g.deck.length).map(j=>({j,label:'Базар · '+(j+1)})):[{label:g.deck.length?'Базар +1':'Пропуск'}]
 },
 play(g,m){
  const h=g.hands[g.turn];
  if(m.i==null){
   if(g.deck.length){h.push(g.deck.splice(m.j??g.deck.length-1,1)[0]);return}
   if(++g.skips===g.hands.length){g.points=g.hands.map(hand=>-hand.flat().reduce((a,b)=>a+b,0));score20(g);g.reason='Рыба · остаток '+g.points.map(Math.abs).join(' / ');return}
  }else{
   g.skips=0;const t=h.splice(m.i,1)[0];
   if(m.left)g.line.unshift(t[1]===g.line[0][0]?t:t.reverse());
   else g.line.push(!g.line.length||t[0]===g.line.at(-1)[1]?t:t.reverse());
   if(!h.length){g.win=g.turn;return}
  }
  g.turn=next24(g)
 },
 view(g,p){return {line:g.line,counts:g.hands.map(h=>h.length),hand:g.hands[p]||[],stock:g.deck.length}},
 bot(g,a){return a.sort((x,y)=>weight(y)-weight(x))[0];function weight(m){return g.hands[g.turn][m.i]?.reduce((a,b)=>a+b)||0}},
 ui(v,box,play){
  const face=t=>node('bone20'+(t[0]===t[1]?' double24':''),...t.map(x=>el('span',{},'⚀⚁⚂⚃⚄⚅'[x-1]||' ')));
  box.append(el('b',{},'Базар · '+v.stock+'   /   '+v.counts.map((n,i)=>v.players[v.pl[i]]+' · '+n).join('   /   ')),
   node('felt20 row',...v.line.length?v.line.map(face):['Положи первую костяшку']));
  if(v.line.length)box.append(el('b',{},'← '+v.line[0][0]+'   Края   '+v.line.at(-1)[1]+' →'));
  if(v.hand.length)box.append(el('small',{},'На руках · '+v.hand.flat().reduce((a,b)=>a+b,0)+' очк.'+(v.actions[0]?.i==null&&v.actions.length?' · нет совпадений':'')));
  box.append(node('row',...v.hand.map((t,i)=>node('boneHand20'+(v.actions.some(m=>m.i===i)?' active21':''),face(t),node('row',...v.actions.filter(m=>m.i===i).map(m=>btn(m.left?'←':'→',()=>play(m),'primary')))))));
  if(v.actions[0]?.j!=null)box.append(el('small',{},'Выбери костяшку с базара'),node('row',...v.actions.map(m=>btn('◆',()=>play(m),'back24'))));
  else for(const m of v.actions)if(m.i==null)box.append(btn(m.label,()=>play(m),'primary'))
 }
};
function sides20(i,n,h=n){
 const left=n*(h+1)+i+Math.floor(i/n);
 return [i,i+n,left,left+1]
}
const boxes20={
 init(g,r){
  const n=g.n=r.size||4,h=g.h=r.height24||n;
  g.points=Array(g.pl?.length||2).fill(0);g.edges=Array(n*(h+1)+h*(n+1)).fill(0);g.cells=Array(n*h).fill(0);
  g.streak24=g.points.map(()=>0);g.best24=g.points.slice();
  g.values=sequence20(n*h).map(()=>1);
  shuffled5(sequence20(n*h)).forEach((i,j)=>{if(r.gold24&&j%7===0)g.values[i]=2;if(r.red24&&j%7===1)g.values[i]=-1});
  if(r.seed24)for(const i of shuffled5(sequence20(g.edges.length)).slice(0,n*h/2)){
   if(!gain21(g,i))g.edges[i]=5
  }
 },
 list(g){return g.edges.flatMap((x,i)=>x?[]:[{i,label:'Линия '+(i+1)}])},
 play(g,m){
  g.edges[m.i]=g.turn+1;g.last=m.i;let gain=0;
  g.cells.forEach((x,i)=>{if(!x&&sides20(i,g.n,g.h).every(j=>g.edges[j])){gain++;g.points[g.turn]+=g.values[i];g.cells[i]=g.turn+1}});
  g.streak24[g.turn]+=gain;g.best24[g.turn]=Math.max(g.best24[g.turn],g.streak24[g.turn]);
  if(!gain||g.rule19.again24===false){g.streak24[g.turn]=0;g.turn=next24(g)}
  if(g.cells.every(Boolean))score20(g)
 },
 bot(g,a){
  const value=m=>g.cells.reduce((s,_,i)=>{const e=sides20(i,g.n,g.h);return s+(e.includes(m.i)?[0,0,-1,4*g.values[i]][e.filter(j=>g.edges[j]).length]:0)},0);
  return shuffled5(a).sort((x,y)=>value(y)-value(x))[0]
 },
 view:({edges,cells,n,h,points,last,values,best24})=>({edges,cells,n,h,points,last,values,best24}),
 ui(v,box,play){
  const n=v.n,b=node('dots20');
  b.style.gridTemplateColumns='repeat('+n+',12px 1fr) 12px';
  b.style.gridTemplateRows='repeat('+v.h+',12px 1fr) 12px';
  b.style.aspectRatio=n+'/'+v.h;b.style.maxWidth=Math.min(510,510*n/v.h)+'px';
  let from;
  b.onpointerup=()=>{from=null};
  for(let y=0;y<=2*v.h;y++)for(let x=0;x<=2*n;x++){
   if(x%2===y%2){
    if(x%2){
     const j=(y-1)/2*n+(x-1)/2,p=v.cells[j]-1;
     b.append(node('area20 p20'+(p+1)+(p>=0?'':v.values[j]===2?' reward24':v.values[j]===-1?' penalty24':''),p>=0?v.players[v.pl[p]]?.slice(0,1):v.values[j]===1?'':v.values[j]===2?'+2':'−1'))
    }else{
     const dot=node('pin20');dot.onpointerdown=e=>{e.preventDefault();if(dot.hasPointerCapture?.(e.pointerId))dot.releasePointerCapture(e.pointerId);from=[x,y]};
     dot.onpointerup=()=>{
      if(!from||Math.abs(x-from[0])+Math.abs(y-from[1])!==2)return;
      const a=(x+from[0])/2,d=(y+from[1])/2;
      const m=v.actions.find(m=>m.i===(a%2?d/2*n+(a-1)/2:n*(v.h+1)+(d-1)/2*(n+1)+a/2));if(m)play(m)
     };b.append(dot)
    }
    continue
   }
   const i=x%2?y/2*n+(x-1)/2:n*(v.h+1)+(y-1)/2*(n+1)+x/2,m=v.actions.find(a=>a.i===i);
   const e=btn('',()=>play(m),'edge20 p20'+v.edges[i]+(x%2?'':' vert20')+(v.last===i?' last20':''),!m);
   const gain=m?gain21(v,i):0;
   if(m&&!gain&&v.rule19.danger24&&v.cells.some((_,j)=>{const a=sides20(j,n,v.h);return a.includes(i)&&a.filter(k=>v.edges[k]).length===2}))e.classList.add('risk24');
   if(gain){e.classList.add('gain21');e.title='Закроешь квадратов · '+gain}
   e.setAttribute('aria-label','Линия '+(i+1)+(gain?' · +'+gain:''));b.append(e)
  }
  box.append(points20(v),b,el('small',{},'Лучшая серия · '+v.best24.join(' / ')),el('small',{},'Осталось квадратов · '+v.cells.filter(x=>!x).length+'   /   Золотая линия замыкает квадрат'))
 }
};
function points20(v){return node('row',...v.points.map((x,p)=>el('b',{className:'p20'+(p+1)},v.players[v.pl[p]]+' · '+x)))}
function gain21(v,i){
 return v.cells.reduce((sum,x,k)=>{
  if(x)return sum;
  const sides=sides20(k,v.n,v.h);
  return sum+Number(sides.includes(i)&&sides.every(j=>j===i||v.edges[j]))
 },0)
}
let notebook21={};
function related21(i,j){
 return i%9===j%9||Math.floor(i/9)===Math.floor(j/9)||
  (Math.floor(i/27)===Math.floor(j/27)&&Math.floor(i%9/3)===Math.floor(j%9/3))
}
const sudoku20={
 init(g,r){
  sudoku24(g,r)
 },
 list(g){return g.cells.flatMap((x,i)=>x?[]:sequence20(g.n24).map(k=>({i,d:k+1,label:coord19(i,g.n24)+' · '+(k+1)})))},
 play(g,m){
  const ok=g.key20[m.i]===m.d;
  if(ok){g.cells[m.i]=m.d;g.by[m.i]=g.turn+1}
  g.log19.at(-1)[1]+=ok?' ✓':' ×';
  if(!ok&&g.rule19.lives24&&!--g.lives[g.turn]){g.win=g.rule19.coop24?'draw':1-g.turn;g.reason='Жизни закончились';return}
  g.points[g.turn]+=ok?1:-1;g.turn=next24(g);
  if(g.cells.every(Boolean)){if(g.rule19.coop24){g.win='draw';g.reason='Решили вместе!'}else score20(g)}
 },
 view:({points,cells,by,n24,lives})=>({points,cells,by,n24,lives}),
 bot(g,a){return rnd(a.filter(m=>m.d===g.key20[m.i]))},
 ui(v,box,play,st,choose){
  if(notebook21.id!==v.roundId)notebook21={id:v.roundId,pencil:false,marks:{}};
  const book=notebook21,grid=node('sudo20');
  const n=v.n24||9;
  if(n===4)grid.classList.add('mini24');
  if(v.rule19.lives24)box.append(el('b',{},'♥ '+v.lives.join(' / ')));
  v.cells.forEach((x,i)=>{
   const notes=(book.marks[i]||[]).filter(d=>!v.cells.some((a,j)=>a===d&&sameUnit24(i,j,n)));
   const b=btn(x?String(x):notes.join(' '),()=>choose({i}),'p20'+v.by[i]+(st.i===i?' pick20':sameUnit24(i,st.i,n)?' peer21':'')+(!x&&notes.length?' notes21':''),!!x||!v.actions.length);
   b.ariaLabel=coord19(i,n)+' · '+(x||'пусто');grid.append(b)
  });
  box.append(points20(v),grid);
  if(!v.actions.length)return;
  box.append(node('row',btn(book.pencil?'✓ Заметки':'Заметки',()=>{book.pencil=!book.pencil;choose({})},book.pencil?'primary':''),el('small',{},book.pencil?'Видны только тебе · ход не тратится':'Верно +1 · ошибка −1')));
  const digits=sequence20(n).map(j=>n-v.cells.filter(x=>x===j+1).length);
  box.append(el('small',{},'Осталось · '+digits.map((x,i)=>(i+1)+'×'+x).join('  ')));
  bind24(box,key=>{
   const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n}[key];
   if(step){let i=st.i??v.cells.indexOf(0);if(st.i!=null)i=(i+step+n*n)%(n*n);choose({i});return true}
   if(/^[1-9]$/.test(key)&&st.i!=null){box.querySelector('.digits20')?.children[+key-1]?.click();return true}
  });
  if(st.i==null||v.cells[st.i]){box.append(el('small',{},'Выбери пустую клетку'));return}
  if(v.rule19.help24)box.append(btn('Исключить занятые цифры',()=>{book.marks[st.i]=sequence20(n).map(i=>i+1).filter(d=>!v.cells.some((x,j)=>x===d&&sameUnit24(st.i,j,n)));choose({})}));
  box.append(node('digits20',...v.actions.filter(m=>m.i===st.i).map(m=>{
   const {i,d}=m,a=book.marks[i]||[],has=a.includes(d);
   return btn(String(d),()=>{
    if(!book.pencil)return play(m);
    book.marks[i]=has?a.filter(k=>k!==d):[...a,d].sort();choose({})
   },book.pencil&&has?'primary':'',v.cells.some((x,j)=>x===d&&sameUnit24(i,j,n)))
  })))
 }
};
function nodeRecent20(t,cb){
 const b=btn('',cb);b.append(art(t),NAMES[t].split(' · ')[0]);return b
}
function smart20(g){
 const a=moves13(g);
 if(g.type==='ember')return a.find(i=>i!==99&&(g.pile-i%10-Number(g.rules13.reverse))%(g.rules13.maxTake+1)===0)||rnd(a);
 return a.sort((i,j)=>g.track[j]-g.track[i])[0]
}
