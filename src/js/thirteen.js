'use strict';
const new13=t=>t==='ember'||t==='orbit';
for(const [t,title,tip,color,svg] of [
 ['ember','Последняя искра','Выбери судьбу последней искры','#ffac5d','<path fill="#ff895d" d="M41 4Q78 45 45 62Q7 57 24 22L32 35Z"/><path fill="#fff2b0" d="M41 30Q59 52 42 60Q26 55 41 30"/>'],
 ['orbit','Звёздный маршрут','Собери звёзды до тупика','#67ead9','<path stroke="#66eddb" stroke-width="5" fill="none" d="M14 54V21H61V51H40"/><path fill="#fff4ae" d="M40 32L45 46L59 51L45 56L40 70L35 56L21 51L35 46Z"/>']
]){
 NAMES[t]=title;INFO[t]=['✦',tip];pictures[t]=[color,svg];guides9[t]=tip;DUEL.push(t);EXTRA.push(t)
}
Object.assign(palette10,{ember:['#ff7855','#ffc55f'],orbit:['#57e1d3','#9384ff']});
function init13(g,r={}){
 g.rules13={amount:r.amount,size:r.size,maxTake:r.maxTake||3,reverse:!!r.reverse,diag:!!r.diag};g.trail13=[];
 if(g.type==='ember')g.pile=g.initial=r.amount||17;
 else{
  g.size=r.size||4;g.points=[0,0];g.pos=0;
  g.track=Array.from({length:g.size**2},(_,i)=>i?rnd([1,2,3,4,5]):0)
 }
}
function moves13(g){
 if(g.type==='ember')return [1,2,3,4].filter(i=>i<=g.pile&&i<=g.rules13.maxTake);
 const n=Math.sqrt(g.track.length),p=g.pos;
 return g.track.flatMap((x,i)=>{
  const a=Math.abs(i%n-p%n),b=Math.abs(Math.floor(i/n)-Math.floor(p/n));
  return x&&(g.rules13.diag?Math.max(a,b):a+b)===1?[i]:[]
 })
}
function play13(g,p,a){
 if(a.k!=='step13'||a.id!==g.id||p!==g.turn||g.win!==null||!moves13(g).includes(a.i))return;
 g.last13=a.i;g.trail13.push([p,a.i]);
 if(g.type==='ember'){
  g.pile-=a.i;if(!g.pile)g.win=g.rules13.reverse?1-p:p
 }else{
  g.pos=a.i;g.points[p]+=g.track[a.i];g.track[a.i]=0;
  if(!moves13(g).length)g.win=g.points[0]===g.points[1]?'draw':Number(g.points[1]>g.points[0])
 }
 g.turn=1-p
}
function board13(v,mine){
 const box=node('arena board13 '+v.type,el('p',{},v.type==='ember'?'Бери от 1 до '+v.rules13.maxTake+' · последняя искра '+(v.rules13.reverse?'отнимает победу':'приносит победу'):(v.rules13.diag?'Можно по диагонали':'Только по прямой')+' · собери больше очков до тупика'));
 const legal=moves13(v);
 const move=(i,label)=>btn(label,()=>send({k:'step13',id:v.roundId,i}),legal.includes(i)?'lit13':'',!mine||!legal.includes(i));
 if(v.type==='ember'){
  box.append(el('h2',{},'Осталось · '+v.pile),node('sparks13',...Array.from({length:v.pile},()=>el('span',{},'✦'))),node('row',...[1,2,3,4].slice(0,v.rules13.maxTake).map(i=>move(i,'Взять '+i))))
  if(mine)box.append(node('row',...legal.map(i=>el('small',{},'−'+i+' → '+(v.pile-i|| (v.rules13.reverse?'поражение':'победа'))))));
  box.append(node('row',...v.trail13.slice(-6).map(([p,i])=>el('small',{className:'p20'+(p+1)},v.players[v.pl[p]]+' −'+i))))
 }else{
  const grid=node('sector13',...v.track.map((x,i)=>move(i,v.pos===i?'✦':x?String(x):'·')));
  for(const [p,i] of v.trail13)grid.children[i].classList.add("p20"+(p+1));
  for(const i of legal){
   const count=moves13({...v,pos:i}).length;
   const b=grid.children[i];b.title=count?'Дальше ходов · '+count:'Конец маршрута';
   if(!count)b.classList.add('end21')
  }
  box.append(el('small',{},'Ходов · '+legal.length+'   /   Очков на поле · '+v.track.reduce((a,b)=>a+b,0)+(legal.some(i=>!moves13({...v,pos:i}).length)?'   /   Флажок завершает маршрут':'')));
  grid.style.gridTemplateColumns='repeat('+Math.sqrt(v.track.length)+',1fr)';
  box.append(el('h2',{},v.pl.map((s,i)=>v.players[s]+' · '+v.points[i]).join('   /   ')),grid)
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
