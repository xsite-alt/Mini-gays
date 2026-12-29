'use strict';
const crew15=new Map();
function restore15(rows){
 if(dev)return;
 bots.clear();crew15.clear();
 for(const [s,opt] of rows||[]){
  if(!Number.isInteger(s)||s<1||s>7||!players[s]||Object.values(cids).includes(s))continue;
  bots.add(s);crew15.set(s,opt)
 }
}
function add15(){
 const s=[7,6,5,4,3,2,1].find(i=>!players[i]);
 if(!s||G||!owner||evening.event)return false;
 players[s]=['','Тучка','Нова','Пиксель','Туман','Луна','Искра','Комета'][s];
 avatars[s]=AVATARS[s+3];scores[s]=0;flags[s]=true;bots.add(s);
 crew15.set(s,{ms:1600,level:1});return true
}
function remove15(s){
 if(G||!owner||evening.event||!bots.has(s))return;
 for(const map of [players,avatars,scores,flags,profiles,spectators])delete map[s];
 bots.delete(s);crew15.delete(s)
}
function controls15(row,add,title){
 title('Боты · BETA');
 const start=()=>add15();
 if(Object.keys(players).length<8){
  add('+ Бот',start);
  add('Заполнить',()=>{while(add15()){}});
 }
 if(!bots.size)return;
 for(const s of bots){
  const opt=crew15.get(s);
  if(!opt)continue;
  title(avatars[s]+' '+players[s]);
  add('Имя',()=>{const n=prompt('Имя бота',players[s])?.trim().slice(0,16);if(n)players[s]=n});
  add('Аватар',()=>{avatars[s]=AVATARS[(AVATARS.indexOf(avatars[s])+1)%AVATARS.length]});
  add('Убрать',()=>remove15(s));
  function field(label,k,items){
   const select=el('select',{onchange:async e=>{
    const v=+e.target.value;
    if(await allowed132()&&owner&&live132()&&!G&&!evening.event&&crew15.get(s)===opt&&items.some(([x])=>x===v)){opt[k]=v;sync()}
   }},...items.map(([x,name])=>el('option',{value:String(x),selected:x===opt[k]},name)));
   row.append(el('label',{},label,select))
  }
  field('Сложность','level',['Лёгкий','Средний','Сложный','Эксперт'].map((x,i)=>[i,x]));
  field('Задержка','ms',[500,1000,1600,2500,4000].map(x=>[x,x+' мс']))
 }
 add('Убрать всех',()=>{for(const s of [...bots])remove15(s)})
}
function botSeat15(g){
 if(!g)return;
 if(g.type==='sea'&&!g.ready.every(Boolean))return g.pl.find((s,i)=>bots.has(s)&&!g.ready[i]);
 if(['precision','rps'].includes(g.type))return g.pl.find(s=>bots.has(s));
 if(g.type==='identity'&&g.questions.at(-1)?.answer===null)return g.pl[1-g.questions.at(-1).p];
 if(g.type==='spy')return g.in.find(s=>bots.has(s)&&!(s in g.votes));
 if(g.type==='croc')return g.lines.length?seats().find(s=>bots.has(s)&&s!==g.lead):undefined;
 if(g.type==='alias')return g.lead;
 if(g.type==='hang'&&g.word&&g.o.mode==='race')return g.pl.find(s=>bots.has(s));
 return g.pl?.[g.turn]
}
function botTick15(){
 if(dev||!owner||!online||!G||G.setup9||G.win!==null||!bots.size)return;
 const seat=botSeat15(G),cfg=crew15.get(seat);
 if(!cfg||G.type==='identity'&&G.characters.some(c=>!c))return;
 if(G.o)G.o.level=cfg.level;
 botStep()
}
