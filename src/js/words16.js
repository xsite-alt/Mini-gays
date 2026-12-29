'use strict';
const cities16=['Москва Киев Одесса Харьков Днепр Львов Запорожье Луцк Полтава Херсон Чернигов Сумы Ровно Хмельницкий Житомир Винница Черкассы Тернополь Ужгород Черновцы Николаев Донецк Кременчуг Кривой-Рог Казань Самара Пермь Омск Томск Уфа Ижевск Иркутск Владивосток Новосибирск Краснодар Курск Воронеж Тула Норильск Екатеринбург Сочи Тверь Ярославль Архангельск Астрахань Челябинск Калуга Оренбург Рязань Саратов Липецк Мурманск Смоленск Волгоград Находка Хабаровск Брянск Сургут Тюмень Анапа Нальчик Минск Витебск Гомель Брест Алматы Астана Тбилиси Ереван Баку Ташкент Берлин Лондон Париж Рим Мадрид Прага Варшава Краков Вена Рига Афины Таллин Вильнюс Анкара Стамбул Токио Пекин Сеул Каир Дубай Неаполь Милан Генуя Лиссабон Амстердам Осло Дублин Барселона Бостон Чикаго Торонто Сидней Шанхай Дели','Київ Одеса Харків Дніпро Львів Запоріжжя Луцьк Полтава Херсон Чернігів Суми Рівне Хмельницький Житомир Вінниця Черкаси Тернопіль Ужгород Чернівці Миколаїв Донецьк Кременчук Умань Кропивницький Маріуполь Луганськ Бровари Буча Ірпінь Ялта Сімферополь Севастополь Мелітополь Краматорськ Нікополь Бердянськ Ковель Костопіль Трускавець Дрогобич Ізмаїл Ніжин Біла-Церква Мукачево Острог Москва Казань Самара Перм Омськ Томськ Уфа Іркутськ Владивосток Новосибірськ Сочі Астрахань Мінськ Вітебськ Гомель Берестя Астана Тбілісі Єреван Баку Ташкент Берлін Лондон Париж Рим Мадрид Прага Варшава Краків Відень Рига Афіни Таллінн Вільнюс Анкара Стамбул Токіо Пекін Сеул Каїр Дубай Неаполь Мілан Генуя Лісабон Амстердам Осло Дублін Барселона Бостон Чикаго Торонто Сідней Шанхай Делі'];
const topics16=['Города','Страны и территории','Имена','Животные','Существительные'];
const packs16=[0,1].map(l=>Object.fromEntries(topics16.map((t,i)=>[t,new Set((i===0?cities16[l].split(' '):i===4?nouns133[l]:lex6[l][t]).map(clean6).filter(w=>w.length>=3&&w.length<=20&&!/[ -]/.test(w)))])));
function topic16(g){return g.current16||g.cfg.category||''}
function langs16(g){return g.cfg.mix?[0,1]:[g.cfg.lang]}
function pool16(g,cat=topic16(g)){
 return [...new Set(langs16(g).flatMap(l=>cat?[...packs16[l][cat]]:nouns133[l]))]
}
function choices16(g){
 return pool16(g).filter(w=>(!g.letter||w.startsWith(g.letter))&&!g.words.includes(w)&&(!g.cfg.ban||!w.includes(g.cfg.ban)))
}
function next16(g,w){
 const r=g.cfg;
 let tail=w.replace(/[ЬЪЫЙ']+$/u,'');
 g.letter=tail.slice(-1);
 if(r.category==='По кругу'){
  const cats=topics16.slice(0,4).filter(t=>pool16(g,t).some(x=>x.startsWith(g.letter)&&!g.words.includes(x)&&!x.includes(r.ban||'!')));
  g.current16=rnd(cats)||rnd(topics16.slice(0,4))
 }
 if(r.link==='Две буквы'&&tail.length>=2&&choices16(g).some(x=>x.startsWith(tail.slice(-2))))g.letter=tail.slice(-2);
 if(r.link==='Жребий'||topic16(g)&&!choices16(g).length){
  g.letter='';const pool=choices16(g);
  if(pool.length)g.letter=rnd(pool)[0];
  else{const top=Math.max(...g.points.filter((_,i)=>!g.out133.includes(i)));const winners=g.points.flatMap((x,i)=>x===top&&!g.out133.includes(i)?[i]:[]);g.win=winners.length===1?winners[0]:'draw';g.reason133='Набор исчерпан'}
 }
}
function check16(g,w){
 const r=g.cfg,cat=topic16(g),ls=langs16(g).filter(l=>l?/^[А-ЩЬЮЯЄІЇҐ]+(?:'[А-ЩЬЮЯЄІЇҐ]+)*$/.test(w):/^[А-Я]+$/.test(w));
 if(!ls.length||w.length<3||w.length>20)return 'Нужно одно слово от 3 до 20 знаков.';
 if(g.letter&&!w.startsWith(g.letter))return 'Нужно начать с «'+g.letter+'».';
 if(g.words.includes(w))return 'Это слово уже было.';
 if(!next133(w))return 'Выбери другое окончание.';
 if(r.ban&&w.includes(r.ban))return 'Запрещённая буква · '+r.ban;
 if(cat)return ls.some(l=>packs16[l][cat]?.has(w))?'':'Нет в игровой подборке «'+cat+'».';
 if(!r.strict||ls.some(l=>dictionary6[l].has(w)||inLex133(l,w)))return '';
 return ls.some(l=>!lex133[l].data)?'Дождись загрузки словаря.':'Нет в словаре. Ход остаётся у тебя.'
}
function seconds16(g){
 const r=g.cfg;
 if(r.clock==='Шахматы')return g.bank16[g.turn]/1000;
 if(r.clock==='Бомба')return 7+Math.floor(Math.random()*Math.max(1,r.limit-6));
 if(r.clock==='Ускорение')return Math.max(5,r.limit-2*Math.floor(g.words.length/g.pl.length));
 return r.limit
}
function tools16(v,box,mine){
 const r=v.cfg,cat=topic16(v);
 const tags=[cat||'Все слова',r.mix?'RU + UA':r.lang?'UA':'RU',r.link,r.limit?r.clock:'',r.ban?'Без «'+r.ban+'»':'',r.endless?'Вместе · '+v.words.length:''].filter(Boolean);
 box.append(node('tags16',...tags.map(x=>el('span',{},x))));
 if(v.win!==null){
  const best=v.words.reduce((a,w)=>w.length>a.length?w:a,'');
  if(best)box.append(el('b',{},'Самое длинное · '+best+' ('+best.length+')'));return
 }
 if(!mine)return;
 const opts=choices16(v),label=el('small',{},'В подборке продолжений · '+opts.length);
 box.append(node('row',label,opts.length?btn('Подсказка',()=>{label.textContent='Начало · '+rnd(opts).slice(0,2)+'…'}):null))
}
function replay16(v){
 const n=v.o.n,rows=v.timeline16;
 const bar=el('input',{type:'range',min:1,max:rows.length,value:rows.length,ariaLabel:'Ход боя'}),title=el('p',{}),map=node('seaMap16');
 map.style.gridTemplateColumns='repeat('+n+',1fr)';
 function frame(){
  const [p,power,i]=rows[bar.value-1],cells=new Map();
  rows.slice(0,+bar.value).forEach(([s,k,x,marks],j)=>{if(s===p)for(const [c,hit] of marks)cells.set(c,[hit,j===bar.value-1])});
  title.textContent=bar.value+' / '+rows.length+' · '+v.players[v.pl[p]]+' · '+(powers6[power]?.[0]||({fix16:'Ремонт',emp16:'ЭМИ'})[power]||'Выстрел')+(i<0?'':' · '+coord6(n,i));
  map.replaceChildren(...Array.from({length:n*n},(_,c)=>{
   const [hit,last]=cells.get(c)||[];
   return el('i',{className:last?'lit16':''},hit===undefined?'':hit?'×':'·')
  }))
 }
 bar.oninput=frame;frame();
 return el('details',{className:'log65'},el('summary',{},'Повтор боя · BETA'),title,map,bar)
}
function near16(a,b){
 if(b.length<4||Math.abs(a.length-b.length)>1||a===b)return false;
 let i=0;while(a[i]===b[i])i++;
 return a.slice(i+Number(a.length>=b.length))===b.slice(i+Number(b.length>=a.length))
}
function sketch16(){
 const lines=visible132(view.lines),dlg=el('dialog',{}),paper=el('canvas',{width:640,height:480});
 paper.style.cssText='width:min(70vw,640px);display:block;background:white';
 dlg.append(paper,btn('Закрыть',()=>dlg.close()));document.body.append(dlg);dlg.onclose=()=>dlg.remove();dlg.showModal();
 const c=paper.getContext('2d');let i=0;
 function draw(){
  if(!dlg.open)return;
  const end=Math.min(lines.length,i+Math.ceil(lines.length/240));
  while(i<end)stroke(lines[i++],c);
  if(i<lines.length)requestAnimationFrame(draw)
 }
 draw()
}
function damaged16(fleet,hits){
 return fleet.find(s=>s.some(c=>hits.includes(c))&&s.some(c=>!hits.includes(c)))?.find(c=>hits.includes(c))
}
