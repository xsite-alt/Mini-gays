// Журнал принадлежит этому браузеру. Партии с ботами храним отдельно.
const journalKey=dev?'mg45-demo':'mg45-games';
function readList(key){
 try{const a=JSON.parse(pref(key));return Array.isArray(a)?a:[]}catch{return []}
}
const journal=readList(journalKey),recent=readList(journalKey+'-people');
const bio=el('input',{placeholder:'Например, всегда за морской бой',ariaLabel:'О себе',maxLength:84,value:pref('mg45-bio')||''});
const codeOK=s=>typeof s==='string'&&/^[0-9A-F]{12}$/.test(s);
const requestedProfile=new URLSearchParams(location.search).get('profile')?.toUpperCase();
let publicCard=null,legacy=false,profileLoaded=false,away=false;
let rim=Number(pref(journalKey+'-rim'))||0;
const milestones=[
 ['Без рамки','Стандарт',()=>true],
 ['Сирень','Сыграй партию',()=>journal.length>=1],
 ['Мята','Одержи победу',()=>journal.some(x=>x.result==='win')],
 ['Закат','Попробуй 3 игры',()=>new Set(journal.map(x=>x.type)).size>=3],
 ['Золото','Выиграй 5 раз',()=>journal.filter(x=>x.result==='win').length>=5],
 ['Север','Проведи 10 матчей',()=>journal.length>=10]
];
function framed(a,id=0,cls='face'){
 const n=node(cls,avatar4(a));n.dataset.rim=String(id||0);return n
}
function activity(){
 if(away||document.hidden)return 'Отошёл';
 if(!ready||!view)return 'В сети';
 if(isWatching(view))return 'Зритель';
 return view.type?'Играет · '+NAMES[view.type]:'В комнате'
}
function profileURL(code){return new URL('?profile='+code,location.href).href}
function record(v){
 if(v?.setup9||v?.training9||!v?.type||!v.roundId||isWatching(v))return;
 const peers=Object.keys(v.players).filter(s=>+s!==me&&!v.spectators?.[s]&&(!v.pl||v.pl.includes(+s)));
 for(const s of peers){
  const code=v.profiles?.[s]?.code||'';
  const key=code||roomId+'-'+s+'-'+v.players[s];
  const i=recent.findIndex(p=>p.key===key||(!p.code&&p.room===roomId&&p.name===v.players[s]));
  if(i>=0&&recent[i].round===v.roundId&&recent[i].code===code)continue;
  if(i>=0)recent.splice(i,1);
  recent.unshift({key,code,name:v.players[s],face:v.avatars[s],room:roomId,round:v.roundId});
  recent.splice(20);pref(journalKey+'-people',JSON.stringify(recent))
 }
 if(v.o?.mode==='coop'||v.simulated||v.win==null||journal.some(x=>x.id===v.roundId))return;
 const result=v.win==='draw'?'draw':(v.type==='spy'?(v.win==='spy')===v.isSpy:v.win===v.p)?'win':'loss';
 const s=v.pl?.[1-v.p],name=v.players[s]||'Компания',code=v.profiles?.[s]?.code||'';
 const before=milestones.map(m=>m[2]());
 journal.unshift({id:v.roundId,type:v.type,result,name,code,opponent:v.pl?(code||roomId+'-'+s+'-'+name):'',time:Date.now()});
 pref(journalKey,JSON.stringify(journal));
 const unlocked=milestones.filter((m,i)=>!before[i]&&m[2]());
 if(unlocked.length)reward55(unlocked,v)
}
function summary45(){
 const total=journal.length,wins=journal.filter(x=>x.result==='win').length,draws=journal.filter(x=>x.result==='draw').length;
 const stats=node('metrics',...[['Матчи',total],['Победы',wins],['Ничьи',draws],['Поражения',total-wins-draws]].map(([text,n])=>node('metric',el('strong',{},String(n)),el('small',{},text))));
 const rivals=new Map();
 for(const match of journal){
  if(!match.opponent)continue;
  if(!rivals.has(match.opponent))rivals.set(match.opponent,{name:match.name,win:0,loss:0,draw:0});
  rivals.get(match.opponent)[match.result]++
 }
 const rivalsUI=[...rivals.values()].slice(0,10).map(x=>node('option',x.name,el('b',{},x.win+' : '+x.loss+' · ничьих '+x.draw)));
 const log=journal.slice(0,15).map(x=>node('option',node('who',NAMES[x.type],el('small',{},x.name+' · '+new Date(x.time).toLocaleDateString('ru-RU'))),el('b',{className:x.result},({win:'Победа',draw:'Ничья',loss:'Поражение'})[x.result])));
 return node('sheet',el('h3',{},dev?'Тренировки с ботами':'Мои результаты'),stats,total?node('option','Доля побед',el('strong',{},Math.round(wins*100/total)+'%')):null,
  dev&&total?btn('Сбросить тренировки',()=>{
    if(!confirm('Удалить результаты тренировок на этом устройстве? Полученные за них рамки снова станут закрыты.'))return;
    journal.length=0;pref(journalKey,'[]');rim=0;pref(journalKey+'-rim','0');render()
  }):null,el('small',{},'Завершённые дуэли и «Шпион» на этом устройстве.'),total?el('details',{},el('summary',{},'Соперники · мой счёт'),...rivalsUI,rivalsUI.length?null:'Пока нет дуэлей'):null,total?el('details',{},el('summary',{},'Последние матчи'),...log):null)
}
function profilePage(){
 const portrait=framed(draftFace,rim,'portrait'),picker=avatars4(portrait);
 const save=async()=>{
  const n=nameInput.value.trim().slice(0,16);
  if(!n)return notifyUser('Введи имя');
  myName=n;myAvatar=draftFace;pref('name',n);pref('avatar',myAvatar);pref('mg45-bio',bio.value.trim());
  if(ready&&view){send({k:'name',n});send({k:'avatar',a:myAvatar})}
  const ok=socialClient&&await rpc();
  notifyUser(ok&&!legacy?'Профиль сохранён':'Сохранено в этом браузере')
 };
 const frames=node('frames',...milestones.map(([label,hint,earned],i)=>{
  const b=btn('',()=>{rim=i;pref(journalKey+'-rim',String(i));publishSeat();if(socialClient)rpc();render()},'frameChoice',!earned());
  b.setAttribute('aria-pressed',rim===i);
  b.append(framed(draftFace,i),el('b',{},label),el('small',{},earned()?'Доступно':hint));return b
 }));
 return node('subpage',el('h2',{},'Профиль'),node('sheet',node('identityRow',portrait,el('label',{},'Имя в игре',nameInput)),el('label',{className:'biolabel'},'О себе',bio),el('small',{},'Имя, аватар, рамка и описание видны по ссылке на профиль. Результаты видны только тебе.'),el('h3',{},'Аватар'),picker,node('row',btn('Сохранить',save,'primary'),!dev?action('Ссылка на профиль','copy',()=>shareMe()):null),node('codeSlot',friendCode())),summary45(),node('sheet',el('h3',{},'Достижения и рамки'),frames))
}
function shareMe(){
 if(legacy||!codeOK(friendData.code))return notifyUser('Ссылка пока недоступна');
 copyValue(profileURL(friendData.code),'Ссылка на профиль скопирована')
}
async function fetchProfile(code){
 if(!codeOK(code)||!socialClient||legacy)return;
 const {data,error}=await socialClient.rpc('mg_card',{code_id:code});
 if(error||!data){notifyUser('Профиль не найден');return}
 publicCard=data;go('Карточка')
}
function personCard(){
 const f=publicCard,known=friendData.friends.find(x=>x.code===f.code);
 return node('subpage',node('sheet',node('identityRow',framed(f.face,f.rim,'portrait'),node('who',el('h2',{},f.name),el('small',{},f.code))),el('p',{},f.bio||'Пока без описания'),node('row',f.code===friendData.code?btn('Мой профиль',()=>go('Профиль')):known?btn(known.status==='friend'?'Уже в друзьях':'К заявкам',()=>go('Друзья')):btn('Добавить в друзья',async()=>{if(await rpc('request',f.code))go('Друзья')},'primary'),btn('К играм',()=>go('Игры')))))
}
function recentList(){
 const items=recent.map(p=>{
 const canAdd=codeOK(p.code)&&p.code!==friendData.code&&!friendData.friends.some(f=>f.code===p.code);
 return node('friendRow',framed(p.face),node('who',el('b',{},p.name),el('small',{},NAMES[journal.find(x=>x.id===p.round)?.type]||'Играли вместе')),canAdd?btn('Добавить',async e=>{const b=e.currentTarget;if(await rpc('request',p.code)){b.disabled=true;b.textContent='Отправлено'}}):null)
 });
 return el('details',{},el('summary',{},'Недавние игроки · '+items.length),...items,items.length?null:'Здесь появятся участники твоих матчей.')
}
