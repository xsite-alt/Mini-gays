'use strict';
// Only local test rooms can mount this panel. No network actions are added.
// Optional adapters add custom controls without changing the shared launcher.
const testAdapters65=new Map();
function registerLab65(type,adapter){testAdapters65.set(type,adapter)}
const lab65={open:false,page:'Матч',log:[],undo:[],checks:[],auto:false,scroll:0};
const local65=()=>dev&&owner&&!room&&!online&&roomId==='TEST'&&Object.keys(players).every(s=>+s===0||bots.has(+s));
function trace65(s){
 if(!local65())return;
 lab65.log.push(new Date().toLocaleTimeString()+' '+s);lab65.log=lab65.log.slice(-25)
}
function save65(){
 if(!local65()||!G)return;
 lab65.undo.push(JSON.stringify({G,evening,scores,history,at:Date.now()}));
 if(lab65.undo.length>30)lab65.undo.shift()
}
function undo65(){
 const snap=lab65.undo.pop();if(!snap)return;
 const d=JSON.parse(snap);G=d.G;evening=d.evening;history=d.history;
 for(const key of Object.keys(scores))delete scores[key];Object.assign(scores,d.scores);
 for(const k of ['deadline','until'])if(G[k])G[k]+=Date.now()-d.at;
 if(G.pending){G.open=[];G.pending=false}
 autoBot=lab65.auto=false;ui6.id=null;d55.replay=null;catalog552=null
}
function addBot65(){
 const i=[1,2,3,4,5,6,7].find(i=>!players[i]);
 if(i){bots.add(i);players[i]='Test Bot '+i;avatars[i]=faces4[i+4]}
}
function launch65(t,mode,opts={}){
 if(!local65()||!Object.hasOwn(NAMES,t))return;
 G=null;evening.event=null;catalog552=null;mode5='';lab65.undo=[];lab65.auto=false;
 delete spectators[0];while(seats().length<(t==='spy'?3:2)&&Object.keys(players).length<8)addBot65();
 startGame(t,0);
 if(!G)return;
 G.prep=false;
 const rules={level:level552(),...opts,mode};
 if(isBoard55(t))G={...board55(t,options55(t,rules)),pl:G.pl};
 if(modes6[t])G={...fresh6(t,0,rules),pl:G.pl};
 startTeam131(G);if(t==='memory'&&opts.size)G.cards=deck7(opts.size);
 if(t==='rps'&&opts.goal)G.goal=opts.goal;
 lab65.page='Матч';trace65(NAMES[t]+' '+(mode||''))
}
function finish65(win){
 const g=G;if(!g)return;
 if(testAdapters65.get(g.type)?.finish)return testAdapters65.get(g.type).finish(g,win);
 if(g.type==='hang'&&!g.word)set6(g,draw6(g),'');
 if(g.type==='sea'&&!g.ready.every(Boolean))fleet65();
 if(g.type==='sea'&&win!=='draw'){
  g.shots[win]=[...new Set([...g.shots[win],...g.fleet[1-win].flat()])];g.stats[win]=Math.max(g.stats[win],g.fleet[1-win].flat().length)
 }
 if(g.type==='hang'&&win!=='draw'){
  const who=g.o.mode==='race'?0:1-g.setter;
  if(who===win){g.tries[who]=[...new Set(g.word)];g.solved=g.o.mode==='run'?5:1}
  else g.fails[who]=g.o.lives
 }
 if(g.type==='memory'){g.matched=g.cards.map((_,i)=>i);g.open=[];const mid=g.cards.length/4;g.points=win==='draw'?[mid,mid]:win?[mid-1,mid+1]:[mid+1,mid-1]}
 if(g.type==='precision')g.results=[0,1].map(i=>g.target+(i===win||win==='draw'?0:230));
 if(g.type==='rps'&&win!=='draw')g.points[win]=g.goal||3;
 if(['alias','croc'].includes(g.type)){
  g.until=0;g.preview65=win==='draw'?'Ничья':win===0?'Победа':'Поражение';
  autoBot=false;return
 }
 if(g.type==='spy'&&g.phase==='setup')deal7(g);
 if(g.type==='spy')win=(win===0)===isSpy7(g,0)?'spy':'town';
 Object.assign(g,{win,reason:'Тест без зачёта',simulated:true,awarded:true,counted:true,logged:!evening.event,ended:Date.now()})
}
function fleet65(){
 for(let p=0;p<2;p++)if(!G.ready[p]){battle6(G,p,{k:'shuffle'});battle6(G,p,{k:'ready'})}
}
function word65(w){
 const g=G;g.setter=1;g.fails=[0,0];g.errors=0;g.solved=0;g.combo=[0,0];g.lastChance=[false,false];set6(g,w||draw6(g),'')
}
function report65(){
 return ['MiniGays 13.2 · локальная проверка',NAMES[G?.type]||'Каталог',JSON.stringify(G?.o||{}),
 innerWidth+'×'+innerHeight+' · '+(isDark()?'тёмная':'светлая')+' · эффекты '+(reduced()||pref('eco6')==='1'?'снижены':'вкл'),
 'Бот '+(autoBot?'авто':'вручную')+' · '+(pref('botMs55')||800)+' мс',
 JSON.stringify({turn:G?.turn,win:G?.win,errors:G?.fails,energy:G?.energy,shot:G?.shot,phase:G?.phase,topics:G?.cfg?.cats||topics,deck:G?.deck,lines:G?.lines?.length,blind:G?.blind,round:G?.round,mode:evening.event?.kind}),
 ...lab65.checks,...lab65.log].join('\n')
}
function checks65(){
 const results=[];
 function test(label,f){try{if(!f())throw Error('результат');results.push('✓ '+label)}catch(e){results.push('✗ '+label+' · '+e.message)}}
 for(const t in NAMES)test(NAMES[t],()=>{
  if(isBoard55(t))return Object.keys(presets55[t]).every(mode=>advance55(board55(t,options55(t,{mode})),0)?.ply===1);
  if(t==='hang')return [0,1].every(lang=>Object.keys(modes6.hang).every(mode=>{const o=rules6(t,{lang,mode}),a=bank6(o);return a.length&&a.every(w=>!check6(w,o))}));
  if(t==='sea')return Object.keys(modes6.sea).every(mode=>{const o=rules6(t,{mode});return shuffle6(o).length===o.ships.length});
  if(table19(t))return options19(newGame(t)).length>0;
  if(new13(t)){
   const g=newGame(t);let left=30;
   while(g.win===null&&left--)play13(g,g.turn,{k:'step13',id:g.id,i:moves13(g)[0]});
   return g.win!==null&&!moves13(g).length
  }
  if(testAdapters65.get(t)?.test)return testAdapters65.get(t).test();
  if(t==='spy')return PLACES.length>1&&Object.values(THEMES).every(list=>Array.isArray(list)&&list.length>1);
  if(['alias','croc'].includes(t))return topics.some(x=>THEMES[x]?.length>1);
  const g=newGame(t);return g.type===t&&g.win===null&&({memory:g.cards?.length===16,identity:g.characters?.length===2,rps:g.points?.length===2,precision:g.target>0}[t]??true)
 });
 for(const k in powers6)test(powers6[k][0],()=>{
  const g=fresh6('sea',0,{mode:'arsenal'});g.ready=[true,true];g.fleet[1]=[[43,44,45],[0]];g.energy[0]=10;
  battle6(g,0,{k:'move',i:44,power:k,cells:[44,55,65]});
  return g.turn===1&&g.shot.power===k&&({radar:g.scan?.[0]?.count===3,plane:g.scan?.[0]?.target===43,guard:g.shield[0].length===9,bomb:g.stats[0]===5,nuke:g.stats[0]===21,fish:g.stats[0]===4,triple:g.stats[0]===3})[k]
 });
 lab65.checks=results
}
function labPanel65(){
 if(!local65())return;
 const L=lab65,g=G,t=g?.type,e=evening.event,p=view.p===1?1:0;
 const box=node('lab65'),toggle=()=>{L.open=!L.open;render()};
 box.append(btn(L.open?'Закрыть ×':'⚙ Тест · F2',toggle,'labToggle'));
 if(L.speed&&L.speed!==1)requestAnimationFrame(()=>{
  for(const a of $app.getAnimations?.({subtree:true})||[])a.playbackRate=L.speed
 });
 if(!L.open)return box;
 const panel=node('labBody'),row=node('labRow');
 box.append(panel);panel.append(el('b',{},'Лаборатория · 13.2'),el('small',{},'Локально · без записи в профиль'),
 node('labRow',...['Матч','Игры','Отчёт'].map(x=>btn(x,()=>{L.page=x;L.scroll=0;render()},x===L.page?'primary':''))),row);
 panel.onscroll=()=>L.scroll=panel.scrollTop;
 requestAnimationFrame(()=>panel.scrollTop=L.scroll);
 function label(s){row.append(el('strong',{},s))}
 function add(s,fn,on=false){row.append(btn(s,()=>{
  if(!local65()||G!==g)return;
  stopJob55();trace65(s);fn();sync()
 },on?'primary':''))}
 function pick(title,items,val,fn){
  const sel=el('select',{onchange:()=>{if(!local65())return;stopJob55();fn(sel.value);sync()}},...Object.entries(items).map(([k,x])=>el('option',{value:k,selected:String(val)===k},Array.isArray(x)?x[0]:x)));
  row.append(el('label',{},title,sel))
 }
 if(L.page==='Игры'){
  label('Новая партия · '+seats().length+' из 8');
  if(!g&&!e)add('+ Бот',addBot65);
  label('Начать заново с ботами');
  for(const k in NAMES)add(NAMES[k],()=>launch65(k),k===t);
  label('Вечер игр');
  for(const kind of ['spin','vote','series','cup','recap'])add(modes5[kind],()=>{
   G=null;evening.event=null;mode5=kind;L.undo=[];delete spectators[0];
   while(seats().length<(kind==='cup'?4:2)&&Object.keys(players).length<8)addBot65();
   if(kind!=='recap')event5(0,{op:kind,pair:true,pool:DUEL,game:'ttt',length:3,other:seats()[1],ms:1000});
   L.page='Матч'
  });
  return box
 }
 if(L.page==='Отчёт'){
  add('Проверить игры',checks65,true);
  row.append(btn('Копировать отчёт',()=>copyValue(report65(),'Отчёт скопирован')));
  row.append(btn('Скачать .txt',()=>{const a=el('a',{download:'MiniGays-13.2.txt',href:'data:text/plain;charset=utf-8,'+encodeURIComponent(report65())});a.click()}));
  add('Очистить',()=>{L.log=[];L.checks=[]});
  row.append(el('pre',{},report65()));return box
 }
 if(!g&&!e){
  label('Быстрый старт');
  for(const k of ['sea','hang','spy','croc','memory','alias'])add(NAMES[k],()=>launch65(k,k==='sea'?'arsenal':'classic'),true);
  add('Все игры →',()=>L.page='Игры');
  add('+ Бот',addBot65);add('Убрать ботов',()=>{for(const i of bots)for(const x of [players,avatars,profiles,scores,spectators,flags])delete x[i];bots.clear()})
 }
 if(e){
  label(modes5[e.kind]);
  if(!g&&!e.done)add('Начать партию',()=>{if(e.kind==='vote'&&!e.game)event5(0,{op:'close'});event5(0,{op:'play'})});
  if(g?.win!=null&&!e.done)add('Следующая пара / раунд',()=>event5(0,{op:'advance'}),true)
 }
 if(g){
  label(NAMES[t]);
  if(g.setup9){label('Подготовка · меняй правила в центре');add('В каталог',()=>G=null);return box}
  add('Подготовка',()=>{launch65(t);stage9(G,me,saved9(t))});
  const modes=presets55[t]||modes6[t];
  if(table19(t)&&g.win===null)add('Проверить ход',()=>act(g.pl[g.turn],bot19(g)));
  if(new13(t)&&!g.setup9) add("Проверить ход",()=>{if(g.win===null)act(g.pl[g.turn],{k:"step13",id:g.id,i:moves13(g)[0]})});
  if(modes&&!e)pick('Режим',modes,g.o.mode,x=>launch65(t,x));
  if(g.win===null&&!g.preview65){
   for(const [s,w] of [['Победа',p],['Поражение',1-p],['Ничья','draw']]){
    if(w==='draw'&&(t==='spy'||e?.kind==='cup'))continue;
    add(s,()=>{save65();finish65(w)},w===p)
   }
  }
  if(g.win!==null&&g.pl&&!e){
   for(const [title,w] of [['Победа',p],['Поражение',1-p],['Ничья','draw']])add(title,()=>{save65();launch65(t,g.o?.mode,g.o||{});finish65(w)})
  }
  if(!e)add('Заново',()=>launch65(t,g.o?.mode,{...g.o,goal:g.goal||g.o?.goal,size:Math.sqrt(g.cards?.length)}));
  if(L.undo.length)add('↶ Назад',undo65);
  if(g.win===null&&!g.preview65){
   const flip=(key,name)=>add(name,()=>g[key]=!g[key],g[key]);
   const change=(s,fn)=>add(s,()=>{save65();fn()});
   if(t==='sea'){
    if(!g.ready.every(Boolean))change('Сразу в бой',fleet65);
    if(g.infinite)label('∞ Энергия включена');
    change('∞ Энергия',()=>{g.infinite=!g.infinite;if(g.infinite){g.o.powers=true;g.nuked[p]=false;g.energy[p]=10}});
    flip('reveal','Видеть флот');flip('repeat','Мой ход всегда');
    change('Одна палуба',()=>{fleet65();g.shots[p]=g.fleet[1-p].flat().slice(1);g.stats[p]=g.shots[p].length;g.turn=p;g.reveal=true});
    for(const hit of [true,false])change(hit?'Бот попал':'Бот мимо',()=>{fleet65();const i=Array.from({length:g.o.n**2},(_,i)=>i).find(i=>!g.shots[1-p].includes(i)&&g.fleet[p].flat().includes(i)===hit);if(i!=null){g.turn=1-p;battle6(g,1-p,{k:'move',i})}});
    if(g.shot)add('Повтор эффекта',()=>{ui6.last=null;playback7.frame=null;if(playback7.old?.roundId===g.id){playback7.key=null;playback7.current=playback7.old}});
    label('Способность · выбрать и прицелиться');
    for(const k in powers6)add(powers6[k][0],()=>{fleet65();g.turn=p;g.o.powers=true;g.energy[p]=10;g.nuked[p]=false;ui6.id=g.id;ui6.power=k;ui6.targets=[]},ui6.power===k)
   }else if(t==='hang'){
    label(g.word?(g.reveal?g.word:'Ответ скрыт'):'Слово ещё не выбрано');
    change('Новое слово',()=>word65());
    add('Комбо',()=>g.o.arcade=!g.o.arcade,g.o.arcade);
    change('До победы 1 слово',()=>{if(g.o.mode!=='run')g.o.mode='run';word65();g.solved=4});
    flip('reveal','Показать слово');flip('infinite','∞ Жизни');
    const who=()=>g.o.mode==='race'?p:1-g.setter;
    for(const n of [-1,1,0])change(n===0?'Последняя жизнь':n<0?'+ Жизнь':'− Жизнь',()=>{if(!g.word)word65();const i=who();g.fails[i]=n?Math.min(g.o.lives,Math.max(0,g.fails[i]+n)):g.o.lives-1;if(g.fails[i]>=g.o.lives)finish65(1-i)});
    for(const right of [true,false])change(right?'Верная буква':'Ошибка',()=>{if(!g.word)word65();const i=who(),l=[...abc6(g.o.lang)].find(c=>!g.tries[i].includes(c)&&g.word.includes(c)===right);if(l)guess6(g,i,{k:'letter',l})});
    change('До ответа 1 буква',()=>{if(!g.word)word65();g.tries[who()]=[...new Set(g.word)].filter(c=>abc6(g.o.lang).includes(c)).slice(1)});
    change('Ещё подсказка',()=>{if(!g.word)word65();const i=who();g.o.hints=true;g.tries[i]=g.tries[i].filter(c=>c!=='*');guess6(g,i,{k:'clue6'})});
    row.append(el('input',{type:'search',autocomplete:'off',placeholder:'Поиск по словарю',oninput:ev=>{const s=clean6(ev.target.value);list.textContent=bank6(g.o).filter(x=>x.includes(s)).slice(0,25).join(' · ')},onkeydown:ev=>{if(ev.key==='Enter'){const w=clean6(ev.target.value);if(check6(w,g.o))return notifyUser(check6(w,g.o));save65();word65(w);sync()}}}));
    const list=el('small',{},'Enter — загадать найденное слово');row.append(list)
   }else if(isBoard55(t)){
    change('До линии 1 ход',()=>{const {w,h,k}=g.o;Object.assign(g,board55(t,g.o,p));for(let j=0;j<k-1;j++){const i=t==='four'?(h-1)*w+j:j;g.b[i]=p;g.order[p].push(i)}g.ply=k-1});
    change('Ход за меня',()=>act(g.pl[g.turn],{k:'move',i:bot55(g)}))
   }else if(t==='memory'){
    flip('reveal','Открыть карты');change('Последняя пара',()=>{const a=g.cards[0];g.matched=g.cards.map((_,i)=>i).filter(i=>g.cards[i]!==a);g.open=[];g.points=[g.matched.length/2,0];g.turn=p})
   }else if(t==='precision'){
    for(const ms of [0,10,500])change('+'+ms+' мс',()=>extraAct(p,{k:'stop',ms:g.target+ms}))
   }else if(t==='identity'){
    label('Ты · '+g.characters[p]);change('Угадать',()=>act(g.pl[p],{k:'guess',w:g.characters[p]}))
   }else if(t==='rps'){
    for(let i=0;i<3;i++)change(['Удар камнем','Накрыть бумагой','Разрезать бумагу'][i],()=>{
     g.choices=[null,null];g.prep=false;extraAct(p,{k:'choose',i});extraAct(1-p,{k:'choose',i:(i+2)%3})
    });
    change('Матчбол',()=>g.points=[(g.goal||3)-1,(g.goal||3)-1]);for(let i=0;i<3;i++)change(['Камень','Бумага','Ножницы'][i]+' бота',()=>{g.choices[1-p]=i})
   }else if(t==='spy'){
    if(g.phase==='setup'&&Object.keys(players).length<8)add('+ Бот в партию',()=>{addBot65();g.in=seats()});
    label(g.phase==='setup'?'Подготовка':'Шпион · '+players[g.spy]+' / '+g.place);change('Раздать роли',()=>deal7(g));change('Сразу к голосованию',()=>{if(!g.place)deal7(g);g.phase='vote'});
    change('Я шпион',()=>{if(!g.place)deal7(g);g.second=null;g.spy=0;g.votes={}});change('Я мирный',()=>{if(!g.place)deal7(g);g.second=null;g.spy=g.in.find(i=>i);g.votes={}});change('Переголосовать',()=>{g.votes={};g.revotes=(g.revotes||0)+1})
   }else if(['alias','croc'].includes(t)){
    label('Роль для проверки');
    for(const title of ['Я ведущий','Я угадываю'])change(title,()=>{
     g.prep=false;g.lead=title==='Я ведущий'?0:nextSeat(0);
     if(t==='alias'){g.until=0;g.summary=[];g.word='';if(g.lead!==0)party(g.lead,{k:'go',seconds:60})}
     else{freshWord(g);g.last=''}
    });
    label('Ответ · '+(g.word||'—'));change('Смена ведущего',()=>{g.lead=nextSeat(g.lead);if(g.lines)g.lines=[];freshWord(g)});
    change('Другое слово',()=>freshWord(g));
    if(t==='alias')change('Быстрый раунд',()=>{g.lead=0;party(0,{k:'go',seconds:30});party(0,{k:'got',s:nextSeat(0)});party(0,{k:'skip'});g.until=1});
    if(t==='alias')change('Осталась 1 с',()=>{freshWord(g);g.until=Date.now()+1000;setTimeout(sync,1050)});
    else change('Угадано',()=>party(nextSeat(g.lead),{k:'guess',w:g.word}))
   }
   testAdapters65.get(t)?.controls?.({g,add,change,label,flip,pick});
   if(['memory','precision','rps','croc'].includes(t))change(g.prep?'Сразу в игру':'Меню подготовки',()=>{if(g.prep)g.prep=false;else launchPrep7(t)});
   if(g.turn!=null&&g.pl)change('Сменить ход',()=>g.turn=1-g.turn);
   if(g.deadline||g.until||g.paused65){
    change(g.paused65?'Продолжить таймер':'Стоп таймер',()=>{
     const key=['alias','spy'].includes(t)?'until':'deadline';
     if(g.paused65){g[key]=Date.now()+g.paused65;g.paused65=0;if(['alias','spy'].includes(t))setTimeout(sync,g.until-Date.now()+20)}
     else{g.paused65=Math.max(1,g[key]-Date.now());g[key]=0}
    })
   }
   if(g.o?.seconds||g.until)change('Время вышло',()=>{g.paused65=0;if(['alias','spy'].includes(t))g.until=1;else g.deadline=1});
  }
  label('Счёт комнаты');for(const i of seats())add((i?'Бот '+i:'Я')+' +1',()=>scores[i]=(scores[i]||0)+1);
  add('Обнулить',()=>{for(const i in scores)scores[i]=0})
 }
 label('Управление');
 add(autoBot?'Пауза бота':'Автоход',()=>{autoBot=!autoBot;L.auto=false},autoBot);
 if(g&&g.win===null&&!g.preview65)add('Шаг бота',()=>{autoBot=false;L.auto=false;botStep()});
 if(g?.pl&&g.win===null&&!g.paused65)add('Авто до финала',()=>{L.auto=true;autoBot=true;L.fast=true;if(g.repeat)g.repeat=false;if(g.infinite)g.infinite=false});
 if(g?.pl&&g.win===null)add('Бот × бот',()=>{L.fast=false;L.auto=!L.auto;autoBot=true},L.auto);
 pick('Скорость',Object.fromEntries([100,300,800,1600,3000,5000].map(x=>[x,x+' мс'])),pref('botMs55')||800,x=>pref('botMs55',x));
 if(g?.o)pick('Бот',['Лёгкий','Средний','Сложный','Эксперт'],g.o.level,x=>{pref('level552',x);g.o.level=+x});
 row.append(btn('Сменить тему',switchTheme));
 pick('Анимации',{0.4:'Замедлить',1:'Обычно',2:'Ускорить'},L.speed||1,x=>L.speed=+x);
 label('Тест реакции');for(const icon of reactionSet)add(icon,()=>reaction({seat:0,icon}));
 label('F2 скрывает панель · F8 копирует отчёт');
 if(g||e)add('В каталог',()=>{G=null;evening.event=null;L.auto=false;L.undo=[];mode5=''});
 return box
}
{
 addEventListener('keydown',ev=>{if(local65()&&ev.key==='F8'){ev.preventDefault();copyValue(report65(),'Отчёт скопирован')}if(local65()&&ev.key==='F2'){ev.preventDefault();lab65.open=!lab65.open;render()}});
 addEventListener('error',ev=>trace65('Ошибка '+ev.message+' · '+ev.lineno));
 addEventListener('unhandledrejection',ev=>trace65('Ошибка '+String(ev.reason)))
}
