'use strict';
const ui6={id:null,power:'',targets:[],letter:null,drag:null};
function face6(v,p,replay=false){
 const s=v.pl[p],face=framed(v.avatars[s],v.profiles[s]?.rim);
 if(!replay&&v.win!=null)face.classList.add(v.win==='draw'?'draw6':p===v.win?'won6':'lost6');
 face.dataset.seat=s;face.classList.add('actor65');
 if(pref('emotes10')==='off')return face;
 if(!replay&&v.win!=null)face.append(el('i',{className:'badge65'},v.win==='draw'?'🤝':p===v.win?'👑':'😵'));
 else if(v.type==='sea'&&v.shot?.hit)face.classList.add(v.shot.p===p?'cheer65':'ouch65');
 else if(v.type==='hang'&&v.fails?.[p]===v.o.lives-1)face.classList.add('ouch65');
 if(!replay&&v.win==null&&!v.casting){
  const shot=v.shot;
  const emoji=v.type==='sea'&&shot?.hit?(p===shot.p?(shot.sank?'🔥':'🎯'):(shot.sank?'😱':'💥')):
   v.type==='hang'&&v.fails?.[p]===v.o.lives-1?'😰':
   isBoard55(v.type)&&v.turn===p&&v.ply>0?'💭':'';
  if(emoji)face.append(el('i',{className:'badge65 mood10'},emoji))
 }
 return face
}
function confirm6(title,copy,yes,fn){
 const n=modal55(title);n.append(el('p',{},copy),node('tabs552',btn('Отмена',()=>n.close()),btn(yes,()=>{n.close();fn()},'primary')))
}
function leave6(v,active){
 const quit=()=>send55(v,'menu');
 if(v.win!==null||!active)return quit();
 const n=modal55('Меню партии');
 n.append(el('p',{},'В каталоге матч продолжится. Вернуться можно по кнопке в комнате.'),
  node('exit8',btn('Продолжить игру',()=>{n.close();if(catalog552)resume552()},'primary'),btn('В каталог',()=>{n.close();home552()}),
  btn('Завершить для всех',()=>{n.close();quit()},'end8')))
}
const help6={
 coop:'Сайт выбирает слова. Жизни общие на всю серию, подсказка открывает одну букву раз за слово. Рекорд пары хранится у хоста для выбранных правил.',classic:'Один загадывает, второй угадывает.',race:'Оба видят одно задание. Кто первым откроет слово или переживёт соперника, тот победил.',run:'Угадай пять слов подряд. Жизни общие на все пять слов.',blitz:'Успей отгадать слово за 45 секунд.',phrase:'Пробелы уже открыты. Угадай фразу целиком.',hard:'Три ошибки — конец игры. Подсказок нет.',custom:'Настрой запас жизней и время на слово.',
 mini:'Малый флот на поле 7×7.',big:'Поле 15×15 и пять дополнительных кораблей.',arsenal:'Каждый переход хода даёт единицу энергии стрелявшему. Способность завершает ход.',chaos:'Каждый ход одна случайная способность бесплатна. Остальные стоят энергию.',salvo:'Число выстрелов в начале хода равно числу твоих уцелевших кораблей.'
};
function summary6(t,o){
 return t==='sea'?({classic:'Потопи весь флот соперника.',custom:'Выбери размер поля, флот и вооружение.'}[o.mode]||help6[o.mode]):help6[o.mode]
}
function guide6(v){
 const n=modal55(modes6[v.type][v.o.mode]),o=v.o;
 n.append(el('b',{},summary6(v.type,o)));
 if(v.type==='sea'){
  n.append(el('p',{},'Корабли не касаются даже углами. Клик ставит или убирает корабль, перетаскивание перемещает. Поворот — R или правая кнопка.'),el('p',{},'Стреляй по полю соперника. × — попадание, точка — вода. '+(o.mode==='salvo'?'После залпа ход переходит сопернику.':'Попал обычным выстрелом — стреляй ещё.')));
  if(o.powers)for(const [label,cost,hint] of Object.values(powers6))n.append(el('small',{},label+' · '+cost+' ⚡ — '+hint))
 }else n.append(el('p',{},'Выбирай буквы на экране или клавиатуре. Можно ввести ответ целиком. Любая ошибка стоит одной жизни.'),el('small',{},(o.lang?'Апострофы открыты сразу.':'Е и Ё считаются одной буквой.')+(o.hints?' Один раз за слово можно открыть букву.':'')));
 if(o.arcade)n.append(el('small',{},'Три правильные буквы подряд возвращают одну потерянную жизнь. При ошибке исключается неверная буква. После последней ошибки останется одна попытка назвать ответ целиком. Реши за первые три действия и получи дополнительное очко комнаты вне соревнований и выживания.'));
 if(o.seconds)n.append(el('small',{},'Время вышло — соперник побеждает.'))
}
function settings6(v){
 const sea=v.type==='sea',n=modal55('Настройки матча'),box=node('form55'),r={...v.o};
 const can=v.p===0&&!v.evening.event&&(!v.began||v.win!==null||dev);
 n.append(box);
 function build(){
  box.replaceChildren();const o=rules6(v.type,r);
  const field=(name,key,list)=>select55(box,name,list,o[key],x=>{r[key]=typeof o[key]==='number'?+x:typeof o[key]==='boolean'?x==='true':x;build()},!can);
  const nums=xs=>xs.map(x=>[x,String(x)]),yn=[[true,'Да'],[false,'Нет']];
  field('Режим','mode',Object.entries(modes6[v.type]));box.append(el('small',{},summary6(v.type,o)));
  if(!sea){
   if(o.mode==='coop')field('Ходы','together',[[false,'По очереди'],[true,'Одновременно']]);else field('Комбо и последний шанс','arcade',yn);box.append(languages134(o.lang,l=>{r.lang=l;build()},!can));
   if(o.mode!=='phrase'){
    field('Категория','cat',[['','Любая'],...Object.keys(shelves6).map(c=>[c,c])]);
    field('Длина','length',[[0,'Любая'],[1,'До 5 букв'],[2,'6–8 букв'],[3,'От 9 букв']])
   }
   if(!['race','run','coop'].includes(o.mode))field('Проверять слова','strict',yn);
   if(o.mode!=='hard')field('Подсказки','hints',yn);
   if(['custom','coop'].includes(o.mode))field('Жизни','lives',nums([3,5,7,10]));
   box.append(el('small',{},bank6(o).length?count65(o):'Нет подходящих слов. Измени длину или категорию.'))
  }else if(o.mode==='custom'){
   field('Сторона поля','n',nums([7,8,10,12,15]));field('Флот','fleet',[[0,'Полный'],[1,'Лёгкий'],[2,'По одному']]);field('Способности','powers',yn)
  }
  if(o.mode==='custom')field(sea?'На выстрел':'На слово','seconds',[[0,'Без таймера'],...[15,30,60,90].map(x=>[x,x+' с'])]);
  if(dev)field('Бот','level',[[0,'Лёгкий'],[1,'Средний'],[2,'Сложный'],[3,'Эксперт']]);
  if(can)box.append(btn(v.began?'Начать заново':'Применить',()=>{
   const apply=()=>send55(v,'settings6',{rules:o});n.close();
   if((v.began||v.ships?.length)&&v.win===null)confirm6('Сменить правила?','Текущая партия начнётся заново.','Начать',apply);else apply()
  },'primary',!sea&&!bank6(o).length));else box.append(el('small',{},'Правила задаёт первый игрок до начала матча.'));
  const key=sea?'water6':'paper6';
  select55(box,'Оформление',(sea?['Ночная бухта','Арктика','Закат','Шторм','Тропики','Без фона']:['Тетрадь','Мел','Минимализм']).map((x,i)=>[i,x]),pref(key)||0,x=>{pref(key,x);render()});
  select55(box,'Эффекты',[[0,'Обычные'],[1,'Минимум']],pref('eco6')||0,x=>{pref('eco6',x);render()})
 }build()
}
function render6(v,changed){
 const sea=v.type==='sea',done=v.win!==null,o=v.o,p=v.p,event=v.evening.event;
 if(ui6.id!==v.roundId){ui6.berths=[];Object.assign(ui6,{id:v.roundId,dir:0,power:'',targets:[],drag:null,word:'',hint:'',answer:'',last:null});d55.popup?.close()}
 d55.visible=true;ui6.letter=null;clearInterval(d55.clock);
 const shell=node('stage55 play6 '+(sea?'navy6':'words6')+(reduced()||pref('eco6')==='1'?' still55':'')+(isDark()?'':' light55'));
 
 shell.dataset.done=String(done);shell.dataset.theme=pref(sea?'water6':'paper6')||'0';
 const mode=modes6[v.type][o.mode];
 const header=node('bar55',p<0&&!owner?btn('← Игры',home552):btn('← Игры',()=>leave6(v,v.began||v.ships?.length)),node('title55',el('b',{},NAMES[v.type]),el('small',{},mode+' · '+(sea?o.n+'×'+o.n:o.lang?'Українська':'Русский'))),action('Правила','help55',()=>guide6(v),'',true),action('Матч','sliders552',()=>settings6(v),'match552'),action('На весь экран','expand55',full55,'',true));
 const card=i=>node('player55 side'+i+((o.mode==='coop'&&o.together&&!done|| (done?v.win:v.turn)===i)?' active55':''),face6(v,i),el('b',{},v.players[v.pl[i]]+(i===p?' (ты)':'')),el('small',{},sea?(i?'02':'01'):o.mode==='coop'?(done?'Вместе':o.together?'Вместе':i===v.turn?'Ходит':'Ждёт'):o.mode==='race'?String(o.lives-v.fails[i])+' ♥':i===v.setter?'Задаёт':'Ищет'));
 shell.append(node('scene6'),header,node('score55',card(0),node('digits55',el('b',{},v.pl.map(s=>v.scores[s]||0).join(' : ')),el('small',{},'комната')),card(1)));
 if(event)shell.append(btn('Ход соревнования',()=>modal55('Соревнование').append(eventCard(v,event)),'event55'));
 if(done)shell.append(node('result6',el('strong',{},o.mode==='coop'?'Итог серии · '+v.solved:v.win==='draw'?'Ничья':p<0?'Победил '+v.players[v.pl[v.win]]:p===v.win?'Победа!':'Поражение'),el('span',{},(v.reason?v.reason+' · ':'')+Math.floor(v.duration/60)+' мин '+v.duration%60+' с')));
 else if(v.remaining){
  const clock=el('b',{className:'clock55'}),end=Date.now()+v.remaining;
  const tick=()=>{const left=Math.max(0,end-Date.now());clock.textContent=Math.ceil(left/1000)+' с';clock.style.setProperty('--left',left/(10*o.seconds)+'%');clock.classList.toggle('urgent552',left<4000)};
  tick();d55.clock=setInterval(tick,200);shell.append(clock)
 }
 if(sea)navy6(v,shell);else words6(v,shell);
 if(done&&!event&&p>=0)shell.append(node('controls55',btn('Реванш',()=>send55(v,'again'),'primary'),p===0?btn('Другие правила',()=>settings6(v)):null,btn('К играм',()=>send55(v,'menu'))));
 if(!done)shell.append(reactBar());
 $app.append(shell);if(sea)requestAnimationFrame(fitSea8);if(changed)window.scrollTo({top:0})
}
function rescue6(){
 const svg=svg55('0 0 180 200','<g stroke="currentColor" fill="none" stroke-width="5" stroke-linecap="round"><path d="M22 182H158M90 75V128L63 172M90 128L117 172M90 99L42 54M90 99L138 54"/><circle cx="90" cy="50" r="24"/><path d="M82 45v1M98 45v1M82 55Q90 65 98 55"/></g><path stroke="#ffbe55" stroke-width="5" d="M30 25l9 10m-22 6 13 4m119-20-9 10m23 6-13 4"/>');
 svg.setAttribute('class','hang-art rescue6');return svg
}
function count65(o){
 const n=bank6(o).length,k=n%100>=11&&n%100<=14?2:n%10===1?0:n%10>=2&&n%10<=4?1:2;
 return n+' '+(o.mode==='phrase'?['фраза','фразы','фраз']:['слово','слова','слов'])[k]+' в подборке'
}
function words6(v,shell){
 if(v.o.strict)request133(v.o.lang);
 const {o,p,mask,used,errors}=v,race=o.mode==='race',coop=o.mode==='coop',auto=coop||race||o.mode==='run',setter=p===v.setter&&!auto,done=v.win!==null;
 if(coop){
  if(ui6.seq!==v.solved){ui6.answer='';ui6.seq=v.solved}
  shell.append(node('controls55',el('b',{},'Серия · '+v.solved),el('b',{},'Рекорд · '+v.best),v.previous?el('small',{},'Угадали · '+v.previous):null))
 }
 const title=o.mode==='phrase'?'фразу':'слово';
 const tag=el('small',{className:'tag6'},(o.cat||modes6.hang[o.mode])+'   /   '+(o.mode==='run'?'Слово '+Math.min(5,v.solved+1)+' из 5':o.lives+' ♥'));
 const input=(key,placeholder,length,type='text')=>el('input',{placeholder,type,value:ui6[key]||'',autocomplete:'off',maxLength:length,ariaLabel:placeholder,oninput:e=>ui6[key]=e.target.value});
 if(!v.has){
  const box=node('sheet6 setup6',tag,el('h2',{},auto?'Готов к игре?':p===v.setter?'Загадай '+title:v.players[v.pl[v.setter]]+' выбирает '+title));
  const sample=node('letters6',...[...'СЛОВО'].map(c=>el('b',{},c)));
  const random=()=>send55(v,'random6');
  if(p===v.setter){
   if(!auto){
    const field=input('word',o.mode==='phrase'?'Фраза из нескольких слов':'Секретное слово',o.mode==='phrase'?60:20,'text'),hint=input('hint','Подсказка сопернику · по желанию',100),msg=el('small',{role:'status'});
    const validate=()=>{const w=clean6(field.value),err=check6(w,o);msg.textContent=!w?(o.strict?'Проверка по словарю включена':'Свободный ввод'):err||(o.strict?'✓ Есть в словаре':'✓ Можно загадывать');msg.className=w&&err?'bad6':'';return !err};
    field.oninput=()=>{ui6.word=field.value;validate()};validate();
    field.spellcheck=false;field.className='secret7';field.name='puzzle-entry';let hidden=true;const eye=btn('Показать',()=>{hidden=!hidden;field.className=hidden?'secret7':'';eye.textContent=hidden?'Показать':'Скрыть'});eye.type='button';
    const submit=()=>{if(validate())send55(v,'word',{w:field.value,h:hint.value})};
    field.onkeydown=e=>{if(e.key==='Enter')submit()};
    box.append(node('field6',field,eye),node('row',btn(o.strict?'✓ По словарю':'Свободный ввод',()=>send55(v,'free7'),'mode7'),msg));if(!o.cat&&o.strict&&o.mode!=='phrase')box.append(count133(o.lang));
    if(o.hints)box.append(hint);
    box.append(node('controls55',btn('Загадать',submit,'primary'),btn('Из словаря',random)))
   }else box.append(el('p',{},summary6('hang',o)),btn('Начать',random,'primary'))
  }else box.append(el('p',{},dev&&!autoBot?'Нажми «Ход бота» или включи автоход.':'Скоро откроется поле с буквами…'));
  if(p===v.setter&&!auto&&v.botIds9?.includes(v.pl[1-p]))box.append(btn('Угадывать самому',()=>send55(v,'swap6')));
  if(p===0)box.append(btn('Режим и словарь',()=>settings6(v)));
  shell.append(node('desk6',node('sketch6',sample,el('small',{},o.lang?'Українська':'Русский'),el('strong',{},count65(o))),box));return
 }
 const opened=v.opened.filter((ok,i)=>ok&&(v.latin?latin7:abc6(o.lang)).includes(mask[i])).length;
 const letters=node('letters6');for(const word of mask.split(' ')){
  const group=node('group6');for(const c of word){
   
   group.append(el('b',{className:c==='_'?'blank6':used.includes(c)?'good6':'secret6'},c==='_'?'·':c))
  }letters.append(group)
 }
 const playing=!done&&!setter&&p>=0&&(coop?o.together||p===v.turn:race||p!==v.setter);
 const panel=node('sheet6',tag,el('h2',{},coop?(done?'Загаданное слово':o.together?'Угадывайте вместе':playing?'Твой ход':'Ходит '+v.players[v.pl[v.turn]]):done?(v.solved>=(o.mode==='run'?5:1)?'Ответ найден':'Загаданное '+title):setter||!race&&p===v.setter?'Соперник угадывает':p<0?'Идёт партия':'Открой '+title),letters,
 node('life6',...Array.from({length:o.lives},(_,i)=>el('i',{className:i<errors?'spent6':''}))),
 el('small',{},'Открыто букв · '+opened+'   /   Ошибки · '+errors+' из '+o.lives));
 if(v.o.arcade&&done&&v.risk===v.win&&v.win!==null&&!v.evening.event)panel.append(el('strong',{},'Слово с ходу · +1 очко'));
 if(v.streak>1&&done)panel.append(el('b',{},'Серия побед · '+v.streak));
 if(v.category&&!o.cat)panel.append(el('small',{},'Тема · '+v.category));
 if(!done&&o.arcade)panel.append(el('b',{className:'tag6'},v.lastChance?'Последний шанс · назови ответ целиком':v.reward?'Серия ×'+v.combo+' · жизнь восстановлена':'Серия ×'+v.combo+' · каждые 3 верные буквы возвращают жизнь'));
 if(!done&&errors>=o.lives-1)shell.classList.add('danger65');
 if(!done&&errors>(ui6.prevErrors||0))letters.classList.add('shake65');
 ui6.prevErrors=errors;
 
 if(v.hint)panel.append(el('p',{},'Подсказка — '+v.hint));
 shell.append(node('desk6',node('sketch6',done&&!coop&&v.solved>=(o.mode==='run'?5:1)?rescue6():hangArt(Math.round(7*errors/o.lives)),el('b',{},(o.lives-errors)+' ♥')),panel));
 if(done){shell.append(el('small',{className:'report6'},'Верные буквы · '+(v.correct.join(' ')||'—')+'   /   Промахи · '+(used.filter(c=>!v.correct.includes(c)&&c!=='*').join(' ')||'—')));return}
 if(setter&&o.hints){const hint=input('hint','Подсказка',100);hint.dataset.answer='hint';hint.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)send55(v,'hint',{h:hint.value})};shell.append(node('field6',hint,btn('Подсказать',()=>send55(v,'hint',{h:hint.value}))))}
 if(playing){
  const field=input('answer',v.lastChance?'Последняя попытка':'Ответ целиком',60),solve=()=>{const w=field.value.trim();if(w){ui6.answer='';send55(v,'solve',{w,seq:v.solved})}};
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)solve();if(e.key==='Escape'){e.stopPropagation();field.blur()}};
  field.dataset.answer='true';
  shell.append(node('field6',field,btn('Угадать',solve,'primary'),!v.lastChance&&o.hints&&!used.includes('*')?btn('+ Буква',()=>send55(v,'clue6',{seq:v.solved})):null));
  if(!v.lastChance)ui6.letter=l=>{if((v.latin?latin7:abc6(o.lang)).includes(l)&&!used.includes(l)&&!v.excluded.includes(l))send55(v,'letter',{l,seq:v.solved})}
 }
 const keys=node('keys6');
 for(const row of (v.latin?['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']:o.lang?['ЙЦУКЕНГШЩЗХЇҐ','ФІВАПРОЛДЖЄ','ЯЧСМИТЬБЮ']:['ЙЦУКЕНГШЩЗХЪ','ФЫВАПРОЛДЖЭ','ЯЧСМИТЬБЮ']))keys.append(node('keyrow6',...[...row].map(c=>btn(c,()=>ui6.letter?.(c),used.includes(c)?v.correct.includes(c)?'yes6':'no6':v.excluded.includes(c)?'out65':'',!playing||used.includes(c)||v.excluded.includes(c)))));
 if(!v.lastChance)shell.append(keys);if(playing&&!v.lastChance)shell.append(el('small',{},'Нажимай буквы на клавиатуре · Esc в поле ответа возвращает к буквам'))
}
function letter131(e,v){
 if(e.isComposing||e.target?.isContentEditable||e.key.length!==1)return '';
 if(v.latin||/^[А-Яа-яЁёІіЇїЄєҐґ]$/.test(e.key))return clean6(e.key);
 const index="QWERTYUIOP[]ASDFGHJKL;'ZXCVBNM,.".indexOf(e.key.toUpperCase());
 if(index<0)return v.o.lang&&e.code==='Backslash'?'Ґ':'';
 return (v.o.lang?'ЙЦУКЕНГШЩЗХЇФІВАПРОЛДЖЄЯЧСМИТЬБЮ':'ЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮ')[index]
}
addEventListener('keydown',e=>{
 if(view?.setup9||document.querySelector('dialog[open]'))return;
 if(catalog552||page!=='Игры'||!d55.visible||d55.popup||e.ctrlKey||e.altKey||e.metaKey||e.repeat||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(view?.type==='hang'&&ui6.letter){
  const c=letter131(e,view);
  if(c){e.preventDefault();ui6.letter(c)}
 }
 if(view?.type==='sea'&&ui6.power==='fish'&&e.code===(pref('rotate9')||'KeyR')){ui6.dir=(ui6.dir+1)%4;render();return}
 if(view?.type==='sea'&&e.code===(pref('rotate9')||'KeyR')&&!view.ready[view.p]){horizontal=!horizontal;render()}
});
function vessel6(s){
 const w=100*s.length,h=s.length===1||s[1]===s[0]+1;
 const svg=svg55('0 0 '+w+' 100','<g stroke="#193652" stroke-width="4"><path fill="#82b3ce" d="M10 20H'+(w-40)+'L'+(w-5)+' 50L'+(w-40)+' 80H10Z"/>'+s.map((_,j)=>'<g transform="translate('+(100*j+43)+' 50)"><rect x="-25" y="-20" rx="7" width="50" height="40" fill="#e1eef3"/><circle r="12" fill="#416385"/><path d="M0 0h32" stroke-width="7"/></g>').join('')+'</g>');
 svg.style.width=s.length*100+'%';if(!h)svg.style.transform='rotate(90deg) translateY(-100%)';return svg
}
function navy6(v,shell){
 const {o,p,ready,shot,ships}=v,n=o.n,done=v.win!==null,setup=!ready.every(Boolean)&&!done,edit=setup&&p>=0&&!ready[p],turn=!setup&&!done&&p===v.turn&&p>=0;
 const left=l=>o.ships.filter(x=>x===l).length-ships.filter(s=>s.length===l).length;
 if(!left(shipLen))shipLen=o.ships.find(left)||o.ships[0];
 const rotate=()=>{horizontal=!horizontal;render()};
 const fresh=shot&&ui6.last!==shot.id;
 if(fresh){ui6.last=shot.id;navalSound8(shot,v.casting)}
 const power=turn&&!v.jam16?ui6.power:'',grid=node('maps6'+(setup?' port6':''));
 if(!setup){
  const last=v.event16||(!shot?'':(shot.power?powers6[shot.power][0]:coord6(n,shot.i))+' · '+(shot.sank?'Потоплен':shot.hit?'Попадание':shot.blocked.length?'Щит':shot.cells.length?'Мимо':'Активировано'));
  shell.append(node('wake6',el('b',{},v.casting?'Активация…':done?'Итоги боя':(turn?'Твой ход':'Ходит '+v.players[v.pl[v.turn]])+(o.mode==='salvo'?' · '+v.allow:'')),el('small',{},v.casting?powers6[shot.power][0]:last)));
  if(o.powers&&p>=0&&!done){
   const tools=node('tools6',node('energy65',el('strong',{},v.unlimited?'∞ ⚡':v.energy+' ⚡'),el('progress',{max:10,value:v.energy})));
   const icons={radar:'◎',plane:'✈',bomb:'✥',triple:'⁝',fish:'➤',guard:'⬡',nuke:'☢'};
   for(const [k,[label,,tip]] of Object.entries(powers6)){
    const cost=price6(v,k),b=btn(icons[k]+' '+label+' · '+cost,()=>{ui6.power=power===k?'':k;ui6.targets=[];render()},power===k?'primary':'',!turn||v.jam16||cost>v.energy||k==='nuke'&&v.nuked);
    b.title=tip+(cost>v.energy?' · нужно ещё '+(cost-v.energy)+' ⚡':'');tools.append(b)
   }
   if(o.extras16){
    const lock=!turn||v.jam16||v.energy<4;
    const cast=k=>{ui6.power='';ui6.targets=[];send55(v,k)};
    tools.append(btn('ЭМИ · 4',()=>cast('emp16'),'',lock||v.emp16),btn('Ремонт · 4',()=>cast('fix16'),'',lock||v.fix16||damaged16(ships,v.incoming)==null));
    shell.append(el('small',{},'Раз за бой вместо выстрела · ЭМИ блокирует способности до первого выстрела. Ремонт спасает одну палубу непотопленного корабля.'))
   }
   if(power==='fish')tools.append(node('controls55',...['→','↓','←','↑'].map((arrow,d)=>{
    const b=btn(arrow,()=>{ui6.dir=d;render()},ui6.dir===d?'primary':'');
    b.title=['Слева направо','Сверху вниз','Справа налево','Снизу вверх'][d];b.setAttribute('aria-label',b.title);return b
   })));
   shell.append(tools,el('small',{},power?powers6[power][2]+(power==='triple'?' · '+ui6.targets.length+' выбрано':''):'Выбери способность или стреляй по одной клетке'))
  }
 }
 function map(k){
  const scan=k&&!done&&v.scan,zone=scan?.power==='radar'?area6(n,scan.i):[];
  const sea=node('sea6'),tiles=[],fleet=k?v.enemy:ships,board=v.publicBoards[k],can=turn&&(k?power!=='guard':power==='guard');
  sea.style.setProperty('--n',n);
  const mark=c=>sea.append(el('small',{},c));mark('');
  for(let x=0;x<n;x++)mark(coord6(n,x)[0]);
  const clear=()=>tiles.forEach(b=>b.classList.remove('aim6','invalid6'));
  sea.onpointerleave=clear;sea.oncontextmenu=e=>{if(edit){e.preventDefault();rotate()}};
  for(let i=0;i<n*n;i++){
   if(i%n===0)mark(String(i/n+1));
   const ship=fleet.find(s=>s.includes(i)),state=board[i],len=()=>ui6.drag?.len||shipLen;
   const place=()=>send55(v,'place',{i,len:len(),h:horizontal,from:ui6.drag?.from});
   function fire(){
    if(edit)return ship?send55(v,'remove',{i}):place();
    if(!can||state&&(!power||power==='triple'))return;
    if(power==='triple'){
     ui6.targets=ui6.targets.includes(i)?ui6.targets.filter(c=>c!==i):[...ui6.targets,i];
     if(ui6.targets.length<Math.min(3,n*n-v.shots.length))return render()
    }
    const cells=ui6.targets;ui6.targets=[];ui6.power='';send55(v,'move',{i,power,cells,dir:ui6.dir})
   }
   const b=btn('',fire,'tile6'+(state==='×'?' hit6':state?' miss6':'')+(!k&&v.shield.includes(i)||k&&ui6.targets.includes(i)?' selected6':''),!can&&!edit);
   b.setAttribute('aria-label',coord6(n,i)+' '+(state==='×'?'попадание':state?'вода':ship?'корабль':''));
   if(ship?.[0]===i){
    const hull=sail7(ship,edit,ships.indexOf(ship));b.append(hull);
    if(hull.dataset?.entering)b.append(wake8(node('foam7'),ship))
   }
   if(state)b.append(el('b',{},state));
   const preview=()=>{
    clear();let cells=[i];
    if(edit)cells=place6(o,ships.filter(s=>!s.includes(ui6.drag?.from)),i,len(),horizontal);
    if(can&&power==='fish')cells=ray131(n,i,ui6.dir);
    if(can&&power==='plane')cells=line6(n,i-i%n,n,true);
    if(can&&power==='nuke')cells=blast131(n,i);
    if(can&&['radar','bomb','guard'].includes(power))cells=area6(n,i,power==='bomb');
    if(!cells)b.classList.add('invalid6');else for(const c of cells)tiles[c].classList.add('aim6')
   };
   if(edit||can)b.onpointerenter=preview;
   if(edit){
    if(ship){b.draggable=true;b.ondragstart=e=>{ui6.drag={from:i,len:ship.length};e.dataTransfer.setData('text',String(i))};b.ondragend=()=>{clear();ui6.drag=null}}
    b.ondragover=e=>{e.preventDefault();preview()};b.ondrop=e=>{e.preventDefault();if(ui6.drag)place();ui6.drag=null}
   }
   if(zone.includes(i)||scan?.target===i){
    b.classList.add('scanned65');
    if(scan.target===i||scan.i===i&&zone.length)b.append(el('span',{className:'pin65'},scan.target===i?'◎':String(scan.count)));
    if(fresh&&scan.turn===shot.id&&zone.length)b.append(node('sweep65'))
   }
   if(k&&ui6.targets.includes(i))b.append(el('span',{className:'pin65'},String(1+ui6.targets.indexOf(i))));
   if(!k&&v.shield.includes(i))b.classList.add('shield65');
   if(state==='×'&&!(k?v.sunk.includes(i):ship?.every(c=>board[c]==='×')))b.classList.add('smoke65');
   if(!v.casting&&fresh&&k===Number((shot.p===Math.max(p,0))!==(shot.power==='guard'))){
    if(shot.power==='radar'&&shot.i===i)b.append(node('radarArm65'));
    if(shot.cells.includes(i)||shot.i===i){
     const wave=node('wave6 '+(shot.power||'')+(shot.sank?' sink6':''));
     if(shot.power==='fish'||shot.power==='bomb')wave.style.animationDelay=(Math.max(0,shot.cells.indexOf(i))*(shot.power==='fish'?45:95))+'ms';
     b.append(wave)
    }
    if(shot.blocked.includes(i))b.append(node('shieldFlash65'));
    if(i===shot.i&&shot.power==='plane')b.append(el('i',{className:'jet6'},'✈'))
   }
   tiles.push(b);sea.append(b)
  }
  if(edit&&!k&&!reduced()&&pref('eco6')!=='1'&&ui6.berths?.length>ships.length){
   for(const code of ui6.berths.filter(key=>!ships.some(s=>s.join()===key))){
    const old=code.split(',').map(Number),hull=wake8(vessel6(old),old);hull.classList.add('depart7');tiles[old[0]]?.append(hull)
   }
  }
  effects7(sea,tiles,k,v,zone,fresh);
  const label=p<0?v.players[v.pl[k]]:k?'Поле соперника':'Твой флот';
  const box=node('chart6',node('wake6',el('b',{},label),el('small',{},setup?ships.length+' / '+o.ships.length:'На плаву · '+(o.ships.length-v.lost[k].length))),sea);
  if(scan&&!done){
   const status=scan.power==='radar'?'Радар · '+coord6(n,scan.i)+' · '+(scan.count?'целых палуб: '+scan.count:'чисто'):v.intel;
   box.append(el('strong',{className:'read65',role:'status'},status+' · ход '+scan.turn))
  }
  if(!setup)box.append(dock8(v,k,fresh));
  if(done){
   const shots=v.stats[k?Math.max(0,p):1-Math.max(0,p)],hits=board.filter(x=>x==='×').length;
   box.append(el('small',{},'По этому полю · '+shots+' выстр. · '+hits+' попад. · '+Math.round(hits*100/(shots||1))+'%'))
  }return box
 }
 grid.append(map(0));ui6.berths=edit?ships.map(s=>s.join()):[];
 if(setup){
  const panel=node('sheet6',el('small',{className:'tag6'},'Подготовка'),el('h2',{},edit?'Расставь флот':'Ждём игроков'));
  if(edit){
   const rack=node('rack6');
   for(const l of new Set(o.ships))rack.append(btn('▬'.repeat(l)+'  × '+left(l),()=>{shipLen=l;render()},l===shipLen&&left(l)?'primary':'',!left(l)));
   panel.append(rack,btn(horizontal?'↔ Горизонтально · R':'↕ Вертикально · R',rotate),el('small',{},'Клик убирает корабль. Перетащи его, чтобы переместить.'),node('controls55',btn('Случайно',()=>send55(v,'shuffle')),btn('Очистить',()=>send55(v,'clear'))),btn('Готов',()=>send55(v,'ready'),'primary',ships.length!==o.ships.length))
  }else panel.append(el('p',{},dev&&!autoBot?'Нажми «Ход бота».':'Бой начнётся, когда оба флота будут готовы.'));
  grid.append(panel)
 }else grid.append(map(1));
 shell.append(grid);
 if(v.hits16)shell.append(node('tags16',...v.stats.map((a,j)=>el('span',{},v.players[v.pl[j]]+' · точность '+(a?Math.round(100*v.hits16[j]/a)+'%':'—')+' · '+v.hits16[j]+'/'+a))));
 if(done&&v.timeline16?.length)shell.append(replay16(v));
 if(!done&&v.log65?.length)shell.append(el('details',{className:'log65'},el('summary',{},'Последние действия'),...v.log65.map(a=>el('div',{},a.turn+' · '+v.players[v.pl[a.p]]+' · '+(a.power?powers6[a.power][0]:'Выстрел')+' '+(a.i<0?'':coord6(n,a.i))+(a.sank?' · потоплен':a.hits?' · попаданий '+a.hits:a.blocked?' · заблокировано':'')))))
}
