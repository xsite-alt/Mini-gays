'use strict';
const faces4=['🟣','🟢','🦊','🦈','🐱','🤖','🐧','🐰','🐉','🐶','🐼','🐸','🐵','🦄','👾','👻','🐺','🦉'];
const faceNames=['Фиолетовая фишка','Мятная фишка','Лис','Акула','Кот','Робот','Пингвин','Заяц','Дракон','Пилот','Панда','Лягушонок','Мартышка','Единорог','Инопланетянин','Призрак','Волк','Сова'];
const isWinter=()=>document.documentElement.classList.contains('winter-on');
const validRoom=id=>/^[A-HJ-NP-Z2-9]{6}$/.test(id);
let entryPending=!!room&&!tab('accepted:'+room),booted=false,loadLimit;
let lastRoute='',clickSeries=0,lastTap=0;
function invitationLink(){
 return new URL((isWinter()?'winter':'join')+'.html?room='+roomId,location.href).href
}
function avatar4(token){
 const i=faces4.indexOf(token);
 if(i<0)return avatar4("🦊");
 return el('span',{className:i>=9?"illustrated crew6":"illustrated",role:'img',ariaLabel:faceNames[i],style:'background-position:'+(i%3*50)+'% '+(Math.floor(i%9/3)*50)+'%'})
}
function avatars4(face){
 const group=node('faces v4faces');
 for(const a of faces4){
  const i=faces4.indexOf(a);
  const b=btn('',()=>{
   draftFace=a;face.replaceChildren(avatar4(a));
   for(const other of group.children){other.classList.toggle('chosen',b===other);other.setAttribute('aria-pressed',b===other)}
   chime('tap')
  },draftFace===a?'chosen':'');
  b.type='button';b.title=b.ariaLabel=faceNames[i]||a;b.setAttribute('aria-pressed',draftFace===a);b.append(avatar4(a));group.append(b)
 }
 return group
}
function brand4(){
 const a=btn('',()=>{
  const now=Date.now();clickSeries=now-lastTap<900?clickSeries+1:1;lastTap=now;
  if(clickSeries===5){clickSeries=0;partyEgg()}
  home552()
 },'signature');
 a.title=a.ariaLabel='MiniGays · На главную';a.innerHTML='<span class="insignia"></span><span class="wordmark"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-25 0 4078 1020"><g transform="translate(0 760) scale(1 -1)" fill="currentColor" stroke="currentColor" stroke-width="34" stroke-linejoin="round"><path transform="translate(0 0)" d="M137 -8Q109 -8 94.0 8.0Q79 24 79 52V653Q79 682 95.0 697.5Q111 713 139 713Q164 713 178.5 703.5Q193 694 205 671L452 214H420L667 671Q679 694 693.0 703.5Q707 713 732 713Q760 713 775.0 697.5Q790 682 790 653V52Q790 24 775.5 8.0Q761 -8 732 -8Q704 -8 689.0 8.0Q674 24 674 52V515H696L486 132Q476 115 465.0 107.0Q454 99 435 99Q416 99 404.0 107.5Q392 116 383 132L171 516H195V52Q195 24 180.5 8.0Q166 -8 137 -8Z"/><path transform="translate(834 0)" d="M127 -7Q97 -7 81.0 11.0Q65 29 65 61V428Q65 461 81.0 478.5Q97 496 127 496Q157 496 173.5 478.5Q190 461 190 428V61Q190 29 174.0 11.0Q158 -7 127 -7ZM127 589Q92 589 72.5 606.5Q53 624 53 655Q53 687 72.5 704.0Q92 721 127 721Q163 721 182.0 704.0Q201 687 201 655Q201 624 182.0 606.5Q163 589 127 589Z"/><path transform="translate(1055 0)" d="M127 -8Q97 -8 81.0 8.5Q65 25 65 56V434Q65 465 81.0 481.0Q97 497 126 497Q155 497 171.0 481.0Q187 465 187 434V366L176 391Q198 444 244.5 471.5Q291 499 350 499Q409 499 447.0 477.0Q485 455 504.0 410.5Q523 366 523 298V56Q523 25 507.0 8.5Q491 -8 461 -8Q431 -8 414.5 8.5Q398 25 398 56V292Q398 349 376.5 375.0Q355 401 310 401Q255 401 222.5 366.5Q190 332 190 275V56Q190 -8 127 -8Z"/><path transform="translate(1606 0)" d="M127 -7Q97 -7 81.0 11.0Q65 29 65 61V428Q65 461 81.0 478.5Q97 496 127 496Q157 496 173.5 478.5Q190 461 190 428V61Q190 29 174.0 11.0Q158 -7 127 -7ZM127 589Q92 589 72.5 606.5Q53 624 53 655Q53 687 72.5 704.0Q92 721 127 721Q163 721 182.0 704.0Q201 687 201 655Q201 624 182.0 606.5Q163 589 127 589Z"/><path transform="translate(1827 0)" d="M416 -10Q299 -10 218.5 34.0Q138 78 96.0 159.0Q54 240 54 351Q54 435 78.5 502.0Q103 569 149.5 616.5Q196 664 263.0 689.5Q330 715 415 715Q471 715 527.5 701.5Q584 688 634 656Q651 645 656.5 629.0Q662 613 658.0 596.5Q654 580 643.0 568.0Q632 556 615.5 553.0Q599 550 579 561Q541 583 502.0 593.0Q463 603 415 603Q341 603 290.0 573.5Q239 544 213.5 488.0Q188 432 188 351Q188 228 247.0 164.0Q306 100 422 100Q462 100 503.0 108.0Q544 116 583 130L558 73V286H448Q423 286 409.5 299.0Q396 312 396 334Q396 357 409.5 369.0Q423 381 448 381H613Q638 381 651.5 367.5Q665 354 665 329V86Q665 64 656.5 49.0Q648 34 629 27Q585 11 528.0 0.5Q471 -10 416 -10Z"/><path transform="translate(2529 0)" d="M226 -10Q173 -10 131.5 10.5Q90 31 66.5 66.0Q43 101 43 145Q43 199 71.0 230.5Q99 262 162.0 276.0Q225 290 331 290H381V218H332Q270 218 233.0 212.0Q196 206 180.5 191.5Q165 177 165 151Q165 118 188.0 97.0Q211 76 252 76Q285 76 310.5 91.5Q336 107 351.0 134.0Q366 161 366 196V311Q366 361 344.0 383.0Q322 405 270 405Q241 405 207.5 398.0Q174 391 137 374Q118 365 103.5 369.0Q89 373 81.0 385.5Q73 398 73.0 413.0Q73 428 81.0 442.5Q89 457 108 464Q154 483 196.5 491.0Q239 499 274 499Q346 499 392.5 477.0Q439 455 462.0 410.5Q485 366 485 296V56Q485 25 470.0 8.5Q455 -8 427 -8Q399 -8 383.5 8.5Q368 25 368 56V104H376Q369 69 348.5 43.5Q328 18 297.0 4.0Q266 -10 226 -10Z"/><path transform="translate(3042 0)" d="M189 -188Q167 -188 153.0 -176.5Q139 -165 136.5 -146.0Q134 -127 143 -106L211 45V-7L29 414Q20 436 23.0 455.0Q26 474 41.5 485.5Q57 497 84 497Q107 497 121.0 486.5Q135 476 146 447L281 110H251L389 448Q400 476 415.0 486.5Q430 497 455 497Q477 497 490.0 485.5Q503 474 506.0 455.5Q509 437 499 415L256 -140Q243 -168 228.0 -178.0Q213 -188 189 -188Z"/><path transform="translate(3534 0)" d="M244 -10Q201 -10 153.0 -1.0Q105 8 67 30Q51 40 44.5 53.5Q38 67 39.5 80.5Q41 94 49.5 104.0Q58 114 71.5 117.0Q85 120 101 112Q141 93 176.0 85.5Q211 78 245 78Q293 78 316.5 94.5Q340 111 340 138Q340 161 324.5 173.5Q309 186 278 192L178 211Q116 223 83.5 256.5Q51 290 51 343Q51 391 77.5 426.0Q104 461 151.0 480.0Q198 499 259 499Q303 499 341.5 489.5Q380 480 416 460Q431 452 436.5 439.0Q442 426 439.0 412.5Q436 399 427.0 388.5Q418 378 404.5 375.5Q391 373 374 381Q343 397 314.5 404.0Q286 411 260 411Q211 411 187.5 394.0Q164 377 164 349Q164 328 178.0 314.0Q192 300 221 295L321 276Q386 264 419.5 232.0Q453 200 453 146Q453 73 396.0 31.5Q339 -10 244 -10Z"/></g></svg></span>';return a
}
function partyEgg(){
 if(!reduced())confetti();
 chime('surprise');notifyUser('Пятёрка за любопытство! ✨')
}
function chime(which){
 if(!sound||!audio||audio.state==='closed')return;
 const [from,to,len,vol]=({tap:[510,790,.075,.023],join:[365,860,.23,.043],invite:[510,1050,.32,.047],surprise:[280,1320,.45,.043],back:[690,410,.12,.026],win:[420,1190,.34,.052]})[which];
 const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
 o.type='sine';o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len*.75);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 if(pref('pack9')==='soft')o.detune.value=-420;else if(pref('pack9')==='bright')o.type='triangle';o.connect(g).connect(bus9(['join','invite'].includes(which)?'notice':which==='win'?'game':'ui'));o.start(t);o.stop(t+len+.02)
}
function updates(){
 const popup=el('dialog',{className:'news'});
 popup.append(node('newsTop',el('h2',{},'Что нового'),btn('Закрыть',()=>popup.close())));
 for(const [title,copy] of [
 ["2.5 · Атлас городов","Расширили подборки городов и существительных. Принимаем составные названия и варианты через пробел или дефис. Обновили игровые поля и настройки."],
 ["2.4 · Играем вместе","Общие столы для карт и домино, варианты шахмат и шашек, новые поля и правила слов. Загляни в «Дополнительно» перед стартом."],
 ["2.1 · Зимние огни","Обновили все 23 иконки и гирлянду. В судоку появились заметки, на досках — подсказки, в карточных играх — более наглядные ходы. Двенадцать игр вышли из беты."],
 ["2.0 · Новые дуэли","21 очко, домино, судоку и точки с коробочками. Ищи карты в отдельной вкладке. В «Искре» попробуй проигрыш на последней, а в «Маршруте» включи диагонали."],
 ["19.0 · За одним столом","Пять новых дуэлей в BETA. Играй в подкидного и переводного дурака, девятку, русские шашки, шахматы или строй барьеры в «Коридоре». В каждой игре доступны история ходов и реванш."],
 ["16.0 · Слова и новые правила","В «Словах» теперь до восьми игроков, два языка вместе и таймер на выбор. Попробуй зеркальную кисть в «Крокодиле», пять жестов и повтор морского боя."],
 ["15.0 · Оформление","В настройках появились восемь фонов каталога, выбор цвета кнопок и светлая тема по времени суток."],
 ["14.0 · Игровая комната","Избранное и подходящие по числу игроков игры поднимаются вверх. Быстрый поиск по Ctrl + K, недавние игры и три набора настроек для каждой игры."],
 ["13.6 · Подключение","Резервная загрузка, повторный вход при задержке ответа и диагностика сети прямо на экране подключения."],
 ["13.5 · Слова втроём","Играйте по кругу вдвоём или втроём. Можно выбрать первого игрока или бросить жребий. Если один из троих выбывает, двое продолжают с той же буквы."],
 ["13.4 · Кто я?","Загадывайте друг другу что угодно, добавляйте синонимы и засчитывайте устные ответы в Discord. Выбор русского и украинского словарей вынесен в начало настроек."],
 ["13.3 · Слова","Дуэль на последнюю букву. Выберите язык, цель и время на ход. В Виселице теперь тоже можно проверять ответы по расширенному словарю."],
 ["13.2 · Рисуем вместе","В Крокодиле появились лента догадок, новые инструменты и тема «Абсурд» с 11 832 сочетаниями. В Точном таймере можно выбрать режим, цель и серию."],
 ["13.1 · Вместе до последней жизни","В Виселице появился кооператив для двоих. Вводите буквы с клавиатуры. В Морском бою направление торпеды выбирается стрелками, ядерный удар накрывает до 21 клетки."],
 ["13.0 · Играем вместе","Две новые дуэли, Элиас с выбором слов, голосовые вопросы в Discord и новые темы."],
 ["10.0 · В движении","Тематические сцены, столкновения жестов и семь эффектов морских способностей. В оформлении можно настроить движение и сезон."],
 ["9.0 · Перед стартом","Выбирай правила вместе с друзьями, тренируйся без очков и настрой звук по каналам."],
 ["8.0 · На плаву","Проверяй состав флотов по силуэтам, следи за траекторией торпеды и ракеты. В дуэли жестов руки раскрываются на третий такт. Для Виселицы добавлены разговорные слова, традиции, кино и игровой чат."],
 ["7.0 · За одним столом","Настрой темы в Шпионе, рисуй цветом в Крокодиле и пробуй новые колоды. В Морском бою появились анимации способностей, в Виселице — свободный ввод и новые словари."],
 ["6.5 · Живые дуэли","Радар отмечает зону, разведчик — цель. В Виселице можно включить комбо и последний шанс. Реакции появляются у игроков."],
 ["6.0 · Флот и слова","Собери флот, испытай радар и авиацию или устрой гонку слов. Новые портреты и реакции уже в комнате."],
 ['5.5.2 · Удобнее играть','Нажми MiniGays, чтобы открыть каталог. Ползунки над доской меняют режим и оформление. Короткие правила доступны по знаку вопроса.'],
 ['5.5.1 · Дуэли','Новые поля, режимы, боты, серии и повторы в крестиках-ноликах и «4 в ряд». Настройки — над полем.'],
 ['5.0 · Вечер игр','Крути рулетку, голосуй за игру, собери турнир или сыграй серию дуэлей. Итогами можно поделиться с друзьями.'],
 ['4.5 · Играем своей компанией','Выбирай рамки за достижения, делись профилем и смотри счёт с друзьями. В комнате появились реакции, передача хоста и режим зрителя.'],
 ['4.0 · Новый стиль','Добавили рисованные аватары, фирменный знак и выбор имени перед входом.'],
 ['Приглашения','Имя и аватар можно выбрать перед входом. У ссылок теперь две обложки — зимняя и обычная.'],
 ['Под себя','В настройках можно включить игровой курсор и отключить анимации.'],
 ['3.6 · Два оформления','Снежинка переключает зимнюю и обычную главную.'],
 ['3.5 · Друзья','Добавляй друзей по коду и приглашай их в комнату.'],
 ['3.4 · Каталог','Появились фильтры, поиск и случайный выбор игры.']
 ])popup.append(el('h3',{},title),el('p',{},copy));
 popup.onclose=()=>popup.remove();document.body.append(popup);popup.showModal()
}
function hero4(banner,count,start,random){
 const alone=count<2&&!dev;
 const tag=isWinter()?(winterDates()?'Зимний сезон · до 15 января':'Зимнее оформление'):'11 игр · до 8 игроков';
 banner.append(node('heroArt'),node('overline',icon(isWinter()?'snow':'dice'),tag),
 el('h2',{},isWinter()?'Зимние вечера':'Вечер с друзьями'),
 node('cta',action(alone?'Пригласить друзей':'Случайная игра',alone?'plus':'dice',alone?()=>go('Друзья'):random)))
}
function gate(){
 const portrait=node('portrait',avatar4(draftFace)),choices=avatars4(portrait);
 const enter=()=>{
  const n=nameInput.value.trim();
  if(!n){notifyUser('Введи имя');nameInput.focus();return}
  myName=n.slice(0,16);myAvatar=draftFace;pref('name',myName);pref('avatar',myAvatar);
  entryPending=false;chime('join');render();boot()
 };
 const accept=btn('Войти в комнату',enter,'primary');
 nameInput.onkeydown=e=>{if(e.key==='Enter'&&entryPending&&!e.isComposing){e.preventDefault();enter()}};
 return node('gate sheet',node('gateImage'),el('h2',{},'Тебя зовут в комнату'),node('entryCode',room),
 node('identityRow',portrait,el('label',{},'Твоё имя',nameInput)),el('h3',{},'Выбери аватар'),choices,
 node('row',accept,btn('На главную',()=>location.assign(location.pathname))))
}
function connectionPanel(){
 const invalid=room&&!validRoom(room);
 if(entryPending&&!invalid)return gate();
 const err=invalid?'В ссылке неверный код. Попроси друга отправить новую.':note&&!note.startsWith('http')?note:'';
 const box=node('stateCard sheet',node('insignia'),el('h2',{},err?'Не удалось войти':room?'Входим в комнату…':'Создаём комнату…'),
 el('p',{},err||(room?'Проверяем приглашение':'Подключаемся к игре')));
 box.role='status';
 if(err)box.append(node('row',room?btn('На главную',()=>location.assign(location.pathname),'primary'):null,invalid?null:btn('Повторить',()=>location.reload(),room?'':'primary')));
 else box.classList.add('waiting');
 if(!invalid)box.append(networkBox136());
 return box
}
function boot(){
 if(booted||entryPending)return;
 booted=true;
 if(dev){connect();return}
 loadLimit=setTimeout(()=>{if(!ready&&!note)fail('Соединение занимает больше 16 секунд. Проверь сеть ниже.')},16000);
 loadSDK136()
}
function loadSDK136(){
 let started=false;
 function load(i){
  const base=['https://cdn.jsdelivr.net/npm/','https://unpkg.com/'][i];
  net136.source=i?'unpkg':'jsDelivr';
  let tried=false;
  const next=()=>{
   if(started||tried)return;
   tried=true;
   if(!i)load(1);
   else fail('Не удалось загрузить сетевую библиотеку с двух серверов.')
  };
  const wait=setTimeout(next,6500);
  const sdk=el('script',{src:base+'@supabase/supabase-js@2/dist/umd/supabase.js',onload:()=>{
   clearTimeout(wait);
   if(started)return;
   if(!window.supabase?.createClient)return next();
   started=true;net136.source=i?'unpkg':'jsDelivr';net136.sdk=true;
   try{connect()}catch{net136.rt='INIT_ERROR';fail('Не удалось запустить подключение. Обнови страницу.')}
  },onerror:()=>{clearTimeout(wait);next()}});
  document.head.append(sdk)
 }
 load(0)
}
function networkBox136(){
 const summary=el('small',{role:'status'}),info=el('p',{});
 const paint=()=>{
  summary.textContent=report136();
  info.textContent=!net136.sdk?'Загружаем сетевую библиотеку. Если загрузка зависла, проверь блокировщики.':
   net136.rt!=='SUBSCRIBED'?'Подключаемся к Realtime. Если не получается, попробуй мобильную точку доступа.':
   net136.track!=='OK'?'Ждём подтверждения присутствия.':!owner?'Ждём хоста. Проверь код и попроси друга оставить вкладку открытой.':'Запускаем комнату.'
 };
 paint();
 const check=btn('Проверить сеть',async()=>{
  check.disabled=true;
  try{await probe136()}finally{check.disabled=false;paint()}
 });
 const box=node('net136',info,summary,node('row',check,btn('Скопировать отчёт',()=>copyValue(report136(),'Отчёт скопирован'))));
 box.paint136=paint;
 if(!note)box.append(btn('Повторить вход',()=>location.reload()));
 return box
}
