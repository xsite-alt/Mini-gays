const spectators={},profiles={},reactionSet=['👏','😂','🔥','❤️','😮','🤝'];
let owner=!room,offer=null,transfer=null,lastMeta='';
const replaceMap=(map,values)=>{for(const k of Object.keys(map))delete map[k];Object.assign(map,values)};
const isWatching=v=>!!(v.spectators?.[me]||(v.pl&&!v.pl.includes(me))||(v.type==='spy'&&!v.playing));
function publishSeat(){
 if(!ready||!view)return;
 const code=codeOK(friendData.code)?friendData.code:'';
 const key=[roomId,me,code,rim].join('.');
 if(lastMeta===key)return;
 lastMeta=key;send({k:'profile45',code,rim})
}
function roleAction(s,a){
 if(a.k==='profile45'){
  profiles[s]={code:codeOK(a.code)?a.code:'',rim:Number.isInteger(a.rim)&&a.rim>=0&&a.rim<=5?a.rim:0};return true
 }
 if(a.k==='watch'&&!G){spectators[s]=!spectators[s];flags[s]=false;return true}
 if(a.k==='name'||a.k==='avatar')return false;
 if(a.k==='menu'&&s===0)return false;
 if(spectators[s]||transfer)return true;
 if(G?.pl&&!G.pl.includes(s))return true;
 if(G?.in&&!G.in.includes(s))return true;
 return false
}
const limits6=new Map();
let refresh6=()=>{},ticker6;
function rate6(seat,now,send=false){
 const key=String(seat),r=limits6.get(key)||{times:[],until:0,strike:-Infinity};
 if(now<r.until)return Math.ceil((r.until-now)/1000);
 if(!send)return 0;
 if(now-r.times.at(-1)<950)return -1;
 r.times=r.times.filter(t=>now-t<10000);r.times.push(now);
 if(r.times.length>=5){r.until=now+(now-r.strike<120000?60000:15000);r.strike=now;r.times=[]}
 limits6.set(key,r);return 0
}
function reaction(m){
 if(!view||!m||!reactionSet.includes(m.icon)||!Object.hasOwn(view.players,m.seat)||rate6(m.seat,Date.now(),true))return false;
 const n=node('reaction45',el('b',{},m.icon),view.players[m.seat]);
 n.role='status';n.dataset.icon=m.icon;document.querySelector('.reaction45')?.remove();document.body.append(n);
 const anchor=document.querySelector('[data-seat="'+Number(m.seat)+'"]');
 if(view.type!=='sea'&&anchor?.getBoundingClientRect){
  const r=anchor.getBoundingClientRect();n.classList.add('floating65');
  n.style.left=Math.max(55,Math.min(innerWidth-55,r.left+r.width/2))+'px';
  n.style.top=Math.max(4,r.top-85)+'px'
 }else n.classList.add('center65');
 setTimeout(()=>n.remove(),2500);return true
}
function reactBar(){
 const label=el('small',{role:'status'});
 const buttons=reactionSet.map(icon=>btn(icon,()=>{
  const m={icon,seat:me};if(reaction(m))emit('emoji45',m);refresh6()
 }));
 clearInterval(ticker6);ticker6=null;
 refresh6=()=>{
  const left=rate6(me,Date.now());label.textContent=left?'Пауза · '+left+' с':'';
  for(const b of buttons)b.disabled=!!left;
  if(left&&!ticker6)ticker6=setInterval(refresh6,250);
  if(!left&&ticker6){clearInterval(ticker6);ticker6=null}
 };
 refresh6();return node('react45',...buttons,label)
}
function member45(v,s,edit){
 const myself=s===me;
 const role=[v.botIds9?.includes(s)?'Бот':'',v.scores[s]>0&&v.scores[s]===Math.max(...Object.values(v.scores))?'★ Лидер':'',s===0?'Хост':'',v.spectators?.[s]?'Зритель':v.flags?.[s]?'Готов':''].filter(Boolean).join(' · ')||'Игрок';
 const canTransfer=!bots.has(s)&&owner&&online&&!myself&&!v.type&&!v.evening?.event&&!dev;
 const latency=!v.botIds9?.includes(s)&&!dev&&s!==0?el('span',{title:'Время до хоста и обратно',className:'ms14'},latency14(s)):null;
 if(latency)latency.dataset.latency=String(s);
 return node('member',framed(v.avatars[s],v.profiles?.[s]?.rim),node('who',el('b',{},v.players[s]+(myself?' (ты)':'')),el('small',{className:v.flags?.[s]?'available':''},role,latency)),el('strong',{title:'Очки'},String(v.scores[s]||0)),myself?action('Изменить профиль','edit',edit,'',true):canTransfer?action('Передать хоста','crown',()=>askTransfer(s),'',true):null)
}
function askTransfer(s){
 if(!owner||G||evening.event||transfer||!players[s])return;
 const to=Object.keys(cids).find(id=>cids[id]===s);
 if(!to||!present.has(to))return notifyUser('Игрок не в сети');
 if(!confirm('Предложить роль хоста игроку '+players[s]+'?'))return;
 if(desk14)stopDesk14();
 transfer={to,id:uid(),s};const pending=transfer;
 emit('offer45',{to,id:transfer.id,from:cid});
 notifyUser('Ждём ответ хоста · 15 секунд');
 setTimeout(()=>{if(transfer===pending){transfer=null;notifyUser('Время ожидания истекло')}},15000)
}
function receiveOffer(m){
 if(owner||m.to!==cid||m.from!==view?.hostId||view.type||offer)return;
 const box=node('invitation',el('h2',{},'Стать хостом?'),el('p',{},'Оставь вкладку открытой, пока компания играет.'),node('row',btn('Принять',()=>respond(true),'primary'),btn('Отказаться',()=>respond(false))));
 function respond(ok){if(offer!==box)return;offer=null;box.remove();if(ok)approvedId=m.id;emit('reply45',{id:m.id,from:cid,ok})}
 offer=box;document.body.append(box);setTimeout(()=>respond(false),15000)
}
let approvedId='';
function acceptTransfer(m){
 if(!owner||G||!transfer||m.id!==transfer.id||m.from!==transfer.to)return;
 const {s,to,id}=transfer;transfer=null;
 if(!m.ok||cids[to]!==s||!present.has(to))return notifyUser('Хост не изменился');
 const ids={...cids,[cid]:s};delete ids[to];
 const swap=map=>{const out={...map};delete out[s];delete out[0];if(Object.hasOwn(map,s))out[0]=map[s];if(Object.hasOwn(map,0))out[s]=map[0];return out};
 const packet={crew:[...crew15],evening,from:cid,to,id,ids,topics,history,players:swap(players),scores:swap(scores),avatars:swap(avatars),flags:swap(flags),spectators:swap(spectators),profiles:swap(profiles)};
 bots.clear();crew15.clear();owner=false;me=s;tab('host',null);lastMeta='';
 for(const t of Object.values(timers))clearTimeout(t);replaceMap(timers,{});
 window.history.replaceState(null,'',location.pathname+'?room='+roomId);
 emit('handover45',packet);
 channel.track({host:false});
 notifyUser('Роль передана. Ты остаёшься в комнате')
}
function becomeHost(m){
 if(owner||m.to!==cid||m.id!==approvedId||!approvedId||m.from!==view?.hostId||view.type)return;
 approvedId='';owner=true;me=0;G=null;lastSeats=null;lastMeta='';
 clearTimeout(timers.host);delete timers.host;
 for(const [dest,src] of [[players,m.players],[avatars,m.avatars],[scores,m.scores],[cids,m.ids],[flags,m.flags],[profiles,m.profiles],[spectators,m.spectators]])replaceMap(dest,src);
 restore15(m.crew);evening=m.evening||evening;topics=m.topics;history=m.history;window.history.replaceState(null,'',location.pathname);
 channel.track({host:true});sync();notifyUser('Теперь ты хост')
}
function watchScreen(v){
 const box=node('sheet spectator45',el('h2',{},'Режим зрителя'));
 if(v.pl)box.append(node('versus',...v.pl.map(s=>node('who',framed(v.avatars[s],v.profiles?.[s]?.rim),v.players[s]))));
 if(v.win!==null)box.append(el('p',{},v.win==='draw'?'Ничья':v.pl?'Победил '+v.players[v.pl[v.win]]:v.win==='spy'?'Победил шпион':'Победили мирные'));
 if(v.type==='sea'){
  const boards=node('boards');
  for(const [p,b] of v.publicBoards.entries())boards.append(node('watchFleet',v.players[v.pl[p]],node('grid sea',...b.map(c=>el('span',{className:'cell '+(c==='×'?'hit':''),textContent:c})))));
  box.append(boards)
 }else if(v.type==='spy')box.append(el('p',{},'Проголосовали '+v.voted+' из '+v.in.length));
 else if(v.type==='croc'){
  const screen=el('canvas',{width:640,height:480}),ctx=screen.getContext('2d');
  for(const l of visible132(v.lines))stroke(l,ctx)
  screen.id='spectatorCanvas';box.append(node("studio7 guess132",feed132(v),screen))
 }else if(v.type==='alias')box.append(el('p',{},'Объясняет '+v.players[v.lead]),el('small',{},'Слушай обсуждение в голосовом чате.'));
 else if(v.type==='precision')box.append(el('p',{},'Цель '+v.target+' мс'),...v.done.map((x,i)=>el('p',{},v.players[v.pl[i]]+' · '+(v.results[i]!=null?v.results[i]+' мс':x?'Готов':'Играет'))));
 else if(v.type==='identity')box.append(...v.questions.slice(-8).map(q=>el('p',{},q.text+' · '+(q.answer||'…'))));
 else if(v.type==='rps')box.append(el('h2',{},v.points.join(' : ')),v.last?el('p',{},v.last.choices.map(i=>['✊','✋','✌️'][i]).join('  ·  ')):'');
 return box
}
