'use strict';

function lobby(v,count,focused){
 const panel=node('roomPanel'), content=node('feed');
 const invite=()=>dev?notifyUser('Добавь бота в панели тестирования'):copyValue(invitationLink(),'Ссылка скопирована');
 const edit=()=>go('Профиль');
 const code=el('input',{placeholder:'Код комнаты',ariaLabel:'Код комнаты',maxLength:6,required:true,oninput:()=>code.setCustomValidity('')});
 const join=el('form',{className:'join',onsubmit:e=>{e.preventDefault();const id=code.value.trim().toUpperCase();if(/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/.test(id))location.href=location.pathname+'?room='+id;else{code.setCustomValidity('Введи 6 символов кода комнаты');code.reportValidity()}}},code,action('Войти','arrow',null,'',true));
 const list=node('members',...Object.keys(v.players).sort((a,b)=>(v.scores[b]||0)-(v.scores[a]||0)).map(s=>member45(v,+s,edit)));
 const copy=action('Копировать код','copy',()=>copyValue(roomId,'Код скопирован'),'',true);
 panel.append(...[node('roomlabel',dev?'Тестовая комната':'Твоя комната'),node('pin',roomId,dev?null:copy),dev?null:action('Скопировать ссылку','copy',invite,'primary'),dev?null:join,me===0&&!dev?el('small',{},'Оставь вкладку открытой, пока играете.'):null,node('membersTitle','Игроки',el('small',{},Object.keys(v.players).length+' / 8')),list,v.type||v.spectators?.[me]?null:btn(v.flags?.[me]?'✓ Готов · отменить':'Я готов',()=>send({k:'lobbyReady'}),'readyBtn')].filter(Boolean));
 panel.append(btn(v.spectators?.[me]?'Вернуться в игру':'Стать зрителем',()=>send({k:'watch'}),'watchBtn',!!v.evening?.event||!!v.type),reactBar());
 if(history.length)panel.append(el('details',{},el('summary',{},'История матчей'),...history.slice(0,10).map(h=>el('p',{},h.time+' · '+h.game+' · '+h.result))));
 const members=panel.querySelector?.('.membersTitle');
 if(members){
  const fold=btn('',()=>{pref('fold14',list.hidden?'off':'on');show()});
  function show(){list.hidden=on9('fold14');fold.textContent=list.hidden?'Показать':'Свернуть';fold.setAttribute('aria-expanded',!list.hidden)}
  members.append(fold);show()
 }
 const start=t=>{if(v.type){if(t===v.type)return resume552();return notifyUser("Заверши текущую партию, чтобы выбрать другую игру")} if(v.evening?.event)return notifyUser('Сначала заверши выбранный режим');if(v.spectators?.[me]&&!dev)return notifyUser('Зритель ждёт запуска игры');const min=t==='spy'?3:2;if(local65()&&count<min&&!v.spectators?.[me]&&Object.keys(players).length+min-count<=8){
  while(seats().length<min)addBot65();
  send({k:'stage9',type:t,rules:saved9(t)});return
 }if(count<min){notifyUser(dev?'Добавь бота в панели тестирования':min===3?'Для «Шпиона» нужны хотя бы трое':'Пригласи друга по ссылке или коду');return}if(dev&&v.spectators?.[me]){startGame(t,seats()[0]);sync()}else send({k:'stage9',type:t,rules:saved9(t)})};
 const random=()=>{if(v.type)return resume552();if(v.evening?.event)return notifyUser('Выбор игры уже идёт');mode5='spin';render();document.querySelector('.party5')?.scrollIntoView({block:'nearest',behavior:reduced()?'auto':'smooth'})};
 
 const banner=node('cover');
 hero4(banner,count,start,random);
 if(v.type){
  const back=()=>resume552();
  content.append(node('resume552',el('b',{},NAMES[v.type]),btn(v.win===null?'Вернуться в игру':'К результату',back,'primary'),
   el('small',{},v.win!==null?'':v.o?.seconds?'Таймер продолжает идти':'Комната остаётся открытой'),
   !isWatching(v)||owner?btn('Завершить',()=>{leave6(v,true)}):null))
 }
 const grid=node('gallery'),tabs=node('tabs');
 function draw(){
 const entries=Object.entries(NAMES).filter(([t,title])=>(catalogFilter==='all'||(catalogFilter==='cards'?['nines','durak','blackjack'].includes(t):catalogFilter==='fav'?favs.has(t):t==='chain'||multi24[t]||DUEL.includes(t)===(catalogFilter==='two')))&&(title+' '+INFO[t][1]).toLowerCase().includes(catalogQuery.trim().toLowerCase()));
 entries.sort(([a],[b])=>Number(favs.has(b))-Number(favs.has(a))||Number(fits14(b,count))-Number(fits14(a,count)));
 grid.replaceChildren(...entries.map(([t,title],i)=>{
 const b=btn('',()=>start(t),'tile');b.dataset.kind=t;b.style.setProperty('--tint',pictures[t][0]);
 const beta=title.includes(' · BETA');
 const countLabel=multi24[t]?'2–'+multi24[t]:t==='chain'?'2–8':DUEL.includes(t)?'2':t==='spy'?'3–8':'2–8';
 const brief={chain:'Продолжи цепочку слов',blackjack:'Блэкджек без ставок'};
 b.append(art(t),el('b',{},title.split(' · BETA')[0]),el('small',{},brief[t]||INFO[t][1]),
  node('meta20',icon('people'),countLabel,el('span',{},times14[t]+' мин'),beta?el('em',{},'BETA'):null));
 const heart=action(favs.has(t)?'Убрать из любимых':'В любимые','heart',()=>{
   if(favs.has(t))favs.delete(t);else favs.add(t);
   pref('mg-favs',[...favs].join(','));draw()
 },'saveGame',true);
 heart.setAttribute('aria-pressed',favs.has(t));
 const wrap=node('tileBox',b,heart);wrap.style.setProperty('--delay',Math.min(8,i)*35+'ms');return wrap}));
 if(!entries.length)grid.append(node('empty',catalogFilter==='fav'&&!favs.size?'Нажми сердечко на карточке игры':'Ничего не найдено',btn('Сбросить поиск',()=>{gameSearch.value=catalogQuery='';tabs.firstChild.click()})))
 }
 for(const [k,label] of [['all','Все'],['two','Дуэли'],['party','Компания'],['cards','Карты'],['fav','Любимые']]){
 const b=btn(label,()=>{catalogFilter=k;for(const tab of tabs.children)tab.setAttribute('aria-pressed',tab===b);draw()});b.setAttribute('aria-pressed',k===catalogFilter);tabs.append(b)}
 gameSearch.value=catalogQuery;gameSearch.oninput=()=>{catalogQuery=gameSearch.value;draw()};
 panel.append(cap(0),btn('Что нового · 2.4',updates,'releaseBtn'));
 if($app.className==='screen'){grid.classList.add('appear');setTimeout(()=>grid.classList.remove('appear'),750)}
 const recent=recent14();
 const shortcuts=node('short14',...(!v.type&&recent.length?[el('small',{},'Недавние'),...recent.map(t=>nodeRecent20(t,()=>start(t)))]:[]));
 content.append(...(v.type?[]:[node('bannerWrap',banner,cap(1)),partyBar(v)]),shortcuts,node('tools',el('h2',{},'Игры'),tabs,node('lookup',icon('search'),gameSearch,btn('Ctrl K',picker14,'key20'))),grid);
 $app.append(node('layout',panel,content));draw();if(focused===gameSearch)gameSearch.focus()
}
