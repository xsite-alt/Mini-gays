'use strict';
const new13=t=>t==='ember'||t==='orbit';
for(const [t,title,tip,color,svg] of [
 ['ember','Последняя искра','Выбери судьбу последней искры','#ffac5d','<path fill="#ff895d" d="M41 4Q78 45 45 62Q7 57 24 22L32 35Z"/><path fill="#fff2b0" d="M41 30Q59 52 42 60Q26 55 41 30"/>'],
 ['orbit','Звёздный маршрут','Собери звёзды до тупика','#67ead9','<path stroke="#66eddb" stroke-width="5" fill="none" d="M14 54V21H61V51H40"/><path fill="#fff4ae" d="M40 32L45 46L59 51L45 56L40 70L35 56L21 51L35 46Z"/>']
]){
 NAMES[t]=title;INFO[t]=['✦',tip];pictures[t]=[color,svg];guides9[t]=tip;DUEL.push(t);EXTRA.push(t)
}
Object.assign(palette10,{ember:['#ff7855','#ffc55f'],orbit:['#57e1d3','#9384ff']});
function newPile24(g){
 const r=g.rules13;
 g.pile=g.initial=r.amount||17;
 g.heaps=Array.from({length:r.piles24},(_,i)=>Math.floor((g.pile+i)/r.piles24));
 g.gifts=[r.gift24,r.gift24];g.limit24=r.maxTake;g.trap24=r.curse24?1+Math.floor(Math.random()*(g.pile-2)):0
}
function init13(g,r={}){
 g.rules13={...config24(g.type,r),amount:r.amount,size:r.size,maxTake:r.maxTake||3,reverse:!!r.reverse,diag:!!r.diag};g.trail13=[];
 if(g.type==='ember'){g.wins24=[0,0];newPile24(g);return}
 const n=g.size=r.size||4;
 g.points=[0,0];g.pos=0;g.jumps=[!!r.jump24,!!r.jump24];
 g.track=Array.from({length:n*n},(_,i)=>i?rnd([1,2,3,4,5]):0);
 const ids=shuffled5(sequence20(n*n).filter(i=>i%n>Math.floor(i/n)&&i>1));
 const mirror=i=>i%n*n+Math.floor(i/n);
 if(r.mirror24)for(const i of ids.concat(1))g.track[mirror(i)]=g.track[i];
 g.holes=[];g.portals=[];
 if(r.warp24){const i=ids.pop();g.portals=[i,mirror(i)]}
 if(r.holes24){const i=ids.pop();g.holes=[i,mirror(i)];for(const j of g.holes)g.track[j]=0}
 if(r.gold24){const i=ids.pop();g.track[i]=g.track[mirror(i)]=10}
}
function dist24(g,i){
 const n=g.size,p=g.pos,a=Math.abs(i%n-p%n),b=Math.abs(Math.floor(i/n)-Math.floor(p/n));
 return a&&b&&(!g.rules13.diag||a!==b)?Infinity:Math.max(a,b)
}
function moves13(g){
 if(g.type==='ember'){
  const a=g.heaps.flatMap((n,k)=>[1,2,3,4].filter(i=>i<=n&&i<=g.limit24).map(i=>10*k+i));
  if(g.gifts[g.turn]&&g.pile<g.initial)a.push(99);
  return a
 }
 return g.track.flatMap((x,i)=>x&&dist24(g,i)<=(g.jumps[g.turn]?2:1)&&i!==g.pos?[i]:[])
}
function stepOrbit24(g,i){
 if(dist24(g,i)===2)g.jumps[g.turn]=false;
 g.pos=i;g.points[g.turn]+=g.track[i];g.track[i]=0;
 if(g.portals.includes(i)){g.pos=g.portals.find(x=>x!==i);g.track[g.pos]=0;g.portals=[]}
 g.turn=1-g.turn
}
function play13(g,p,a){
 if(a.k!=='step13'||a.id!==g.id||p!==g.turn||g.win!==null||!moves13(g).includes(a.i))return;
 const i=g.last13=a.i,r=g.rules13;g.trail13.push([p,i]);
 if(g.type==='ember'){
  g.turn=1-p;g.note24='';
  if(i===99){g.gifts[p]=false;g.heaps[0]++;g.pile++}
  else{
   g.heaps[Math.floor(i/10)]-=i%10;g.pile-=i%10;
   if(!g.pile){
    const w=r.reverse?1-p:p;
    if(++g.wins24[w]>=r.wins24)g.win=w;
    else{newPile24(g);g.note24='Новый раунд';g.turn=(g.start+g.wins24[0]+g.wins24[1])%2}
    return
   }
   if(g.trap24&&g.pile<=g.trap24){g.trap24=0;g.turn=p;g.note24='Скрытая искра! Ещё один ход'}
  }
  if(r.vary24)g.limit24=1+Math.floor(Math.random()*r.maxTake)
 }else{
  stepOrbit24(g,i);
  if(!moves13(g).length)g.win=r.coop24||g.points[0]===g.points[1]?'draw':Number(g.points[1]>g.points[0])
 }
}
function board13(v,mine){
 const r=v.rules13,box=node('arena board13 '+v.type),legal=moves13(v);
 const move=(i,label)=>btn(label,()=>send({k:'step13',id:v.roundId,i}),legal.includes(i)?'lit13':'',!mine||!legal.includes(i));
 if(v.type==='ember'){
  box.append(el('p',{},'Бери до '+v.limit24+' · последняя искра '+(r.reverse?'отнимает победу':'приносит победу')),el('h2',{},'Осталось · '+v.pile));
  if(r.wins24>1)box.append(el('b',{},v.wins24.join(' : ')+' · до '+r.wins24+' побед'));
  if(v.note24)box.append(el('b',{},v.note24));
  v.heaps.forEach((n,j)=>{
   if(n)box.append(node('hearth24',el('small',{},(v.heaps.length>1?'Кучка '+(j+1)+'   /   ':'')+'Искр · '+n),node('sparks13',...Array.from({length:n},()=>el('span',{className:'flame25',ariaHidden:'true'}))),node('row',...legal.filter(i=>Math.floor(i/10)===j).map(i=>move(i,'Взять '+i%10+' → '+(v.pile-i%10))))))
  });
  if(legal.includes(99))box.append(move(99,'Вернуть искру'));
  box.append(node('row',...v.trail13.slice(-6).map(([p,i])=>el('small',{className:'p20'+(p+1)},v.players[v.pl[p]]+(i===99?' +1':' −'+i%10)))))
 }else{
  const grid=node('sector13',...v.track.map((x,i)=>move(i,v.pos===i?'✦':v.holes.includes(i)?'◉':x?(v.portals.includes(i)?'◎ ':'')+x:'·')));
  grid.children[v.pos].classList.add('ship25');
  for(const i of v.holes)grid.children[i].classList.add('hole25');
  for(const [p,i] of v.trail13)grid.children[i].classList.add('p20'+(p+1));
  for(const [i,x] of v.track.entries()){
   if(x===10)grid.children[i].classList.add('gold24');
   if(v.portals.includes(i))grid.children[i].classList.add('portal24')
  }
  for(const i of legal){
   const sim={...v,track:v.track.slice(),points:v.points.slice(),jumps:v.jumps.slice()};
   stepOrbit24(sim,i);
   const count=moves13(sim).length,b=grid.children[i];
   b.title=(dist24(v,i)===2?'Прыжок · ':'')+(count?'Дальше ходов · '+count:'Конец маршрута');
   if(!count)b.classList.add('end21')
  }
  box.append(el('small',{},(r.diag?'Можно по диагонали':'Только по прямой')+' · ходов '+legal.length+' · на поле '+v.track.reduce((a,b)=>a+b,0)+(v.jumps[v.turn]?' · доступен прыжок на 2':'')));
  if(v.portals.length)box.append(el('small',{},'◎ Перенос на второй портал · очки только за вход'));
  grid.style.gridTemplateColumns='repeat('+v.size+',1fr)';
  box.append(el('h2',{},r.coop24?'Вместе · '+(v.points[0]+v.points[1]):v.pl.map((s,i)=>v.players[s]+' · '+v.points[i]).join('   /   ')),grid)
 }
 return box
}
Object.assign(THEMES,{
 'Города России':'Псков Пермь Пенза Петрозаводск Подольск Пятигорск Москва Омск Томск Тула Орёл Казань Иркутск Воронеж Самара Уфа Киров Сочи Мурманск Архангельск Ярославль Екатеринбург Тюмень Вологда Магадан Сургут Тверь Владивосток Рязань Новосибирск Курск Красноярск Краснодар Калуга Саратов Ульяновск Хабаровск Оренбург Суздаль Выборг Коломна'.split(' '),
 'На кухне':'половник печь пергамент прихватка пароварка противень поварёшка пестик поднос пельменница пресс миска миксер вилка сковорода тёрка скалка кастрюля чайник венчик лопатка штопор сито дуршлаг блендер крышка нож'.split(' '),
 'Кино и съёмки':'премьера плёнка постановка продюсер павильон погоня титры дубль каскадёр режиссёр сценарий хлопушка монтаж грим костюмер декорации камера прожектор спецэффекты оператор трейлер субтитры заставка озвучка'.split(' '),
 'Заимствования':'лаваш шашлык плов хинкали брынза борщ драники галушки вареники папаха юрта караван чемодан базар сарай халат арбуз кефир айран кумыс тюбетейка пентхаус рюкзак айсберг футбол'.split(' ')
});
const pool13=(cats,letter)=>cats.flatMap(k=>THEMES[k]||[]).filter(w=>!letter||w.toUpperCase().startsWith(letter));
function deal13(g){
 const pool=pool13(topics,g.letter);
 if(g.taboo16)g.forbid16=shuffled5(['это','как','когда','такой','например','типа','похоже','вот','можно','очень','человек','обычно']).slice(0,3);
 const picker=seats().sort((a,b)=>Number(bots.has(a))-Number(bots.has(b))).find(s=>s!==g.lead&&(!g.team||(team7(s)===team7(g.lead))===(g.source==='peer')));
 g.options13=[];g.picker=picker;
 if(['peer','enemy'].includes(g.source)&&picker!=null&&!bots.has(picker)){
  g.word='';g.token13=uid();
  while(g.options13.length<3&&pool.length){
   const w=sample7(pool);g.options13.push(w);pool.splice(pool.indexOf(w),1)
  }
 }else g.word=sample7(pool)
}

