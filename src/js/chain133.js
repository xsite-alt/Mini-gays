'use strict';
// Each edge stores a letter and a variable-length backwards offset.
// Low bit of the offset marks a complete word. Lookups don't unpack the list.
const lex133=[
 {abc:'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',count:2992419,root:1769003,lang:'ru'},
 {abc:"АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ'",count:3548330,root:2510782,lang:'uk'}
];
const codes133=new Uint8Array(128);
[...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'].forEach((s,i)=>codes133[s.charCodeAt(0)]=i);
function inLex133(l,w){
 const {abc,root,data}=lex133[l];
 if(!data||!w)return false;
 let offset=root,end=false;
 for(const ch of w){
  const letter=abc.indexOf(ch);
  if(letter<0)return false;
  let p=offset,edges=codes133[data.charCodeAt(p++)],found=false;
  while(edges--){
   const label=codes133[data.charCodeAt(p++)];
   let n=0,shift=0,b;
   do{b=codes133[data.charCodeAt(p++)];n|=(b&31)<<shift;shift+=5}while(b&32);
   if(label===letter){offset-=n>>1;end=!!(n&1);found=true;break}
  }
  if(!found)return false
 }
 return end
}
function loadLex133(l,data){
 const d=lex133[l];d.data=data;
 if(!inLex133(l,l?'СЛОВО':'ТАРТАР')){d.data=null;d.failed=true}
 if(view&&['chain','hang'].includes(view.type)){
  if(owner&&G?.type==='chain'&&!G.setup9&&langs16(G).includes(l))sync();
  else render()
 }
}
function request133(l){
 const d=lex133[l];if(d.loading||d.data||d.failed)return;
 d.loading=true;
 const script=el('script',{src:'assets/lex/'+d.lang+'133.js',onerror:()=>{
  d.failed=true;if(view&&['chain','hang'].includes(view.type))render()
 }});
 document.head.append(script)
}
function count133(l){
 const d=lex133[l];
 request133(l);
 if(d.failed)return btn('Словарь не загрузился · Повторить',()=>{d.loading=d.failed=false;request133(l);render()});
 return el('small',{className:'dict133'},d.count.toLocaleString('ru-RU')+' слов и форм'+(d.data?' · загружено':' · загрузка…'))
}
const big133='Большой словарь';
shelves6[big133]=['',''];
nouns133.forEach((words,l)=>{
 lex6[l][big133]=words;
 for(const w of words)dictionary6[l].add(w)
});
const bankCache133=new Map();
NAMES.chain='Слова';INFO.chain=['А','Слово на последнюю букву'];
guides9.chain='По очереди называйте слова на последнюю букву. Повторяться нельзя.';
pictures.chain=['#65ddca','<g transform="rotate(-12 22 35)"><rect x="3" y="10" width="37" height="47" rx="9" fill="#86f5dc"/><path d="M12 44l9-23 9 23M16 36h11" fill="none" stroke="#214855" stroke-width="4"/></g><g transform="rotate(9 54 37)"><rect x="38" y="19" width="35" height="44" rx="9" fill="#b9a6ff"/><path d="M63 29H49v23h8a6 6 0 1 0 0-12h-8" stroke="#47377b" stroke-width="4" fill="none"/></g>'];
palette10.chain=['#55ebc8','#aa8bff'];DUEL.push('chain');EXTRA.push('chain');
function initChain133(g,r={}){
 g.cfg=config9('chain',r,g.pl?.length);g.words=[];g.skipPlayers=[];g.authors=[];g.out133=[];g.points=Array(g.pl?.length||2).fill(0);g.letter='';g.deadline133=0;g.error133='';
 g.faces16=[];g.bank16=g.points.map(()=>g.cfg.limit*1000);
 if(g.cfg.category==='По кругу')g.current16=rnd(topics16.slice(0,4));
 if(g.cfg.link==='Жребий')next16(g,'')
}
function next133(w){return w.replace(/[ЬЪЫЙ']+$/u,'').slice(-1)}
function validate133(g,w){
 return check16(g,w)
}
function nextPlayer133(g){
 for(let d=1;d<=g.pl.length;d++){
  const i=(g.turn+d)%g.pl.length;
  if(!g.out133?.includes(i))return i
 }
}
function drop133(g,p,reason){
 g.out133??=[];
 if(g.out133.includes(p))return;
 g.out133.push(p);
 g.notice133=players[g.pl[p]]+' · '+reason;
 if(p===g.turn){
  g.turn=nextPlayer133(g);g.deadline133=0;g.error133=''
 }
 if(g.pl.length-g.out133.length===1){g.win=g.cfg.endless?'draw':g.turn;g.reason133=reason}
}
function leaveChain133(g,s){
 const p=g.pl.indexOf(s);
 if(g.win===null)drop133(g,p,'Игрок вышел');
 const shift=i=>i>p?i-1:i;
 g.bank16?.splice(p,1);g.pl.splice(p,1);g.points.splice(p,1);
 g.out133=(g.out133||[]).filter(i=>i!==p).map(shift);
 g.turn=shift(g.turn)%g.pl.length;g.start=shift(g.start)%g.pl.length;
 if(typeof g.win==='number')g.win=shift(g.win)
}
let timeout133;
function clock133(){
 clearTimeout(timeout133);
 const g=G;
 if(g?.type!=='chain'||g.win!==null||g.setup9||!g.cfg.limit)return;
 if(g.cfg.strict&&!g.cfg.category&&langs16(g).some(l=>!lex133[l].data&&!lex133[l].failed))return;
 g.deadline133||=Date.now()+seconds16(g)*1000;
 const left=g.deadline133-Date.now();
 if(left<=0){drop133(g,g.turn,'Время вышло');clock133()}
 else timeout133=setTimeout(()=>{if(g===G)sync()},left+10)
}
function playChain133(g,p,a){
 if(p!==g.turn||a.id!==g.id||a.seq!==g.words.length||g.win!==null)return;
 clock133();if(g.win!==null||p!==g.turn)return;
 if(a.k==='skip24'&&g.cfg.skip24&&!g.skipPlayers.includes(g.pl[p])){
  if(g.cfg.clock==='Шахматы'&&g.deadline133)g.bank16[p]=Math.max(0,g.deadline133-Date.now());
  g.skipPlayers.push(g.pl[p]);g.notice133=players[g.pl[p]]+' · пропуск';g.turn=nextPlayer133(g);g.deadline133=0;g.error133='';return
 }
 if(a.k==='give133'){drop133(g,p,'Сдача');return}
 if(a.k!=='word133'||typeof a.w!=='string'||a.w.length>64)return;
 const w=answer25(g,a.w);
 g.error133=validate133(g,w);if(g.error133)return;
 if(g.cfg.clock==='Шахматы'&&g.deadline133)g.bank16[p]=Math.max(0,g.deadline133-Date.now());
 (g.faces16??=[]).push(avatars[g.pl[p]]);(g.authors??=[])[g.words.length]=players[g.pl[p]];g.notice133='';g.words.push(w);g.deadline133=0;
 g.points[p]+=g.cfg.bonus&&cityKey25(w).length>=8?2:1;next16(g,w);
 if(g.win!==null)return;
 if(!g.cfg.endless&&g.points[p]>=g.cfg.goal)g.win=p;
 else g.turn=nextPlayer133(g)
}
function chainBot133(g){
 const pool=choices16(g),level=crew15.get(g.pl[g.turn])?.level??1;
 const w=level>=2?pool.reduce((a,b)=>a.length>b.length?a:b,''):rnd(pool);
 act(g.pl[g.turn],{k:w?'word133':'give133',id:g.id,seq:g.words.length,w});sync()
}
const draft133={};
function chainUI133(v,mine){
 const l=v.cfg.lang,done=v.win!==null,last=v.words.at(-1),n=v.words.length;
 const box=node('chain133'+(isCity25(v)?' cities25':'')),key=v.roundId+'-'+n+'-'+v.pl[v.turn];
 if(draft133.key!==key)Object.assign(draft133,{key,text:''});
 const trio=v.pl.length>=3,next=nextPlayer133(v);
 box.append(node('duo133'+(trio?' trio135':''),...v.pl.map((s,i)=>{
  const out=v.out133?.includes(i),active=i===v.turn&&!done;
  const label=out?'Выбыл':done?(v.win===i?'Победа':'Финиш'):active?'Ходит':i===next?'Следующий':'В очереди';
  return node('side133'+(active||v.win===i?' current133':'')+(out?' out135':''),avatar4(v.avatars[s]),el('span',{},v.players[s]),el('b',{},v.points[i]+(v.cfg.endless?'':' / '+v.cfg.goal)),...(trio?[el('small',{},label)]:[]))
 })));
 if(v.notice133&&!done)box.append(el('small',{role:'status'},v.notice133));
 if(isCity25(v))box.append(node('passport25',el('b',{},'Города мира'),el('span',{},pool16(v).length.toLocaleString('ru-RU')+' названий'),el('span',{},'Ход '+(done?n:n+1))));
 const focus=node('focus25');box.append(focus);
 const time=el('strong',{});focus.append(node('head133',el('span',{},done?'Игра завершена':last?(v.letter.length>1?'Начни с':'Следующая буква'):isCity25(v)?'Первый город':'Первое слово'),time));
 if(v.left133&&!done){
  const end=Date.now()+v.left133;
  const tick=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000));time.textContent=s+' с';time.className=s<=5?'bad6':''};
  tick();timer=setInterval(tick,150)
 }
 if(done)focus.append(el('h2',{},v.reason133||'Цель достигнута'));
 else focus.append(node('letter133',v.letter||'А–Я'));
 if(last){
  const i=last.lastIndexOf(v.letter);
  focus.append(i<0||!v.letter?node('last133',last):node('last133',last.slice(0,i),el('b',{},v.letter),last.slice(i+v.letter.length)))
 }else focus.append(el('p',{},isCity25(v)?cityExample25(l):l?'Наприклад, місто → озеро':'Например, привет → торт → тартар → рот'));
 tools16(v,box,mine);
 if(!v.cfg.category){if(v.cfg.strict)box.append(...langs16(v).map(count133));else box.append(el('small',{},'Свободный ввод'))}
 if(mine){
  const feedback=el('small',{role:'status',className:'bad6'},v.error133||'');
  const input=el('input',{type:'text',value:draft133.text,placeholder:isCity25(v)?(v.letter?'Город на «'+v.letter+'»':'Введите город'):v.letter?'Слово на «'+v.letter+'»':'Любое слово',ariaLabel:'Твоё слово',maxLength:isCity25(v)?48:20,autocomplete:'off',spellcheck:false,oninput:e=>{draft133.text=e.target.value;feedback.textContent=used25(v,draft133.text)?'Это слово уже было.':''}});
  const act=(k,w)=>send({k,w,seq:n,id:v.roundId});
  const form=el('form',{className:'answer133',onsubmit:e=>{
   e.preventDefault();const chars=l?'йцукенгшщзхїфівапролджєячсмитьбю':'йцукенгшщзхъфывапролджэячсмитьбю';
   if(/[a-z]/i.test(input.value)){
    const keys="qwertyuiop[]asdfghjkl;'zxcvbnm,.";
    input.value=draft133.text=[...input.value.toLowerCase()].map(c=>chars[keys.indexOf(c)]||c).join('')
   }
   const w=answer25(v,input.value),err=validate133(v,w);
   if(err){feedback.textContent=err;input.focus();return}
   act('word133',w)
  }},input,el('button',{className:'primary',type:'submit'},'Ответить ↵'));
  box.append(form,feedback,v.cfg.skip24&&!v.skipPlayers.includes(v.pl[v.p])?btn('Пропустить · 1 раз',()=>act('skip24')):'',btn('Сдаться',()=>{if(confirm(trio&&!v.out133?.length?'Выйти из борьбы? Остальные продолжат вдвоём.':'Сдать партию?'))act('give133')},'resign133'));
  if(innerWidth>720)requestAnimationFrame(()=>{if(input.isConnected&&!document.querySelector('dialog[open]'))input.focus({preventScroll:true})})
 }
 if(n){
  const longest=v.words.reduce((a,b)=>a.length>=b.length?a:b);
  box.append(el('small',{},'Самое длинное · '+longest.toLowerCase()+' ('+longest.length+') · '+(v.authors?.[v.words.indexOf(longest)]||'')))
 }
 if(n)box.append(el('b',{},'Цепочка · '+n),node('trail133',...v.words.map((w,i)=>el('span',{title:v.authors?.[i]??v.players[v.pl[(v.start+i)%v.pl.length]]},(v.faces16?.[i]||'')+' '+w.toLowerCase())).reverse()));
 if(!done&&isCity25(v))box.append(el('small',{},'Можно писать через пробел или дефис. Варианты одного города считаются повтором.'));
 else if(!done)box.append(el('small',{},l?'Наприкінці пропускаємо Ь і Й.':'В конце пропускаем Ь, Ъ, Ы и Й. Ё считается Е.'));
 return box
}
