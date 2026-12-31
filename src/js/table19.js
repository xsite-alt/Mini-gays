'use strict';
const engines19={blackjack:blackjack20,domino:domino20,boxes:boxes20,sudoku:sudoku20,nines:nines19,durak:durak19,draughts:squares19,chess:squares19,corridor:routes19};
const table19=t=>Object.hasOwn(engines19,t);
for(const [t,title,color,second,minutes,icon,desc,guide] of [
 ['blackjack','21 очко','#43d3a5','#ffc663','1–3','<rect x="17" y="4" width="47" height="58" rx="7" fill="#fff4da" transform="rotate(9 40 33)"/><text x="24" y="40" fill="#086652" font-size="29" font-weight="900">21</text>','Блэкджек без ставок','Набери ближе к 21 без перебора. Туз даёт 1 или 11, картинки по 10. Две карты на 21 сильнее обычных 21. С дилером каждый получает за раунд +1, 0 или −1 за победу, ничью или проигрыш. Дилер берёт до 17. Сравниваются итоги раунда.'],
 ['domino','Домино','#83cdfb','#b49ffe','3–8','<g transform="rotate(25 40 33)" fill="#19364a"><rect x="22" y="2" width="36" height="63" rx="7" fill="#c9f1ff"/><path d="M24 33H56" stroke="#508299"/><circle cx="40" cy="17" r="5"/><circle cx="33" cy="42" r="4"/><circle cx="47" cy="56" r="4"/></g>','Собери цепочку костяшек','Соединяй одинаковые числа. Стрелка выбирает край цепочки. Если хода нет, бери с базара. Выигрывает первый без костяшек, при двух пропусках подряд — игрок с меньшей суммой.'],
 ['boxes','Точки и коробочки','#fe996b','#67e5ea','3–7','<path d="M14 11H60V57H14Z" stroke="#ff9960" stroke-width="5" fill="#ba573e"/><g fill="#ffeda4"><circle cx="14" cy="11" r="6"/><circle cx="60" cy="11" r="6"/><circle cx="14" cy="57" r="6"/><circle cx="60" cy="57" r="6"/></g>','Замыкай квадраты','Соедини две соседние точки. Закрыл квадрат — получаешь очко и ещё один ход. Можно закрыть сразу два. Побеждает тот, у кого больше квадратов.'],
 ['sudoku','Судоку','#af90ff','#7ce2ff','5–15','<rect x="10" y="4" width="59" height="59" rx="9" fill="#cbb5ff"/><path d="M40 4V63M10 34H69" stroke="#624199" stroke-width="3"/><text x="17" y="28" font-size="23" fill="#391786">7</text><text x="48" y="56" font-size="23" fill="#391786">3</text>','Заполни общее поле','Ставьте цифры 1–9 по очереди. В строке, столбце и блоке 3×3 каждая цифра встречается один раз. Верный ответ даёт очко, ошибка отнимает одно. Цвет цифры показывает автора.'],
 ['durak','Дурак','#4cdeb5','#ffc683','5–12','<g transform="rotate(-15 35 38)"><rect x="11" y="10" width="37" height="51" rx="6" fill="#64debb"/><path d="M17 17h25v37H17Z" fill="none" stroke="#166b65" stroke-width="2"/></g><g transform="rotate(11 48 38)"><rect x="30" y="10" width="37" height="51" rx="6" fill="#fff7db"/><path fill="#ef466a" d="M49 22L60 36L49 50L38 36Z"/></g>','Подкидной или переводной','Бей старшей картой той же масти или козырем. Подкидывай достоинства со стола. Перевести можно картой того же достоинства до первой защиты, если у соперника хватит карт. Чтобы закончить атаку, нажми «Бито» или «Отдать».'],
 ['nines','Девятка','#ef7993','#edac77','3–6','<g transform="rotate(-9 42 34)"><rect x="20" y="5" width="43" height="59" fill="#fff4df" rx="7"/><path fill="#c33561" d="M42 16L55 34L42 52L29 34Z"/><text x="36" y="40" fill="#fff" font-size="18">9</text></g>','Разложи карты по мастям','Начни с бубновой девятки. Каждую масть открывает девятка. Выкладывай соседние карты в обе стороны от неё. Нет доступных карт — пропусти ход. Выигрывает тот, кто первым выложит все свои карты.'],
 ['draughts','Шашки','#ff9972','#ffdc91','5–15','<ellipse cx="30" cy="44" rx="24" ry="16" fill="#b44433"/><ellipse cx="30" cy="38" rx="24" ry="16" fill="#ff906c"/><ellipse cx="48" cy="28" rx="24" ry="16" fill="#9e642b"/><ellipse cx="48" cy="22" rx="24" ry="16" fill="#ffe6a4"/><ellipse cx="48" cy="22" rx="16" ry="10" fill="none" stroke="#cc8e45" stroke-width="3"/>','Русские шашки','Ходи по диагонали. Бить обязательно, можно назад. Продолжай серию той же шашкой. На последней линии сразу становишься дамкой. Дамка ходит на любое расстояние.'],
 ['chess','Шахматы','#b694ff','#90d6ff','10–35','<path d="M14 57H66V64H14ZM21 52C25 41 34 39 35 30L21 39L11 29L30 10L29 2L43 9Q66 14 60 52Z" fill="#d6caff"/><path d="M42 15Q56 24 53 44" fill="none" stroke="#9972ec" stroke-width="5"/><circle cx="32" cy="20" r="3" fill="#503ea1"/>','Поставь мат королю','Белые ходят первыми. Выбери фигуру и подсвеченную клетку. Для рокировки передвинь короля на две клетки. При превращении пешки выбери новую фигуру. Пат, троекратный повтор и правило 50 ходов дают ничью автоматически.'],
 ['corridor','Коридор','#53d8ff','#ff9862','4–10','<path d="M10 55V12H43V31H64V57H34V36H20" fill="none" stroke="#6bdaf6" stroke-width="8"/><circle cx="10" cy="56" r="8" fill="#ffe195"/><circle cx="64" cy="12" r="8" fill="#ff9077"/>','Проложи путь через барьеры','Дойди до противоположного края. За ход шагни или установи стенку между клетками. Полностью перекрыть путь нельзя. Соседа можно перепрыгнуть, а если за ним стена — обойти сбоку. Рывок позволяет один раз пройти две свободные клетки.']
]){
 NAMES[t]=title;INFO[t]=['✦',desc];pictures[t]=[color,icon];guides9[t]=desc;tips14[t]=guide;times14[t]=minutes;
 DUEL.push(t);EXTRA.push(t);palette10[t]=[color,second]
}
function init19(g,r={}){
 g.rule19=r;g.seq19=0;g.log19=[];g.start=r.first===2&&g.pl?.length===2?rnd([0,1]):r.first??g.start;
 g.turn=g.start;engines19[g.type].init(g,r);if(g.pl&&g.pl.length===2)timer24(g)
}
function options19(g){
 if(g.win!==null)return [];
 return engines19[g.type].list(g)
}
function view19(g,p){
 const v={moves25:g.moves25||0,seq19:g.seq19,log19:g.log19,reason:g.reason,rule19:g.rule19,time24:g.win===null?remaining24(g):null,offer24:g.offer24,paused24:g.paused24,undoable24:!!g.undo24,frames24:g.win!==null?g.frames24:undefined,actions:!g.paused24&&p===g.turn?options19(g):[]};
 if(engines19[g.type].view)return {...v,...engines19[g.type].view(g,p)};
 if(g.type==='nines')return {...v,hand:g.hands[p]||[],counts:g.hands.map(h=>h.length),rows:g.rows,opening:g.opening};
 if(g.type==='durak')return {...v,hand:g.hands[p]||[],counts:g.hands.map(h=>h.length),left:g.deck.length,trump:g.trump,bottom:g.bottom,attack:g.attack,transfer:g.transfer,table:g.table,taking:g.taking,discard:g.discard,trumps24:g.rule19.counter?g.outCards?.filter(i=>i%4===g.trump).length:null,lastDiscard:g.rule19.review?g.lastDiscard:null};
 if(g.type==='corridor')return {...v,pos:g.pos,stock:g.stock,size:g.size,walls:g.walls,boost:g.boost,last:g.last};
 return {...v,white:g.white,board:g.board,checks:g.checks,check:g.check,last:g.last,force:g.force}
}
const coord19=(i,n=8)=>String.fromCharCode(97+i%n)+(n-Math.floor(i/n));
const ranks19=['2','3','4','5','6','7','8','9','10','В','Д','К','Т'],suits19='♣♦♠♥';
const name19=i=>ranks19[i>>2]+suits19[i%4];
const verbs19={lay:'Карта',skip:'Пропуск',attack:'Атака',pass:'Перевод',beat:'Защита',take:'Беру',give:'Отдать',end:'Бито'};
const icons19=' ♟♞♝♜♛♚';
function describe19(g,m){
 if(m.label)return m.label;
 if(m.kind)return verbs19[m.kind]+(m.i!=null?' '+name19(m.i):'');
 if(g.type==='corridor')return m.j!=null?(m.dash?'Рывок ':'Шаг ')+coord19(m.j,g.size):'Стена '+coord19(m.i,g.size)+(m.x?' ↕':' ↔');
 return coord19(m.i)+(m.cap!=null||g.board[m.j]?' × ':' → ')+coord19(m.j)+(m.up?' '+(g.type==='chess'?icons19[m.up]:'Дамка'):'')
}
function play19(g,p,a){
 if(g.win!==null||a.id!==g.id||a.seq!==g.seq19)return;
 if(control24(g,p,a)||p!==g.turn&&a.k!=='resign19')return;
 if(a.k==='resign19'&&g.pl.length===2){g.win=1-p;g.reason='Сдача';return}
 if(a.k!=='move19'||!Number.isInteger(a.index))return;
 const m=options19(g)[a.index];if(!m)return;
 before24(g,p);g.moves25=(g.moves25||0)+1;g.seq19++;g.log19.push([p,describe19(g,m)]);g.log19=g.log19.slice(-40);
 engines19[g.type].play(g,m);if(g.time24)g.time24.since=Date.now()
}
function bot19(g){
 const moves=options19(g),choice=engines19[g.type].bot(g,moves.slice(),crew15.get(g.pl[g.turn])?.level??1);
 return {k:'move19',id:g.id,seq:g.seq19,index:moves.indexOf(choice)}
}
let selection19={};
function layout19(v,mine){
 const box=node('table19 '+v.type),key=v.roundId+'-'+v.seq19;
 box.append(strip25(v));
 if(selection19.key!==key)selection19={key,mode:'step'};
 const st=selection19,choose=(x)=>{Object.assign(st,x);render()};
 const play=m=>send({k:'move19',id:v.roundId,seq:v.seq19,index:v.actions.indexOf(m)});
 if(engines19[v.type].ui)engines19[v.type].ui(v,box,play,st,choose);
 else if(['nines','durak'].includes(v.type))cards19(v,box,play);
 else if(v.type==='corridor')maze19(v,box,play,st,choose);
 else field19(v,box,play,st,choose);
 if(v.win===null)actions24(v,box);
 if(v.frames24?.length)replay24(v,box);
 if(card24(v.type)||square24(v.type))looks24(v,box);
 const last=v.log19.at(-1);
 if(v.reason)box.append(el('b',{},v.reason));
 if(last)box.append(el('details',{className:'history19'},el('summary',{},v.seq19+' · '+v.players[v.pl[last[0]]]+' · '+last[1]),...v.log19.slice(0,-1).reverse().map(([p,text])=>el('p',{},v.players[v.pl[p]]+' · '+text))));
 box.append(el('details',{},el('summary',{},'Как играть'),el('p',{},tips14[v.type])));
 if(mine&&!v.paused24&&v.pl.length===2)box.append(btn('Сдаться',()=>{if(confirm('Сдать партию?'))send({k:'resign19',seq:v.seq19,id:v.roundId})},'quit19'));
 return box
}
function cards19(v,box,play){
 const on=v.win===null&&v.turn===v.p;
 const drop=area=>drop24(area,i=>{const a=v.actions.find(m=>m.i===i);if(a)play(a)});
 const by=(kind,i)=>v.actions.find(m=>m.kind===kind&&m.i===i);
 const card=(i,action)=>{
  const b=btn('',()=>action&&play(action),'card19'+(i%2?' red19':'')+(action?' ready19':''),!action);
  if(action)drag24(b,i);
  if(v.type==='durak'&&i%4===v.trump)b.classList.add('trump21');
  if(v.type==='nines'&&action)b.ariaLabel='Выложить '+name19(i);
  b.append(el('b',{},ranks19[i>>2]),el('span',{},suits19[i%4]));b.title=name19(i);b.setAttribute('data-rank',ranks19[i>>2]);return b
 };
 if(v.type==='nines'){
  box.append(node('pills19',...v.pl.map((s,p)=>el('b',{},v.players[s]+' · '+v.counts[p]))));
  const field=node('runs19');if(v.rule19.deck===52)field.style.gridTemplateColumns='repeat(13,1fr)';
  for(let suit=0;suit<4;suit++)for(let rank=v.rule19.deck===52?0:4;rank<=12;rank++){
   const i=rank*4+suit,m=by('lay',i),used=v.rows[suit].includes(i);
   field.append(btn(name19(i),()=>play(m),(suit%2?'ruby19 ':'')+(used?'laid19':m?'free19':''),!m))
  }
  drop(field);box.append(field);
  if(on)box.append(el('small',{},'Доступно карт · '+v.actions.filter(m=>m.kind==='lay').length+'   /   На столе · '+v.rows.flat().length+' из '+(v.rule19.deck||36)));
  if(v.p>=0){
   const skip=by('skip');
   if(skip)box.append(btn('Нет карт для хода · Пропустить',()=>play(skip),'primary'));
   else if(on)box.append(el('small',{},v.opening!=null?'Начни с '+name19(v.opening):'Выбери подсвеченную карту'));
   box.append(node('hand19',...v.hand.slice().sort((a,b)=>a%4-b%4||a-b).map(i=>card(i,by('lay',i)))))
  }
  return
 }
 const others=v.pl.flatMap((s,i)=>i===v.p?[]:[el('b',{},(i===v.turn?'● ':'')+v.players[s]+' · '+v.counts[i])]);
 if(v.lastDiscard)box.append(el('details',{},el('summary',{},'Последний отбой'),v.lastDiscard.map(name19).join(' · ')));
 if(v.trumps24!=null)box.append(el('small',{},'Козырей в отбое · '+v.trumps24));
 box.append(node('pills19',...others,el('span',{},'Колода '+v.left+' · '+(v.left?name19(v.bottom):suits19[v.trump])),el('span',{},'Бито '+v.discard)));
 const table=node('felt19',...v.table.map(pair=>node('pair19',...pair.map(i=>card(i)))));drop(table);
 if(!v.table.length)table.append(el('b',{},v.transfer?'Переводной':'Подкидной'));
 box.append(table);
 if(v.p<0)return;
 const pending=v.table.find(pair=>pair.length===1);
 if(on&&pending&&v.attack!==v.p)box.append(el('b',{},'К защите · '+name19(pending[0])+'   /   Ответов · '+v.actions.filter(m=>m.kind==='beat').length));
 if(on&&v.attack===v.p&&v.table.length)box.append(el('small',{},'Можно подкинуть по достоинству · '+[...new Set(v.table.flat().map(i=>ranks19[i>>2]))].join('  ')));
 const hint=!on?'':v.taking?'Подкинь ещё или отдай карты':v.attack===v.p?v.table.length?'Подкинь или нажми «Бито»':'Выбери карту для атаки':'Побей первую открытую карту или возьми';
 const controls=node('row',...v.actions.filter(m=>m.kind==='pass'||m.kind==='ride'||m.i==null).map(m=>btn(m.kind==='pass'?'Перевести '+name19(m.i):m.label||verbs19[m.kind],()=>play(m),'primary')));
 const cost=i=>Number(i%4===v.trump)*100+i%4*13+(i>>2);
 box.append(el('small',{},hint),controls,node('hand19',...v.hand.slice().sort((a,b)=>pref('rank24')==='yes'?a-b:cost(a)-cost(b)).map(i=>card(i,by('beat',i)||by('attack',i)||by('pass',i)))));
}
function field19(v,box,play,st,choose){
 const c=v.type==='chess',flip=v.p>=0&&v.p!==v.white,grid=node('grid19'),moves=v.actions;
 const label=v.check?'Шах':v.force!=null?'Продолжи взятие':!c&&moves[0]?.cap!=null?'Взятие обязательно':'';
 box.append(node('pills19',el('b',{},'○ '+v.players[v.pl[v.white]]),el('strong',{},label),el('b',{},'● '+v.players[v.pl[1-v.white]])));
 if(v.rule19.variant==='Три шаха')box.append(el('small',{},'Шахи · '+(v.checks||[0,0]).join(' : ')));
 const selected=v.force??st.i;
 for(let a=0;a<64;a++){
  const i=flip?63-a:a,k=v.board[i],dest=moves.filter(m=>m.i===selected&&m.j===i),can=moves.some(m=>m.i===i);
  const b=btn('',()=>{if(dest.length===1)play(dest[0]);else if(dest.length)choose({promote:i});else choose({i:selected===i?null:i,promote:null})},'sq19'+((i+(i>>3))%2?' dark19':'')+(selected===i?' sel19':'')+(dest.length?' dest19':'')+([v.last?.i,v.last?.j].includes(i)?' prev19':''),!can&&!dest.length);
  if(can)drag24(b,i);
  if(moves.some(m=>m.j===i))b.disabled=false;
  drop24(b,from=>{
   const d=moves.filter(m=>m.i===from&&m.j===i);
   if(d.length===1)play(d[0]);else if(d.length)choose({i:from,promote:i})
  });
  b.oncontextmenu=e=>{e.preventDefault();b.classList.toggle('mark24')};
  if(c&&v.check&&k===(v.turn===v.white?6:-6))b.classList.add('check21');
  if(!c&&can&&moves.some(m=>m.i===i&&m.cap!=null))b.classList.add('must21');
  if(dest.some(m=>m.cap!=null||k))b.classList.add('capture21');
  if(k)b.append(el('span',{className:(k>0?'light19':'black19')+(c?' piece19':' disk19')},c?icons19[Math.abs(k)]:Math.abs(k)===2?'♛':''));
  b.title=coord19(i);b.ariaLabel=b.title+(k?' '+(k>0?'белые ':'чёрные ')+(c?['','пешка','конь','слон','ладья','ферзь','король'][Math.abs(k)]:Math.abs(k)===2?'дамка':'шашка'):'');
  if(a%8===0||a>=56)b.append(el('small',{},(a%8===0?b.title[1]:'')+(a>=56?b.title[0]:'')));
  grid.append(b)
 }
 const material=s=>v.board.reduce((n,k)=>n+(k*s>0?(c?[0,1,3,3,5,9,0][Math.abs(k)]:1):0),0);
 box.append(grid,el('small',{},(c?'Материал':'Осталось шашек')+'   ○ '+material(1)+'   ● '+material(-1)));
 if(st.promote!=null)box.append(node('row','Превратить в',...moves.filter(m=>m.i===selected&&m.j===st.promote).map(m=>btn(icons19[m.up]+' '+['','','Конь','Слон','Ладья','Ферзь'][m.up],()=>play(m),'primary'))))
}
function maze19(v,box,play,st,choose){
 const n=v.size,grid=node('maze19'),mode=st.mode;
 grid.style.gridTemplateColumns='repeat('+n+',1fr)';
 box.append(node('pills19',...v.pl.map((s,p)=>el('b',{},(p?'🟠 ↓ ':'🔵 ↑ ')+v.players[s]+' · стен '+v.stock[p]+(v.boost[p]?' · ⚡':'')))));
 if(v.actions.length)box.append(node('row',...[['step','Шаг'],['h','Стена ↔'],['v','Стена ↕']].map(([k,label])=>btn(label,()=>choose({mode:k,anchor:null}),mode===k?'primary':'',k!=='step'&&!v.stock[v.p]))));
 const path=v.rule19.path24&&v.p>=0?path24(v,v.p):[];
 const rotate=()=>choose({mode:mode==='h'?'v':'h',anchor:null});
 if(v.actions.length&&v.stock[v.p]){
  grid.oncontextmenu=e=>{e.preventDefault();rotate()};
  bind24(box,key=>{if(/^[rRкК]$/.test(key)){rotate();return true}});
  box.append(el('small',{},'Повернуть стену · R или правая кнопка'))
 }
 const remove=v.actions.filter(m=>m.remove!=null);
 if(remove.length)box.append(el('details',{},el('summary',{},'Снести стену · один раз'),...remove.map(m=>btn(m.label,()=>play(m)))));
 for(let j=0;j<n*n;j++){
  const move=v.actions.find(m=>m.j===j),p=v.pos.indexOf(j);
  const b=btn(move?.dash?'⚡':'',()=>play(move),'room19'+(mode==='step'&&move?' can19':'')+(j<n?' north19':j>=n*(n-1)?' south19':''),mode!=='step'||!move);
  if(path.includes(j))b.classList.add('path24');
  if(p>=0)b.append(node('runner19 runner'+p));
  b.ariaLabel=coord19(j,n);grid.append(b)
 }
 const wall=(m,preview,selected=false)=>{
  const x=m.i%n,y=Math.floor(m.i/n),b=btn('',()=>choose({anchor:m.i}),'wall19'+(selected?' chosen19':preview?' ghost19':''),!preview);
  b.style.cssText='left:'+(x+m.x)*100/n+'%;top:'+(y+1-m.x)*100/n+'%;width:'+(m.x?'9px':200/n+'%')+';height:'+(m.x?200/n+'%':'9px')+';transform:'+(m.x?'translateX(-50%)':'translateY(-50%)');
  if(preview&&!selected){
   b.style[m.x?'height':'width']=92/n+'%';
   b.style[m.x?'width':'height']='16px'
  }
  b.ariaLabel='Стена '+coord19(m.i,n);
  grid.append(b)
 };
 v.walls.forEach(m=>wall(m,false));
 const places=mode==='step'?[]:v.actions.filter(m=>m.x===+(mode==='v'));
 const selected=places.find(m=>m.i===st.anchor);
 places.forEach(m=>wall(m,true));
 if(selected)wall(selected,false,true);
 const steps=[0,1].map(p=>routes19.distance(v,p));
 box.append(el('small',{},'До края без учёта фишек · '+steps.map((d,i)=>v.players[v.pl[i]]+' '+d+(selected?' → '+selected.lengths[i]:'')).join('   /   ')));
 box.append(grid);
 if(mode!=='step')box.append(selected?node('row',btn('Поставить стенку',()=>play(selected),'primary'),btn('Отмена',()=>choose({mode:'step',anchor:null}))):el('small',{},places.length?'Выбери начало стенки и подтверди установку.':'Здесь нет свободного места. Выбери другое направление.'))
}
