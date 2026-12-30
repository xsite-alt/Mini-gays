'use strict';
const issues132=[];
addEventListener('error',e=>{if(e.message){issues132.unshift(e.message.slice(0,180));issues132.length=Math.min(5,issues132.length)}});
async function allowed132(){
 try{return await rpc13('check')===true}catch{return false}
}
function sections132(tab,dlg){
 const game=G,roomKey=roomId;
 const control=(title,fn,disabled=false)=>btn(title,async()=>{
  if(!await allowed132()||!owner||G!==game||roomKey!==roomId||transfer)return dlg.close();
  fn();dlg.close();sync()
 },'',disabled||!owner);
 if(tab==='Лаборатория'){
  dlg.append(el('p',{},'Комната '+roomId+' · '+Object.values(view.players).join(' · ')),
   owner&&!dev?btn('Отдельное окно · BETA',()=>openDesk14(dlg),'primary'):el('small',{},'Отдельное окно доступно хосту'),
   btn(lab65.open?'Скрыть панель · F2':'Открыть здесь · F2',()=>{dlg.close();toggleLive132()},'primary'))
 }else if(tab==='Игроки'){
  for(const id of Object.keys(view.players)){
   const name=view.players[id],s=+id;
   const adjust=d=>{if(players[s]===name)scores[s]=(scores[s]||0)+d};
   dlg.append(node('bar9',el('b',{},name+' · '+(view.scores[s]||0)),control('−',()=>adjust(-1)),control('+',()=>adjust(1)),control(view.spectators?.[s]?'В игру':'В зрители',()=>{if(players[s]===name)roleAction(s,{k:'watch'})},!!view.type||s===0)))
  }
 }else if(tab==='Матч'){
  dlg.append(el('p',{},NAMES[view.type]||'Лобби'),control('Вернуться в лобби',()=>{if(confirm('Завершить матч?'))act(0,{k:'menu'})},!view.type),control('Обнулить счёт комнаты',()=>{if(confirm('Сбросить очки?'))for(const i in scores)scores[i]=0},!!view.type))
 }else if(tab==='Диагностика'){
  dlg.append(el('p',{},[roomId,online?'Онлайн':'Локально',monitor9?.textContent||'FPS выключен'].join(' · ')),btn('FPS и пинг · '+(on9('stats9')?'выкл':'вкл'),()=>{pref('stats9',on9('stats9')?'off':'on');update9();dlg.close()}),el('pre',{},issues132.join('\n')||'Ошибок нет'))
 }else dlg.append(btn('Экспериментальные настройки · БЕТА',()=>{dlg.close();open9()}))
 if(!owner&&['Матч','Игроки'].includes(tab))dlg.append(el('small',{},'Изменения доступны хосту комнаты'))
}
const paths132=[
 'M4 16 17 3l4 4-13 13-5 1zM14 6l4 4',
 'M4 16 15 3l6 5-11 12zM3 21h9',
 'M3 14 14 3l7 7-11 11H9zM8 9l7 7M10 21h11',
 'M4 20 20 4','M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0','M3 4h18v16H3z',
 'M4 20 20 4M8 4h12v12','M2 13 11 4l9 9-9 8zM5 2l8 8M3 13h16M20 16q-4 5 0 5t0-5',
 'M4 16 16 4q4-4 5 1L8 19l-5 2zM11 6l7 7','M3 17Q8 1 12 13T21 14M15 3l6 6M21 3l-6 6'
];
function icons132(choose){
 return node('icons132',...pens7.map((label,i)=>{
  const b=btn('',()=>choose(i),i===ink7.tool?'primary':'');
  b.title=b.ariaLabel=label;
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths132[i]+'"/></svg>';return b
 }))
}
function cursor132(){
 const r=Math.min(56,Math.max(2,Math.round(ink7.radius*canvas.clientWidth/1280)))||8,n=r+2;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+2*n+'" height="'+2*n+'"><circle cx="'+n+'" cy="'+n+'" r="'+r+'" stroke="white" stroke-width="3" fill="none"/><circle cx="'+n+'" cy="'+n+'" r="'+r+'" stroke="black" fill="none"/></svg>';
 canvas.style.setProperty('cursor',ink7.tool===2?'url("data:image/svg+xml,'+encodeURIComponent(svg)+'") '+n+' '+n+', crosshair':'crosshair','important')
}
function visible132(lines){
 const removed=new Set(lines.filter(l=>l[6]===9).map(l=>l[7]));
 return removed.size?lines.filter(l=>!removed.has(l[7])):lines
}
function erase132(g,x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y)||g.lines.length>=3100)return;
 const hit=visible132(g.lines).findLast(([a,b,c,d,color,w,t])=>{
  if(t==null||t===7||t===2)return false;
  const near=(a,b,c,d)=>{
   const u=c-a,v=d-b,k=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)));
   return Math.hypot(x-a-k*u,y-b-k*v)<=6+w/(t===1?1:2)
  };
  if(t===5)return near(a,b,c,b)||near(c,b,c,d)||near(c,d,a,d)||near(a,d,a,b);
  if(t===4&&a!==c&&b!==d){
   const rx=Math.abs(a-c)/2,ry=Math.abs(b-d)/2,X=x-(a+c)/2,Y=y-(b+d)/2,q=Math.atan2(Y/ry,X/rx);
   return Math.hypot(X-rx*Math.cos(q),Y-ry*Math.sin(q))<=6+w/2
  }
  return near(a,b,c,d)
 });
 if(hit){g.lines.push([0,0,0,0,'#000000',1,9,hit[7]]);g.redo=[]}
}
let newest132;
function feed132(v){
 const list=node('feed132'),items=(v.feed||[]).slice().reverse();
 list.append(el('b',{},'Догадки · '+items.length));
 if(!items.length)list.append(el('small',{},'Здесь появятся ответы игроков'));
 for(const m of items)list.append(node('bubble132'+(m.ok?' right132':'')+(m===items[0]&&m.id!==newest132?' enter132':''),avatar4(m.face),node('',el('b',{},m.name),el('div',{},(m.ok?'✓ ':m.near?'Почти! · ':'')+m.w))));
 newest132=items[0]?.id;return list
}
const actors132='кот пёс панда лиса волк медведь заяц слон бегемот зебра утка енот черепаха дельфин кит акула жираф мышь крыса крот ёж хомяк белка сова орёл ворона попугай пингвин тигр лев кенгуру гусь курица цыплёнок аист чайка бобр выдра альпака лама крокодил хамелеон ящерица динозавр муравей жук комар муха пчела шмель паук лягушка улитка осьминог краб тюлень морж обезьяна горилла робот космонавт повар врач пират капитан моряк пожарный полицейский клоун фокусник маг рыцарь принцесса король королева дракон русалка гном великан привидение вампир зомби инопланетянин снежинка снеговик ангел демон тролль циклоп богатырь ведьма фея эльф мим детектив художник музыкант певец танцор футболист хоккеист боксёр пловец лыжник учитель школьник фотограф садовник парикмахер строитель турист курьер водитель бабушка дедушка малыш'.split(' ');
const acts132='на ракете|на скейте|на велосипеде|в лодке|в космосе|на пляже|в джунглях|в пустыне|под водой|в горах|на луне|на радуге|на дереве|в лифте|в холодильнике|в палатке|в аквариуме|на облаке|в чашке|в ванне|в чемодане|на качелях|на сцене|на необитаемом острове|на коньках|в наушниках|в очках|в короне|в шляпе|в маске|в сапогах|в пижаме|в скафандре|в шарфе|с зонтом|с фонариком|с гитарой|с воздушным шаром|с рюкзаком|с усами|с крыльями|с подарком|с букетом|с мечом|с удочкой|с мороженым|с пылесосом|с волшебной палочкой|с биноклем|с чемоданом|спит|чихает|плачет|смеётся|танцует|поёт|летает|бежит|плывёт|загорает|ныряет|жонглирует|играет в футбол|играет в шахматы|играет на барабанах|играет на скрипке|читает книгу|ловит рыбу|прыгает с парашютом|строит дом|красит забор|моет окно|варит суп|печёт торт|ест пиццу|ест арбуз|пьёт чай|чистит зубы|ловит бабочек|выгуливает собаку|поливает цветы|сажает дерево|копает яму|ищет клад|лепит снеговика|катается на санках|запускает змея|смотрит телевизор|моет посуду|рубит дрова|тушит пожар|делает селфи|дует на свечи|несёт торт|надувает шарик|висит вниз головой|теряет шляпу|катается на волне|убегает от пчёл|рисует портрет|дирижирует|пишет письмо'.split('|');
THEMES['Абсурд']=[...new Set(actors132)].flatMap(a=>acts132.map(b=>a+' '+b));
THEMES['Кто здесь']=[...new Set(actors132)];
THEMES['Действия']=acts132.slice(50);
for(const [topic,pool] of Object.entries(lex6[0]))if(!THEMES[topic]&&pool.length)THEMES[topic]=pool;
const grade132=w=>w.includes(' ')||w.length>11?3:w.length>6?2:1;
function drawWord132(skill){
 const pools=topics.map(t=>THEMES[t]).filter(Boolean);
 const options=skill?pools.map(xs=>xs.filter(w=>grade132(w)===skill)).filter(xs=>xs.length):pools;
 return sample7(rnd(options.length?options:pools))
}
const pace132=['Классика','Вслепую','Исчезновение','Обратный отсчёт','Ускорение','Замедление','Переменный темп','Запомни ритм'];
const step132=c=>10**(3-(c?.digits||3));
function target132(g,c){
 g.clock132=c;g.points??=[0,0];g.blind=c.blind||c.pace===1;
 const ms=c.range===-1?c.custom:c.range||500+59500*Math.random();
 g.target=Math.round(ms/step132(c))*step132(c)
}
function stop132(g,p,a){
 const c=g.clock132;
 if((c&&a.key!==g.roundKey)||g.results[p]!==null||!Number.isFinite(a.ms)||a.ms<0||a.ms>3600000)return;
 g.results[p]=Math.round(a.ms/step132(c))*step132(c);
 if(g.results.includes(null))return;
 const [x,y]=g.results.map(t=>Math.abs(t-g.target)),w=x===y?'draw':x<y?0:1;
  g.points??=[0,0];if(w!=="draw")g.points[w]++;
 if(!c||c.goal===1||g.points[w]>=c.goal){g.win=w;return}
 g.previous132={results:g.results,target:g.target};g.results=[null,null];g.round++;g.roundKey=uid();target132(g,c)
}
function elapsed132(ms,mode,t,key){
 const x=ms/t;
 if(mode===4)return ms*(.6+.5*x);
 if(mode===5)return t*1.6*Math.log1p(x);
 if(mode===6){
  const speed=1+(String(key).charCodeAt(0)%7-3)*.08;
  return speed*ms+(.15*t)*(1-Math.cos(5*x))
 }
 return ms
}
function timer132(v,box){
 const c=v.clock132||{digits:3,goal:1,pace:0},m=c.pace,t=v.target,fmt=x=>(x/1000).toFixed(c.digits);
 if(precisionKey!==v.roundKey){precisionKey=v.roundKey;precisionStart=null}
 const done=v.win!==null||v.done[v.p],clock=node('precision-clock',done&&v.p>=0?fmt(v.results[v.p]):fmt(m===3?t:0));
 const stats=()=>{try{return JSON.parse(pref('time132-'+m))||{n:0,sum:0,best:Infinity}}catch{return {n:0,sum:0,best:Infinity}}};
 const now=()=>performance.now()-precisionStart;
 const tick=()=>{
  const ms=now(),x=elapsed132(ms,m,t,v.roundKey);
  if(c.distract16&&!reduced())clock.style.color=['#4796fe','#c065df','#1cb798','#ed7766'][Math.floor(ms/370)%4];
  clock.textContent=m===7?(ms<t?'Запомни':'Повтори'):v.blind||m===2&&ms>t*.4?'•.'+'•'.repeat(c.digits):fmt(m===3?t-x:x)
 };
 const key=btn(precisionStart===null?'Старт':'Стоп',()=>{
  if(precisionStart===null){precisionStart=performance.now();key.textContent='Стоп';tick();timer=setInterval(tick,16);return}
  if(m===7&&now()<t)return;
  const ms=Math.min(3600000,elapsed132(now(),m,t,v.roundKey)-(m===7?t:0));
  precisionStart=null;clearInterval(timer);
  const a=stats(),diff=Math.abs(Math.round(ms/step132(c))*step132(c)-t);
  pref('time132-'+m,JSON.stringify({n:a.n+1,sum:a.sum+diff,best:Math.min(a.best,diff)}));
  send({k:'stop',ms,key:v.roundKey})
 },'primary stop7',v.p<0||done);
 if(precisionStart!==null&&!done){tick();timer=setInterval(tick,16)}
 box.append(el('b',{},pace132[m]+' · до '+c.goal+' · '+(v.points||[0,0]).join(' : ')),el('h2',{},m===7?'Повтори длительность первого сигнала':m===3?'Останови на нуле':'Цель · '+fmt(t)+' с'),clock);
 if(!done)box.append(key,el('small',{},(pref('timer9')||'Space')==='Space'?'Пробел':pref('timer9')));
 const prev=v.win!==null?v:v.previous132;
 if(prev){
  box.append(el('p',{},'Итог раунда · цель '+fmt(prev.target)+' с'));
  prev.results.forEach((ms,i)=>{const d=ms-prev.target;box.append(el('b',{},v.players[v.pl[i]]+' · '+fmt(ms)+' с · '+(d>0?'+':'')+d+' мс'),node('scale7',el('i',{style:'left:'+Math.min(99,Math.max(1,50+d/10))+'%'})))})
 }
 const a=stats();if(a.n)box.append(el('small',{},'Личная ошибка · лучшая '+a.best+' мс · средняя '+Math.round(a.sum/a.n)+' мс · попыток '+a.n))
}

