'use strict';
function languages134(selected,change,disabled,counts=true){
 return node('languages134',...['Русский','Українська'].map((title,l)=>{
  const b=btn('',()=>change(l),selected===l?'selected134':'',disabled);
  b.setAttribute('aria-pressed',String(l===selected));
  b.append(el('b',{},(l===selected?'✓ ':'')+title));
  if(counts)b.append(el('small',{},lex133[l].count.toLocaleString('ru-RU')+(l?' слів і форм':' слов и форм')));
  return b
 }))
}
const ideas134={
 'Персонажи':['Баба-яга|Капитан Немо|Золушка|Гулливер|Робин Гуд|Гамлет|Русалочка|Кощей Бессмертный|Доктор Ватсон|Граф Монте-Кристо|Снежная королева|Дон Кихот','Баба-яга|Капітан Немо|Попелюшка|Гуллівер|Робін Гуд|Гамлет|Русалонька|Котигорошко|Доктор Ватсон|Граф Монте-Крісто|Снігова королева|Дон Кіхот'],
 'Предметы':['Будильник|Микрофон|Электрочайник|Пылесос|Клавиатура|Фонарь|Скейтборд|Рюкзак|Наушники|Пульт|Зонт|Подушка|Термос|Компас|Кофемолка','Будильник|Мікрофон|Електрочайник|Пилосос|Клавіатура|Ліхтар|Скейтборд|Рюкзак|Навушники|Пульт|Парасоля|Подушка|Термос|Компас|Кавомолка'],
 'Профессии':['Пилот|Повар|Учитель|Водолаз|Фокусник|Кондитер|Стоматолог|Курьер|Бариста|Автомеханик|Стример|Каскадёр','Пілот|Кухар|Вчитель|Водолаз|Фокусник|Кондитер|Стоматолог|Кур’єр|Бариста|Автомеханік|Стример|Каскадер'],
 'Места':['Луна|Кинотеатр|Подводная лодка|Школа|Пустыня|Зоопарк|Аэропорт|Пляж|Библиотека|Остров|Музей|Стадион','Місяць|Кінотеатр|Підводний човен|Школа|Пустеля|Зоопарк|Аеропорт|Пляж|Бібліотека|Острів|Музей|Стадіон'],
 'Животные':['Енот|Панда|Лев|Капибара|Сова|Акула|Осьминог|Морж|Кит|Улитка|Хамелеон|Пингвин','Єнот|Панда|Лев|Капібара|Сова|Акула|Восьминіг|Морж|Кит|Равлик|Хамелеон|Пінгвін'],
 'Еда':['Пицца|Вареник|Пончик|Борщ|Шоколад|Мороженое|Пельмень|Огурец|Картошка фри|Бургер|Арбуз|Круассан','Піца|Вареник|Пончик|Борщ|Шоколад|Морозиво|Пельмень|Огірок|Картопля фрі|Бургер|Кавун|Круасан']
};
const topics134=['Микс',...Object.keys(ideas134)];
function pool134(topic,l){
 if(topic==='Микс')return Object.keys(ideas134).flatMap(k=>pool134(k,l));
 const list=ideas134[topic][l].split('|');
 if(topic==='Персонажи'&&!l)list.push(...CHARACTERS);
 if(topic==='Животные')list.push(...(lex6[l].Животные||[]));
 return [...new Set(list)]
}
const tidy134=x=>typeof x==='string'?x.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,' ').trim().replace(/\s+/g,' '):'';
const key134=x=>clean6(tidy134(x)).normalize('NFC').replace(/[^\p{L}\p{N}]/gu,'');
function init134(g,r){
 g.keep16=r.keep16;g.limit16=r.limit16;g.voice=r.voice;g.manual=r.manual;g.topic=r.topic;g.lang=r.lang;g.answers=[[],[]];g.rev134=0;
 const pool=shuffled5(pool134(r.topic,r.lang));
 g.characters=g.manual?['','']:pool.slice(0,2);
 if(g.manual)for(let i=0;i<2;i++)if(bots.has(g.pl[i]))g.characters[1-i]=pool[i]
}
function project134(g,p){
 const other=1-p,setting=g.manual&&g.characters.some(x=>!x)&&g.win===null;
 return {limit16:g.limit16,keep16:g.keep16,voice:g.voice,manual:g.manual,setting,lang:g.lang||0,topic:g.topic||'Микс',rev134:g.rev134||0,
  other:p>=0?g.characters[other]:'',aliases:p>=0?g.answers?.[other]||[]:[],own:g.win!==null&&p>=0?g.characters[p]:'',
  peerReady:p>=0&&!!g.characters[p],guesses:g.guesses,questions:g.questions}
}
function play134(g,p,a){
 const j=1-p,q=g.questions.at(-1),pending=q?.answer===null;
 if((a.id!=null||g.manual)&&a.id!==g.id)return;
 if((a.rev134!=null||g.manual)&&a.rev134!==(g.rev134||0))return;
 if(g.manual&&g.characters.some(x=>!x)){
  if(a.k==='pick134'&&!g.characters[j]){
   const name=tidy134(a.name);
   if(!key134(name)||name.length>60)return;
   g.characters[j]=name;
   g.answers[j]=(Array.isArray(a.aliases)?a.aliases:[]).slice(0,5).map(tidy134).filter(x=>x.length<=60&&key134(x));
  }else if(a.k==='edit134'&&!g.characters[p]){g.characters[j]='';g.answers[j]=[]}
  return
 }
 if(a.k==='ask'&&p===g.turn&&!pending&&tidy134(a.text)){
  g.questions.push({p,text:tidy134(a.text).slice(0,120),answer:null})
 }else if(a.k==='answer'&&pending&&q.p!==p&&['Да','Нет','Не знаю','Скорее да','Скорее нет'].includes(a.text)){
  q.answer=a.text;g.turn=g.keep16&&a.text==="Да"?j:p
 }else if(a.k==='guess'&&p===g.turn&&!pending&&key134(a.w)&&a.w.length<=60){
  g.guesses[p]++;
  if([g.characters[p],...(g.answers?.[p]||[])].some(x=>key134(x)===key134(a.w)))g.win=p;
  else{g.questions.push({p,text:'Попытка · '+tidy134(a.w),answer:'Нет',guess:true});g.turn=j;if(g.limit16&&g.guesses[p]>=g.limit16)g.win=j}
 }else if(a.k==='accept134'&&q?.guess&&q.p!==p&&a.id===g.id&&a.rev134===g.rev134){
  q.answer='Засчитано';g.win=q.p
 }else if(a.k==='voice134'&&g.voice&&!pending&&p!==g.turn&&a.id===g.id&&a.rev134===g.rev134){
  g.win=g.turn
 }else return;
 g.rev134=(g.rev134||0)+1;g.questions=g.questions.slice(-80)
}
let draft134={};
function who134(v,mine){
 const p=v.p,friend=v.players[v.pl[1-p]],q=v.questions.at(-1),pending=q?.answer===null;
 const box=node('who134'),sendAction=(k,data={})=>send({k,id:v.roundId,rev134:v.rev134,...data});
 if(draft134.id!==v.roundId)draft134={id:v.roundId,topic:v.topic};
 const d=draft134;
 const field=(k,label,limit=60)=>{
  const f=el('input',{value:d[k]||'',placeholder:label,ariaLabel:label,maxLength:limit,autocomplete:'off',spellcheck:false,oninput:()=>d[k]=f.value});
  f.dataset.who=k;
  return f
 };
 const title=t=>box.append(el('h2',{},t));
 const note=t=>box.append(el('small',{},t));
 if(v.setting){
  title('Загадай для '+friend);
  note(v.peerReady?'Друг уже выбрал для тебя ответ':'Вы загадываете одновременно');
  if(v.other){
   box.append(node('secret134',el('small',{},'Твой выбор для друга'),el('strong',{},v.other)),btn('Изменить',()=>sendAction('edit134')));
   note('Ждём второй ответ…');return box
  }
  const input=field('name','Персонаж, предмет или что угодно'),alt=field('aliases','Например, велосипед, велик',160);
  const ideas=node('chips7'),msg=el('small',{role:'status'});
  const refresh=()=>{
   const pool=shuffled5(pool134(d.topic,v.lang));
   d.ideas=pool.slice(0,3);
   ideas.replaceChildren(...d.ideas.map(w=>btn(w,()=>{d.name=input.value=w;d.aliases=alt.value='';input.focus()})))
  };
  box.append(choices7(topics134,t=>{d.topic=t;d.ideas=null;render()},t=>t===d.topic));
  if(!d.ideas)refresh();
  else ideas.append(...d.ideas.map(w=>btn(w,()=>{d.name=input.value=w;d.aliases=alt.value='';input.focus()})));
  box.append(node('ideas134',ideas,btn('↻ Ещё идеи',refresh)));
  const form=el('form',{onsubmit:e=>{
   e.preventDefault();
   if(!key134(input.value)){msg.textContent='Добавь хотя бы одну букву или цифру.';return}
   sendAction('pick134',{name:input.value,aliases:alt.value.split(/[,;]/).map(tidy134).filter(Boolean)})
  }},input,el('details',{open:!!d.aliases},el('summary',{},'Другие правильные ответы · до 5 через запятую'),alt),msg,el('button',{type:'submit',className:'primary'},'Загадать'));
  box.append(form);note('Друг увидит свой ответ после завершения раунда.');return box
 }
 if(v.win!==null){
  title('Ответы раунда');
  box.append(node('duet134',...[['Ты',v.own],[friend,v.other]].map(([name,w])=>node('secret134',el('small',{},name),el('strong',{},w)))));
 }else{
  box.append(node('secret134',el('small',{},'Угадывает '+friend),el('strong',{},d.hidden?'•••••':v.other),btn(d.hidden?'Показать':'Скрыть',()=>{d.hidden=!d.hidden;render()})));
  if(pending){
   title(q.text);
   if(q.p===p)note('Ждём ответа от '+friend);
   else box.append(node('chips7',...['Да','Нет','Скорее да','Скорее нет','Не знаю'].map(text=>btn(text,()=>sendAction('answer',{text}),text==='Да'?'primary':''))))
  }else if(mine){
   if(q?.guess&&q.p!==p)box.append(btn('Засчитать ответ друга',()=>{if(confirm('Присудить победу игроку '+friend+'?'))sendAction('accept134')}));
   if(v.voice)box.append(btn('Задал вопрос в Discord',()=>sendAction('ask',{text:'Вопрос в Discord'}),'primary'));
   else box.append(choices7(['Вопрос','Угадать'],s=>{d.guess=s==='Угадать';render()},s=>!!d.guess===(s==='Угадать')));
   const guess=v.voice||d.guess,k=guess?'answer':'question',f=field(k,guess?'Твой вариант ответа':'Например, я живое существо?',guess?60:120);
   box.append(el('form',{className:'send134',onsubmit:e=>{
    e.preventDefault();if(!tidy134(f.value)||guess&&!key134(f.value))return;
    d[k]='';d.guess=false;sendAction(guess?'guess':'ask',guess?{w:f.value}:{text:f.value})
   }},f,el('button',{className:'primary',type:'submit'},guess?'Угадать':'Спросить')));
   note(guess?'Неверная попытка передаёт ход другу.':'Задай вопрос о себе. Enter отправит его другу.')
  }else if(v.voice)box.append(btn('Друг угадал голосом',()=>{if(confirm('Засчитать победу игроку '+friend+'?'))sendAction('voice134')}));
  else note('Ждём вопрос или догадку от '+friend)
 }
 if(p>=0&&!v.setting&&v.win===null){
  if(v.limit16)note('Осталось попыток · '+(v.limit16-v.guesses[p]));
  box.append(field('notes','Мои заметки · видны только мне',250))
 }
 if(v.questions.length)box.append(node('log134',...v.questions.slice().reverse().map(x=>node('entry134',el('small',{},x.p===p?'Ты':friend),el('span',{},x.text),el('b',{},x.answer||'…')))));
 return box
}
