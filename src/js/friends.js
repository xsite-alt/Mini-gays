'use strict';
let page='Игры',draftFace=myAvatar,friendData={code:'',friends:[]},socialError='',socialClient,loading=false;
let favs=new Set((pref('mg-favs')||'').split(',').filter(Boolean)),motion=pref('motion')!=='off';
const reduced=()=>!motion||matchMedia('(prefers-reduced-motion: reduce)').matches;
const friendInput=el('input',{placeholder:'Код друга · 12 символов',ariaLabel:'Код друга',maxLength:12,required:true});
const botFriend={name:'Снежок',code:'DEMO',face:'🐧',online:true,status:'friend'};
function go(key){
 if(page!==key)chime(key==='Игры'?'back':'tap');page=key;render();window.scrollTo({top:0,behavior:'instant'})
}
function friendCode(){
 if(legacy)return node('mut','Обновление профилей ещё не подключено. Код друга · '+friendData.code);

 return friendData.code?node('myCode',el('small',{},'Твой код друга'),action(friendData.code,'copy',()=>copyValue(friendData.code,'Код друга скопирован'))):node('mut',socialError||'Получаем код…')
}
function settingsPage(){
 return node('subpage',el('h2',{},'Настройки'),node('sheet',
  node('option','Игровой курсор',btn(pref('cursor4')==='on'?'Включён':'Выключен',()=>{pref('cursor4',pref('cursor4')==='on'?'off':'on');render()})),
  node('option','Что нового',btn('Версия 8.0',updates)),
  node('option','Анимации',btn(motion?'Включены':'Выключены',()=>{motion=!motion;pref('motion',motion?'on':'off');render()})),
  node('option','Заставки перед партией',btn(pref('intro8')==='off'?'Выключены':'Включены',()=>{pref('intro8',pref('intro8')==='off'?'on':'off');render()})),
  node('option','Живой фон моря · эксперимент',btn(pref('waves8')==='on'?'Включён':'Выключен',()=>{pref('waves8',pref('waves8')==='on'?'off':'on');render()})),
  node('option','Зимнее оформление',btn(document.documentElement.classList.contains('winter-on')?'Включено':'Выключено',()=>{pref('winter',document.documentElement.classList.contains('winter-on')?'off':'on');render()})),
  node('option','Смена по календарю',btn(pref('winter')==='on'||pref('winter')==='off'?'Вернуть авто':'Авто',()=>{pref('winter','auto');render()})),
  node('option','Тема',btn(isDark()?'Тёмная':'Светлая',switchTheme)),
  node('option','Звук',btn(sound?'Включён':'Выключен',()=>{sound=!sound;pref('sound',sound?'on':'off');render()}))))
}
function friendsPage(){
 const form=el('form',{className:'addFriend',onsubmit:async e=>{e.preventDefault();const code=friendInput.value.trim().toUpperCase();if(!/^[0-9A-F]{12}$/.test(code))return notifyUser('Нужен код друга из 12 символов');if(await rpc('request',code)){friendInput.value='';notifyUser('Заявка отправлена')}}},friendInput,el('button',{className:'primary',textContent:'Добавить'}));
 return node('subpage',el('h2',{},'Друзья'),node('sheet',dev?node('mut','Тестовая комната · бот имитирует приглашение'):node('codeSlot',friendCode()),dev?null:form,node('roster',...roster()),recentList(),node('option','Мой статус',btn(away?'Отошёл':'Автоматически',()=>{away=!away;if(socialClient)rpc();render()}))))
}
function roster(){
 const out=[];
 for(const [status,title] of [['in','Входящие заявки'],['friend','Мои друзья'],['out','Отправленные заявки']]){
 const people=friendData.friends.filter(f=>f.status===status);if(!people.length)continue;
 out.push(el('h3',{},title+' · '+people.length));
 for(const f of people){
 const row=node('friendRow',framed(f.face,f.rim),node('who',el('b',{},f.name),el('small',{},f.code+' · '+(f.online?(f.activity||'В сети'):'Не в сети'))));
 if(!dev&&!legacy)row.append(btn('Профиль',()=>fetchProfile(f.code)));
 if(status==='in')row.append(btn('Принять',()=>rpc('accept',f.code),'primary'));
 if(dev){
 const muted=Number(pref('botMute'))>Date.now();
 row.append(btn(muted?'Снять заглушение':'Тест приглашения',()=>{if(muted){pref('botMute','0');render()}else demoInvite()},'primary'))
 }else{
 if(status==='friend'){
 if(f.muted)row.append(btn('Снять заглушение',()=>rpc('unmute',f.code)));
 row.append(btn('Пригласить',async()=>{if(await rpc('invite',f.code,roomId))notifyUser('Приглашение отправлено на 30 секунд')},'primary',!ready||!online||!f.online||Object.keys(view?.players||{}).length>=8))
 }
 row.append(btn(status==='friend'?'Удалить':status==='in'?'Отклонить':'Отменить',()=>{if(status!=='friend'||confirm('Удалить из друзей?'))rpc('remove',f.code)}))
 }
 out.push(row)
 }}
 if(!out.length)out.push(node('empty','Здесь появятся друзья и заявки.'));
 return out
}
let currentInvite=null,inviteTick,serial=Promise.resolve(),previousRoster='',pendingRequests='';
function demoInvite(){
 if(Number(pref('botMute'))>Date.now())return;
 botFriend.invite={id:uid(),room:'TEST',left:30000};showInvite(botFriend)
}
function hideInvite(){
 clearInterval(inviteTick);currentInvite?.box.remove();currentInvite=null
}
function showInvite(f){
 const inv=f.invite;
 if(currentInvite?.id===inv.id)return;
 hideInvite();
 const until=Date.now()+Number(inv.left),seconds=el('b'),bar=node('timebar');
 const close=async op=>{
 if(currentInvite?.id!==inv.id||Date.now()>=until)return;
 hideInvite();
 if(dev){
 botFriend.invite=null;
 if(op==='mute'){pref('botMute',String(Date.now()+600000));render()}
 if(op==='join'){
 if(!G&&!Object.values(players).includes(f.name)){const i=[1,2,3,4,5,6,7].find(i=>!players[i]);if(i){bots.add(i);players[i]=f.name;avatars[i]=f.face;sync()}}
 go('Игры')
 }
 }else{
 if(!await rpc(op,f.code,inv.id))return;
 if(op==='join'&&/^[A-HJ-NP-Z2-9]{6}$/.test(inv.room)){
 if(inv.room===roomId)go('Игры');else {tab('accepted:'+inv.room,true);location.assign(location.pathname+'?room='+inv.room)}
 }}
 if(op==='mute')notifyUser('Приглашения от '+f.name+' отключены на 10 минут')
 };
 const box=node('invitation',node('inviteHead',framed(f.face,f.rim,'portrait'),node('who',el('b',{},f.name),el('small',{},'Зовёт в комнату '+inv.room)),seconds),
 !dev&&me===0&&Object.keys(view?.players||{}).length>1?node('mut','При переходе твоя текущая комната закроется.'):null,
 node('inviteActions',btn('Принять',()=>close('join'),'primary'),btn('Отклонить',()=>close('decline'))),btn('Заглушить на 10 минут',()=>close('mute'),'silent'),bar);
 box.role='status';document.body.append(box);currentInvite={id:inv.id,box};chime('invite');
 function tick(){
 const left=until-Date.now();if(left<=0){hideInvite();if(dev)botFriend.invite=null;return}
 seconds.textContent=Math.ceil(left/1000)+' с';bar.style.transform='scaleX('+Math.min(1,left/30000)+')'
 }
 inviteTick=setInterval(tick,100);tick()
}
function refreshFriends(){
 document.querySelector('.codeSlot')?.replaceChildren(friendCode());
 const key=JSON.stringify(friendData.friends.map(({invite,...f})=>f));
 if(key!==previousRoster){document.querySelector('.roster')?.replaceChildren(...roster());previousRoster=key}
 const requests=friendData.friends.filter(f=>f.status==='in').map(f=>f.code).join(',');
 if(requests&&requests!==pendingRequests)notifyUser('Новая заявка в друзья');
 pendingRequests=requests;document.querySelector('.friendTab')?.classList.toggle('pending',!!requests);
 const f=friendData.friends.find(f=>f.invite);if(f)showInvite(f);else hideInvite()
}
function rpc(op='list',target='',arg=''){
 if(!socialClient){if(op!=='list')notifyUser('Нет связи с сервисом друзей');return Promise.resolve(false)}
 const call=async()=>{
 try{
 const body={op,target,arg,nickname:myName||'Игрок',avatar:myAvatar||'🙂'};
 let {data,error}=legacy?await socialClient.rpc('mg_social',body):await socialClient.rpc('mg45',{...body,about_text:pref('mg45-bio')||'',activity_text:activity(),border_id:rim});
 if(error?.code==='PGRST202'&&!legacy){legacy=true;({data,error}=await socialClient.rpc('mg_social',body))}
 if(error)throw error;
 friendData=data;socialError='';refreshFriends();publishSeat();
 if(requestedProfile&&!profileLoaded){profileLoaded=true;if(!legacy&&codeOK(requestedProfile))fetchProfile(requestedProfile);else notifyUser('Ссылка на профиль недоступна')}
 return true
 }catch(e){
 socialError='Друзья недоступны. Проверь подключение и настройку Supabase.';
 document.querySelector('.codeSlot')?.replaceChildren(friendCode());
 if(op!=='list')notifyUser(/^[А-ЯЁ]/.test(e.message)?e.message:socialError);
 return false
 }};
 serial=serial.then(call,call);return serial
}
async function initFriends(client){
 try{
 const session=await client.auth.getSession();
 if(!session.data.session){const auth=await client.auth.signInAnonymously();if(auth.error)throw auth.error}
 socialClient=client;
 const poll=async()=>{const ok=await rpc();setTimeout(poll,ok?(document.hidden?6500:2500):20000)};
 poll();addEventListener('focus',()=>rpc())
 }catch{socialError='Не удалось подключить друзей. Проверь гостевой вход в Supabase.';refreshFriends()}
}
