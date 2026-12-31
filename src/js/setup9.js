'use strict';
// A room-owned staging state. No board, secret word or roles are published before launch.
function config9(t,r={},n=2){
 if(!r||typeof r!=="object")r={};
 const pick=(k,xs)=>xs.includes(r[k])?r[k]:xs[0];
 const o=isBoard55(t)?options55(t,r):modes6[t]?rules6(t,r):{};
 if(t==='chain')Object.assign(o,{lang:pick('lang',[0,1]),strict:r.strict!==false,goal:pick('goal',[5,10,20,50]),limit:pick('limit',[0,15,30,60]),first:pick('first',Array.from({length:n+1},(_,i)=>i))});
 if(t==='chain')Object.assign(o,{mix:r.mix===true,category:pick('category',['',...topics16,'По кругу']),link:pick('link',['Последняя','Жребий','Две буквы','Три буквы','Одна буква']),clock:pick('clock',['Обычный','Ускорение','Шахматы','Бомба']),bonus:r.bonus===true,ban:pick('ban',['','А','О','Е','И','С','Т','Р']),endless:r.endless===true});
 if(t==='memory')Object.assign(o,{shuffle16:!!r.shuffle16,size:pick('size',[4,6,8,10]),deck:pick('deck',Object.keys(decks7))});
 if(table19(t))o.first=pick('first',[0,1,2]);
 if(t==='nines')o.anyNine=!!r.anyNine;
 if(t==='durak')Object.assign(o,{deck:pick('deck',[36,52,24]),transfer:r.transfer===true,low:r.low!==false});
 if(t==='corridor')Object.assign(o,{size:pick('size',[9,7,11]),boost:r.boost!==false});
 if(t==='blackjack')o.house=r.house===true;
 if(t==='sudoku')o.blanks=pick('blanks',[24,16,36,44,51]);
 if(t==='boxes')o.size=pick('size',[4,3,5,6,7,8,9,10]);
 if(t==='orbit')o.diag=r.diag===true;
 if(t==='ember')Object.assign(o,{reverse:r.reverse===true,maxTake:pick('maxTake',[3,2,4])});
 if(t==='ember')o.amount=pick('amount',[17,21,25]);
 if(t==='orbit')o.size=pick('size',[4,5,6]);
 if(t==='identity')Object.assign(o,{keep16:!!r.keep16,limit16:pick("limit16",[0,3,5,10]),voice:r.voice===true,manual:r.manual===true,lang:pick('lang',[0,1]),topic:pick('topic',topics134)});
 if(t==='precision')Object.assign(o,{distract16:!!r.distract16,blind:r.blind===true,pace:pick('pace',[0,1,2,3,4,5,6,7]),digits:pick('digits',[3,2,1]),range:pick('range',[3000,0,-1,500,1000,10000,15000,30000,60000]),custom:Number.isInteger(r.custom)?Math.min(60000,Math.max(500,r.custom)):2500,goal:pick('goal',[1,3,5,10])});
 if(t==='croc')o.skill=pick('skill',[0,1,2,3]);
 if(t==='rps')Object.assign(o,{goal:pick('goal',[3,5]),five:!!r.five,lock16:!!r.lock16});
 if(['alias','croc','spy'].includes(t)){
  o.cats=Object.keys(THEMES).filter(k=>Array.isArray(r.cats)&&r.cats.includes(k));
  if(!o.cats.length)o.cats=[t==='spy'?'Локации':'Общие']
 }
 if(t==='alias'){o.taboo16=!!r.taboo16;o.trio=n===6&&r.trio===true;o.letter=typeof r.letter==='string'&&/^[А-ЯЁ]$/.test(r.letter)?r.letter:'';
 o.source=pick('source',['auto','peer',...(n>=4&&r.team?['enemy']:[])]);
 o.team=o.trio||n>=4&&n%2===0&&r.team===true;o.duration=pick('duration',[60,30,90])}
 if(t==='spy')Object.assign(o,{mission16:!!r.mission16,minutes:pick('minutes',[3,1,5,10]),two:n>=5&&r.two===true,hide:r.hide===true,level:pick('level',[0,1,2])});
 return {...o,...config24(t,r),training:r.training===true,countdown:r.countdown!==false}
}
function saved9(t){
 if(t==='identity'){try{return {manual:true,...JSON.parse(pref('last9-'+t)||'{}')}}catch{return {manual:true}}}
 try{return JSON.parse(pref('last9-'+t)||'null')||{level:dev?level552():1}}catch{return {}}
}
function stage9(g,by,r){
 if(!g||g.win!==null)return;
 const ids=g.pl||g.in||seats();if(evening.event&&r?.mode==='coop')r={...r,mode:'classic'};
 g.prep=false;
 g.setup9={by:ids.includes(by)?by:ids[0],ids:[...ids],ok:[],rev:0,config:config9(g.type,r||{},ids.length),until:0};
 expand24(g);g.setup9.ok=g.setup9.ids.filter(i=>bots.has(i))
}
function setupAction9(g,s,a){
 const z=g.setup9,t=g.type;
 if(!z||['avatar','name','profile45'].includes(a.k))return false;
 if(a.k==='menu')return s!==0&&s!==z.by;
 if(a.round!==g.id||a.rev!==z.rev||!z.ids.includes(s)||z.until)return true;
 if(a.k==='ready9'){
  z.ok=z.ok.includes(s)?z.ok.filter(i=>i!==s):[...z.ok,s];return true
 }
 if(s!==z.by)return true;
 if(a.k==='pass9'&&z.ids.includes(a.to)&&!bots.has(a.to)){
  z.by=a.to;if(t==='spy'||t==='hang'){delete g.custom9;z.customCount=0}z.rev++;z.ok=z.ids.filter(i=>bots.has(i));return true
 }
 if(a.k==='preset14'&&!evening.event&&a.rules&&typeof a.rules==='object'){
  z.config=config9(t,a.rules,z.ids.length);
  if(t==='spy'||t==='hang'){delete g.custom9;z.customCount=0;delete userWords9[g.id]}
 }else if(a.k==='rule9'&&typeof a.key==='string'&&Object.hasOwn(z.config,a.key)){
  const r={...z.config,[a.key]:a.value};if(a.key==='team'&&!a.value)r.trio=false;
  if(evening.event&&a.key==='training')return;
  if(a.key==='mode'){if(a.value==='coop'&&evening.event)return true;r.seconds=0}
  if(t==='chain'&&r.ban){
   if(a.key==='ban'){if(r.need24===r.ban)r.need24='';if(r.end24===r.ban)r.end24=''}
   else if(r.need24===r.ban||r.end24===r.ban)r.ban=''
  }
  z.config=config9(t,r,z.ids.length)
  if(t==='hang'&&['mode','lang','length','cat'].includes(a.key)){delete g.custom9;z.customCount=0}
 }else if(t==='hang'&&a.k==='custom9'&&typeof a.words==='string'&&z.config.mode!=='phrase'){
  const r=z.config,re=new RegExp("^["+abc6(r.lang)+"]+(?:'["+abc6(r.lang)+"]+)*$");
  g.custom9=[...new Set(a.words.slice(0,24000).split(/[,;\n]/).map(clean6).filter(w=>w.length>=3&&w.length<=20&&length6(w,r.length)&&re.test(w)&&(r.lang||!w.includes("'"))))].slice(0,1000);
  z.customCount=g.custom9.length
 }else if(t==='spy'&&a.k==='custom9'&&typeof a.words==='string'){
  g.custom9=[...new Set(a.words.slice(0,1500).split(/[,;\n]/).map(x=>x.trim().slice(0,48)).filter(Boolean))];
  z.customCount=g.custom9.length
 }else if(a.k==='launch9'&&z.ids.every(i=>i===s||z.ok.includes(i))){
  if(t==='alias'&&!pool13(z.config.cats,z.config.letter).length)return true;
  if(t==='hang'&&!bank6(z.config).length)return true;
  z.first=z.config.low?0:z.config.first===2?rnd(t==='chain'?z.ids.map((_,i)=>i):[0,1]):t==='chain'&&z.config.first>=3?z.config.first-1:z.config.first||0;
  z.until=Date.now()+(z.config.countdown?3000:0);
  if(!z.config.countdown)begin9(g);
  return true
 }else return true;
 expand24(g);z.rev++;z.ok=z.ids.filter(i=>bots.has(i));return true
}
function begin9(g){
 const {config:r,first,ids}=g.setup9,t=g.type;
 if(isBoard55(t))Object.assign(g,board55(t,options55(t,r),first));
 if(modes6[t])Object.assign(g,fresh6(t,0,r));
 if(t==='chain'){if(evening.event)r.endless=false;initChain133(g,r);g.start=g.turn=first}
 if(new13(t))init13(g,r);
 if(table19(t))init19(g,{...r,first});
 if(t==='identity')init134(g,r);
 if(t==='memory'){g.shuffle16=r.shuffle16;g.deck=r.deck;g.cards=deck7(r.size,r.deck)}
 if(t==='rps')Object.assign(g,{goal:r.goal,five:r.five,lock16:r.lock16});
 if(t==='precision')target132(g,r);
 if(t==='spy'){
  g.cfg={...g.cfg,cats:g.custom9?.length?['Свои']:r.cats,custom:g.custom9||[],mission16:r.mission16,minutes:r.minutes,level:r.level,hide:r.hide,two:r.two};
  g.in=ids;g.by=g.setup9.by;deal7(g);advance7(g)
 }
 if(t==='alias'||t==='croc'){
  topics=r.cats;
  if(t==='croc'){g.skill=r.skill;freshWord(g)}
  else{g.taboo16=r.taboo16;g.trio=r.trio;g.source=r.source;g.letter=r.letter;g.team=r.team;g.duration9=r.duration}
 }
 if(t==='hang'&&g.custom9?.length)g.pack16=g.custom9;
 g.training9=r.training;startTeam131(g);delete g.setup9;delete g.custom9
}
let wait9;
function advance9(){
 clearTimeout(wait9);
 const g=G,z=g?.setup9;
 if(!z)return;
 if(z.config.all24&&multi24[g.type]&&!evening.event&&!z.until){
  const old=z.ids,ok=z.ok;expand24(g);z.ids=old;z.ok=ok
 }
 if(g.type==='chain'&&!evening.event&&!z.until&&g.pl.length<8){
  g.pl.push(...seats().filter(s=>!g.pl.includes(s)))
 }
 const ids=g.pl||g.in||seats();
 if(ids.join()!==z.ids.join()){
  z.ids=[...ids];z.ok=ids.filter(i=>bots.has(i));z.until=0;z.rev++;
  z.config=config9(g.type,z.config,ids.length);
  if(!ids.includes(z.by))z.by=ids.find(i=>!bots.has(i))??ids[0]
 }
 if(!z.until)return;
 const ms=z.until-Date.now();
 if(ms<=0)begin9(g);
 else wait9=setTimeout(()=>{if(owner&&G===g)sync()},ms+5)
}
const guides9={
 ttt:'Собери линию раньше соперника.',four:'Бросай фишки в столбцы и собирай линию.',
 sea:'Расставь флот и потопи корабли соперника.',hang:'Загадай слово или угадывай его по буквам.',
 alias:'Объясняй голосом без однокоренных слов.',croc:'Рисуй без букв и цифр. Остальные угадывают.',
 spy:'Все, кроме шпиона, знают секрет. Вычислите его по ответам.',
 rps:'Камень бьёт ножницы, ножницы режут бумагу, бумага накрывает камень.',
 memory:'Открывай по две карты. Нашёл пару — ходишь ещё раз.',
 precision:'Останови таймер как можно ближе к цели.',
 identity:'Загадайте друг другу персонажа, предмет или что угодно. Первым угадай свой ответ.'
};
let userWords9={};
function demo9(t,k,o){
 const labels={fade:'× × ·',inverse:'○ × ○',blitz:'◴',gravity:'↓ ↑ ↓',pop:'● ↓ ●',arsenal:'◎ ➤',chaos:'✦ ◎',salvo:'➶ ➶ ➶',phrase:'А · Б',race:'А ↔ Б',hard:'♥ ♥ ♥',run:'А → Я',custom:'＋'};
 const marks=labels[k]||(t==='hang'?'С · О · О':t==='sea'?'▰ ▰ ▰':Array(o.k).fill(t==='four'?'●':'×').join(' '));
 const box=node('thumb9');box.setAttribute('aria-hidden','true');
 marks.split(' ').forEach((m,i)=>{const piece=el('i',{},m);piece.style.setProperty('--i9',i);box.append(piece)});
 return box
}
function prepare9(v){
 const z=v.setup9,t=v.type,r=z.config,edit=me===z.by,playing=z.ids.includes(me);
 const act=(k,data={})=>send({k,round:v.roundId,rev:z.rev,...data});
 const set=(key,value)=>act('rule9',{key,value});
 if(edit){pref('last9-'+t,JSON.stringify(r));if(dev&&(modes6[t]||isBoard55(t)))pref('level552',String(r.level))}
 const shell=node('setup9'),body=node('rules9'),side=node('crew9');
 shell.style.setProperty('--tone9',pictures[t][0]);
 const out=()=>edit||owner?act('menu'):home552();
 shell.append(node('hero9',art(t),node('',el('small',{},'ПОДГОТОВКА К МАТЧУ'),el('h1',{},NAMES[t]),el('p',{},guides9[t])),btn(edit||owner?'Отменить':'В каталог',out)));
 if(z.until){
  const count=el('strong',{}),tick=()=>count.textContent=String(Math.max(1,Math.ceil((end-Date.now())/1000))),end=Date.now()+z.left;
  tick();timer=setInterval(tick,100);
  shell.append(node('count9',count,el('h2',{},r.first===2?'Жребий · начинает '+v.players[z.ids[z.first]]:'Приготовьтесь')));
  return shell
 }
 shell.append(node('layout9',body,side));
 function field(label,k,items){
  const pairs=items.map(x=>Array.isArray(x)?x:[x,String(x)]);
  const select=el('select',{ariaLabel:label,disabled:!edit,onchange:e=>set(k,pairs[+e.target.value][0])},...pairs.map(([x,title],i)=>el('option',{value:String(i),selected:x===r[k]},title)));
  body.append(el('label',{className:'line9'},label,select))
 }
 function toggle(title,k){body.append(switch9(title,r[k],()=>set(k,!r[k]),!edit))}
 const modes=presets55[t]||modes6[t];
 body.append(el('h3',{},modes?'Режим':'Правила'));
 if(t==='hang'||t==='chain')body.append(el('h3',{},'Словарь'),languages134(r.lang,l=>set('lang',l),!edit));
 if(modes){
  const cards=node('modes9');
  for(const [k,item] of Object.entries(modes)){
   if(k==='coop'&&v.evening?.event)continue;
   const title=Array.isArray(item)?item[0]:item;
   const b=btn('',()=>set('mode',k),'mode9',!edit);
   b.setAttribute('aria-pressed',String(r.mode===k));
   const o=isBoard55(t)?options55(t,{...r,mode:k}):rules6(t,{...r,mode:k});
   const subtitle=isBoard55(t)?o.w+'×'+o.h+' · '+o.k+' в ряд':t==='sea'?o.n+'×'+o.n+' · '+o.ships.length+' кор.':o.lives+' ♥';
   b.append(demo9(t,k,o),el('b',{},title),el('small',{},subtitle));cards.append(b)
  }
  body.append(cards,el('p',{className:'note9'},isBoard55(t)?explain55[r.mode]:summary6(t,r)))
 }
 const nums=[3,4,5,6,7,8,9,10];
 if(isBoard55(t)){
  if(r.mode==='custom'){
   field(t==='four'?'Столбцы':'Размер','w',nums);
   if(t==='four')field('Ряды','h',nums);
   field('Длина линии','k',nums.filter(n=>n<=Math.min(r.w,r.h,6)))
  }
  if(r.mode==='gravity')field('До переворота','period',[3,4,5,6]);
  if(r.mode!=='blitz')field('На ход','seconds',[[0,'Без таймера'],...[10,15,30,60].map(x=>[x,x+' с'])]);
  field('Серия','goal',[[1,'Одна партия'],...[2,3,4,5].map(x=>[x,'До '+x+' побед'])]);
  field('Первый ход','first',[[0,v.players[z.ids[0]]],[1,v.players[z.ids[1]]],[2,'Подбросить монету']])
 }
 if(t==='sea'&&r.mode==='custom'){
  field('Поле','n',[7,8,10,12,15]);field('Флот','fleet',[[0,'Полный'],[1,'Лёгкий'],[2,'По одному'],[3,'Гигант · BETA'],[4,'Авианосец · BETA']]);toggle('Способности','powers');if(r.powers)toggle('ЭМИ и ремонт · BETA','extras16')
 }
 if(t==='chain'){

  if(z.ids.length>2)body.append(el('p',{},'Ходим по кругу. При сдаче или тайм-ауте игрок выбывает, остальные продолжают.'));
  toggle('Два словаря · RU + UA','mix');
  field('Подборка','category',[['','Все слова'],...topics16,'По кругу']);
  field('Начало слова','link',['Последняя','Жребий','Две буквы','Три буквы','Одна буква']);
  if(r.link==='Одна буква')body.append(el('small',{},'Первая буква первого слова остаётся на всю игру.'));
  if(['Две буквы','Три буквы'].includes(r.link))body.append(el('small',{},'Если в подборке нет продолжения, берём одну букву.'));
  field('Запретить букву','ban',[['','Нет'],'А','О','Е','И','С','Т','Р']);
  if(!v.evening?.event)toggle('Бесконечная цепочка · БЕТА','endless');
  if(!r.endless)toggle('Два очка за 8+ букв','bonus');
  if(!r.endless)
  field('Очков для победы','goal',[5,10,20,50]);
  field('Время на ход','limit',[[0,'Без таймера'],[15,'15 с'],[30,'30 с'],[60,'60 с']]);
  if(r.limit)field('Таймер','clock',['Обычный','Ускорение','Шахматы','Бомба']);
  field('Первый ход','first',[...z.ids.map((id,i)=>[i>=2?i+1:i,v.players[id]]),[2,'Жребий']]);
  if(!r.category)toggle('Проверять по словарю','strict');
  if(r.category&&r.category!=='По кругу')body.append(node('count25',el('b',{},pool16({cfg:r}).length.toLocaleString('ru-RU')),el('span',{},'в подборке · '+(r.mix?'RU + UA':r.lang?'UA':'RU'))));
  if(r.category==='Города')body.append(el('p',{},cityExample25(r.lang)),el('small',{},'Можно вводить через пробел или дефис. Новгород и Великий Новгород считаются одним ответом.'));
  else body.append(el('p',{},r.lang?'Місто → озеро → осінь → ніч':'Привет → торт → тартар → рот'),el('small',{},'От 3 до 20 знаков. Ошибка не передаёт ход. В тематической игре принимаются только слова из подборки.'));
  if(r.strict&&!r.category)body.append(...langs16({cfg:r}).map(count133))
 }
 if(t==='hang'){
  if(r.strict&&!r.category)body.append(...langs16({cfg:r}).map(count133));

  if(r.mode!=='phrase'){field('Категория','cat',[['','Любая'],...Object.keys(shelves6)]);field('Длина','length',[[0,'Любая'],[1,'До 5 букв'],[2,'6–8 букв'],[3,'От 9 букв']])}
  if(edit&&r.mode!=='phrase'){
   const file=el('input',{type:'file',accept:'.txt,text/plain',onchange:async()=>{
    const f=file.files[0];if(!f)return;
    if(f.size>24000)return notifyUser('Размер файла до 24 КБ');
    try{act('custom9',{words:await f.text()})}catch{notifyUser('Не удалось прочитать TXT')}
   }});
   body.append(el('details',{},el('summary',{},'Свой TXT для случайных слов · BETA'),el('p',{},'По слову в строке, до 1000 слов и 24 КБ. Сначала выбери язык и длину. Список заменит категорию.'),file))
  }
  if(z.customCount!=null)body.append(el('p',{},z.customCount?'Из файла · '+z.customCount:'Используется общий словарь'),edit&&z.customCount?btn('Убрать файл',()=>act('custom9',{words:''})):'')
  if(r.mode==='coop')field('Ходы','together',[[false,'По очереди'],[true,'Одновременно']]);
  if(!['race','run','coop'].includes(r.mode))toggle('Проверять по словарю','strict');
  if(r.mode!=='coop')toggle('Комбо и последний шанс','arcade');
  if(r.mode!=='hard')toggle('Подсказки','hints');
  if(['custom','coop'].includes(r.mode))field('Жизни','lives',[3,5,7,10]);
  body.append(el('small',{},bank6(r).length?count65(r):'Измени длину или категорию. В этой подборке нет слов.'))
 }
 if(modes6[t]&&r.mode==='custom')field('Таймер','seconds',[[0,'Без таймера'],...[15,30,60,90].map(x=>[x,x+' с'])]);
 if(dev&&modes)field('Бот','level',[[0,'Лёгкий'],[1,'Средний'],[2,'Сложный'],[3,'Эксперт']]);
 if(t==='memory'){field('Поле','size',[4,6,8,10].map(n=>[n,n+'×'+n]));field('Колода','deck',Object.keys(decks7));toggle('Перемешать закрытые после ошибки · BETA','shuffle16')}
 if(t==='rps'){
  field('До побед','goal',[3,5]);toggle('Пять жестов · BETA','five');toggle('Без повторов подряд · BETA','lock16');
  if(r.five)body.append(el('small',{},'Волна бьёт камень и ножницы. Молния бьёт волну и бумагу.'))
 }
 if(t==='durak'){
  field('Правила','transfer',[[false,'Подкидной'],[true,'Переводной']]);
  field('Карт в колоде','deck',[24,36,52]);toggle('Начинает младший козырь','low')
 }
 if(t==='corridor'){
  field('Поле','size',[7,9,11].map(n=>[n,n+' × '+n]));toggle('Один рывок за игру · BETA','boost')
 }
 if(t==='nines')toggle('Разрешить любую девятку на старте · BETA','anyNine');
 if(table19(t)&&z.ids.length===2&&!r.low&&(t!=='nines'||r.anyNine))field(['chess','draughts'].includes(t)?'Белые':'Первый ход','first',[[0,v.players[z.ids[0]]],[1,v.players[z.ids[1]]],[2,'Жребий']]);
 if(t==='blackjack')field('Стол','house',[[false,'Между игроками'],[true,'С дилером']]);
 if(t==='boxes')field('Ширина','size',[3,4,5,6,7,8,9,10]);
 if(t==='sudoku'&&!r.mini24)field('Пустые клетки · до','blanks',[16,24,36,44,51]);
 if(t==='orbit')field('Диагонали','diag',[[false,'Нет'],[true,'Да']]);
 if(t==='ember'){
  field('Последняя искра','reverse',[[false,'Победа'],[true,'Поражение']]);
  field('Максимум за ход','maxTake',[2,3,4])
 }
 if(t==='ember')field('Искры','amount',[17,21,25]);
 if(t==='orbit')field('Сектор','size',[[4,'4 × 4'],[5,'5 × 5'],[6,'6 × 6']]);
 if(t==='identity'){
  body.append(choices7(['Друг другу','Случайно'],s=>set('manual',s==='Друг другу'),s=>r.manual===(s==='Друг другу'),!edit),
   el('p',{className:'note9'},r.manual?'Каждый пишет ответ для друга. Можно выбрать подсказку из списка идей.':'Сайт раздаст два разных ответа.'),
   el('h3',{},r.manual?'Язык идей':'Язык ответов'),languages134(r.lang,l=>set('lang',l),!edit,false));
  field(r.manual?'Тема идей':'Тема','topic',topics134);
  field('Попыток угадать · BETA','limit16',[[0,'Без лимита'],3,5,10]);
  if(!r.voice)toggle('После «Да» ход остаётся · BETA','keep16');
  toggle('Discord · вопросы голосом · BETA','voice')
 }
 if(t==='precision'){
  toggle('Отвлекающие сигналы · BETA','distract16');
  field('Режим','pace',pace132.map((x,i)=>[i,x]));
  field('Цель','range',[[0,'Случайно · 0,5–60 с'],[-1,'Своя'],...[500,1000,3000,5000,10000,15000,30000,60000].map(x=>[x,x/1000+' с'])]);
  if(r.range===-1)body.append(el('label',{className:'line9'},'Секунды · 0,5–60',el('input',{type:'number',disabled:!edit,min:.5,max:60,step:.001,value:r.custom/1000,onchange:e=>set('custom',Math.round(+e.target.value*1000))})));
  field('Точность','digits',[[1,'0,1 с'],[2,'0,01 с'],[3,'0,001 с']]);
  field('Серия','goal',[[1,'Один раунд'],[3,'До 3 побед'],[5,'До 5 побед'],[10,'До 10 побед']])
 }
 if(t==='croc'){
  field('Сложность','skill',[[0,'Смешанная'],[1,'Легко'],[2,'Средне'],[3,'Сложно']]);
  const pool=new Set(r.cats.flatMap(k=>THEMES[k]).filter(w=>!r.skill||grade132(w)===r.skill));
  body.append(el('p',{},pool.size?'В подборке · '+pool.size+' заданий':'Для этих тем доступны другие уровни. Будут смешанные задания.'))
 }
 if(t==='alias'){
  toggle('Запретные слова · BETA','taboo16');
  field('Раунд','duration',[30,60,90].map(n=>[n,n+' с']));
  if(z.ids.length>=4&&z.ids.length%2===0)toggle('Командная игра','team');
  if(z.ids.length===6&&r.team)toggle('Три пары · 2×2×2 · BETA','trio');
  field('Кто выбирает слово · BETA','source',[['auto','Сайт'],['peer',r.team?'Напарник':'Другой игрок'],...(r.team?[['enemy','Соперник']]:[])]);
  field('Первая буква · BETA','letter',[['','Любая'],...Array.from('АБВГДЕЁЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ')])
 }
 if(t==='alias'&&!pool13(r.cats,r.letter).length)body.append(el('strong',{},'Нет слов на эту букву. Смените букву или темы.'));
 if(r.cats){
  body.append(el('h3',{},'Темы'),node('chips7',...Object.keys(THEMES).map(k=>btn(k+' · '+THEMES[k].length,()=>set('cats',r.cats.includes(k)?r.cats.filter(c=>c!==k):[...r.cats,k]),r.cats.includes(k)?'primary':'',!edit||!!z.customCount))))
 }
 if(t==='spy'){
  toggle('Личные задания · BETA','mission16');
  field('Обсуждение','minutes',[1,3,5,10].map(n=>[n,n+' мин']));
  field('Слова','level',[[0,'Все'],[1,'Короткие'],[2,'Длинные']]);
  toggle('Скрыть тему','hide');if(z.ids.length>=5)toggle('Два шпиона','two');
  if(edit){
   const input=el('textarea',{className:'words9',placeholder:'Свои слова через запятую',maxLength:1500,value:userWords9[v.roundId]||'',oninput:e=>userWords9={[v.roundId]:e.target.value}});
   body.append(input,btn('Применить свой набор',()=>act('custom9',{words:input.value})))
  }
  if(z.customCount)body.append(el('p',{},'Свой набор · '+z.customCount),edit?btn('Вернуть темы',()=>act('custom9',{words:''})):'')
 }
 if(variants24[t])body.append(advanced24(t,r,edit,set));
 if(multi24[t]&&r.all24)body.append(el('small',{},'За столом · '+z.ids.map(id=>v.players[id]).join(', ')+(t==='durak'?'. Подкидывает атакующий. Побеждает первый без карт.':'')));
 toggle('Отсчёт перед стартом','countdown');if(!v.evening?.event)toggle('Тренировка без очков','training');
 if(tips14[t])side.append(tip14(t));
 if(edit&&!v.evening?.event)side.append(presets14(t,r,act));
 side.append(el('h3',{},'Участники · '+z.ids.length));
 for(const i of z.ids){
  const leader=i===z.by;
  side.append(node('person9',framed(v.avatars[i],v.profiles?.[i]?.rim),node('',el('b',{},v.players[i]),el('small',{},leader?'Настраивает матч':z.ok.includes(i)?'✓ Готов':'Ожидание')),
  edit&&!leader&&!v.botIds9.includes(i)?Object.assign(btn('Передать',()=>act('pass9',{to:i})),{title:'Передать право настройки и запуска матча'}):null))
 }
 const missing=z.ids.filter(i=>i!==z.by&&!z.ok.includes(i)).length;
 side.append(el('p',{className:'note9'},missing?'Ждём игроков · '+missing:'Все готовы'),
  edit?btn('Начать игру',()=>act('launch9'),'primary',!!missing||t==='alias'&&!pool13(r.cats,r.letter).length||t==='hang'&&!bank6(r).length):playing?btn(z.ok.includes(me)?'Отменить готовность':'Я готов',()=>act('ready9'),'primary'):el('small',{},'Ты зритель'));
 return shell
}