const effects13={kraken:'Кракен',quake:'Землетрясение',tilt:'Переворот',ice:'Заморозка',stop:'Остановить у всех'};
let active13,fxTimer13,checked13=0,last13='',serial13=0;
function stop13(){
 clearTimeout(fxTimer13);active13?.remove();active13=null;
 $app.classList.remove('quake13','tilt13','ice13')
}
function show13(fx,ms=3300){
 stop13();
 if(fx==='stop'||on9('block13')||!Object.hasOwn(effects13,fx))return;
 if(reduced()||pref('eco6')==='1')return notifyUser(effects13[fx]);
 const wrap=active13=node('fx13 '+fx);
 if(fx==='kraken'){
  wrap.innerHTML='<svg viewBox="0 0 900 400"><defs><linearGradient id="ink13" x2="0" y2="1"><stop stop-color="#ab83fc"/><stop offset="1" stop-color="#221356"/></linearGradient></defs>'+
   repeats10(8,j=>{
    const x=50+j*115,d=j<4?1:-1;
    return '<g style="animation-delay:'+j*.065+'s"><path fill="url(#ink13)" d="M'+x+' 445q'+(-90*d)+' -90 0 -210t'+(14*d)+' -180q'+(94*d)+' 18 '+(28*d)+' 171t'+(51*d)+' 219Z"/>'+repeats10(5,i=>'<circle cx="'+(x+d*(21+Math.sin(i*.65)*27))+'" cy="'+(110+i*29)+'" r="'+(3+i)+'" fill="#ffd1dc"/>')+'</g>'
   })+'<path fill="url(#ink13)" d="M310 435Q290 140 450 145Q610 140 590 435Z"/>'+[393,507].map(x=>'<ellipse cx="'+x+'" cy="270" rx="39" ry="26" fill="#ffe197"/><ellipse cx="'+x+'" cy="270" rx="7" ry="25" fill="#131022"/>').join('')+'</svg>'
 }else $app.classList.add(fx+'13');
 wrap.append(btn(effects13[fx]+' · Закрыть ×',stop13));
 document.body.append(wrap);chime('surprise');fxTimer13=setTimeout(stop13,[1000,2000,3300].includes(ms)?ms:3300)
}
async function rpc13(op,recipient=-1,fx='',nonce=null){
 if(!socialClient)throw Error('Дождись подключения профиля');
 const {data,error}=await socialClient.rpc('mg_fx13',{op,lobby_id:roomId,recipient,fx,nonce});
 if(error)throw Error('Проверь подключение и установку 13-owner.sql');
 return data
}
async function receive13(ticket,ms){
 if(typeof ticket!=='string'||!/^[0-9a-f-]{36}$/.test(ticket)||ticket===last13||Date.now()-checked13<120)return;
 checked13=Date.now();const seq=++serial13;
 try{
  const m=await rpc13('read',-1,'',ticket);
  if(seq!==serial13||!m||m.ticket!==ticket||last13===ticket)return;
  last13=ticket;if(m.to===-1||m.to===me)show13(m.fx,ms)
 }catch{}
}
async function panel13(tab='Эффекты'){
 const entry=desk14;
 if(entry&&!attached14())return;
 if(!await allowed132())return;
 if(desk14!==entry||entry&&(!attached14()||!live132()))return;
 const dest=entry?.doc||document;
 if(!view)return notifyUser('Сначала войди в комнату');
 if(dest.querySelector('dialog[open]'))return notifyUser('Закрой открытое окно и нажми Alt + P');
 try{
  const dlg=el('dialog',{className:'panel13',onclose:()=>dlg.remove()});
  const target=el('select',{ariaLabel:'Получатель'},el('option',{value:'-1'},'Вся комната'),...Object.keys(view.players).filter(i=>!bots.has(+i)).map(i=>el('option',{value:i},view.players[i])));
  const duration=el('select',{ariaLabel:'Длительность'},...[3300,2000,1000].map(n=>el('option',{value:String(n)},n/1000+' с')));
  const msg=el('p',{},dev?'Локальный просмотр':'Esc для выхода · пауза 3 с между запусками');
  async function fire(fx){
   try{
    if(!await allowed132()){dlg.close();return}
    if(dev){dlg.close();show13(fx,+duration.value);return}
    if(!online)throw Error('Нет связи с комнатой');
    const m=await rpc13('issue',fx==='stop'?-1:+target.value,fx);
    if(!m)throw Error('Подожди 3 секунды или проверь права');
    const sent=await channel.send({type:'broadcast',event:'fx13',payload:{ticket:m.ticket,ms:+duration.value}});
    if(sent!=='ok')throw Error('Нет подтверждения отправки');
    dlg.close();if(m.to===-1||m.to===me)show13(m.fx,+duration.value);else notifyUser('Отправлено · '+effects13[fx])
   }catch(e){msg.textContent=e.message}
  }
  const nav=node('tabs132',...['Эффекты','Лаборатория','Игроки','Матч','Диагностика','BETA'].map(k=>btn(k,()=>{dlg.close();panel13(k)},k===tab?'primary':'')));
  dlg.append(node('bar9',el('h2',{},'Управление'),btn('×',()=>dlg.close())),nav);
  if(tab!=='Эффекты')sections132(tab,dlg);
  else dlg.append(target,duration,node('actions13',...Object.entries(effects13).map(([k,title])=>btn(title,()=>fire(k),k==='stop'?'primary':''))),msg);
  dest.body.append(dlg);dlg.showModal()
 }catch(e){notifyUser(e.message)}
}
addEventListener('keydown',e=>{
 if(e.key==='Escape')stop13();
 if(e.repeat)return;
 if(e.altKey&&e.code==='KeyP'){if(attached14())desk14.win.focus();else panel13()}
 if(e.key==='F2'&&!dev&&!document.querySelector('dialog[open]'))toggleLive132()
});
