'use strict';
function winterDates(date=new Date()){
 return date.getMonth()===11&&date.getDate()>=15||date.getMonth()===0&&date.getDate()<=15
}
function render() {

  document.documentElement.classList.toggle('playCursor',pref('cursor4')==='on');
  const route=page+'-'+(view?.type||'home')+'-'+ready;
  const freshRoute=route!==lastRoute;lastRoute=route;
  const focused = document.activeElement;
  clearInterval(timer);
  $app.replaceChildren();
  const add = (...n) => $app.append(...n);
  const winter=winterDates();
  const festive=pref('winter')==='on'||(winter&&pref('winter')!=='off');
  weather(festive);
  if(view?.type && $app.dataset.screen!==view.type)page='Игры';
  document.documentElement.classList.toggle('winter-on',festive);
  add(node('top',brand4(),navigation(),garland(),node('row',
    action('Настройки','gear',()=>go('Настройки'),page==='Настройки'?'on':'',true),
    action(festive?'Выключить зимнее оформление':'Включить зимнее оформление','snow',()=>{pref('winter',festive?'off':'on');render()},festive?'on':'',true),
    action(sound?'Выключить звук':'Включить звук',sound?'sound':'mute',()=>{sound=!sound;pref('sound',sound?'on':'off');render()},'',true),
    action(isDark()?'Светлая тема':'Тёмная тема',isDark()?'sun':'moon',switchTheme,'',true))));
  if(view&&ready){changes(view);record(view);if(socialClient)queueMicrotask(publishSeat)}
  if(page!=='Игры'){
   $app.className=freshRoute?'enter4':'';
   $app.dataset.game='home';
   return add(page==='Карточка'?personCard():page==='Профиль'?profilePage():page==='Друзья'?friendsPage():settingsPage())
  }
  if (!ready || !view) return add(connectionPanel());
  clearTimeout(loadLimit);
  if(dev) add(el('details',{className:'game-panel dev',open:devOpen,ontoggle:e=>{if(e.target.isConnected)devOpen=e.target.open}},el('summary',{},'Панель тестирования'),el('h2',{textContent:'Developer Mode · локальный тест'}),el('div',{className:'row'},btn('+ Бот',()=>{if(G)return;const i=[1,2,3,4,5,6,7].find(i=>!players[i]);if(i){bots.add(i);players[i]='Test Bot '+i;avatars[i]='🤖';sync();}}),btn(autoBot?'Автоход: вкл':'Автоход: выкл',()=>{autoBot=!autoBot;sync();}),btn('Ход бота',botStep),btn('Сброс матча',()=>{evening.event=null;G=null;sync();}),btn('Удалить ботов',()=>{evening.event=null;G=null;for(const i of bots){delete players[i];delete scores[i];delete avatars[i];delete flags[i];delete spectators[i];delete profiles[i];}bots.clear();sync();}))));
  const v = view, name = s => v.players[s] ? (v.avatars[s] ? v.avatars[s] + ' ' : '') + v.players[s] : 'вышедший игрок', count = Object.keys(v.players).filter(s=>!v.spectators?.[s]).length;
  const score = () => add(el('div',{className:'game-score'},...Object.keys(v.players).map(s=>el('div',{},el('span',{className:'scoreName4'},avatar4(v.avatars[s]),v.players[s]),el('strong',{textContent:String(v.scores[s]||0)})))));

  sounds(v);
  if (!v.type || v.type !== $app.dataset.screen) seen = new Set();
  const changed = $app.dataset.screen !== String(v.type); $app.dataset.screen = v.type; $app.dataset.game=v.type||'home';
  $app.className = changed ? 'screen' : freshRoute?'enter4':'';
  if (!v.type) {
    lobby(v,count,focused);
    return;
  }
  const event=v.evening?.event;
  add(gameHeader5(v));
  if(event)add(eventCard(v,event));

  add(reactBar());
  if(isWatching(v)&&!['ttt','four','hang','memory'].includes(v.type)){add(watchScreen(v));return score()}
  if (['alias','croc'].includes(v.type)) add(el('div',{className:'game-panel'},el('strong',{textContent:'Категории слов'}),el('div',{className:'row'},...Object.keys(THEMES).map(t=>btn(t,()=>send({k:'topic',t}),v.topics.includes(t)?'primary':'',v.lead!==me || (v.type==='alias' && v.left>0))))));
  if (v.type === 'alias') {
    const lead = v.lead === me;
    if (v.left > 0) {
      const end = Date.now() + v.left, clock = el('p');
      const tick = () => clock.textContent = 'Осталось ' + Math.max(0, Math.ceil((end - Date.now()) / 1000)) + ' с · объясняет ' + name(v.lead);
      tick(); timer = setInterval(tick, 250); add(clock);
      if (lead) {
        add(el('div', {className: 'word', textContent: v.word, style: 'letter-spacing:normal'}), el('p', {textContent: 'Кто угадал?'}),
          el('div', {className: 'row'}, ...Object.keys(v.players).map(Number).filter(s => s !== me&&!v.spectators?.[s]).map(s => btn(name(s), () => send({k: 'got', s}), 'primary')),
            btn('Пропустить (−1)', () => send({k: 'skip'}))));
      } else add(el('p', {textContent: 'Угадывай вслух!'}));
    } else {
      add(el('p', {textContent: 'Объясняет ' + name(v.lead) + '. Общайтесь голосом (Discord, звонок).'}),
        el('div', {className: 'row'}, lead ? node('opts5',...[30,60,90].map(seconds=>btn('Старт · '+seconds+' с',()=>send({k:'go',seconds}),seconds===60?'primary':''))) : btn('Объяснять буду я', () => send({k: 'take'}))));
    }
    return score();
  }
  if (v.type === 'croc') {
    const lead = v.lead === me;
    add(el('p', {textContent: lead ? 'Нарисуй: ' + v.word : 'Рисует ' + name(v.lead) + '. Угадывай!'}), canvas);
    canvas.getContext('2d').clearRect(0, 0, 640, 480);
    v.lines.forEach(stroke);
    if (lead) add(el('div', {className: 'row'}, btn('Отменить штрих',()=>{flush();send({k:'undo'})}),btn('Очистить', () => {flush();send({k: 'clear'})}), btn('Другое слово', () => {flush();send({k:'newword'})})));
    else {
      add(el('form', {className: 'row', onsubmit: e => {
        e.preventDefault();
        const w = guessInput.value.trim(); guessInput.value = '';
        if (w) send({k: 'guess', w});
      }}, guessInput, el('button', {textContent: 'Ответить', className: 'primary'})));
      if (focused === guessInput) guessInput.focus();
    }
    if (v.last) add(el('p', {textContent: v.last}));
    return score();
  }
  if (v.type === 'spy') {
    if (!v.playing) return add(el('p', {textContent: 'Ты зашёл посреди партии. Подожди следующую.'}));
    if (v.win !== null) {
      add(el('h2', {textContent: v.win === 'spy' ? 'Победил шпион' : 'Победили мирные'}),
        el('p', {textContent: 'Шпион: ' + name(v.spy) + '. Локация: ' + v.place}),
        el('div', {className: 'row'}, btn('Сыграть ещё', () => send({k: 'again'}), 'primary')));
      return;
    }
    if(v.revotes)add(node('current5','Голоса разделились · голосуем заново · круг '+(v.revotes+1)));
    add(el('section',{className:'role-card '+(v.isSpy?'spy-role':'town-role')},el('h2',{textContent:v.isSpy?'🕵️ Ты — шпион':'📍 '+v.place}),el('p',{textContent:v.isSpy?'Вычисли локацию и не выдай себя.':'Ты мирный игрок. Найдите шпиона.'})),
      el('p', {className: 'mut', textContent: 'Задавайте друг другу вопросы голосом, потом голосуйте. Проголосовало: ' + v.voted}),
      el('div', {className: 'row'}, ...v.in.filter(s => s !== me && v.players[s]).map(s => btn(name(s), () => send({k: 'vote', s}), v.myVote === s ? 'primary' : ''))));
    if (v.isSpy) add(el('p', {textContent: 'Или назови локацию (одна попытка):'}), el('div', {className: 'row'}, ...PLACES.map(w => btn(w, () => send({k: 'guess', w})))));
    return;
  }

  const mine = v.p >= 0 && v.turn === v.p && v.win === null;
  const who = i => name(v.pl[i]);
  let status = v.win === 'draw' ? 'Ничья' : v.win !== null ? (v.win === v.p ? 'Ты победил!' : 'Победил ' + who(v.win))
    : mine ? 'Твой ход' : 'Ходит ' + who(v.turn);
  if (v.p < 0) add(el('p', {className: 'mut', textContent: 'Ты зритель: играют ' + who(0) + ' и ' + who(1)}));

  if(EXTRA.includes(v.type)){
    add(el('p',{className:'status',textContent:v.type==='rps'||v.type==='precision'?(v.win===null?(v.type==='precision'?(v.done[v.p]?'Ждём соперника':'Поймай момент'):v.chosen?'Выбор сделан':'Выбери жест'):status):status}));
    if(v.type==='rps'){add(node('opts5',...[3,5].map(goal=>btn('До '+goal+' побед',()=>send({k:'goal',goal}),v.goal===goal?'on5':'',v.p!==0||v.locked||v.round>1))));const gestures=['✊ Камень','✋ Бумага','✌️ Ножницы'];add(el('section',{className:'arena'},el('h2',{textContent:'Раунд '+v.round+' · '+v.points.join(' : ')}),el('div',{className:'choice-grid'},...gestures.map((x,i)=>btn(x,()=>send({k:'choose',i}),'',v.p<0||v.chosen||v.win!==null))),el('p',{className:v.last?'rps-reveal':'',textContent:v.chosen?'Ждём соперника':v.last?gestures[v.last.choices[0]]+' — '+gestures[v.last.choices[1]]:'До '+v.goal+' побед'})));}
    if(v.type==='memory')add(el('section',{className:'arena'},el('h2',{textContent:'Пары · '+v.points.join(' : ')}),el('div',{className:'row'},...[4,6,8,10].map(size=>btn(size+' × '+size,()=>send({k:'memorySize',size}),v.cards.length===size*size?'primary':'',v.p!==0||v.moves>0||v.matched.length>0||v.open.length>0))),el('div',{className:'memory-grid',style:'--cols:'+Math.sqrt(v.cards.length)+';grid-template-columns:repeat('+Math.sqrt(v.cards.length)+',minmax(0,1fr))'},...v.cards.map((c,i)=>btn(c||'✦',()=>send({k:'flip',i}),v.matched.includes(i)?'matched':c?'flipped':'',!mine||v.pending||!!c)))));
    if(v.type==='precision'){const clock=el('div',{className:'precision-clock',textContent:v.done[v.p]?(v.results[v.p]/1000).toFixed(3):'0.000'});if(precisionKey!==v.roundKey){precisionKey=v.roundKey;precisionStart=null;}const tick=()=>clock.textContent=((performance.now()-precisionStart)/1000).toFixed(3);const key=btn(precisionStart===null?'Старт':'Стоп',()=>{if(precisionStart===null){precisionStart=performance.now();key.textContent='Стоп';timer=setInterval(tick,16);}else{const ms=performance.now()-precisionStart;precisionStart=null;clearInterval(timer);send({k:'stop',ms:Math.min(ms,60000)});}},'primary',v.p<0||v.done[v.p]||v.win!==null);if(precisionStart!==null&&!v.done[v.p]){tick();timer=setInterval(tick,16);}add(el('section',{className:'arena'},el('h2',{textContent:'Цель: '+(v.target/1000).toFixed(3)+' с'}),clock,key,el('p',{textContent:v.done[v.p]?'Твой результат: '+(v.results[v.p]/1000).toFixed(3)+' с':'Нажми стоп как можно ближе к цели.'}),el('p',{textContent:v.win!==null?v.results.map((x,i)=>who(i)+': ошибка '+Math.abs(x-v.target)+' мс').join(' · '):''})));}
    if(v.type==='identity'){const q=v.questions.at(-1);const field=el('input',{placeholder:'Твой вопрос или имя персонажа',maxLength:120,onkeydown:e=>{if(e.key==='Enter'&&mine&&q?.answer!==null&&field.value.trim())send({k:'ask',text:field.value})}});add(el('section',{className:'arena'},el('h2',{textContent:'🎭 Персонаж соперника: '+v.other}),el('p',{textContent:'Задавай вопросы о СВОЁМ скрытом персонаже. Соперник отвечает. Когда знаешь имя — нажми «Угадать».'}),el('p',{textContent:q?.answer===null?(q.p===v.p?'Ожидаем ответ соперника':'Ответь на вопрос соперника'):mine?'Твоя очередь задавать вопрос':'Очередь соперника'}),el('p',{textContent:v.own?'Твой персонаж: '+v.own:'Твой персонаж скрыт'}),...v.questions.map(x=>el('p',{textContent:who(x.p)+': '+x.text+' — '+(x.answer||'…')})),q&&q.answer===null&&q.p!==v.p&&v.p>=0?el('div',{className:'row'},...['Да','Нет','Не знаю'].map(x=>btn(x,()=>send({k:'answer',text:x})))):el('div',{className:'row'},field,btn('Спросить',()=>send({k:'ask',text:field.value}),'',!mine||q?.answer===null),btn('Угадать',()=>send({k:'guess',w:field.value}),'primary',!mine||q?.answer===null))));}
    score();if(!event&&v.win!==null&&v.p>=0)add(btn('Реванш',()=>send({k:'again'}),'primary'));return;
  }
  if (v.type === 'ttt') {
    add(el('p', {className: 'status', textContent: status + (v.p < 0 ? '' : ' · ты играешь ' + (v.p ? '«○»' : '«×»'))}));
    add(el('div', {className: 'grid ttt', style: 'grid-template-columns:repeat(3,1fr);max-width:320px'},
      ...v.b.map((c,i)=>{const b=btn('',()=>send({k:'move',i}),'cell'+(v.lastCell===i?' last5':'')+fresh('t'+i,c!==null)+(v.winning?.includes(i)?' winner':''),!mine||c!==null);if(c!==null)b.append(mark(c));return b;})));
  }
  if (v.type === 'four') {
    add(el('p', {className: 'status', textContent: status + (v.p < 0 ? '' : ' · твой цвет ' + (v.p ? 'красный' : 'синий'))}));
    add(el('div', {className: 'grid four-board', style: 'grid-template-columns:repeat(7,1fr)'},
      ...v.b.map((c,i)=>{const b=btn('',()=>send({k:'move',i:i%7,row:Math.floor(i/7)}),'cell disc'+(v.winning?.includes(i)?' winner':''),!mine||v.b[i%7]!==null);b.title='Столбец '+(i%7+1);if(c!==null){const f=fresh('f'+i,true);b.append(el('span',{className:'chip p'+c+(f&&v.drop?.i===i?' fall':''),style:'--drop:'+Math.max(0,Math.floor(i/7)-(v.drop?.from??0))}));}return b;})));
  }
  if (v.type === 'sea') {
    const playing = v.ready[0] && v.ready[1];
    if (!playing) {
      status = v.p < 0 ? 'Игроки расставляют корабли' : v.ready[v.p] ? 'Ждём соперника…' : 'Расставь флот';
      add(el('p', {className: 'status', textContent: status}));
      if (v.p >= 0 && !v.ready[v.p]) {
        const left = n => LENS.filter(x => x === n).length - v.lens.filter(x => x === n).length;
        if (!left(shipLen)) shipLen = LENS.find(left) || 4;
        add(el('p', {className: 'mut', textContent: 'Выбери корабль и нажми на клетку. Нажатие на стоящий корабль убирает его.'}),
          el('div', {className: 'row'}, ...[4,3,2,1].map(n => btn('■'.repeat(n) + ' ×' + left(n), () => { shipLen = n; render(); }, shipLen === n ? 'primary' : '', !left(n))),
            btn(horizontal ? '↔ Горизонтально' : '↕ Вертикально', () => { horizontal = !horizontal; render(); })),
          el('div', {className: 'row'}, btn('Случайно', () => send({k: 'shuffle'})), btn('Очистить', () => send({k: 'clear'})),
            btn('Готов', () => send({k: 'ready'}), 'primary', v.lens.length < 10)));
      }
    } else add(el('p', {className: 'status', textContent: status}));
    
    const board = (title, cell) => el('div', {}, el('div', {className: 'mut', textContent: title}),el('div',{className:'sea-axis'},...[...'АБВГДЕЖЗИК'].map(c=>el('span',{textContent:c}))),
      el('div', {className: 'grid sea'}, ...Array.from({length: 100}, (_, i) => cell(i))));
    const own = board('Твой флот', i => {
      const ship = v.mine.includes(i), shot = v.incoming.includes(i);
      const placing = v.p >= 0 && !v.ready[v.p];
      return btn(shot && !ship ? '•' : ship && shot ? '×' : '', () => send(ship ? {k: 'remove', i} : {k: 'place', i, len: shipLen, h: horizontal}),
        'cell' + (ship ? shot ? ' hit' : ' ship' : ''), !placing);
    });
    const foe = board('Поле соперника', i => {
      const shot = v.shots.includes(i), hit = v.hits.includes(i);
      return btn(hit ? '×' : shot ? '•' : '', () => send({k: 'move', i}), 'cell' + (v.sunk?.includes(i)?' sunk':hit?' hit':shot?' miss':'') + fresh('s' + i, shot), !playing || !mine || shot);
    });
    const fleetPanel=(title,lost=[])=>el('aside',{className:'fleet-panel'},el('strong',{textContent:title}),...[4,3,2,1].map(n=>el('p',{textContent:'■'.repeat(n)+' · '+(LENS.filter(x=>x===n).length-lost.filter(x=>x===n).length)+' осталось / '+lost.filter(x=>x===n).length+' потоплено'})));if(v.p>=0)add(el('div',{className:'battle-layout'},...(playing?[fleetPanel('Твой флот',v.ownSunkLens),own,foe,fleetPanel('Флот соперника',v.foeSunkLens)]:[own])));
  }
  if (v.type === 'hang') {
    const setter = v.setter === v.p;
    if (!v.has) {
      if (!setter) add(el('p', {textContent: who(v.setter) + ' загадывает слово…'}));
      else {
        const input=hangWord, hint=hangHint, error=el('p',{className:'mut',role:'alert'});
        const submit=()=>{const w=normalizeWord(input.value);if(!/^[А-Я]{3,20}$/.test(w)){error.textContent='Введите 3–20 русских букв без пробелов и цифр.';return;}send({k:'word',w,h:hint.value});};
        const eye=btn(input.type==='password'?'Показать':'Скрыть',()=>{input.type=input.type==='password'?'text':'password';eye.textContent=input.type==='password'?'Показать':'Скрыть';});eye.type='button';
        const form=el('form',{onsubmit:e=>{e.preventDefault();submit();}},el('div',{className:'row'},input,eye),el('p',{textContent:'Подсказка (необязательно)'}),hint,error,el('button',{type:'submit',textContent:'Загадать',className:'primary'}));
        add(el('p',{textContent:'Загадай слово сопернику'}),form);if(focused===input||focused===hint)focused.focus();
      }
    } else {
      if (v.win === null) status = setter || v.p < 0 ? who(1 - v.setter) + ' угадывает' : 'Называй буквы';
      add(el('div',{className:'game-panel hang-layout'},hangArt(v.errors),el('div',{},el('h2',{textContent:status}),el('p',{className:'mut',textContent:'Ошибки: '+v.errors+' / 7 · открыто '+v.opened.filter(Boolean).length+' / '+v.opened.length}),el('div',{className:'life-track'},...Array.from({length:7},(_,i)=>el('span',{className:i<v.errors?'lost':''}))),el('div',{className:'letter-tiles'},...[...v.mask].map((c,i)=>el('span',{className:v.opened[i]?'revealed':'',textContent:c==='_'?'·':c}))),el('p',{textContent:v.hint?'Подсказка: '+v.hint:'Подсказки пока нет'}))));
      if(setter && v.win===null){if(document.activeElement!==hintInput && hintInput.value===hintSent)hintInput.value=v.hint;add(el('form',{className:'row hint-form',onsubmit:e=>{e.preventDefault();hintSent=hintInput.value;send({k:'hint',h:hintInput.value});}},hintInput,el('button',{className:'primary',textContent:'Отправить подсказку'})));if(focused===hintInput)hintInput.focus();}
      if(!setter&&v.p>=0&&v.win===null){
        const word=el('input',{placeholder:'Слово целиком',maxLength:20,required:true});
        add(el('form',{className:'opts5',onsubmit:e=>{e.preventDefault();send({k:'solve',w:word.value})}},word,el('button',{type:'submit'},'Угадать'),el('small',{},'Промах стоит одной жизни')))
      }
      add(el('div', {className: 'abc'}, ...[...ABC].filter(l => l !== 'Ё').map(l =>
        btn(l, () => send({k: 'letter', l}), v.used.includes(l) ? (v.correct.includes(l)?'key-good':'key-bad') : '', setter || v.p < 0 || v.used.includes(l) || v.win !== null))));
    }
  }
  score();
  if (!event && v.win !== null && v.p >= 0) add(el('div', {className: 'row'}, btn('Сыграть ещё', () => send({k: 'again'}), 'primary')));
}