// Session-local controls. Only the existing host publishes game state.
let access132=null,lease132,opening132=false;
function live132(){
 return !dev&&lab65.open&&online&&ready&&access132?.room===roomId&&access132.client===socialClient
}
function closeLive132(){
 discard14();
 clearInterval(lease132);access132=null;lab65.open=false;
 if(owner&&G&&G.training9){
  G.infinite=G.repeat=G.reveal=false;view=viewFor(0)
 }
 render()
}
async function toggleLive132(){
 if(live132())return closeLive132();
 if(dev||opening132||!ready||!view||!online)return;
 const startDesk=desk14,token={room:roomId,client:socialClient};
 opening132=true;
 const granted=await allowed132();opening132=false;
 if(startDesk!==desk14||startDesk&&(!owner||!attached14())||!granted||!online||!ready||token.room!==roomId||token.client!==socialClient)return;
 clearInterval(lease132);
 access132=token;lab65.open=true;lab65.scroll=0;page='Игры';
 lease132=setInterval(async()=>{
  if(access132===token&&(!live132()||!await allowed132())&&access132===token)closeLive132()
 },30000);
 render()
}
function livePanel132(){
 const game=G,token=access132,box=node('lab65'),panel=node('labBody'),row=node('labRow');
 box.append(btn('Закрыть · F2',closeLive132,'labToggle'),panel);
 panel.append(el('b',{},'Лаборатория · '+roomId),el('small',{},Object.values(view.players).join(' · ')),row);
 panel.onscroll=()=>lab65.scroll=panel.scrollTop;
 requestAnimationFrame(()=>panel.scrollTop=lab65.scroll);
 const title=s=>row.append(el('strong',{},s));
 if(owner&&!desk14)row.append(btn('Отдельное окно · BETA',()=>openDesk14(),'primary'));
 row.append(btn(token.compact?'Развернуть':'Компактно',()=>{token.compact=!token.compact;render()}));
 if(token.compact&&game&&owner){row.append(peek136(game,token));return box}
 row.append(btn('Эффекты',()=>panel13()),btn('Диагностика',()=>panel13('Диагностика')));
 if(!owner){title('Для управления матчем попроси друга передать тебе роль хоста в лобби.');return box}
 if(game)row.append(peek136(game,token));
 if(evening.event){title('Заверши серию или турнир для тестирования отдельной игры.');return box}
 const roster=JSON.stringify([players,spectators,cids]);
 const valid=()=>token===access132&&live132()&&owner&&!transfer&&!evening.event&&G===game&&roster===JSON.stringify([players,spectators,cids]);
 const phase=game?.setup9,win=game?.win;
 function add(name,fn,active=false,training=true){
  row.append(btn(name,async()=>{
   if(!valid()||token.busy)return;
   token.busy=true;
   try{
    if(!await allowed132()){if(token===access132)closeLive132();return}
    if(!valid()||game?.setup9!==phase||game?.win!==win)return;
    if(game&&training)game.training9=true;
    fn();sync()
   }finally{token.busy=false}
  },active?'primary':''))
 }
 const launch=t=>{
  if(spectators[0]||seats().length<(t==='spy'?3:2))return notifyUser('Недостаточно активных игроков');
  catalog552=null;mode5='';lab65.scroll=0;
  startGame(t,0);stage9(G,0,{...saved9(t),training:true})
 };
 if(!game){
  controls15(row,add,title);
  title('Подготовка с друзьями');
  for(const t of Object.keys(NAMES))add(NAMES[t],()=>launch(t));
 }else{
  const g=game,t=g.type,p=g.pl?.indexOf(0)??0;
  title(NAMES[t]);
  if(g.setup9)title('Настройте игру и подтвердите готовность в центре.');
  else if(p<0||spectators[0])title('Для тестирования зайди в матч игроком.');
  else{
   add('Заново · настройки',()=>launch(t));
   if(g.win===null){
    title('Изменение партии включает тренировку без зачёта');
    if(g.pl){
     add('Победа',()=>finish65(p));add('Поражение',()=>finish65(1-p));
     if(!new13(t))add('Ничья',()=>finish65('draw'))
    }
    const flip=(k,name)=>add(name,()=>g[k]=!g[k],!!g[k]);
    if(t==='chain'){add('Подобрать слово',()=>{const w=choices16(g)[0];if(w)playChain133(g,g.turn,{k:'word133',id:g.id,seq:g.words.length,w})})}
    else if(t==='sea'){
     if(!g.ready.every(Boolean))add('Сразу в бой',fleet65);
     add('∞ Энергия',()=>{g.infinite=!g.infinite;if(g.infinite){g.o.powers=true;g.energy[p]=10;g.nuked[p]=false}},g.infinite);
     flip('repeat','Мой ход всегда');if(!desk14)flip('reveal','Видеть флот');
     add('Одна палуба',()=>{fleet65();g.shots[p]=g.fleet[1-p].flat().slice(1);g.stats[p]=g.shots[p].length;g.turn=p});
     title('Выбор способности');
     for(const k in powers6)add(powers6[k][0],()=>{fleet65();g.turn=p;g.o.powers=true;g.energy[p]=10;g.nuked[p]=false;ui6.id=g.id;ui6.power=k;ui6.targets=[]},ui6.power===k)
    }else if(t==='hang'){
     const coop=g.o.mode==='coop';
     add('Новое слово',()=>{if(coop){g.errors=0;g.fails=[0,0];set6(g,draw6(g),'');g.turn=p}else word65()});
     if(!coop)flip('infinite','∞ Жизни');
     if(g.word){
      const i=coop?0:g.o.mode==='race'?p:1-g.setter;
      add('Последняя жизнь',()=>{if(coop){g.errors=g.o.lives-1;g.fails=[g.errors,g.errors]}else g.fails[i]=g.o.lives-1});
      add('Вернуть жизни',()=>{g.errors=0;g.fails=[0,0]});
      for(const correct of [true,false])add(correct?'Верная буква':'Ошибка',()=>{
       const l=[...letters7(g)].find(c=>!g.tries[i].includes(c)&&g.word.includes(c)===correct);
       if(l)guess6(g,coop?g.turn:i,{k:'letter',l,seq:g.solved})
      })
     }
    }else if(isBoard55(t)){
     add('До линии 1 ход',()=>{const {w,h,k}=g.o;Object.assign(g,board55(t,g.o,p));for(let j=0;j<k-1;j++){const i=t==='four'?(h-1)*w+j:j;g.b[i]=p;g.order[p].push(i)}g.ply=k-1})
    }else if(t==='precision'){
     for(const ms of [0,10,500])add('+'+ms+' мс',()=>extraAct(p,{k:'stop',key:g.roundKey,ms:g.target+ms}))
    }else if(t==='rps')add('Матчбол',()=>g.points=[(g.goal||3)-1,(g.goal||3)-1]);
    else if(t==='identity')add('Угадать',()=>act(0,{k:'guess',w:g.characters[p],id:g.id,rev134:g.rev134}));
    else if(t==='alias'||t==='croc'){
     add('Смена ведущего',()=>{g.lead=nextSeat(g.lead);if(t==='alias'){g.until=0;g.summary=[];g.word=''}else freshWord(g)});
     if(t==='croc'||g.until>Date.now())add('Другое слово',()=>freshWord(g))
    }else if(table19(t))add("Проверить ход",()=>act(g.pl[g.turn],bot19(g)));else if(new13(t))add('Проверить ход',()=>act(g.pl[g.turn],{k:'step13',id:g.id,i:moves13(g)[0]}));
    if(['croc','spy','memory'].includes(t))testAdapters65.get(t)?.controls?.({g,change:add});
    if(['sea','four','ttt','memory','identity'].includes(t))add('Сменить ход',()=>{if(!g.pending)g.turn=1-g.turn})
   }
  }
  add('В каталог',()=>{act(0,{k:'menu'});catalog552=null;lab65.scroll=0},false,false)
 }
 title('Счёт комнаты');
 for(const i of seats())add(players[i]+' +1',()=>scores[i]=(scores[i]||0)+1,false,false);
 add('Обнулить',()=>{for(const i in scores)scores[i]=0},false,false);
 return box
}

