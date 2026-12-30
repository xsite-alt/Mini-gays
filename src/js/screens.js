'use strict';
function winterDates(date=new Date()){
 return date.getMonth()===11&&date.getDate()>=15||date.getMonth()===0&&date.getDate()<=15
}
let catalog552=null;
function home552(){
 catalog552=view?.roundId||null;catalogFilter='all';catalogQuery='';mode5='';
 go('Игры')
}
function resume552(){catalog552=null;go('Игры')}
function render() {
  refresh14();
  if(last&&view?.type==="croc"&&view.paper===ink7.paper&&view.lead===me&&canvas.isConnected){document.querySelector(".feed132")?.replaceWith(feed132(view));return}
  update9();
  if(!view?.type||catalog552!==view.roundId)catalog552=null;
  if(view?.type&&$app.dataset.screen!==view.type&&!catalog552)page='Игры';

  document.documentElement.classList.toggle('playCursor',pref('cursor4')==='on');
  const route=page+'-'+(view?.type||'home')+'-'+ready;
  const freshRoute=route!==lastRoute;lastRoute=route;
  const focused = document.activeElement;
  const edit131=focused?.dataset?.answer&&ui6.id===view?.roundId?{
   key:focused.dataset.answer,start:focused.selectionStart,end:focused.selectionEnd,
   direction:focused.selectionDirection,scroll:focused.scrollLeft
  }:null;
  clearInterval(timer);
  document.documentElement.classList.toggle('motionless7',reduced());

  $app.replaceChildren();
  const add = (...n) => $app.append(...n);
  const season=season10(),festive=season==='winter';
  scene10(ready&&!catalog552&&page==='Игры'&&!view?.setup9?view?.type:null,season);
  const immersive=!view?.setup9&&!catalog552&&page==='Игры'&&ready&&(isBoard55(view?.type)||!!modes6[view?.type]);
  document.documentElement.classList.toggle('duel55',!!immersive);
  if(!immersive)exit55();
  weather(festive&&!immersive);

  document.documentElement.classList.toggle('winter-on',festive);
  add(node('top',brand4(),navigation(),garland(),node('row',
    action('Настройки сайта','gear',open9,page==='Настройки'?'on':'',true),
    action(festive?'Выключить зимнее оформление':'Включить зимнее оформление','snow',()=>{pref('skin15','0');pref('season10',festive?'none':'winter');render()},festive?'on':'',true),
    volume9(action(sound?'Выключить звук':'Включить звук',sound?'sound':'mute',()=>{sound=!sound;pref('sound',sound?'on':'off');render()},'',true)),
    action(isDark()?'Светлая тема':'Тёмная тема',isDark()?'sun':'moon',switchTheme,'',true))));
  if(view&&ready){remember14(view);changes(view);if(!dev)record(view);if(socialClient)queueMicrotask(publishSeat)}
  if(page!=='Игры'){
   $app.className=freshRoute?'enter4':'';
   $app.dataset.game='home';
   return add(page==='Карточка'?personCard():page==='Профиль'?profilePage():page==='Друзья'?friendsPage():settingsPage())
  }
  if (!ready || !view) return add(connectionPanel());
  clearTimeout(loadLimit);
  if(local65())add(labPanel65());else if(!desk14&&live132())add(livePanel132());
  const v = view.setup9?view:view.type==='rps'?frame8(view):view.type==='sea'?navalFrame7(view):view, name = s => v.players[s] ? (v.avatars[s] ? v.avatars[s] + ' ' : '') + v.players[s] : 'вышедший игрок', count = Object.keys(v.players).filter(s=>!v.spectators?.[s]).length;
  const score=()=>add(node('game-score',...(v.pl?v.pl.map(String):Object.keys(v.players).filter(s=>!v.spectators?.[s])).map(s=>{
    const idx=v.pl?.indexOf(+s),face=idx>=0?face6(v,idx):framed(v.avatars[s]);face.dataset.seat=s;
    return node('',el('span',{className:'scoreName4'},face,v.players[s]),el('strong',{},String(v.scores[s]||0)))
  })));

  if(v.type&&!catalog552&&owner&&!v.evening?.event&&!v.setup9&&v.win!==null)add(btn('Сменить игру · Ctrl K',picker14,'swap14'));
  if(!v.setup9&&!isBoard55(v.type))sounds(v);
  if (!v.type || v.type !== $app.dataset.screen) seen = new Set();
  const phase9=v.setup9?(v.setup9.until?'count':'setup'):'game';
  const changed = $app.dataset.screen !== String(v.type)||$app.dataset.phase9!==phase9;
  $app.dataset.phase9=phase9; $app.dataset.screen = v.type; $app.dataset.game=v.type||'home';
  $app.className = changed ? 'screen' : freshRoute?'enter4':'';
  if (!v.type||catalog552) {
    $app.dataset.game='home';
    lobby(v,count,focused);
    return;
  }
  if(v.setup9){
    add(prepare9(v));if(changed)window.scrollTo({top:0});
    else if(focused?.className==='words9'){
     const words=document.querySelector('.words9');words?.focus({preventScroll:true});words?.setSelectionRange(focused.selectionStart,focused.selectionEnd)
    }
    return
  }
  if(v.training9)add(node('training9','Тренировка · без очков'));
  const event=v.evening?.event;
  if(isBoard55(v.type)&&v.o)return render55(v,changed);
  if(modes6[v.type]){
   render6(v,changed);
   if(edit131&&!changed&&!d55.popup&&!document.querySelector('dialog[open]')){
    const field=document.querySelector('[data-answer]');
    if(field?.dataset.answer===edit131.key){field.focus({preventScroll:true});field.setSelectionRange(edit131.start,edit131.end,edit131.direction);field.scrollLeft=edit131.scroll}
   }
   return
  }
  add(gameHeader5(v));
  if(local65()&&G?.preview65){
    add(node('game-panel',el('h2',{},G.preview65),el('p',{},'Тестовый итог · '+NAMES[G.type]),btn('Ещё раунд',()=>{launch65(G.type);sync()},'primary')));return score()
  }
  if(event)add(eventCard(v,event));

  add(reactBar());
  if(isWatching(v)&&!table19(v.type)&&!['ttt','four','hang','memory','ember','orbit','chain'].includes(v.type)){add(watchScreen(v));return score()}
  if(v.prep){add(prepare7(v));return score()}
  if(v.type==='spy')return spyUI7(v,add);
  if(['alias','croc'].includes(v.type)&&!v.left)add(topics7(v));
  if(!desk14&&masked14&&masked14===v.roundId&&v.lead===me&&['alias','croc'].includes(v.type)){
   add(btn('Показать слово здесь',()=>{
    if(confirm('Слово будет видно на демонстрации. Показать?')){masked14='';tab('shield14','');render()}
   }))
  }
  if (v.type === 'alias') {
    const lead = v.lead === me;
    alias7(v,add);if(v.letter){add(el('p',{},'Первая буква · '+v.letter));if(!v.left&&!pool13(v.topics,v.letter).length){add(el('p',{},'Смените тему. Нет слов на эту букву.'));return score()}}
    if (v.left > 0) {
      const end = Date.now() + v.left, clock = el('p',{className:'aliasClock7'});
      const tick = () => clock.textContent = 'Осталось ' + Math.max(0, Math.ceil((end - Date.now()) / 1000)) + ' с · объясняет ' + name(v.lead);
      tick(); timer = setInterval(tick, 250); add(clock);
      if(v.forbid16)add(el('p',{},'Нельзя говорить · '+v.forbid16.join(' · ')));
      if(v.picker!=null){
       add(node('arena',el('h3',{},'Выбирает '+name(v.picker)),...v.options13.map((w,i)=>btn(w,()=>send({k:'pick13',i,token:v.token13}),'primary'))));return score()
      }
      if (lead) {
        add(el('div', {className: 'word heroWord7', textContent: masked14&&masked14===v.roundId?'Объясни слово':v.word, style: 'letter-spacing:normal'}), el('p', {textContent: 'Кто угадал?'}),
          el('div', {className: 'row'}, ...Object.keys(v.players).map(Number).filter(s => s !== me&&!v.spectators?.[s]&&(!v.team||team7(s,v)===team7(me,v))).map(s => btn(name(s), () => send({k: 'got', s}), 'primary')),
            btn('Пропустить (−1)', () => send({k: 'skip'}))));
      } else add(el('p', {textContent: 'Угадывай вслух!'}));
    } else {
      add(el('p', {textContent: 'Объясняет ' + name(v.lead) + '. Общайтесь голосом (Discord, звонок).'}),
        el('div', {className: 'row'}, lead ? node('opts5',...(v.duration9?[v.duration9]:[30,60,90]).map(seconds=>btn('Старт · '+seconds+' с',()=>send({k:'go',seconds}),seconds===60?'primary':''))) : btn('Объяснять буду я', () => send({k: 'take'}))));
    }
    return score();
  }
  if (v.type === 'croc') {
    const lead = v.lead === me;
    add(el('p', {textContent: lead ? (masked14&&masked14===v.roundId?'Рисуй без букв и цифр':'Нарисуй: ' + v.word) : 'Рисует ' + name(v.lead) + '. Угадывай!'}));
    canvas.getContext('2d').clearRect(0, 0, 640, 480);
    canvas.background132=null;
    visible132(v.lines).forEach(l=>stroke(l));
    if(lead)add(node("studio7",feed132(v),canvas,tools7()));
    else {add(node("studio7 guess132",feed132(v),canvas));
      add(el('form', {className: 'row', onsubmit: e => {
        e.preventDefault();
        const w = guessInput.value.trim(); guessInput.value = '';
        if (w) send({k: 'guess', w});
      }}, guessInput, el('button', {textContent: 'Ответить', className: 'primary'})));
      if (focused === guessInput) guessInput.focus();
    }
    if(lead)cursor132();
    return score();
  }
  const mine = v.p >= 0 && v.turn === v.p && v.win === null;
  const who = i => name(v.pl[i]);
  let status = v.win === 'draw' ? 'Ничья' : v.win !== null ? (v.win === v.p ? 'Ты победил!' : 'Победил ' + who(v.win))
    : mine ? 'Твой ход' : 'Ходит ' + who(v.turn);
  if (v.p < 0) add(el('p', {className: 'mut', textContent: 'Ты зритель · играют ' + v.pl.map((_,i)=>who(i)).join(', ')}));

  if(v.paused24)status='Пауза';
  if(v.win==='draw'&&v.rules13?.coop24)status='Маршрут пройден вместе';
  if(v.win==='draw'&&v.rule19?.coop24)status=v.reason||'Игра завершена';
  if(EXTRA.includes(v.type)){
    add(el('p',{className:'status',textContent:v.type==='identity'&&v.setting?'Загадываем друг другу':v.type==='identity'&&v.win===null&&v.questions.at(-1)?.answer===null?(v.questions.at(-1).p===v.p?'Вопрос отправлен':'Твой ответ'):v.type==='rps'||v.type==='precision'?(v.win===null?(v.type==='precision'?(v.done[v.p]?'Ждём соперника':'Поймай момент'):v.count8?'Камень, ножницы…':v.strike10?'Столкновение!':v.chosen?'Выбор сделан':'Выбери жест'):status):status}));
    if(table19(v.type))add(layout19(v,mine));else if(v.type==='chain')add(chainUI133(v,mine));else if(new13(v.type))add(board13(v,mine));else if(v.type!=='identity')add(extraUI7(v,mine));
    if(v.type==='identity'){
     add(who134(v,mine));
     if(focused?.dataset?.who&&!changed){
      const f=document.querySelector('[data-who="'+focused.dataset.who+'"]');
      f?.focus({preventScroll:true});f?.setSelectionRange(focused.selectionStart,focused.selectionEnd)
     }
    }
    score();if(!event&&v.win!==null&&v.p>=0)add(btn('Реванш',()=>send({k:'again',id:v.roundId}),'primary'));return;
  }
  score();
  if (!event && v.win !== null && v.p >= 0) add(el('div', {className: 'row'}, btn('Сыграть ещё', () => send({k: 'again'}), 'primary')));
}
