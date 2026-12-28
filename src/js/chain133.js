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
  if(owner&&G?.type==='chain'&&!G.setup9&&G.cfg.lang===l)sync();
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
NAMES.chain='Слова · BETA';INFO.chain=['А','Слово на последнюю букву'];
guides9.chain='По очереди называйте слова на последнюю букву. Повторяться нельзя.';
pictures.chain=['#65ddca','<g transform="rotate(-12 22 35)"><rect x="3" y="10" width="37" height="47" rx="9" fill="#86f5dc"/><path d="M12 44l9-23 9 23M16 36h11" fill="none" stroke="#214855" stroke-width="4"/></g><g transform="rotate(9 54 37)"><rect x="38" y="19" width="35" height="44" rx="9" fill="#b9a6ff"/><path d="M63 29H49v23h8a6 6 0 1 0 0-12h-8" stroke="#47377b" stroke-width="4" fill="none"/></g>'];
palette10.chain=['#55ebc8','#aa8bff'];DUEL.push('chain');EXTRA.push('chain');
function initChain133(g,r={}){
 g.cfg=config9('chain',r);g.words=[];g.points=[0,0];g.letter='';g.deadline133=0;g.error133=''
}
function next133(w){return w.replace(/[ЬЪЫЙ']+$/u,'').slice(-1)}
function validate133(g,w){
 const l=g.cfg.lang;
 if(w.length<3||w.length>20||!(l?/^[А-ЩЬЮЯЄІЇҐ]+(?:'[А-ЩЬЮЯЄІЇҐ]+)*$/:/^[А-Я]+$/).test(w))return 'Введи одно слово от 3 до 20 знаков на выбранном языке.';
 if(g.letter&&!w.startsWith(g.letter))return 'Нужно слово на «'+g.letter+'».';
 if(g.words.includes(w))return 'Это слово уже было. Попробуй другое.';
 if(!next133(w))return 'Выбери слово с другой концовкой.';
 if(g.cfg.strict&&!dictionary6[l].has(w)&&!inLex133(l,w))return lex133[l].data?'Слова нет в словаре. Ход остаётся у тебя.':'Дождись загрузки словаря.';
 return ''
}
let timeout133;
function clock133(){
 clearTimeout(timeout133);
 const g=G;
 if(g?.type!=='chain'||g.win!==null||g.setup9||!g.cfg.limit)return;
 if(g.cfg.strict&&!lex133[g.cfg.lang].data)return;
 g.deadline133||=Date.now()+g.cfg.limit*1000;
 const left=g.deadline133-Date.now();
 if(left<=0){g.win=1-g.turn;g.reason133='Время вышло'}
 else timeout133=setTimeout(()=>{if(g===G)sync()},left+10)
}
function playChain133(g,p,a){
 if(p!==g.turn||a.id!==g.id||a.seq!==g.words.length||g.win!==null)return;
 clock133();if(g.win!==null)return;
 if(a.k==='give133'){g.win=1-p;g.reason133='Игрок сдался';return}
 if(a.k!=='word133'||typeof a.w!=='string'||a.w.length>64)return;
 const w=clean6(a.w);
 g.error133=validate133(g,w);if(g.error133)return;
 g.words.push(w);g.letter=next133(w);g.deadline133=0;
 if(++g.points[p]>=g.cfg.goal)g.win=p;
 g.turn=1-p
}
function chainBot133(g){
 const w=nouns133[g.cfg.lang].find(w=>!validate133(g,w));
 act(g.pl[g.turn],{k:w?'word133':'give133',id:g.id,seq:g.words.length,w});sync()
}
const draft133={};
function chainUI133(v,mine){
 const l=v.cfg.lang,done=v.win!==null,last=v.words.at(-1),n=v.words.length;
 const box=node('chain133'),key=v.roundId+'-'+n;
 if(draft133.key!==key)Object.assign(draft133,{key,text:''});
 box.append(node('duo133',...v.pl.map((s,i)=>node('side133'+(i===v.turn&&!done?' current133':''),avatar4(v.avatars[s]),el('span',{},v.players[s]),el('b',{},v.points[i]+' / '+v.cfg.goal)))));
 const time=el('strong',{});box.append(node('head133',el('span',{},done?'Игра завершена':last?'Следующая буква':'Первое слово'),time));
 if(v.left133&&!done){
  const end=Date.now()+v.left133;
  const tick=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000));time.textContent=s+' с';time.className=s<=5?'bad6':''};
  tick();timer=setInterval(tick,150)
 }
 if(done)box.append(el('h2',{},v.reason133||'Цель достигнута'));
 else box.append(node('letter133',v.letter||'А–Я'));
 if(last){
  const i=last.lastIndexOf(v.letter);
  box.append(node('last133',last.slice(0,i),el('b',{},last[i]),last.slice(i+1)))
 }else box.append(el('p',{},l?'Наприклад, місто → озеро':'Например, привет → торт → тартар → рот'));
 if(v.cfg.strict)box.append(count133(l));else box.append(el('small',{},'Свободный ввод'));
 if(mine){
  const feedback=el('small',{role:'status',className:'bad6'},v.error133||'');
  const input=el('input',{type:'text',value:draft133.text,placeholder:v.letter?'Слово на «'+v.letter+'»':'Любое слово',ariaLabel:'Твоё слово',maxLength:20,autocomplete:'off',spellcheck:false,oninput:e=>{draft133.text=e.target.value;feedback.textContent=''}});
  const act=(k,w)=>send({k,w,seq:n,id:v.roundId});
  const form=el('form',{className:'answer133',onsubmit:e=>{
   e.preventDefault();const w=clean6(input.value),err=validate133(v,w);
   if(err){feedback.textContent=err;input.focus();return}
   act('word133',w)
  }},input,el('button',{className:'primary',type:'submit'},'Ответить ↵'));
  box.append(form,feedback,btn('Сдаться',()=>{if(confirm('Сдать партию?'))act('give133')},'resign133'));
  if(innerWidth>720)requestAnimationFrame(()=>{if(input.isConnected&&!document.querySelector('dialog[open]'))input.focus({preventScroll:true})})
 }
 if(n)box.append(el('b',{},'Цепочка · '+n),node('trail133',...v.words.map((w,i)=>el('span',{title:v.players[v.pl[(v.start+i)%2]]},w.toLowerCase())).reverse()));
 if(!done)box.append(el('small',{},l?'Наприкінці пропускаємо Ь і Й.':'В конце пропускаем Ь, Ъ, Ы и Й. Ё считается Е.'));
 return box
}