// Read only the current host's state. Never include these notes in viewFor or saved games.
function details136(g){
 const t=g.type,p=g.pl?.indexOf(0)??0,q=1-p;
 const name=s=>players[s]||'—';
 if(g.setup9)return ['Подготовка',g.setup9.ok.length+' подтвердили готовность'];
 if(t==='croc')return ['Рисует · '+name(g.lead),g.prep?'Ожидаем старт':g.word];
 if(t==='alias')return ['Объясняет · '+name(g.lead),g.until>Date.now()?g.word||'Выбор слова':'Между раундами',g.until>Date.now()?g.options13?.join(' · '):''];
 if(t==='spy')return ['Локация',g.place||'Ожидаем раздачу',g.spy!=null?'Шпион · '+g.in.filter(i=>isSpy7(g,i)).map(name).join(', '):''];
 if(p<0)return ['Просмотр','Ты зритель'];
 if(t==='identity')return ['Твоя карточка',g.characters[p]||'Соперник загадывает…',g.answers?.[p]?.join(' · ')];
 if(t==='hang')return ['Загадано',g.word||'Ждём слово'];
 if(t==='chain'){
  const pool=choices16(g),words=[];
  if(g.win===null)for(const w of pool){
   if((!g.letter||w.startsWith(g.letter))&&!validate133(g,w))words.push(w);
   if(words.length===3)break
  }
  return ['Варианты · '+(g.letter||'любая буква'),words.join(' · ')||'—','Цепочка · '+g.words.length]
 }
 if(t==='rps')return ['Жест соперника',['Камень','Бумага','Ножницы'][g.choices[q]]||'Выбирает…','Раунд '+g.round];
 if(t==='precision')return ['Цель · '+g.target+' мс',g.results[q]==null?'Ждём соперника':g.results[q]+' мс'];
 if(t==='memory'){
  const i=g.open[0]??g.cards.findIndex((_,j)=>!g.matched.includes(j)),n=Math.sqrt(g.cards.length);
  return ['Пара · строка × столбец',i<0?'Все открыты':g.cards.flatMap((c,j)=>c===g.cards[i]?[(1+Math.floor(j/n))+' × '+(1+j%n)]:[]).join('  ↔  ')]
 }
 if(t==='sea'){
  const afloat=(g.fleet[q]||[]).filter(ship=>ship.some(i=>!g.shots[p].includes(i)));
  return ['Флот соперника',afloat.length+' на плаву',afloat.map(ship=>ship.length).sort().reverse().join(' · ')]
 }
 if(isBoard55(t))return ['Ход · '+name(g.pl[g.turn]),'Свободно клеток · '+g.b.filter(x=>x===null).length,'Сделано ходов · '+g.ply];
 if(table19(t))return ['Ходов · '+g.seq19,g.log19.at(-1)?.[1]||'Начало партии'];
 if(t==='ember')return ['Осталось искр · '+g.pile,g.pile%4?'Взять · '+g.pile%4:'Кратно четырём'];
 if(t==='orbit')return ['Соседние звёзды',moves13(g).map(i=>g.track[i]).join(' · ')||'Тупик'];
 return [NAMES[t],'—']
}
function peek136(g,token){
 const box=node('peek136');
 function draw(){
  box.replaceChildren();
  if(!live132()||token!==access132||!owner||transfer||G!==g)return;
  const toggle=btn(token.hidden?'Показать':'Скрыть',()=>{token.hidden=!token.hidden;draw()});
  const [label,answer,detail]=token.hidden?['Скрыто']:details136(g);
  box.append(node('row',el('small',{},label),toggle));
  if(answer)box.append(el('b',{},answer));
  if(detail)box.append(el('small',{},detail));
  if(desk14&&!token.hidden){const extra=extra14(g);if(extra)box.append(extra)}
 }
 draw();return box
}
