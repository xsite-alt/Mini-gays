'use strict';
const d55={id:'',replay:null,speed:1,col:0,last:'',visible:false,pop:false};
const svg55=(box,content)=>{
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox',box);svg.setAttribute('aria-hidden','true');svg.innerHTML=content;return svg
};
Object.assign(glyphs,{sliders552:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',expand55:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',more55:'M5 12h.2M12 12h.2M19 12h.2',help55:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3h.1'});
function reward55(items,v){
 const n=node('reward55',framed(v.avatars[me],milestones.indexOf(items.at(-1))),node('',el('small',{},'Новая рамка'),el('strong',{},items.map(x=>x[0]).join(' · '))));
 n.role='status';document.body.append(n);setTimeout(()=>n.remove(),3400)
}
function exit55(){
 if(!d55.visible)return;
 d55.visible=false;d55.id='';d55.last='';clearInterval(d55.clock);clearTimeout(d55.play);
 d55.popup?.close();document.title='MiniGays 13.5';
 document.documentElement.classList.remove('focus55');
 if(document.fullscreenElement===document.documentElement)document.exitFullscreen?.()
}
function full55(){
 const root=document.documentElement;
 if(document.fullscreenElement){document.exitFullscreen();return}
 if(root.requestFullscreen){root.requestFullscreen().catch(()=>root.classList.toggle('focus55'))}
 else root.classList.toggle('focus55')
}
document.addEventListener('fullscreenchange',()=>document.documentElement.classList.toggle('focus55',!!document.fullscreenElement&&d55.visible));
function send55(v,k,extra={}){send({k,round:v.roundId,ply:v.ply,...extra})}
function modal55(title){
 d55.popup?.close();
 const n=el('dialog',{className:'dialog55',ariaLabel:title});
 n.append(node('line55',el('h2',{},title),btn('Закрыть',()=>n.close())));
 n.onclose=()=>{if(d55.popup===n)d55.popup=null;n.remove()};
 d55.popup=n;document.body.append(n);n.showModal();return n
}
const explain55={
 classic:'Собери линию по горизонтали, вертикали или диагонали.',wide:'На поле 5 × 5 нужна линия из четырёх знаков.',big:'Для победы собери пять в ряд.',mini:'Короткая партия до трёх в ряд.',
 fade:'У каждого по три знака. При четвёртом ходе старейший знак исчезает. Он заранее помечен пунктиром. Ходи в свободную клетку.',
 inverse:'Соберёшь линию первым — проиграешь.',blitz:'У каждого есть 10 секунд на ход. Если время истекло, выигрывает соперник.',
 pop:'Выбери «Извлечь» и столбец со своей фишкой внизу. Остальные сдвинутся вниз. Две линии разных игроков одновременно дают ничью.',
 gravity:'После отсчёта фишки сдвигаются к противоположному краю. Сначала переворот, затем проверка линий. Две линии разных игроков одновременно дают ничью.',
 custom:'Настрой размеры и длину линии. Линия должна помещаться и по горизонтали, и по вертикали.'
};
function help55(v){
 const {w,h,k,mode,period,seconds,goal}=v.o,f=v.type==='four',n=modal55(presets55[v.type][mode][0]+' · '+w+'×'+h);
 const special={
  fade:'У тебя три знака. Поставишь четвёртый — исчезнет тот, что в пунктирной рамке.',
  pop:'Нажми «Извлечь» и выбери свою нижнюю фишку. Столбец опустится. Две линии разных игроков сразу — ничья.',
  gravity:'Гравитация меняет направление каждые '+period+(period<5?' хода':' ходов')+'. Линии проверяем после сдвига. Если собрали оба — ничья.'
 };
 n.append(el('b',{},mode==='inverse'?'Ловушка! Соберёшь '+k+' в ряд — проиграешь.':'Собери '+k+' в ряд раньше соперника.'),
 el('p',{},(f?mode==='gravity'?'Выбери столбец. Фишка летит по стрелке.':'Выбери столбец. Фишка займёт первое свободное место снизу.':'По очереди ставьте знаки в пустые клетки.')+' Линия может идти по горизонтали, вертикали или диагонали.'));
 if(special[mode])n.append(el('p',{},special[mode]));
 if(seconds)n.append(el('b',{},seconds+' с на ход. Время вышло — соперник победил.'));
 const tips=el('details',{},el('summary',{},'Ещё о партии'),el('p',{},'Нет ходов и победителя — ничья.'+(['fade','pop'].includes(mode)?' После 200 ходов без победы тоже ничья.':'')+(goal>1?' Играем до '+goal+' побед.':'')));
 if(f||w===3)tips.append(el('small',{},f?'Выбери столбец цифрой или стрелками и пробелом.'+(w===10?' 0 — десятый столбец.':''):'Клавиши 1–9 идут слева направо, начиная с верхнего ряда.'));
 n.append(tips)
}
function select55(parent,title,entries,value,fn,disabled=false){
 const s=el('select',{disabled,ariaLabel:title},...entries.map(([k,t])=>el('option',{value:String(k)},t)));
 s.value=String(value);s.onchange=()=>fn(s.value);
 parent.append(el('label',{},el('span',{},title),s))
}
function settings55(v){
 const n=modal55('Настройки дуэли'),o={...v.o},f=v.type==='four',rules=node('form55');
 const editable=v.p===0&&!v.evening.event&&(!v.ply||v.win!==null||dev);
 const tabs=node('tabs552');
 n.append(tabs,rules);
 const values=xs=>xs.map(x=>[x,String(x)]);
 function rebuild(){
  rules.replaceChildren();
  const field=(title,key,items)=>select55(rules,title,items,o[key],x=>{o[key]=+x;Object.assign(o,options55(v.type,o));rebuild()},!editable);
  select55(rules,'Режим',Object.entries(presets55[v.type]).map(([k,a])=>[k,a[0]]),o.mode,mode=>{
   Object.assign(o,options55(v.type,{...o,mode,seconds:0}));rebuild()
  },!editable);
  rules.append(el('small',{},explain55[o.mode]));
  if(o.mode==='custom'){
   field(f?'Столбцы':'Размер поля','w',values([3,4,5,6,7,8,9,10]));
   if(f)field('Ряды','h',values([3,4,5,6,7,8,9,10]));
   field('Для линии','k',values([3,4,5,6].filter(x=>x<=Math.min(o.w,o.h))))
  }
  if(o.mode==='gravity')field('Ходов до переворота','period',values([3,4,5,6]));
  if(o.mode!=='blitz')field('На ход','seconds',[[0,'Без таймера'],...[10,15,30,60].map(x=>[x,x+' с'])]);
  field('Серия','goal',[[1,'Одна партия'],[2,'До 2 побед · BO3'],[3,'До 3 побед · BO5'],[4,'До 4 побед · BO7'],[5,'До 5 побед']]);
  field('Начинает','first',[[0,v.players[v.pl[0]]],[1,v.players[v.pl[1]]],[2,'Жребий']]);
  if(dev)field('Бот','level',[[0,'Лёгкий'],[1,'Средний'],[2,'Сложный'],[3,!f&&o.w===3&&o.mode!=='fade'?'Невозможный':'Эксперт']]);
  if(editable)rules.append(btn(v.win!==null?'Начать новую партию':v.ply?'Перезапустить':'Применить правила',()=>{
   if(v.ply&&v.win===null&&!confirm('Начать заново с выбранными правилами?'))return;
   n.close();send55(v,'rules55',{rules:o,restart:!!v.ply})
  },'primary'));
  else rules.append(el('small',{},v.evening.event?'В турнире и серии игр действуют классические правила.':'Правила меняет первый игрок до начала партии.'))
 }
 rebuild();
 const skin=node('form55'),preview=node('preview552');
 n.append(skin);skin.append(preview);
 const refresh=()=>{
  const sample=node('stage55 '+(f?'drop55':'neon55')+(isDark()?'':' light55'));
  for(const [key,field] of [['surface55','skin'],[f?"colors55":"xo6","colors"],['marks55','marks'],['pattern55','pattern']])sample.dataset[field]=pref(key)||'0';
  const model=board55(v.type,{...o,w:3,h:1,mode:'classic'});
  model.b=[0,null,1];model.players=v.players;model.pl=v.pl;
  sample.append(node('shell55',boardUI55(model,false,false)));preview.replaceChildren(sample)
 };
 function switchTab(show){
  rules.hidden=show;skin.hidden=!show;
  for(const [i,b] of Array.from(tabs.children).entries())b.setAttribute('aria-pressed',i===Number(show));
  if(show)refresh()
 }
 tabs.append(btn('Правила',()=>switchTab(false)),btn('Оформление',()=>switchTab(true)));
 switchTab(false);
 const look=(label,key,items)=>select55(skin,label,items.map((t,i)=>[i,t]),pref(key)||0,val=>{pref(key,val);refresh();render()});
 look('Поле','surface55',['Стандарт','Стекло','Контур']);
 if(f){look('Цвета','colors55',['Золото и коралл','Синий и розовый','Мята и фиолетовый','Лёд и пламя','Лайм и сирень','Бирюза и янтарь']);look('Узоры','pattern55',['Выкл','Полосы и точки'])}
 else {look("Цвета","xo6",["Сирень и мята","Лёд и пламя","Лайм и сирень","Бирюза и янтарь"]);look('Символы','marks55',['Неон','Тонкие','Маркер'])};
 look('Фон','back55',['С декором','Однотонный'])
}
function menu55(v){
 const n=modal55('Партия'),peer=1-v.p;
 const item=(label,fn)=>n.append(btn(label,()=>{n.close();fn()}));
 if(v.p>=0){
  const seat=v.pl[peer],key=v.profiles[seat]?.code||roomId+'-'+seat+'-'+v.players[seat];
  const list=journal.filter(x=>x.type===v.type&&x.opponent===key);
  n.append(el('small',{},'Против '+v.players[seat]+' · победы / ничьи / поражения'),el('b',{},['win','draw','loss'].map(r=>list.filter(x=>x.result===r).length).join('  /  ')),node('recent55',...list.slice(0,8).map(x=>node(x.result,{win:'В',draw:'=',loss:'П'}[x.result]))));
  if(v.win===null){
   item(v.offer===v.p?'Отозвать ничью':v.offer===peer?'Принять ничью':'Предложить ничью',()=>send55(v,v.offer===v.p?'decline':'draw'));
   item('Сдаться',()=>{if(confirm('Завершить партию и отдать победу сопернику?'))send55(v,'resign')})
  }
 }
 if(!v.legacyBoard&&v.ply){
  if(v.win!==null)item('Посмотреть повтор',()=>replay55(v,0,true));
  const log=node('history55');
  v.trail.forEach((m,i)=>{
   const col=v.type==='four'?(m<0?-m:m+1):String.fromCharCode(65+m%v.o.w)+(1+Math.floor(m/v.o.w));
   log.append(btn((i+1)+'. '+v.players[v.pl[(i+v.start)%2]]+' · '+(m<0?'Извлечь ':'')+col,()=>{n.close();replay55(v,i+1,false)},'',v.win===null))
  });
  n.append(el('b',{},'История ходов'),log)
 }
 if(!n.children[1])n.append('Пока нет ходов')
}
function replay55(v,index,run){
 clearTimeout(d55.play);d55.replay=index;d55.running=run;render();
 if(run&&index<v.ply)d55.play=setTimeout(()=>{if(d55.visible&&d55.id===v.roundId&&d55.replay!==null)replay55(v,index+1,true)},850/d55.speed)
}
function playback55(v){
 const i=d55.replay,go=(x,run=false)=>replay55(v,x,run);
 return node('controls55',btn('‹',()=>go(i-1),'',!i),btn(d55.running&&i<v.ply?'Пауза':'Пуск',()=>go(i===v.ply?0:i,i===v.ply||!d55.running)),el('b',{},i+' / '+v.ply),btn('›',()=>go(i+1),'',i===v.ply),btn('×'+d55.speed,()=>{d55.speed=d55.speed===2?.5:d55.speed*2;go(i,d55.running)}),btn('К итогу',()=>go(null)))
}
function piece55(p,f){
 if(f)return el('span',{className:'coin55 side'+p});
 const x=svg55('0 0 100 100',p?'<circle cx="50" cy="50" r="35"/>':'<path d="M20 20L80 80"/><path d="M80 20L20 80"/>');
 x.setAttribute('class','sign55 side'+p);return x
}
function boardUI55(s,live,animate){
 const {w,h,mode}=s.o,f=s.type==='four',grid=node('grid55');
 grid.style.setProperty('--w',w);grid.style.setProperty('--h',h);
 const cells=[],column=x=>{
  if(!live||!f)return;
  d55.col=x;
  const at=slot55(s,x,d55.pop);
  cells.forEach((b,j)=>{b.classList.toggle('lit55',j%w===x&&at>=0);b.classList.toggle('ghost55',j===at)})
 };
 if(live)d55.preview=column;
 function move(i){
  if(!live)return;
  if(f&&slot55(s,i,d55.pop)<0)return;
  const m=f&&d55.pop?-1-i:i;d55.pop=false;send55(s,'move',{i:m})
 }
 if(live)d55.move=move;
 s.b.forEach((p,i)=>{
  const x=i%w,y=Math.floor(i/w),active=s.winning.includes(i),fresh=animate&&i===s.lastCell;
  const old=p!==null&&mode==='fade'&&s.order[p].length===3&&s.order[p][0]===i;
  const b=btn('',()=>move(f?x:i),'square55'+(active?' winner55':'')+(s.win!==null&&s.winning.length&&!active?' dim55':'')+(i===s.lastCell?' last55':'')+(old?' oldest55':'')+(fresh?' fresh55':'')+(animate&&f&&s.lastCell===i-w?' bounce55':'')+(animate&&s.flipped?' flip55':'')+(animate&&s.popped&&s.lastCell%w===x?' sink55':''),!live||(f?slot55(s,x,d55.pop)<0:p!==null));
  b.ariaLabel='Столбец '+(x+1)+', ряд '+(y+1)+(p===null?'':', '+s.players[s.pl[p]]);
  if(f){
   b.onpointerenter=b.onfocus=()=>column(x);
   b.style.setProperty('--from',((s.up?h-y:-(y+1))*123)+'%');
   b.style.setProperty('--fall',Math.round(155+Math.sqrt(s.up?h-y:y+1)*111)+'ms')
  }
  if(p!==null)b.append(piece55(p,f));
  else if(live){const ghost=piece55(s.turn,f);b.append(node('hint55',ghost))}
  if(active)b.classList.add('side'+p);
  if(active)b.style.setProperty('--delay',s.winning.indexOf(i)*80+240+'ms');
  grid.append(b);cells.push(b)
 });
 grid.onpointerleave=()=>cells.forEach(b=>b.classList.remove('lit55','ghost55'));
 if(s.winning.length){
  const a=s.winning[0],z=s.winning.at(-1);
  const stroke=svg55('0 0 '+w*100+' '+h*100,'<line pathLength="1" x1="'+(a%w*100+50)+'" y1="'+(Math.floor(a/w)*100+50)+'" x2="'+(z%w*100+50)+'" y2="'+(Math.floor(z/w)*100+50)+'"/>');
  stroke.setAttribute('class','strike55 side'+s.b[a]);grid.append(stroke)
 }
 return grid
}
function click55(v){
 if(!sound||!audio)return;
 if(v.type==='ttt'){chime(v.turn?'tap':'back');return}
 const start=audio.currentTime+.19;
 for(const [hz,delay,volume] of [[590,0,.045],[260,0,.085],[480,.08,.028]]){
  const o=audio.createOscillator(),gain=audio.createGain(),at=start+delay;
  o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(hz*.56,at+.052);
  gain.gain.setValueAtTime(volume,at);gain.gain.exponentialRampToValueAtTime(.0001,at+.07);
  o.connect(gain).connect(bus9('game'));o.start(at);o.stop(at+.08)
 }
}
function footer55(v){
 const row=node('controls55'),event=v.evening.event;
 const accept=(k,title)=>row.append(btn(title,()=>send55(v,k),'primary'),btn('Отклонить',()=>send55(v,'decline')));
 if(v.win===null){
  if(v.offer!==null&&v.p>=0){
   if(v.offer===v.p)row.append(btn('Отозвать ничью',()=>send55(v,'decline')));
   else accept('draw','Принять ничью')
  }else{
   if(v.o.mode==='pop'&&v.turn===v.p)row.append(btn(d55.pop?'Бросить':'Извлечь',()=>{d55.pop=!d55.pop;render()},d55.pop?'on5':'',!legal55(v).some(i=>i<0)));
   row.append(reactBar())
  }
 }else{
  if(event){
   if(owner)row.append(btn(event.done?'Завершить':event.kind==='cup'&&v.win==='draw'?'Переиграть':'Следующая встреча',()=>partySend(event.done?'cancel':'advance'),'primary'))
  }else if(v.p>=0){
   if(v.rematch.includes(v.p))row.append(btn('Ждём ответа · отменить',()=>send55(v,'decline')));
   else if(v.rematch.length)accept('again','Принять реванш');
   else row.append(btn(v.o.goal>1&&Math.max(...v.tally)<v.o.goal?'Следующий раунд':'Реванш',()=>send55(v,'again'),'primary'))
  }
  if(!event&&v.p===0)row.append(btn('Другие правила',()=>settings55(v)));
  if(v.ply&&!v.legacyBoard)row.append(btn('Повтор',()=>replay55(v,0,true)))
 }
 return row
}
function render55(v,changed){
 const f=v.type==='four',o=v.o,e=v.evening.event;
 d55.visible=true;
 if(d55.id!==v.roundId){
  d55.id=v.roundId;d55.popup?.close();d55.replay=null;d55.pop=false;d55.col=Math.floor(o.w/2);clearTimeout(d55.play)
 }
 const replay=d55.replay!==null;
 let s=v;
 if(replay){
  let g=board55(v.type,o,v.start);
  for(const m of v.trail.slice(0,d55.replay))g=advance55(g,m);
  s={...v,...g}
 }
 const live=!replay&&v.p===v.turn&&v.win===null;
 const key=[v.roundId,s.ply,s.win,replay].join('/'),animate=d55.last!==key&&!reduced();
 if(d55.last!==key){
  if(!replay&&v.win!==null)d55.popup?.close();
  if(s.ply&&s.lastCell!=null)click55(s);
  if(!replay&&v.win===v.p)chime('win');
  if(live&&document.hidden&&typeof navigator!=='undefined')navigator.vibrate?.(40)
 }
 d55.last=key;
 document.title=live&&document.hidden?'Твой ход! · MiniGays 13.5':'MiniGays 13.5';
 const stage=node('stage55 '+(f?'drop55':'neon55')+(reduced()?' still55':''));
 if(!isDark())stage.classList.add('light55');
 stage.dataset.skin=pref('surface55')||'0';stage.dataset.colors=pref(f?"colors55":"xo6")||'0';
 stage.dataset.pattern=pref('pattern55')||'0';stage.dataset.marks=pref('marks55')||'0';
 if(pref('back55')!=='1')stage.append(node('decor55',el('span',{},f?'●':'×'),el('span',{},f?'●':'○')));
 const leave=()=>leave6(v,v.ply);
 const head=node('bar55',isWatching(v)&&!owner?null:btn('← Игры',leave),
 node('title55',el('b',{},NAMES[v.type]),el('small',{},presets55[v.type][o.mode][0]+' · '+o.k+' в ряд')),
 action('Правила','help55',()=>help55(v),'',true),Object.assign(action('Матч','sliders552',()=>settings55(v),'match552'),{title:'Настройки матча',ariaLabel:'Настройки матча'}),action('На весь экран','expand55',full55,'',true),action('Меню партии','more55',()=>menu55(v),'',true));
 stage.append(head);
 if(o.w>=9||o.h>=9)stage.classList.add('large552');
 if(v.win!==null&&!replay)stage.classList.add('final552');
 if(e)stage.append(btn((e.kind==='cup'?'Турнир · этап '+e.stage:'Серия · '+e.wins.join(' : '))+(e.done?' · '+e.label:'')+'  ›',()=>modal55('Ход соревнования').append(eventCard(v,e)),'event55'));
 const card=p=>{
  const seat=v.pl[p];
  return node('player55 side'+p+((s.win===null?s.turn:s.win)===p?' active55':''),face6(v,p,replay),el('b',{},v.players[seat]+(p===v.p?' (ты)':'')),piece55(p,f))
 };
 const tally=o.goal>1?v.tally:v.pl.map(i=>v.scores[i]||0);
 const score=node('score55',card(0),node('digits55'+(animate&&v.win!==null?' scored55':''),el('b',{},tally.join(' : ')),el('small',{},o.goal>1?'до '+o.goal:'комната')),card(1));
 const status=s.win===null?(live?'Твой ход':'Ходит '+v.players[v.pl[s.turn]]):s.win==='draw'?'Ничья':s.win===v.p?'Победа!':v.p<0?'Победил '+v.players[v.pl[s.win]]:'Поражение';
 const clock=el('b',{className:'clock55'});
 clearInterval(d55.clock);
 if(v.win===null&&o.seconds){
  const until=Date.now()+v.remaining;
  const tick=()=>{
   const left=Math.max(0,until-Date.now());clock.textContent=Math.ceil(left/1000)+' с';
   clock.style.setProperty('--left',100*left/(o.seconds*1000)+'%');clock.classList.toggle('urgent552',left<=3000)
  };tick();d55.clock=setInterval(tick,200)
 }
 let info='Ходов · '+s.ply;
 if(s.win===null&&o.mode==='gravity')info=(s.up?'↑':'↓')+' Переворот через '+(o.period-s.ply%o.period);
 if(s.win===null&&o.mode==='pop'&&d55.pop)info='Выбери свою нижнюю фишку';
 if(!replay&&v.reason)info=v.reason;
 if(!replay&&o.goal>1&&Math.max(...v.tally)>=o.goal)info='Серия завершена';
 const label=node('status55 '+(replay?'':s.win===null?'side'+s.turn:s.win==='draw'?'tie55':s.win===v.p?'won55':'lost55'),el('strong',{},replay?'Повтор':status),el('small',{},info),clock);
 label.role='status';
 const shell=node('shell55'+(s.win==='draw'?' tie55':''),boardUI55(s,live,animate));
 shell.style.setProperty('--ratio',o.w/o.h);
 if(animate&&!replay&&v.win===v.p)for(let i=0;i<22;i++){
  const a=i*2*Math.PI/22;
  shell.append(el('i',{className:'spark55 side'+i%2,style:'left:'+(50+50*Math.cos(a))+'%;top:'+(50+50*Math.sin(a))+'%;--dx:'+42*Math.cos(a)+'px;--dy:'+42*Math.sin(a)+'px;animation-delay:'+(300+i*12)+'ms'}))
 }
 stage.append(score,label,shell,replay?playback55(v):footer55(v));$app.append(stage);
 if(changed)window.scrollTo({top:0,behavior:'instant'})
}
document.addEventListener('visibilitychange',()=>{
 document.title=d55.visible&&document.hidden&&view?.p===view?.turn&&view.win===null?'Твой ход! · MiniGays 13.5':'MiniGays 13.5'
});
addEventListener('keydown',e=>{
 if(view?.setup9||document.querySelector('dialog[open]'))return;
 if(!isBoard55(view?.type)||!d55.visible||d55.popup||e.ctrlKey||e.altKey||e.metaKey||e.repeat||view.win!==null||view.p!==view.turn||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 const f=view.type==='four',w=view.o.w;
 if(/^\d$/.test(e.key)&&(f||w===3)){const i=(+e.key||10)-1;if(i<(f?w:9))d55.move(i)}
 if(!f)return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();d55.preview((d55.col+w+(e.key==='ArrowLeft'?-1:1))%w)}
 if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();d55.move(d55.col)}
});

function level552(){
 const x=pref('level552');
 return ['0','1','2','3'].includes(x)?Number(x):1
}
function testing552(v){
 if(!dev||(!isBoard55(G?.type)&&!modes6[G?.type]))return [];
 const box=node('bot552');
 select55(box,'Бот',[[0,'Лёгкий'],[1,'Средний'],[2,'Сложный'],[3,G.type==='ttt'&&G.o.w===3&&G.o.mode!=='fade'?'Невозможный':'Эксперт']],G.o.level,value=>{
  if(G?.id!==v.roundId)return;
  pref('level552',value);G.o={...G.o,level:+value};stopJob55();sync()
 });
 if(isBoard55(G.type)&&G.win===null&&v.p>=0&&!evening.event)select55(box,'Тест итога',[['','Итог…'],['win','Победа'],['loss','Поражение'],['draw','Ничья']],'',x=>{
  if(!x||G?.id!==v.roundId||G.win!==null||evening.event)return;
  Object.assign(G,{win:x==='draw'?'draw':x==='win'?v.p:1-v.p,reason:'Тест без зачёта',logged:true,counted:true,awarded:true,simulated:true});
  sync()
 });
 return [box]
}
