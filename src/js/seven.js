'use strict';
const latin7='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letters7=g=>/^[A-Z]/.test(g.word)?latin7:abc6(g.o.lang);
const recent7=[];
function sample7(pool){
 const items=pool.filter(x=>!recent7.includes(x));
 const w=rnd(items.length?items:pool);
 recent7.unshift(w);recent7.length=Math.min(50,recent7.length);return w
}
for(const k of Object.keys(packs7))THEMES[k]=packs7[k][0].split(' ');
THEMES['Герои фильмов']=[...new Set([...THEMES['Герои фильмов'],...CHARACTERS,'Антон Чигур','Робин Гуд','Граф Монте-Кристо','Доктор Ватсон','Капитан Немо','Дон Кихот','Алиса','Гулливер'])];
THEMES.Фильмы.push(...THEMES['Кино и сериалы'],'Зелёная миля','Один дома','Назад в будущее','Остров проклятых','Бойцовский клуб');
THEMES.Локации=PLACES;
for(const k of ['Животные','Спорт','Космос','Музыка','Природа','Автомобили','На воде'])THEMES[k]=lex6[0][k];
const team7=(s,v)=> (v?Object.keys(v.players).map(Number).filter(i=>!v.spectators?.[i]):seats()).indexOf(s)%2;
const choices7=(xs,fn,on,locked=false)=>node('chips7',...xs.map(x=>btn(String(x),()=>fn(x),on(x)?'primary':'',locked)));
function topics7(v){
 const panel=el('details',{className:'panel7',open:!!ui6.topicsOpen,ontoggle:e=>ui6.topicsOpen=e.target.open},
 el('summary',{},'Темы · '+v.topics.join(', ')),choices7(Object.keys(THEMES),t=>send({k:'topic',t}),t=>v.topics.includes(t),me!==v.lead));return panel
}
function alias7(v,add){
 const ids=Object.keys(v.players).map(Number).filter(i=>!v.spectators?.[i]);
 if(!v.left&&me===v.lead&&ids.length>=4)add(btn(v.team?'Команды · вкл':'Каждый за себя',()=>send({k:'team7'}),'mode7'));
 if(v.team)add(node('teams7',...[0,1].map(i=>{
 const members=ids.filter(s=>team7(s,v)===i);return node('panel7',el('strong',{},'Команда '+(i+1)+' · '+members.reduce((n,s)=>n+(v.scores[s]||0),0)),el('p',{},members.map(s=>v.players[s]).join(' · ')))})));
 if(v.summary?.length)add(node('panel7',el('b',{},'Угадано '+v.summary.filter(x=>x.s!==null).length+' из '+v.summary.length),node('chips7',...v.summary.map(x=>el('span',{className:x.s===null?'bad6':''},x.word+' · '+(x.s===null?'пропуск':v.players[x.s]||'игрок'))))))
}
function spyGame7(all,by){
 return {type:'spy',by,win:null,in:all,phase:'setup',spy:null,place:'',votes:{},out:null,ready7:[],opened:[],cfg:{cats:['Локации'],minutes:3,two:false,hide:false,level:0,custom:[]}}
}
const isSpy7=(g,s)=>s===g.spy||s===g.second;
const ready7=g=>g.in.filter(s=>g.ready7.includes(s)||dev&&bots.has(s));
function deal7(g){
 const c=g.cfg,pool=c.cats.flatMap(k=>(k==='Свои'?c.custom:THEMES[k]).map(w=>({w,k})));
 const options=pool.filter(({w})=>!c.level||(c.level===1?w.length<=7:w.length>7));
 const list=options.length?options:pool;
 if(!list.length)return;
 g.place=sample7(list.map(x=>x.w));g.category=list.find(x=>x.w===g.place).k;
 g.spy=rnd(g.in);g.second=c.two&&g.in.length>=5?rnd(g.in.filter(i=>i!==g.spy)):null;
 g.phase='deal';g.votes={};g.opened=g.in.filter(i=>dev&&bots.has(i));g.revotes=0
}
function advance7(g){
 if(g.phase==='deal'&&g.in.every(s=>g.opened.includes(s))){
  g.phase='talk';g.until=Date.now()+3000+g.cfg.minutes*60000;
  setTimeout(()=>{if(G===g&&g.phase==='talk')sync()},g.until-Date.now()+20)
 }
 if(g.phase==='talk'&&!g.paused65&&Date.now()>=g.until)g.phase='vote'
}
function spyView7(g,s){
 if(owner)advance7(g);
 const end=g.win!==null;
 return {phase:g.phase,by:g.by,cfg:{...g.cfg,custom:s===g.by?g.cfg.custom:[]},ready7:ready7(g),opened:g.opened.includes(s),total:g.opened.length,left:g.paused65||Math.max(0,(g.until||0)-Date.now()),category:!g.cfg.hide||end?g.category:'',second:end?g.second:null,ballots:end?g.votes:null}
}
function special7(g,s,a){
 if(['menu','name','avatar'].includes(a.k))return false;
 if(g.prep){
  if(a.k==='begin7'){if(s===(g.pl?.[0]??g.lead))g.prep=false;return true}
  if(['choose','flip','stop','lines','newword','guess'].includes(a.k)){
   if(s!==(g.pl?.[0]??g.lead))return true;
   g.prep=false
  }
 }
 if(g.type==='spy'&&g.win===null){
  if(!g.in.includes(s))return true;
  advance7(g);
  if(g.phase==='setup'){
   const c=g.cfg;
   if(s===g.by&&a.k==='cfg7'){
    if(a.cat&&Object.hasOwn(THEMES,a.cat))c.cats=c.cats.includes(a.cat)?c.cats.filter(x=>x!==a.cat):[...c.cats,a.cat];
    if(typeof a.words==='string'){c.custom=[...new Set(a.words.slice(0,1500).split(/[,;\n]/).map(x=>x.trim().slice(0,48)).filter(Boolean))];c.cats=c.custom.length?['Свои']:['Локации']}
    if([1,3,5,10].includes(a.minutes))c.minutes=a.minutes;
    if([0,1,2].includes(a.level))c.level=a.level;
    if(a.toggle==='two'||a.toggle==='hide')c[a.toggle]=!c[a.toggle];
    g.ready7=[]
   }
   if(a.k==='ready7')g.ready7=g.ready7.includes(s)?g.ready7.filter(i=>i!==s):[...g.ready7,s];
   if(a.k==='deal7'&&s===g.by&&ready7(g).length===g.in.length)deal7(g);
   return true
  }
  if(a.k==='open7'&&g.phase==='deal'&&!g.opened.includes(s)){g.opened.push(s);advance7(g);return true}
  if(g.phase==='talk'&&a.k==='vote7'&&s===g.by)g.phase='vote';
  if(a.k==='guess')return !['talk','vote'].includes(g.phase);
  return g.phase!=='vote'
 }
 if(a.k==='team7'&&g.type==='alias'&&s===g.lead&&g.until<=Date.now()&&seats().length>=4)g.team=!g.team;
 if(g.pl?.[0]===s&&g.win===null){
  if(g.type==='memory'&&a.k==='deck7'&&!g.moves&&!g.open.length&&Object.hasOwn(decks7,a.deck)){g.deck=a.deck;g.cards=deck7(Math.sqrt(g.cards.length),g.deck)}
  if(g.type==='precision'&&a.k==='blind7'&&g.results.every(x=>x===null))g.blind=!g.blind
 }
 return false
}
let shown7='';
function spyUI7(v,add){
 const box=node('panel7 dossier7'),host=v.by===me,c=v.cfg,action=(k,data={})=>send({k,...data}),cfg=data=>action('cfg7',data);
 add(box);
 if(v.win!==null){
  box.append(el('h2',{},v.win==='spy'?'Победа разведки':'Победа мирных'),el('h1',{},v.place),el('p',{},'Шпионы · '+[v.spy,v.second].filter(x=>x!=null).map(s=>v.players[s]).join(', ')),
  ...Object.entries(v.ballots||{}).map(([s,t])=>el('div',{},v.players[s]+' → '+v.players[t])),btn('Новая партия',()=>action('again'),'primary'));return
 }
 if(v.phase==='setup'){
  const input=el('textarea',{placeholder:'Свои слова через запятую',value:c.custom.join(', '),maxLength:1500});
  box.append(el('small',{},'ПОДГОТОВКА   /   '+v.in.length+' игроков'),el('h2',{},'Выберите темы'),
  choices7(Object.keys(THEMES),cat=>cfg({cat}),x=>c.cats.includes(x),!host),
  host?el('details',{},el('summary',{},'Свой набор · '+c.custom.length),input,btn('Применить',()=>cfg({words:input.value}))):el('p',{},'Темы · '+c.cats.join(', ')),
  node('chips7',choices7([1,3,5,10].map(x=>x+' мин'),x=>cfg({minutes:parseInt(x)}),x=>parseInt(x)===c.minutes,!host),
  choices7(['Все','Короткие','Длинные'],x=>cfg({level:['Все','Короткие','Длинные'].indexOf(x)}),x=>x===['Все','Короткие','Длинные'][c.level],!host)),
  node('chips7',btn(c.hide?'Тема скрыта':'Тема видна',()=>cfg({toggle:'hide'}),'',!host),btn(c.two&&v.in.length>=5?'2 шпиона':'1 шпион',()=>cfg({toggle:'two'}),'',!host||v.in.length<5)),
  el('small',{},v.in.map(s=>(v.ready7.includes(s)?'✓ ':'○ ')+v.players[s]).join('   ·   ')),
  node('chips7',btn(v.ready7.includes(me)?'Отменить готовность':'Я готов',()=>action('ready7')),host?btn('Раздать роли',()=>action('deal7'),'primary',!c.cats.length||v.ready7.length!==v.in.length):''));return
 }
 const shown=v.opened&&shown7===v.roundId,clock=el('b',{className:'timer7'});
 box.append(el('small',{},v.category||'СЕКРЕТНО'),el('h1',{className:'file7'},shown?(v.isSpy?'Ты шпион':v.place):'Досье закрыто'),
 btn(shown?'Скрыть роль':'Открыть роль',()=>{shown7=shown?'':v.roundId;if(!v.opened)action('open7');else render()},'primary'));
 if(v.phase==='deal'){box.append(el('p',{},'Открыли досье · '+v.total+' / '+v.in.length));return}
 if(v.phase==='talk'){
  const end=Date.now()+v.left,tick=()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));clock.textContent=n>c.minutes*60?'Начало через '+(n-c.minutes*60):'Обсуждение · '+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
  tick();timer=setInterval(tick,200);box.append(clock,el('p',{},'Задавайте вопросы по очереди в Discord.'));
  if(host)box.append(btn('К голосованию',()=>action('vote7')))
 }else{
  box.append(el('h2',{},v.revotes?'Голоса разделились. Ещё раз!':'Кто шпион?'),node('agents7',...v.in.filter(s=>s!==me).map(s=>el('button',{className:v.myVote===s?'primary':'',onclick:()=>action('vote',{s})},framed(v.avatars[s]),v.players[s]))))
 }
 if(v.isSpy&&shown){const answer=el('input',{placeholder:'Секретное слово',autocomplete:'off'});box.append(node('chips7',answer,btn('Угадать · 1 шанс',()=>{if(answer.value.trim())action('guess',{w:answer.value})})))}
}

