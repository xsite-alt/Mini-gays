'use strict';
let evening={log:[],used:[],event:null};
const modes5={spin:'Рулетка',vote:'Голосование',series:'Серия',cup:'Турнир',recap:'Итоги'};
const shuffled5=xs=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const partySend=(op,data={})=>send({k:'party5',op,...data});
function pool5(n,pair){
 return Object.keys(NAMES).filter(t=>DUEL.includes(t)?n===2||pair||(t==='chain'&&n>=3):n>=(t==='spy'?3:2))
}
function event5(s,a){
 const e=evening.event, all=seats();
 if(transfer)return;
 if(a.op==='pick'&&e?.kind==='vote'&&!e.game&&e.ids.includes(s)&&e.pool.includes(a.game)){e.ballots[s]=a.game;return}
 if(s!==0)return;
 if(a.op==='cancel'){if(e?.done)G=null;evening.event=null;return}
 if(a.op==='advance'&&G?.win!=null&&e&&!e.done){
  G=null;for(const i in flags)delete flags[i];return event5(0,{op:'play',setup9:a.setup9})
 }
 if(G)return;
 if(!e){
  if(a.op==='reset'){evening.log=[];evening.used=[];history=[];for(const i in scores)scores[i]=0;return}
  if(all.length<2)return;
  const ids=shuffled5(all), base={ids,kind:a.op};
  if(a.op==='spin'||a.op==='vote'){
   if(!Array.isArray(a.pool))return;
   const pool=pool5(all.length,a.pair===true).filter(t=>a.pool.includes(t));
   if(!pool.length)return;
   if(a.op==='vote'){
    const ballots={};for(const i of all)if(bots.has(i))ballots[i]=rnd(pool);
    evening.event={...base,pool,ballots};return
   }
   let options=pool.filter(t=>!evening.used.includes(t));
   if(!options.length){evening.used=evening.used.filter(t=>!pool.includes(t));options=pool}
   const game=rnd(a.repeat?pool:options);
   evening.used=[...new Set([...evening.used,game])];
   evening.event={...base,pool,game,ms:[1000,3000,5000].includes(a.ms)?a.ms:3000,id:uid()};return
  }
  if(a.op==='series'&&[3,5,7].includes(a.length)&&all.includes(0)&&all.includes(a.other)&&a.other!==0){
   evening.event={...base,ids:[0,a.other],games:shuffled5(DUEL).slice(0,a.length),wins:[0,0],index:0};return
  }
  if(a.op==='cup'&&DUEL.includes(a.game)){
   const size=2**Math.ceil(Math.log2(ids.length)),byes=size-ids.length;
   evening.event={...base,game:a.game,stage:1,queue:ids.slice(byes),next:ids.slice(0,byes),results:[]}
  }
  return
 }
 if(a.op==='close'&&e.kind==='vote'&&!e.game){
  const votes=Object.values(e.ballots);if(!votes.length)return;
  const counts=e.pool.map(t=>votes.filter(x=>x===t).length);
  e.game=rnd(e.pool.filter((_,i)=>counts[i]===Math.max(...counts)));return
 }
 if(a.op!=='play'||e.done)return;
 const t=e.kind==='series'?e.games[e.index]:e.game;
 if(!t)return;
 const trio=t==='chain'&&['spin','vote'].includes(e.kind)&&e.ids.length>=3;
 const pl=(e.queue||e.ids).slice(0,trio?e.ids.length:2);
 if(!pl.every(i=>all.includes(i)))return;
 if(DUEL.includes(t))G={...newGame(t,e.kind==='series'?e.index%2:0),pl};
 else startGame(t,pl[0]);
 if(trio)initChain133(G);
 if(['vote','spin'].includes(e.kind))evening.event=null;
 if(a.setup9)stage9(G,pl[0],{...saved9(t),training:!evening.event&&saved9(t).training})
}
function settle5(){
 if(!G||G.logged||G.win===null)return;
 G.logged=true;
 const winner=G.pl?.[G.win], label=G.o?.mode==='coop'?'Вместе · '+G.solved:G.win==='draw'?'Ничья':G.type==='spy'?G.win==='spy'?players[G.spy]+' · шпион':'Мирные':players[winner];
 log5(label);
 const e=evening.event;if(!e)return;
 if(e.kind==='series'){
  if(winner!==undefined)e.wins[G.win]++;
  if(++e.index===e.games.length){e.done=true;e.label=e.wins[0]===e.wins[1]?'Ничья':'Победитель · '+players[e.ids[e.wins[0]>e.wins[1]?0:1]]}
 }else if(e.kind==='cup'&&winner!==undefined){
  e.results.push({pair:e.queue.splice(0,2),winner,stage:e.stage});e.next.push(winner);
  if(!e.queue.length){
   if(e.next.length===1){e.done=true;e.label='Чемпион · '+players[winner]}
   else{e.queue=e.next;e.next=[];e.stage++}
  }
 }
}
function log5(result){
 evening.log.unshift({game:NAMES[G.type],result,people:(G.pl||G.in||seats()).map(i=>players[i]).join(' · ')});
 evening.log.length=Math.min(50,evening.log.length)
}
let mode5='',spin5='',started5=0;
const cfg5={count:0,pair:false,fav:false,repeat:false,ms:3000,length:3,game:'ttt',skip:new Set()};
function partyBar(v){
 const room=v.evening||evening,e=room.event;
 if(e){mode5='';return eventCard(v,e)}
 const ids=Object.keys(v.players).map(Number).filter(i=>!v.spectators[i]);
 const box=node('party5'),row=(...kids)=>node('opts5',...kids);
 const toggle=(text,on,fn)=>{const b=btn(text,()=>{fn();render()},on?'on5':'');b.setAttribute('aria-pressed',on);return b};
 const marks=[
  'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 2v7m0 6v7M2 12h7m6 0h7M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  'M4 5h9M4 5v15h16V10M9 11l4 4 9-11',
  'M4 4h16M4 9h16M4 14h16v7H4Z',
  'M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 7 6 7M18 5h4q0 7-6 7M12 14v6m-5 1h10',
  'M3 20V10h6v10ZM9 20V4h6v16ZM15 20v-7h6v7Z'];
 box.append(node('modes5',...Object.entries(modes5).map(([id,title],i)=>{
  const b=toggle('',mode5===id,()=>mode5=mode5===id?'':id),mark=el('span',{ariaHidden:'true'});
  mark.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+marks[i]+'"/></svg>';
  b.append(mark,title);return b
 })));
 if(!mode5)return box;
 const pane=node('pane5');box.append(pane);
 if(mode5==='recap'){
  const board=Object.keys(v.players).filter(s=>!v.spectators[s]||v.scores[s]).sort((a,b)=>(v.scores[b]||0)-(v.scores[a]||0)).map((s,i)=>(i+1)+'. '+v.players[s]+'  ·  '+(v.scores[s]||0));
  const results=room.log.map(x=>x.game+' — '+x.result);
  pane.append(el('strong',{},'Итоги вечера'),node('rank5',...board.map(x=>node('',x))),room.log.length?el('details',{},el('summary',{},'Последние партии · '+room.log.length),...room.log.map((x,i)=>el('p',{},results[i],el('small',{className:'mut'},'  /  '+x.people)))):node('mut','Здесь появятся результаты первых партий.'),row(btn('Скопировать итоги',()=>copyValue(['MiniGays · Итоги вечера',...board,...results].join('\n'),'Итоги скопированы'),'primary'),owner?btn('Начать новый вечер',()=>{if(confirm('Обнулить счёт комнаты и очистить итоги?'))partySend('reset')}):null));return box
 }
 if(!owner){pane.append('Режим выбирает хост. Когда начнётся голосование, здесь появятся игры.');return box}
 const c=cfg5,choice=(key,label,items)=>row(el('small',{},label),...items.map(([k,t])=>toggle(t,c[key]===k,()=>c[key]=k)));
 if(mode5==='spin'||mode5==='vote'){
  const n=c.count||ids.length,valid=n===ids.length&&n>=2;
  const options=pool5(n,c.pair),pool=options.filter(t=>!c.skip.has(t)&&(!c.fav||favs.has(t)));
  pane.append(choice('count','Игроки',[[0,'Авто · '+ids.length],...[2,3,4,5,6,7,8].map(x=>[x,String(x)])]),row(...[['pair','Случайная пара для дуэлей'],['fav','Только любимые'],...(mode5==='spin'?[['repeat','Разрешить повторы']]:[])].map(([k,t])=>toggle(t,c[k],()=>c[k]=!c[k]))));
  if(mode5==='spin')pane.append(choice('ms','Вращение',[1000,3000,5000].map(x=>[x,x/1000+' с'])));
  pane.append(row(...options.map(t=>toggle(NAMES[t],pool.includes(t),()=>{if(c.fav&&!favs.has(t))return notifyUser('Этой игры нет в любимых');c.skip.has(t)?c.skip.delete(t):c.skip.add(t)}))),row(btn(mode5==='spin'?'Крутить':'Открыть голосование',()=>partySend(mode5,{pool,pair:c.pair,ms:c.ms,repeat:c.repeat}),'primary',!valid||!pool.length),el('small',{},!valid?'Нужно активных игроков — '+(c.count||'хотя бы 2')+'. Сейчас '+ids.length:!pool.length?'Выбери хотя бы одну игру':'В подборке · '+pool.length)));
 }else{
  const rivals=ids.filter(i=>i!==0),series=mode5==='series';
  if(!rivals.includes(c.other))c.other=rivals[0];
  if(series)pane.append(choice('other','Соперник',rivals.map(i=>[i,v.players[i]])),choice('length','Разных дуэлей',[3,5,7].map(n=>[n,String(n)])));
  else pane.append(choice('game','Дисциплина',DUEL.map(t=>[t,NAMES[t]])));
  const ok=ids.length>=2&&(!series||ids.includes(0));
  pane.append(row(btn(series?'Собрать серию':'Жеребьёвка',()=>partySend(mode5,{other:c.other,length:c.length,game:c.game}),'primary',!ok),el('small',{},!ok?'Нужны два игрока'+(series?', включая хоста':''):series?'Побеждает тот, кто выиграет больше игр.':'На вылет · '+ids.length+' игроков')))
 }
 return box
}
function eventCard(v,e){
 const box=node('party5 pane5'),pair=xs=>xs.map(i=>v.players[i]).join('  ×  '),playing=!!v.type;
 let next='Начать',can=true;
 box.append(node('eventTitle5',el('strong',{},modes5[e.kind]),owner?btn(e.done?'Закрыть':playing?'Выйти из режима':'Отменить',()=>partySend('cancel')):null));
 if(e.kind==='vote'){
  const votes=Object.values(e.ballots);
  box.append(node('opts5',...e.pool.map(t=>btn(NAMES[t]+' · '+votes.filter(x=>x===t).length,()=>partySend('pick',{game:t}),e.ballots[me]===t?'on5':'',!!e.game||!e.ids.includes(me)))),node('mut','Проголосовали '+votes.length+' из '+e.ids.length+' · при равенстве решает жребий'));
  if(!e.game){if(owner)box.append(btn('Завершить голосование',()=>partySend('close'),'primary',!votes.length));return box}
 }
 if(e.kind==='spin'){
  if(spin5!==e.id){spin5=e.id;started5=Date.now();setTimeout(()=>{if(view?.evening?.event?.id===e.id&&page==='Игры')render()},e.ms+40)}
  const elapsed=Date.now()-started5,step=360/e.pool.length;
  can=reduced()||elapsed>=e.ms;
  const stops=e.pool.map((t,i)=>'hsl('+(246+i*137)%360+' 68% 65%) '+step*i+'deg '+step*(i+1)+'deg');
  const wheel=el('div',{className:'wheel5',style:'background:conic-gradient('+stops.join(',')+');--end:'+(1800-step*(e.pool.indexOf(e.game)+.5))+'deg;animation-duration:'+e.ms+'ms;animation-delay:-'+(can?e.ms:elapsed)+'ms'});
  box.append(node('spin5',node('pointer5',wheel),node('opts5',...e.pool.map((t,i)=>el('span',{style:'border-left:4px solid hsl('+(246+i*137)%360+' 68% 65%)'},NAMES[t])))))
 }
 if(e.kind==='series'){
  box.append(node('opts5',pair(e.ids),el('b',{},e.wins.join(' : '))),node('opts5',...e.games.map((t,i)=>node(i===e.index?'current5':'mut',(i<e.index?'✓ ':'')+NAMES[t]))));
 }else if(e.kind==='cup'){
  box.append(el('b',{},NAMES[e.game]+' · этап '+e.stage));
  for(let i=0;i<e.queue.length;i+=2)box.append(node(i===0?'current5':'mut',pair(e.queue.slice(i,i+2))));
  if(e.next.length&&!e.done)box.append(node('mut','Прошли дальше · '+e.next.map(i=>v.players[i]).join(', ')));
  if(e.results.length)box.append(el('details',{},el('summary',{},'Завершённые встречи'),...e.results.map(r=>el('p',{},pair(r.pair)+' → '+v.players[r.winner]))))
 }else box.append(node('current5',can?NAMES[e.game]+(DUEL.includes(e.game)?' · '+(e.game==='chain'&&e.ids.length>=3?e.ids.length+' игроков':pair(e.ids.slice(0,2))):''):'Выбираем игру…'));
 if(e.done)box.append(node('current5',e.label));
 else if(!playing&&owner&&can)box.append(btn(next,()=>partySend('play',{setup9:true}),'primary'));
 else if(playing&&v.win!==null&&owner)box.append(btn(e.kind==='cup'&&v.win==='draw'?'Переиграть':'Следующая встреча',()=>partySend('advance',{setup9:true}),'primary'));
 return box
}
function gameHeader5(v){
 const tip={
  ttt:'Собери линию из трёх знаков',four:'Нажми на любую клетку столбца',sea:'Расставь флот и потопи корабли соперника',hang:'Открывай буквы или назови слово целиком',alias:'Объясняй без однокоренных слов',croc:'Рисуй без букв и цифр',spy:'Вычисли, кто не знает секрет',rps:'Жесты откроются одновременно',memory:'Открой пару, чтобы ходить ещё раз',precision:'Чем меньше отклонение, тем лучше',identity:v.setting?'Каждый выбирает ответ для друга':v.voice?'Вопросы голосом · Discord':'Задавай вопросы о себе',ember:'Бери от одной до трёх искр',orbit:'Выбирай соседнюю звезду',chain:'Продолжай цепочку без повторов'
 };
 const shot=v.shot;
 const stat=v.b?'Ходов · '+v.b.filter(x=>x!==null).length:
 v.type==='memory'?'Попыток · '+v.moves+'   /   Пар осталось · '+(v.cards.length-v.matched.length)/2:
 v.type==='sea'&&shot?(shot.p===v.p?'Твой выстрел':'Входящий')+' · '+'АБВГДЕЖЗИК'[shot.i%10]+(1+Math.floor(shot.i/10)):
 v.type==='identity'?'Попыток · '+v.guesses.join(' / '):v.type==='spy'&&v.phase==='vote'?'Голосов · '+v.voted+'/'+v.in.length:
 v.type==='hang'&&v.has?'Жизней · '+(7-v.errors):null;
 return node('header5',isWatching(v)&&!owner||v.evening?.event&&!owner?null:btn('← Игры',()=>leave6(v,true)),art(v.type),node('',el('h2',{},NAMES[v.type]),el('small',{},tip[v.type]||guides9[v.type])),stat?node('metric5',stat):null)
}
