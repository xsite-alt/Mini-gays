'use strict';
// Keep displayed spellings. Duplicate detection also understands aliases.
const cityKey25=w=>clean6(w).replace(/[\s'‐‑‒–—−-]/g,'');
const cityIds25=new Map(),cityNames25=[new Map(),new Map()];
function city25(raw,l,identity){
 const w=clean6(raw).replace(/[‐‑‒–—−]/g,'-');
 if(!/^[А-ЯІЇЄҐ]+(?:[ '-][А-ЯІЇЄҐ]+)*$/u.test(w)||w.length>48||w.length<2)return;
 const k=cityKey25(w);
 if(!cityNames25[l].has(k))cityNames25[l].set(k,w);
 cityIds25.set(k,identity||k)
}
for(const w of rucities25.split('|'))city25(w,0);
for(const [ru,ua] of worldcities25){
 const id=cityKey25(ru);
 city25(ru,0,id);city25(ua,1,id)
}
for(const [a,b] of [['Новгород','Великий Новгород'],['Питер','Санкт-Петербург'],['СПб','Санкт-Петербург'],['Таллинн','Таллин'],['Анталия','Анталья'],['Алма-Ата','Алматы'],['Франкфурт','Франкфурт-на-Майне'],['Днепропетровск','Днепр'],['Днепродзержинск','Каменское'],['Кировоград','Кропивницкий'],['Сєвєродонецьк','Северодонецк'],['Дніпропетровськ','Днепр'],['Кіровоград','Кропивницкий'],['Мукачеве','Мукачево']]){
 city25(a,/[ієї]/i.test(a)||a==='Мукачеве'?1:0,cityKey25(b))
}
function isCity25(g){return topic16(g)==='Города'}
function answer25(g,w){
 const s=clean6(w);
 if(!isCity25(g)||!/^[А-ЯІЇЄҐ]+(?:[ '‐‑‒–—−-][А-ЯІЇЄҐ]+)*$/u.test(s))return s;
 const key=cityKey25(s);
 for(const l of langs16(g)){
  const city=cityNames25[l].get(key);
  if(city)return city
 }
 return s
}
function identity25(w){const k=cityKey25(w);return cityIds25.get(k)||k}
function used25(g,w){
 return isCity25(g)?g.words.some(x=>identity25(x)===identity25(w)):g.words.includes(w)
}
function cityExample25(l){return l?'Київ → Валенсія → Ялта':'Киев → Валенсия → Ялта'}
const nounsExtra25=moreNouns25.split(' ');
function strip25(v){
 const r=v.rule19;
 const title={
  durak:r.transfer?'Переводной':'Подкидной',nines:'От '+(r.center||9),blackjack:r.classic?'Очко · 36 карт':'Блэкджек',
  domino:r.closed?'Без базара':r.market?'Выбор с базара':'Классика',
  chess:r.variant,draughts:r.variant,corridor:v.size+' × '+v.size,
  sudoku:r.coop24?'Вместе':'Дуэль',boxes:v.n+' × '+v.h
 }[v.type];
 const items={
  durak:(r.deck||36)+' карт',nines:(r.deck||36)+' карт',blackjack:r.rounds>1?'Раздача '+v.round24+' из '+r.rounds:r.house?'С дилером':'Без дилера',
  domino:'На столе · '+v.line?.length,chess:'Ходов · '+v.moves25,draughts:'Ходов · '+v.moves25,
  corridor:'Стен на поле · '+v.walls?.length,sudoku:'Заполнено · '+v.cells?.filter(Boolean).length+' / '+v.cells?.length,
  boxes:'Занято · '+v.cells?.filter(Boolean).length+' / '+v.cells?.length
 };
 return node('strip25',art(v.type),el('b',{},title||NAMES[v.type]),el('small',{},items[v.type]))
}
