'use strict';
const sequence20=n=>Array.from({length:n},(_,i)=>i);
function score20(g){
 g.win=g.points[0]===g.points[1]?'draw':Number(g.points[1]>g.points[0])
}
function total20(hand){
 let sum=0,aces=0;
 for(const c of hand){const r=c>>2;sum+=Math.min(r+2,10);if(r===12){aces++;sum++}}
 while(sum>21&&aces-->0)sum-=10;
 return sum
}
const blackjack20={
 init(g,r){
  g.deck=shuffled5(sequence20(52));g.hands=[g.deck.splice(0,2),g.deck.splice(0,2)];
  g.house=r.house?g.deck.splice(0,2):[];
  g.done=[false,false]
 },
 list(g){return [{label:'Хватит'},...total20(g.hands[g.turn])<21?[{label:'Ещё карту',hit:true}]:[]]},
 play(g,m){
  const p=g.turn;
  if(m.hit){g.hands[p].push(g.deck.pop());if(total20(g.hands[p])<21)return}
  g.done[p]=true;
  if(!g.done[1-p]){g.turn=1-p;return}
  if(g.house.length)while(total20(g.house)<17)g.house.push(g.deck.pop());
  const value=h=>total20(h)>21?0:total20(h)+(h.length===2&&total20(h)===21 ? 0.5 : 0);
  g.points=g.hands.map(h=>!g.house.length?value(h):!value(h)?-1:Math.sign(value(h)-value(g.house)));
  score20(g);g.reason=g.house.length?'Против дилера · '+g.points.map(x=>x>0?'+1':String(x)).join(' / '):g.win==='draw'?'Ничья':g.points.includes(21.5)?'Блэкджек':'Победа по очкам'
 },
 view(g,p){
  return {hands:g.hands.map((h,i)=>p===i||g.win!==null?h:h.map(()=>-1)),house:g.win===null&&g.house.length?[g.house[0],-1]:g.house}
 },
 bot(g,a){return total20(g.hands[g.turn])<17?a[1]:a[0]},
 ui(v,box,play){
  const hand=(title,h)=>node('felt20',el('b',{},title+(h.includes(-1)?'':' · '+total20(h)+(total20(h)>21?' · перебор':''))),node('row',...h.map(c=>node('card19'+(c<0?' back20':c%2?' red19':''),c<0?'✦':name19(c)))));
  if(v.house.length)box.append(hand('Дилер',v.house));
  for(const p of v.p===0?[1,0]:[0,1])box.append(hand(v.players[v.pl[p]],v.hands[p]));
  if(v.actions.length){
   const sum=total20(v.hands[v.p]);
   box.append(el('b',{},sum===21?'21 · осталось подтвердить':(21-sum)+' до 21'));
  }
  box.append(node('row',...v.actions.map(m=>btn(m.label,()=>play(m),m.hit?'primary':''))))
 }
};
const domino20={
 init(g){
  g.deck=shuffled5(sequence20(7).flatMap(a=>sequence20(a+1).map(b=>[a,b])));
  g.hands=[g.deck.splice(0,7),g.deck.splice(0,7)];g.line=[];g.skips=0
 },
 list(g){
  const a=[],l=g.line[0]?.[0],r=g.line.at(-1)?.[1];
  g.hands[g.turn].forEach((tile,i)=>{
   if(tile.includes(l))a.push({label:'← '+tile.join('·'),i,left:true});
   if(r==null||tile.includes(r))a.push({label:tile.join('·')+' →',i})
  });
  return a.length?a:[{label:g.deck.length?'Базар +1':'Пропуск'}]
 },
 play(g,m){
  const h=g.hands[g.turn];
  if(m.i==null){
   if(g.deck.length){h.push(g.deck.pop());return}
   if(++g.skips===2){g.points=g.hands.map(hand=>-hand.flat().reduce((a,b)=>a+b,0));score20(g);g.reason='Рыба · остаток '+g.points.map(Math.abs).join(' / ');return}
  }else{
   g.skips=0;const t=h.splice(m.i,1)[0];
   if(m.left)g.line.unshift(t[1]===g.line[0][0]?t:t.reverse());
   else g.line.push(!g.line.length||t[0]===g.line.at(-1)[1]?t:t.reverse());
   if(!h.length){g.win=g.turn;return}
  }
  g.turn=1-g.turn
 },
 view(g,p){return {line:g.line,counts:g.hands.map(h=>h.length),hand:g.hands[p]||[],stock:g.deck.length}},
 bot(g,a){return a.sort((x,y)=>weight(y)-weight(x))[0];function weight(m){return g.hands[g.turn][m.i]?.reduce((a,b)=>a+b)||0}},
 ui(v,box,play){
  const face=t=>node('bone20',...t.map(x=>el('span',{},'⚀⚁⚂⚃⚄⚅'[x-1]||' ')));
  box.append(el('b',{},'Базар · '+v.stock+'   /   '+v.counts.map((n,i)=>v.players[v.pl[i]]+' · '+n).join('   /   ')),
   node('felt20 row',...v.line.length?v.line.map(face):['Положи первую костяшку']));
  if(v.line.length)box.append(el('b',{},'← '+v.line[0][0]+'   Края   '+v.line.at(-1)[1]+' →'));
  if(v.hand.length)box.append(el('small',{},'На руках · '+v.hand.flat().reduce((a,b)=>a+b,0)+' очк.'+(v.actions[0]?.i==null&&v.actions.length?' · нет совпадений':'')));
  box.append(node('row',...v.hand.map((t,i)=>node('boneHand20'+(v.actions.some(m=>m.i===i)?' active21':''),face(t),node('row',...v.actions.filter(m=>m.i===i).map(m=>btn(m.left?'←':'→',()=>play(m),'primary')))))));
  for(const m of v.actions)if(m.i==null)box.append(btn(m.label,()=>play(m),'primary'))
 }
};
function sides20(i,n){
 const left=n*(n+1)+i+Math.floor(i/n);
 return [i,i+n,left,left+1]
}
const boxes20={
 init(g,r){
  g.n=r.size||4;g.points=[0,0];g.edges=Array(2*g.n*(g.n+1)).fill(0);g.cells=Array(g.n*g.n).fill(0)
 },
 list(g){return g.edges.flatMap((x,i)=>x?[]:[{i,label:'Линия '+(i+1)}])},
 play(g,m){
  g.edges[m.i]=g.turn+1;g.last=m.i;let gain=0;
  g.cells.forEach((x,i)=>{if(!x&&sides20(i,g.n).every(j=>g.edges[j])){gain++;g.cells[i]=g.turn+1}});
  g.points[g.turn]+=gain;if(!gain)g.turn=1-g.turn;
  if(g.cells.every(Boolean))score20(g)
 },
 bot(g,a){
  const value=m=>g.cells.reduce((s,_,i)=>{const e=sides20(i,g.n);return s+(e.includes(m.i)?[0,0,-1,4][e.filter(j=>g.edges[j]).length]:0)},0);
  return shuffled5(a).sort((x,y)=>value(y)-value(x))[0]
 },
 view:({edges,cells,n,points,last})=>({edges,cells,n,points,last}),
 ui(v,box,play){
  const n=v.n,b=node('dots20');
  b.style.gridTemplateColumns='repeat('+n+',12px 1fr) 12px';
  b.style.gridTemplateRows=b.style.gridTemplateColumns;
  for(let y=0;y<=2*n;y++)for(let x=0;x<=2*n;x++){
   if(x%2===y%2){b.append(x%2?node('area20 p20'+v.cells[(y-1)/2*n+(x-1)/2]):node('pin20'));continue}
   const i=x%2?y/2*n+(x-1)/2:n*(n+1)+(y-1)/2*(n+1)+x/2,m=v.actions.find(a=>a.i===i);
   const e=btn('',()=>play(m),'edge20 p20'+v.edges[i]+(x%2?'':' vert20')+(v.last===i?' last20':''),!m);
   const gain=m?gain21(v,i):0;
   if(gain){e.classList.add('gain21');e.title='Закроешь квадратов · '+gain}
   e.setAttribute('aria-label','Линия '+(i+1)+(gain?' · +'+gain:''));b.append(e)
  }
  box.append(points20(v),b,el('small',{},'Осталось квадратов · '+v.cells.filter(x=>!x).length+'   /   Золотая линия замыкает квадрат'))
 }
};
function points20(v){return node('row',...v.points.map((x,p)=>el('b',{className:'p20'+(p+1)},v.players[v.pl[p]]+' · '+x)))}
function gain21(v,i){
 return v.cells.reduce((sum,x,k)=>{
  if(x)return sum;
  const sides=sides20(k,v.n);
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
  const puzzle='530070000600195000098000060800060003400803001700020006060000280000419005000080079';
  const solution='534678912672195348198342567859761423426853791713924856961537284287419635345286179';
  const order=()=>shuffled5([0,1,2]).flatMap(k=>shuffled5([0,1,2]).map(i=>3*k+i));
  const rows=order(),cols=order(),digits=[0,...shuffled5(sequence20(9).map(i=>i+1))];
  const map=s=>rows.flatMap(y=>cols.map(x=>digits[s[9*y+x]]));
  g.cells=map(puzzle);g.key20=map(solution);g.points=[0,0];g.by=Array(81).fill(0);
  for(const i of shuffled5(sequence20(81).filter(i=>!g.cells[i])).slice(r.blanks||24))g.cells[i]=g.key20[i]
 },
 list(g){return g.cells.flatMap((x,i)=>x?[]:sequence20(9).map(k=>({i,d:k+1,label:coord19(i,9)+' · '+(k+1)})))},
 play(g,m){
  const ok=g.key20[m.i]===m.d;
  if(ok){g.cells[m.i]=m.d;g.by[m.i]=g.turn+1}
  g.log19.at(-1)[1]+=ok?' ✓':' ×';
  g.points[g.turn]+=ok?1:-1;g.turn=1-g.turn;
  if(g.cells.every(Boolean))score20(g)
 },
 view:({points,cells,by})=>({points,cells,by}),
 bot(g,a){return rnd(a.filter(m=>m.d===g.key20[m.i]))},
 ui(v,box,play,st,choose){
  if(notebook21.id!==v.roundId)notebook21={id:v.roundId,pencil:false,marks:{}};
  const book=notebook21,grid=node('sudo20');
  v.cells.forEach((x,i)=>{
   const notes=(book.marks[i]||[]).filter(d=>!v.cells.some((a,j)=>a===d&&related21(i,j)));
   const b=btn(x?String(x):notes.join(' '),()=>choose({i}),'p20'+v.by[i]+(st.i===i?' pick20':related21(i,st.i)?' peer21':'')+(!x&&notes.length?' notes21':''),!!x||!v.actions.length);
   b.ariaLabel=coord19(i,9)+' · '+(x||'пусто');grid.append(b)
  });
  box.append(points20(v),grid);
  if(!v.actions.length)return;
  box.append(node('row',btn(book.pencil?'✓ Заметки':'Заметки',()=>{book.pencil=!book.pencil;choose({})},book.pencil?'primary':''),el('small',{},book.pencil?'Видны только тебе · ход не тратится':'Верно +1 · ошибка −1')));
  if(st.i==null){box.append(el('small',{},'Выбери пустую клетку'));return}
  box.append(node('digits20',...v.actions.filter(m=>m.i===st.i).map(m=>{
   const {i,d}=m,a=book.marks[i]||[],has=a.includes(d);
   return btn(String(d),()=>{
    if(!book.pencil)return play(m);
    book.marks[i]=has?a.filter(k=>k!==d):[...a,d].sort();choose({})
   },book.pencil&&has?'primary':'',v.cells.some((x,j)=>x===d&&related21(i,j)))
  })))
 }
};
function nodeRecent20(t,cb){
 const b=btn('',cb);b.append(art(t),NAMES[t].split(' · ')[0]);return b
}
function smart20(g){
 const a=moves13(g);
 if(g.type==='ember')return a.find(i=>(g.pile-i-Number(g.rules13.reverse))%(g.rules13.maxTake+1)===0)||rnd(a);
 return a.sort((i,j)=>g.track[j]-g.track[i])[0]
}
