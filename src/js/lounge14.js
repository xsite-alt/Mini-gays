'use strict';
const times14={ttt:'1–3',four:'3–6',sea:'8–15',hang:'3–8',chain:'5–15',spy:'3–10',memory:'3–10',croc:'2–5',alias:'1–3',rps:'1–2',precision:'1–3',identity:'3–10',ember:'1–3',orbit:'2–5'};
const fits14=(t,n)=>n>=(t==='spy'?3:2)&&n<=(multi24[t]|| (t==='chain'?8:DUEL.includes(t)?2:8));
const recent14=()=>[...new Set((pref('recent14')||'').split(',').filter(t=>Object.hasOwn(NAMES,t)))].slice(0,4);
function remember14(v){
 if(!v?.type||v.setup9||v.prep||isWatching(v)||dev)return;
 const items=recent14();
 if(items[0]!==v.type)pref('recent14',[v.type,...items.filter(t=>t!==v.type)].slice(0,4).join(','))
}
function picker14(){
 if(!ready||!view||document.querySelector('dialog[open]'))return;
 const round=view.roundId,dlg=el('dialog',{className:'picker14',onclose:()=>dlg.remove()});
 const q=el('input',{placeholder:'Найти игру',ariaLabel:'Поиск игр',autocomplete:'off'}),list=node('results14');
 const n=Object.keys(view.players).filter(s=>!view.spectators[s]).length;
 function choose(t){
  dlg.close();
  if(!view||round!==view.roundId||view.evening?.event||view.spectators[me])return notifyUser('Сейчас нельзя сменить игру');
  if(view.type===t)return resume552();
  if(n<(t==='spy'?3:2))return notifyUser('Пригласи ещё игрока');
  if(view.type){
   if(!owner)return notifyUser('Сменить игру в матче может хост');
   if(view.win===null&&!confirm('Завершить текущую партию для всех и открыть «'+NAMES[t]+'»?'))return;
   send({k:'menu',round});
   if(G)return
  }
  catalog552=null;page='Игры';send({k:'stage9',type:t,rules:saved9(t)})
 }
 function draw(){
  const games=Object.keys(NAMES).filter(t=>NAMES[t].toLowerCase().includes(q.value.trim().toLowerCase()));
  const rank=t=>Number(fits14(t,n))*2+Number(favs.has(t));
  games.sort((a,b)=>rank(b)-rank(a));
  list.replaceChildren(...games.map(t=>{
   const b=btn('',()=>choose(t));
   b.append(art(t),node('',el('b',{},NAMES[t]),el('small',{},guides9[t])),el('small',{},'≈ '+times14[t]+' мин'));return b
  }));
  if(!games.length)list.append(el('p',{},'Ничего не найдено'))
 }
 q.oninput=draw;q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)list.querySelector('button')?.click()};
 dlg.append(node('row',q,btn('Закрыть',()=>dlg.close())),list);
 document.body.append(dlg);draw();dlg.showModal();q.focus()
}
addEventListener('keydown',e=>{
 if(!e.repeat&&(e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&ready&&!document.querySelector('dialog[open]')){
  e.preventDefault();picker14()
 }
});
function presets14(t,r,act){
 const key='custom14-'+t,box=el('details',{className:'preset14'});
 box.append(el('summary',{},'Мои настройки'));
 let items;
 try{items=JSON.parse(pref(key))}catch{}
 if(!Array.isArray(items))items=[];
 function draw(){
  const body=node('slots14');
  for(let i=0;i<3;i++){
   const item=items[i];
   body.append(node('row',btn(item?.name||'Набор '+(i+1),()=>act('preset14',{rules:item.rules}),'',!item),btn(item?'Заменить':'Сохранить',()=>{
    const name=prompt('Название набора',item?.name||'Набор '+(i+1))?.trim().slice(0,24);
    if(!name)return;
    items[i]={name,rules:r};pref(key,JSON.stringify(items));
    body.remove();draw()
   })))
  }
  body.append(btn('Вернуть стандартные',()=>act('preset14',{rules:t==='identity'?{manual:true}:{}})));box.append(body)
 }
 draw();return box
}

// One shared round-trip sample per lobby, independent of the optional FPS overlay.
const samples14=new Map();
let pulse14=0;
function latency14(seat){
 const r=samples14.get(seat);
 return r&&Date.now()-r.at<35000?r.ms+' мс':'…'
}
function updateSample14(seat,ms){
 if(!Number.isInteger(seat)||seat<1||seat>7||!Number.isInteger(ms)||ms<0||ms>30000)return;
 samples14.set(seat,{ms,at:Date.now()});
 const label=document.querySelector('[data-latency="'+seat+'"]');
 if(label)label.textContent=latency14(seat)
}
function network14(ch){
 ch.on('broadcast',{event:'pulse14'},({payload:m})=>{
  if(!owner&&ready&&online&&m?.host===view?.hostId&&Number.isSafeInteger(m.time)){
   for(let i=1;i<=7;i++)updateSample14(i,m.values?.[i]);
   emit('echo14',{from:cid,time:m.time})
  }
 });
 ch.on('broadcast',{event:'echo14'},({payload:m})=>{
  if(owner&&pulse14&&m?.time===pulse14&&Object.hasOwn(cids,m.from))updateSample14(cids[m.from],Date.now()-pulse14)
 });
 setInterval(()=>{
  if(ch!==channel||!owner||!ready||!online||G||Object.keys(players).length<2)return;
  const values={};
  for(const [s,r] of samples14)if(Date.now()-r.at<18000)values[s]=r.ms;
  pulse14=Date.now();emit('pulse14',{host:cid,time:pulse14,values})
 },12000)
}
const tips14={
 ttt:'Начни с центра. Если у соперника уже два знака подряд, закрой третью клетку.',
 four:'Выбери столбец. Фишка падает вниз. Следи и за диагоналями.',
 hang:'Начни с частых гласных. Можно нажимать буквы на клавиатуре.',
 chain:'Привет → торт → тартар → рот. Если слово кончается на ь, бери предыдущую букву.',
 sea:'Для начала расставь корабли. Подтверди готовность и стреляй по полю соперника.',
 identity:'Попробуй спросить «Я живое существо?». Сузь круг и назови ответ.',
 croc:'Начни с силуэта. Например, для чайника нарисуй корпус, ручку и носик.',
 alias:'Например, «зонт» можно объяснить так — его раскрывают, когда идёт дождь.',
 spy:'Спроси «Что здесь обычно слышно?». Сравни ответы и выбери подозреваемого.',
 memory:'Открывай новые карты по порядку и запоминай координаты знакомых символов.',
 precision:'Запусти отсчёт и останови как можно ближе к цели. Меньшая ошибка выигрывает.',
 rps:'Выбери жест. Оба выбора раскроются вместе. При ничьей очки не меняются.',
 ember:'Перед ходом проверь лимит и условие победы. В обратном режиме оставь сопернику одну искру.',
 orbit:'Выбери соседнюю звезду с числом. Проверь, куда соперник сможет перейти после тебя.'
};
function tip14(t){
 const key='learn14-'+t,box=el('details',{className:'preset14',open:!on9(key)});
 box.append(el('summary',{},'Как играть'),el('p',{},tips14[t]),btn('Понятно',()=>{pref(key,'on');box.open=false}));
 box.ontoggle=()=>{if(!box.open)pref(key,'on')};return box
}