// Each command carries endpoints, colour, width, tool and a shared stroke id.
const ink7={color:'#242137',width:5,tool:0,id:0};
const pens7=['Кисть','Маркер','Ластик','Линия','Круг','Рамка','Стрелка','Заливка','Пипетка'];
function valid7(l){
 return Array.isArray(l)&&[4,8].includes(l.length)&&l.slice(0,4).every((x,i)=>Number.isFinite(x)&&x>=0&&x<=(i%2?480:640))&&(l.length===4||(/^#[a-f0-9]{6}$/i.test(l[4])&&Number.isInteger(l[5])&&l[5]>0&&l[5]<=48&&Number.isInteger(l[6])&&l[6]>=0&&l[6]<=7&&Number.isSafeInteger(l[7])))
}
function inkAction7(g,a){
 if(a.paper&&a.paper!==g.paper)return;
 g.redo??=[];
 if(a.k==='lines'&&Array.isArray(a.ls)&&g.lines.length+a.ls.length<=3100){
  g.lines.push(...a.ls.filter(valid7));g.redo=[]
 }
 if(a.k==='undo'&&g.lines.length){
  const group=[g.lines.pop()];
  while(g.lines.length){
   const p=g.lines.at(-1),l=group[0];
   if(l.length===8?p[7]!==l[7]:p[2]!==l[0]||p[3]!==l[1])break;
   group.unshift(g.lines.pop())
  }
  g.redo.push(group)
 }
 if(a.k==='redo7'&&g.redo.length)g.lines.push(...g.redo.pop());
 if(a.k==='clear'&&g.lines.length){g.redo.push(g.lines);g.lines=[]}
}
function fill7(c,x,y,color){
 const image=c.getImageData(0,0,640,480),data=new Uint32Array(image.data.buffer);
 const i=Math.min(479,Math.floor(y))*640+Math.min(639,Math.floor(x)),old=data[i];
 const rgb=Number.parseInt(color.slice(1),16),next=(0xff000000|((rgb&255)<<16)|(rgb&65280)|(rgb>>>16))>>>0;
 if(old===next)return;
 const stack=[i];data[i]=next;
 const visit=j=>{if(data[j]===old){data[j]=next;stack.push(j)}};
 while(stack.length){const j=stack.pop();if(j%640)visit(j-1);if(j%640<639)visit(j+1);visit(j-640);visit(j+640)}
 c.putImageData(image,0,0)
}
function stroke([x,y,X,Y,color='#242137',width=5,tool=0],c=(document.querySelector('#spectatorCanvas')||canvas).getContext('2d')){
 if(tool===7)return fill7(c,x,y,color);
 c.save();c.lineWidth=width*(tool===1?2:1);c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;
 if(tool===2)c.globalCompositeOperation='destination-out';
 if(tool===1)c.globalAlpha=.38;
 c.beginPath();
 if(tool===4)c.ellipse((X+x)/2,(Y+y)/2,Math.abs(X-x)/2,Math.abs(Y-y)/2,0,0,2*Math.PI);
 else if(tool===5)c.rect(x,y,X-x,Y-y);
 else{
  c.moveTo(x,y);c.lineTo(X,Y);
  if(tool===6)for(const a of [-.52,.52]){const r=Math.atan2(Y-y,X-x)+a;c.moveTo(X,Y);c.lineTo(X-Math.cos(r)*(14+width),Y-Math.sin(r)*(14+width))}
 }
 c.stroke();c.restore()
}
function flush(){
 clearTimeout(flushTimer);flushTimer=null;
 const ls=batch.splice(0);
 if(!ls.length||view?.type!=='croc'||view.paper!==ink7.paper||view.lead!==me)return;
 view.lines.push(...ls);

 send({k:'lines',ls,paper:view.paper})
}
const xy7=e=>point(e).map((x,i)=>Math.min(i?479:639,Math.max(x,0)));
function draw7(e,finish){
 if(!last||view?.type!=='croc'||view.lead!==me||ink7.paper!==view.paper){last=null;return}
 const p=xy7(e),{color,width,tool,id}=ink7,shape=tool>=3&&tool<=6;
 if(!finish&&!shape&&Math.hypot(p[0]-last[0],p[1]-last[1])<2)return;
 if(view.lines.length+batch.length>=3100){last=null;notifyUser('Холст заполнен');return}
 const l=[...last,...p,color,width,tool,id];
 if(shape)canvas.getContext('2d').putImageData(ink7.preview,0,0);
 stroke(l);
 if(shape&&!finish)return;
 batch.push(l);last=p;flushTimer||=setTimeout(flush,65)
}
canvas.onpointerdown=e=>{
 if(view?.type!=='croc'||view.lead!==me||e.button!==0)return;
 const c=canvas.getContext('2d'),p=xy7(e);
 if(ink7.tool===8){
  const data=c.getImageData(...p,1,1).data;ink7.color=data[3]?'#'+[...data.slice(0,3)].map(i=>i.toString(16).padStart(2,'0')).join(''):'#ffffff';ink7.tool=0;render();return
 }
 ink7.paper=view.paper;ink7.id=Date.now();last=p;canvas.setPointerCapture(e.pointerId);
 if(ink7.tool===7){draw7(e,true);last=null;flush()}
 else if(ink7.tool>=3)ink7.preview=c.getImageData(0,0,640,480)
};
canvas.onpointermove=e=>draw7(e,false);
canvas.onpointerup=e=>{if(last){draw7(e,true);last=null;flush()}};
canvas.onpointercancel=()=>{last=null;flush();render()};
function inkSend7(k){flush();send({k,paper:view.paper})}
function tools7(){
 const choose=(tool,color=ink7.color)=>{ink7.tool=tool;ink7.color=color;render()};
 const slider=el('input',{type:'range',min:1,max:28,value:ink7.width,ariaLabel:'Толщина кисти',oninput:e=>{ink7.width=+e.target.value;size.textContent=ink7.width+' px'}});
 const size=el('b',{},ink7.width+' px');
 const colors=['#242137','#ffffff','#8c8da3','#e73954','#ff8c30','#ffd23f','#35bd70','#11b8c7','#4275fc','#8e4cdc','#f36dac','#94532e'];
 const palette=node('palette7',...colors.map(color=>el('button',{title:color,style:'background:'+color,onclick:()=>choose([2,8].includes(ink7.tool)?0:ink7.tool,color)})),el('input',{type:'color',value:ink7.color,onchange:e=>choose(ink7.tool,e.target.value)}));
 return node('tools7',choices7(pens7,t=>choose(pens7.indexOf(t)),t=>t===pens7[ink7.tool]),palette,node('chips7',slider,size),node('chips7',btn('↶ Отмена',()=>inkSend7('undo')),btn('↷ Вернуть',()=>inkSend7('redo7'),'',!view.redo),btn('Очистить',()=>inkSend7('clear')),btn('Сохранить PNG',saveInk7)),btn('Другое слово',()=>inkSend7('newword'),'primary'))
}
function saveInk7(){
 const out=el('canvas',{width:640,height:480}),c=out.getContext('2d');c.fillStyle='white';c.fillRect(0,0,640,480);c.drawImage(canvas,0,0);
 el('a',{href:out.toDataURL(),download:'MiniGays-art.png'}).click()
}
addEventListener('keydown',e=>{
 if(e.repeat||e.target?.matches?.('input,select,textarea,[contenteditable]')||catalog552||page!=='Игры')return;
 if(view?.type==='croc'&&view.lead===me&&(e.ctrlKey||e.metaKey)&&['KeyZ','KeyY'].includes(e.code)){
  e.preventDefault();inkSend7(e.code==='KeyY'||e.shiftKey?'redo7':'undo')
 }
 if(view?.type==='precision'&&e.code==='Space'){const b=document.querySelector('.stop7');if(b){e.preventDefault();b.click()}}
});

const decks7={'Мозаика':0,'Космос':1,'Ботаника':2,'Классика':3};
function deck7(n,deck='Мозаика'){
 if(deck==='Классика')return shuffleCards(n);
 const symbols=shuffled5(Array.from({length:50},(_,i)=>deck+'-'+i)).slice(0,n*n/2);
 return shuffled5([...symbols,...symbols])
}
function symbol7(code){
 if(!code?.includes('-'))return code||'✦';
 const [deck,key]=code.split('-'),i=+key, j=i%10, hue=Math.floor(i/10)*72+12;
 const poly=(n,r=37,star=false)=>Array.from({length:n},(_,k)=>{
 const a=k*2*Math.PI/n-Math.PI/2,d=star&&k%2?r*.46:r;return (50+d*Math.cos(a))+','+(50+d*Math.sin(a))}).join(' ');
 const flower=Array.from({length:j+3},(_,i)=>'<ellipse cx="50" cy="29" rx="'+(40/(j+3))+'" ry="19" transform="rotate('+i*360/(j+3)+' 50 50)"/>').join('');
 const path=deck==='Ботаника'?flower+'<circle cx="50" cy="50" r="11" fill="#ffe291"/>':deck==='Космос'&&j<5?'<g transform="rotate('+j*36+' 50 50)"><circle r="27" cx="50" cy="50"/><ellipse cx="50" cy="50" rx="45" ry="11" stroke="#fff" stroke-width="4" fill="none"/><circle cx="42" cy="35" r="5" fill="#fff9"/></g>':'<polygon points="'+poly(j<5?j+3:(j-2)*2,39,j>=5)+'"/><circle cx="50" cy="50" r="9" fill="#151933"/>';
 return svg55('0 0 100 100','<g fill="hsl('+hue+' 84% 69%)" stroke="#ffffff70" stroke-width="1.5">'+path+'</g>')
}
let lastFlip7='';
function extraUI7(v,mine){
 const box=node('panel7 arena7'),finished=v.win!==null;
 if(v.type==='memory'){
  const n=Math.sqrt(v.cards.length),locked=v.p!==0||v.moves>0||v.open.length>0||finished;
  const grid=node('deck7');grid.style.setProperty('--count',n);
  const id=v.roundId+n+(v.deck||'');
  if(lastFlip7!==id&&!reduced())grid.classList.add('deal7');lastFlip7=id;
  v.cards.forEach((c,i)=>{
   const b=el('button',{className:c?'open7 '+(v.matched.includes(i)?'pair7 side7'+v.owners[i]:''):'',disabled:!mine||v.pending||v.matched.includes(i)||v.open.includes(i),ariaLabel:c||'Карта '+(i+1),onclick:()=>send({k:'flip',i})},symbol7(c));
   b.style.setProperty('--delay',i*4+'ms');grid.append(b)
  });
  box.append(node('chips7',el('strong',{},'Пары · '+v.points.join(' : ')),locked?el('small',{},(v.deck||'Мозаика')+' · '+n+'×'+n):choices7([4,6,8,10],size=>send({k:'memorySize',size}),x=>x===n)),
   locked?'':choices7(Object.keys(decks7),deck=>send({k:'deck7',deck}),x=>x===(v.deck||'Мозаика')),grid)
 }else if(v.type==='precision'){
  if(precisionKey!==v.roundKey){precisionKey=v.roundKey;precisionStart=null}
  const done=finished||v.done[v.p],clock=node('precision-clock',done&&v.p>=0?(v.results[v.p]/1000).toFixed(3):'0.000');
  const tick=()=>{const ms=performance.now()-precisionStart;clock.textContent=v.blind&&ms>300?'•.•••':(ms/1000).toFixed(3)};
  const key=btn(precisionStart===null?'Старт · пробел':'Стоп · пробел',()=>{
   if(precisionStart===null){precisionStart=performance.now();key.textContent='Стоп · пробел';timer=setInterval(tick,16)}
   else{const ms=performance.now()-precisionStart;precisionStart=null;clearInterval(timer);send({k:'stop',ms:Math.min(ms,60000)})}
  },'primary stop7',v.p<0||done);
  if(precisionStart!==null&&!done){tick();timer=setInterval(tick,16)}
  box.append(el('h2',{},'Цель · '+(v.target/1000).toFixed(3)+' с'),clock);
  if(!done)box.append(key,btn(v.blind?'Скрытый таймер':'Видимый таймер',()=>send({k:'blind7'}),'',v.p!==0||v.done.some(Boolean)||precisionStart!==null));
  if(finished)v.results.forEach((ms,i)=>{
   const d=ms-v.target,bar=node('scale7',el('i',{style:'left:'+Math.min(99,Math.max(1,50+d/10))+'%'}));
   box.append(el('b',{},v.players[v.pl[i]]+' · '+(ms/1000).toFixed(3)+' с · '+(d===0?'Идеально!':(d>0?'+':'')+d+' мс')),bar)
  })
 }else{
  const labels=['Камень','Бумага','Ножницы'],sign=['✊','✋','✌️'],id=v.roundId+':'+v.round;
  const fresh=v.count8;
  const hands=node('hands7'+(fresh?' clash7':''),...[0,1].map(i=>node('',el('small',{},v.players[v.pl[i]]),el('b',{ariaLabel:labels[v.last?.choices[i]??0]},hand8(v.last?.choices[i]??0,i)))));
  box.append(el('strong',{},'Раунд '+(v.round-Number(finished))+' · '+v.points.join(' : ')),hands);
  if(v.last)box.append(el('strong',{className:'verdict8'},v.last.w<0?'Ничья':'+1 · '+v.players[v.pl[v.last.w]]));
  if(!finished&&!v.locked&&v.round===1&&v.p===0)box.append(choices7(['До 3 побед','До 5 побед'],x=>send({k:'goal',goal:+x[3]}),x=>+x[3]===v.goal));
  if(!finished)box.append(node('chips7',...labels.map((s,i)=>btn(sign[i]+'  '+s,()=>send({k:'choose',i}),'',v.p<0||v.chosen))));
  if(v.log7.length)box.append(el('details',{},el('summary',{},'История · '+v.log7.length),...v.log7.map((r,i)=>el('p',{},(i+1)+' · '+r.choices.map(j=>sign[j]).join(' / ')+' · '+(r.w===-1?'Ничья':v.players[v.pl[r.w]])))))
 }
 return box
}
const duration7=k=>({radar:1200,plane:1600,guard:1600,bomb:2000,triple:2000,fish:2500,nuke:4000}[k]||0)/(lab65.speed||1);
function sail7(ship,edit,i){
 const svg=wake8(vessel6(ship),ship);
 if(edit&&!reduced()&&pref('eco6')!=='1'&&!ui6.berths?.includes(ship.join())){
  svg.dataset.entering='1';svg.classList.add('arrive7');svg.style.animationDelay=(i*55)+'ms'
 }
 return svg
}
function effects7(sea,tiles,k,v,zone,fresh){
 const {shot,o,p}=v,n=o.n;
 if(zone.length){
  const first=zone[0],end=zone.at(-1);
  sea.append(el('div',{className:'scan7',style:'grid-area:'+(2+Math.floor(first/n))+'/'+(2+first%n)+'/'+(3+Math.floor(end/n))+'/'+(3+end%n)}))
 }
 if(!fresh||!shot?.power||shot.i<0||k!==Number((shot.p===Math.max(p,0))!==(shot.power==='guard'))||reduced()||pref('eco6')==='1')return;
 const power=shot.power,ms=duration7(power)*(lab65.speed||1),idx=shot.i;
 const cells=power==='radar'||power==='guard'?area6(n,idx):power==='plane'?line6(n,idx-idx%n,n,true):shot.cells.slice();
 const icon={radar:'◎',guard:'⬡',plane:'✈',bomb:'●',fish:'➤',nuke:'☢',triple:'⌖'}[power];
 const target=tiles[power==='fish'?(cells.at(-1)??idx):idx],fx=['fish','nuke'].includes(power)?missile8(power==='nuke'):el('i',{className:'cast7 '+power+'7'},icon);
 if(power==='nuke'){
  const blast=node('blast8',node('ring8'),node('cloud8'));
  blast.style.setProperty('--ms',ms+'ms');target.append(blast);
  const distance=c=>distance8(c,idx,n);
  cells.sort((a,b)=>distance(a)-distance(b))
 }
 sea.style.setProperty("--ms",ms+"ms");
 fx.style.setProperty('--path',-(tiles.indexOf(target)%n+1)*100+'%');
 fx.style.setProperty('--ms',ms+'ms');fx.style.setProperty('--start',-(idx%n+1)*100+'%');target.append(fx);
 for(const [j,c] of cells.entries()){
  const t=tiles[c],at=ms*(power==='fish' ? .78*(c%n+1)/(cells.at(-1)%n+1):power==='nuke' ? .6+.17*distance8(c,idx,n):.38+.43*j/Math.max(1,cells.length-1));
  t.append(el('i',{className:'pulse7 '+power+'Pulse',style:'animation-delay:'+at+'ms'}));
  if(t.querySelectorAll)for(const el of t.querySelectorAll('b,.pin65'))el.style.animation='unveil7 '+at+'ms step-end'
 }
}

// Hold the previous boards during a cast. The authority still resolves each turn once.
const playback7={};
function navalFrame7(v){
 const key=v.roundId+'/'+v.shot?.id,fx=playback7;
 if(fx.key!==key){
  clearTimeout(fx.timer);
  const old=fx.current;fx.key=key;fx.frame=null;fx.old=old;
  if(old?.roundId===v.roundId&&old?.ready?.every(Boolean)&&old.win===null&&v.shot?.power&&v.shot.i>=0&&!reduced()&&pref('eco6')!=='1'&&!(lab65.fast&&lab65.auto)&&v.shot.id>(old.shot?.id||0)){
   fx.frame={...old,casting:true,turn:-1,shot:{...v.shot,hit:false,sank:false,blocked:[]}};
   fx.timer=setTimeout(()=>{if(fx.key!==key)return;fx.frame=null;if(view?.roundId===v.roundId&&page==='Игры'&&!catalog552)render()},duration7(v.shot.power))
  }
 }
 fx.current=v;
 if(v.simulated||reduced()||pref('eco6')==='1')fx.frame=null;
 return fx.frame||v
}
function paintDemo7(g){
 g.prep=false;g.lead=0;g.redo=[];g.lines=[[125,260,515,405,'#264f88',7,5,1],[125,260,320,100,'#ee654f',10,3,2],[320,100,515,260,'#ee654f',10,3,3],[250,300,337,405,'#6347c5',8,5,4],[394,295,460,361,'#45bba4',5,4,5],[449,65,561,177,'#ffae30',10,4,6]]
}
registerLab65('croc',{controls:({g,change})=>{
 change('Пример рисунка',()=>paintDemo7(g));
 change('Рисую я',()=>{g.lead=0;freshWord(g)});
 change('Угадываю я',()=>{g.lead=nextSeat(0);freshWord(g)})
}});
registerLab65('memory',{controls:({g,change})=>{
 for(const size of [4,6,8,10])change(size+'×'+size,()=>Object.assign(g,{cards:deck7(size,g.deck),matched:[],open:[],points:[0,0],moves:0,owners:{},pending:false}));
 change('Открыть пару',()=>{const x=g.cards.findIndex((_,i)=>!g.matched.includes(i));if(x<0)return;g.open=[];g.pending=false;const y=g.cards.findIndex((c,i)=>i!==x&&c===g.cards[x]);for(const i of [x,y])extraAct(g.turn,{k:'flip',i})})
},test:()=>Object.keys(decks7).every(k=>[4,6,8,10].every(n=>new Set(deck7(n,k)).size===n*n/2))});
registerLab65('spy',{controls:({g,change})=>{
 change('Обсуждение',()=>{if(!g.place)deal7(g);g.opened=[...g.in];g.phase='deal';advance7(g)});
 change('Все проголосовали',()=>{if(!g.place)deal7(g);g.phase='vote';for(const i of g.in)g.votes[i]=i===g.spy?g.in.find(x=>x!==i):g.spy;countVotes()})
}});

function prepare7(v){
 const t=v.type,player=v.pl?.[0]??v.lead,lock=player!==me,opts=node('panel7 dossier7',el('small',{},'ПОДГОТОВКА'),el('h2',{},NAMES[t]));
 if(t==='rps')opts.append(choices7(['До 3 побед','До 5 побед'],x=>send({k:'goal',goal:+x[3]}),x=>+x[3]===v.goal,lock));
 if(t==='memory')opts.append(el('p',{},'Размер поля'),choices7([4,6,8,10].map(n=>n+' × '+n),x=>send({k:'memorySize',size:parseInt(x)}),x=>parseInt(x)**2===v.cards.length,lock),
 el('p',{},'Колода'),choices7(Object.keys(decks7),deck=>send({k:'deck7',deck}),x=>x===(v.deck||'Мозаика'),lock));
 if(t==='precision')opts.append(choices7(['Видимый','Скрытый'],x=>{if((x==='Скрытый')!==!!v.blind)send({k:'blind7'})},x=>(x==='Скрытый')===!!v.blind,lock),el('p',{},'Останови таймер пробелом как можно ближе к цели.'));
 if(t==='croc')opts.append(el('p',{},'Рисует '+v.players[player]+' · выберите темы для раунда'),choices7(Object.keys(THEMES),x=>send({k:'topic',t:x}),x=>v.topics.includes(x),lock));
 opts.append(lock?el('p',{},'Настраивает игру · '+v.players[player]):btn('Начать игру',()=>send({k:'begin7'}),'primary'));
 return opts
}
function launchPrep7(t){launch65(t);if(G)G.prep=true}
