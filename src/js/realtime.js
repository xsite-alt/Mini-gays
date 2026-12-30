'use strict';
/* ---------- Сеть: Supabase Realtime (broadcast + presence) ---------- */
const SUPABASE_URL = 'https://vbdpsakuegkxjdbjwwkf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_6Cw1Hciv5VvAeUnNVmCoPg_I0O-sfZh';   // публичный ключ
const GRACE = 20000;                       // сколько ждать пропавшего (телефон свернули и т.п.)
const tab = (k, v) => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(k)); sessionStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
const uid = () => Math.random().toString(36).slice(2, 12);
const cid = tab('cid') || uid(); tab('cid', cid);
const cids = Object.create(null);                           // хост: cid -> место
const timers = {};
let channel = null, online = false, roomId = room, present = new Set();

const emit = (event, payload) => { if (online) channel.send({type: 'broadcast', event, payload}); };
function save() {
  if(owner&&!dev) tab('host', {crew:[...crew15],id:roomId,evening,spectators,profiles,G, players, avatars, scores, topics, cids});
}
function restore() {
  const d = tab('host');
  if (!d) return;
  if (!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/.test(d.id)) return; roomId = d.id; evening=d.evening||evening; G = d.G;
  if(isBoard55(G?.type)&&!G.o){
   const old=G;G={...board55(old.type,options55(old.type),old.start),...old,ply:old.b.filter(x=>x!==null).length,legacyBoard:true};
   G.winning=winningCells(G.b,G.o.w,G.o.h,G.o.k)
  }else if(modes6[G?.type]&&!G.o){const old=G;G={...fresh6(old.type,old.start),...old};if(old.type==="hang"){G.tries[1-G.setter]=G.used;G.fails[1-G.setter]=G.errors}if(old.word||old.ready?.every(Boolean))G.began=Date.now();
  }if(G?.type==='chain'&&G.cfg&&!G.bank16){G.cfg=config9('chain',G.cfg,G.pl.length);G.bank16=G.pl.map(()=>G.cfg.limit*1000);G.faces16=[]}
  if(G?.type==='spy'){if(!G.cfg)G={...spyGame7(G.in,G.in[0]),...G,phase:'vote'};if(G.phase==='talk')setTimeout(sync,Math.max(0,G.until-Date.now()+20))}if(G?.pending){G.pending=false;G.open=[];G.turn=1-G.turn} if(G && G.win!==null) G.awarded=true; topics = d.topics;
  Object.assign(spectators,d.spectators);Object.assign(profiles,d.profiles);Object.assign(players, d.players); Object.assign(avatars, d.avatars); Object.assign(scores, d.scores); Object.assign(cids, d.cids);restore15(d.crew);
  if (G?.type === 'alias' && G.until > Date.now()) setTimeout(sync, G.until - Date.now() + 100);
}
function sync() {
  if(!owner)return;
  if(dev&&(!G||G.win!=null)){lab65.auto=false;if(!G)lab65.undo=[]}
  advance9();arm24();clock133();if(!G?.setup9){clock55();clock6();if(!G?.training9)settle5()}
  if(G&&!G.id)G.id=uid()+uid();
  if(!G?.training9&&G?.type==='hang'&&G.win!==null&&!G.awarded&&G.win!=='draw'){
   const s=G.pl[G.win];
   G.streak=1+(evening.streak65?.seat===s?evening.streak65.total:0);
   evening.streak65={seat:s,total:G.streak};
   if(G.o.arcade&&G.risk===G.win&&!evening.event)scores[s]=(scores[s]||0)+1
  }
  if (G && !G.training9 && G.win !== null && !G.awarded) { G.awarded = true; history.unshift({game:NAMES[G.type], result:G.o?.mode==='coop'?'Вместе · '+G.solved:G.win==='draw'?(G.rules13?.coop24?'Вместе · '+G.points.reduce((a,b)=>a+b,0):G.rule19?.coop24?G.reason:'Ничья'):DUEL.includes(G.type)?players[G.pl[G.win]]:G.win==='spy'?'Шпион':'Мирные',time:new Date().toLocaleTimeString()}); const award = s => scores[s] = (scores[s] || 0) + 1; if (DUEL.includes(G.type) && G.win !== 'draw') award(G.pl[G.win]); if (G.type === 'spy') G.in.filter(s => G.win === 'spy' ? isSpy7(G,s) : !isSpy7(G,s)).forEach(award); }
  view = viewFor(0); if (dev||bots.size) scheduleBot();
  Object.entries(cids).forEach(([to, s]) => emit('view', {to, v: viewFor(s)}));
  save(); render();
}
function scheduleBot(){ clearTimeout(botTimer); if(!autoBot||job55?.game!==G||G?.win!=null)stopJob55(); if(autoBot && G&&!G.paused24&&!G.setup9&&G.win===null) botTimer=setTimeout(dev?botStep:botTick15,Math.max(dev?(lab65.auto&&lab65.fast?100:Number(pref('botMs55'))||800):crew15.get(botSeat15(G))?.ms||1600,G.type==='sea'&&G.shot?.power&&!reduced()&&pref('eco6')!=='1'?duration7(G.shot.power):0)); }
function botStep(){ if(G?.setup9||!G || G.win!==null)return; const g=G;
 const plays=s=>bots.has(s)||(lab65.auto&&s===0);
 if(g.prep){if(lab65.auto)g.prep=false;else return}
 if(!lab65.auto&&g.type==='rps'&&g.choices.every(x=>x===null)&&autoBot)return;
 if(!lab65.auto&&g.type==='precision'&&g.results.every(x=>x===null)&&autoBot)return;
 if(g.preview65||g.paused65||g.type==='spy'&&g.phase!=='vote')return;
 if(local65()&&(!g.pl||lab65.auto||bots.has(g.pl[g.turn])||g.type==='sea'&&!g.ready[1]))save65(); let seat, a; const pick=xs=>xs.length?rnd(xs):undefined;
if(g.type==='chain'){if(plays(g.pl[g.turn]))chainBot133(g);return}
if(EXTRA.includes(g.type)){let p=g.turn;if(g.type==='rps')p=g.pl.findIndex((s,i)=>plays(s)&&g.choices[i]===null);if(g.type==='precision')p=g.pl.findIndex((s,i)=>plays(s)&&g.results[i]===null);if(g.type==='identity'&&g.questions.at(-1)?.answer===null)p=1-g.questions.at(-1).p;seat=g.pl[p];if(!plays(seat))return;if(table19(g.type))a=bot19(g);if(new13(g.type))a={k:'step13',i:smart20(g),id:g.id};if(g.type==='rps')a={k:'choose',i:pick((g.five?[0,1,2,3,4]:[0,1,2]).filter(j=>!g.lock16||g.last?.choices[p]!==j))};if(g.type==='memory'&&!g.pending)a={k:'flip',i:pick(g.cards.map((_,i)=>i).filter(i=>!g.matched.includes(i)&&!g.open.includes(i)))};if(g.type==='memory'&&lab65.auto&&lab65.fast&&g.open.length===1)a={k:'flip',i:g.cards.findIndex((c,i)=>c===g.cards[g.open[0]]&&i!==g.open[0]&&!g.matched.includes(i))};if(g.type==='precision')a={k:'stop',key:g.roundKey,ms:Math.max(0,g.target+Math.round((Math.random()-.5)*[1200,600,300,110][crew15.get(seat)?.level??1]))};if(g.type==='identity')a=g.questions.at(-1)?.answer===null?{k:'answer',text:'Не знаю'}:{k:'guess',w:(lab65.auto&&lab65.fast||!dev&&g.guesses[p]>=5-(crew15.get(seat)?.level||0))?g.characters[p]:rnd(CHARACTERS)};if(a){if(g.type==='identity')Object.assign(a,{id:g.id,rev134:g.rev134});act(seat,a);sync();}return;}
if(DUEL.includes(g.type)){ let p=g.turn;if(g.type==="hang"&&g.word&&g.o.mode==="race")p=lab65.auto?(g.tries[0].length<=g.tries[1].length?0:1):g.pl.findIndex(s=>plays(s)); if(g.type==='sea'){p=g.pl.findIndex((s,i)=>plays(s)&&!g.ready[i]); if(p>=0){seat=g.pl[p]; act(seat,{k:'shuffle'}); act(seat,{k:'ready'}); sync(); return;} p=g.turn;} seat=g.pl[p]; if(!plays(seat))return;
if(isBoard55(g.type))return botTurn55(g,seat);
if(g.type==="sea"&&g.ready.every(Boolean))a=hunt6(viewFor(seat));
if(g.type==="hang")a=!g.word?{k:"random6"}:think6(viewFor(seat));
}else if(g.type==='spy'){seat=g.in.find(s=>bots.has(s)&&!(s in g.votes));if(seat!==undefined)a={k:'vote',s:pick(g.in.filter(s=>s!==seat))};}
else if(g.type==='croc'){if(!dev&&(!g.lines.length||g.botPaper15===g.paper&&g.botLine15===g.lines.length))return;g.botPaper15=g.paper;g.botLine15=g.lines.length;seat=seats().find(s=>bots.has(s)&&s!==g.lead);if(seat!==undefined)a={k:'guess',w:Math.random()<.25?g.word:rnd(WORDS)};else if(bots.has(g.lead)){seat=g.lead;a={k:'lines',ls:[[100,100,200,200]]};if(g.lines.length>0)return;}}
else if(g.type==='alias'&&bots.has(g.lead)){seat=g.lead;if(g.until>Date.now())a={k:'got',s:seats().find(s=>s!==seat)};else return;}
if(a&&g.o?.mode==='coop')a.seq=g.solved;
if(a&&seat!==undefined){act(seat,a);sync();}}
function send(a) {
  if(local65()&&G&&a.k!=='lines'){
   save65();trace65([a.k,a.power,a.i,a.l].filter(x=>x!=null).join(' '))
  }
  if (owner) {
    if(dev&&G?.paused65)return notifyUser('Сначала продолжи таймер');
    act(0, a);
    if (a.k === 'lines') { if(bots.size)scheduleBot();emit('draw', {ls: a.ls, from: cid,paper:a.paper}); save(); } else sync();
  } else emit('act', {cid, a});
}
function fail(text) { note = text; ready = false; view = null; render(); }
function leave(s) {
  samples14.delete(s);
  if(evening.event?.ids.includes(s))evening.event=null;
  if(G?.type==='alias'&&!spectators[s]&&seats().length<=4)G.team=false;
  delete spectators[s];delete profiles[s];delete flags[s];delete players[s]; delete scores[s]; delete avatars[s];
  if(G?.setup9&&G.pl?.includes(s)){G=null;sync();return}
  if(G?.type==="alias"){if(G.trio&&seats().length!==6){G.team=false;G.trio=false}if(G.picker===s&&G.options13?.length)deal13(G)}
  if (G) {
    if (G.type==='chain'&&G.pl.length>=3&&G.pl.includes(s)&&G.win===null)leaveChain133(G,s);
    else if (DUEL.includes(G.type)) { if (G.pl.includes(s)) G = null; }
    else if (seats().length < (G.type === 'spy' ? 3 : 2) || (G.type === 'spy' && isSpy7(G,s) && G.win === null)) G = null;
    else if (G.type === 'spy'){G.in=G.in.filter(i=>i!==s);G.votes={};if(G.by===s)G.by=G.in[0];advance7(G)}
    else if (G.lead === s) { G.lead = seats()[0]; if (G.type === 'alias') G.until = 0; else G.lines = []; }
  }
  sync();
}
function watch(id, gone) {                  // отложенная реакция на уход
  if (present.has(id)) { clearTimeout(timers[id]); delete timers[id]; }
  else timers[id] ||= setTimeout(() => { delete timers[id]; gone(); }, GRACE);
}
function onDraw(ls) {
  if (view?.type !== 'croc') return;
  const valid=ls.filter(valid7);view.lines.push(...valid); valid.forEach(l=>stroke(l));
}
const net136={source:'—',sdk:false,rt:'WAIT',track:'WAIT',host:'?',http:'не проверен'};
let joinTimer,joinTries=0,epoch136=0;
function report136(){
 return ['MiniGays 2.4',owner?'Хост':'Гость','SDK '+net136.source+(net136.sdk?' OK':' …'),'HTTPS '+net136.http,'Realtime '+net136.rt,'Presence '+net136.track,...(owner?[]:['Хост '+net136.host,'Попытки '+joinTries])].join(' · ')
}
async function probe136(){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),6000);
 try{
  const r=await fetch(SUPABASE_URL+'/auth/v1/settings',{headers:{apikey:SUPABASE_KEY},signal:controller.signal,cache:'no-store',credentials:'omit'});
  net136.http=String(r.status)
 }catch{net136.http=controller.signal.aborted?'тайм-аут':'нет ответа'}
 finally{clearTimeout(timeout);paintNet136()}
}
function paintNet136(){
 if(!ready&&typeof document!=='undefined'){
  document.querySelector('.net136')?.paint136?.()
 }
}

function stopJoin(){
 clearTimeout(joinTimer);joinTimer=null;joinTries=0
}
function hello(){
 if(owner||!online||joinTimer)return;
 joinTries++;paintNet136();
 joinTimer=setTimeout(()=>{
  joinTimer=null;
  if(!owner&&online&&!ready){
   if(joinTries===5)fail('Канал открыт, но хост не ответил. Повторяем вход автоматически.')
   hello()
  }
 },joinTries>=5?6500:2000);
 emit('join',{cid,n:myName,a:myAvatar})
}

function connect() {
  if(room&&!validRoom(room))return fail('Проверь код комнаты.');
  if (dev) { roomId='TEST'; ready=true; note='Локальная тестовая комната'; sync(); return; }
  if (!window.supabase) return fail('Не загрузилась сетевая библиотека. Проверь интернет и обнови страницу.');
  if (!room) { if (!dev) restore(); if(myName)players[0]=myName;if(myAvatar)avatars[0]=myAvatar; roomId ||= Array.from(crypto.getRandomValues(new Uint8Array(6)), n => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join(''); }
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {auth:{storageKey:'mg35-user',detectSessionInUrl:false}});
  net136.sdk=true;net136.rt='CONNECTING';paintNet136();
  initFriends(client);
  channel = client.channel('minigays-' + roomId, {config: {presence: {key: cid}}});

  network14(channel);
  channel.on('broadcast',{event:'fx13'},({payload})=>receive13(payload?.ticket||payload,payload?.ms));
  channel.on('broadcast',{event:'ping9'},({payload:m})=>{if(owner&&m?.to===cid&&cids[m.from]!=null)emit('pong9',{to:m.from,time:m.time})});
  channel.on('broadcast',{event:'pong9'},({payload:m})=>{if(m?.to===cid&&m.time===pingAt9)ping9=Date.now()-m.time});
  channel.on('broadcast',{event:'emoji45'},({payload:m})=>reaction(m));
  channel.on('broadcast',{event:'offer45'},({payload:m})=>receiveOffer(m));
  channel.on('broadcast',{event:'reply45'},({payload:m})=>acceptTransfer(m));
  channel.on('broadcast',{event:'handover45'},({payload:m})=>becomeHost(m));
  {
    channel.on('broadcast', {event: 'join'}, ({payload: m}) => {
      if(!owner||!m||typeof m.cid!=='string'||!/^[a-z0-9]{1,16}$/.test(m.cid)||m.cid===cid)return;
      let seat = Object.hasOwn(cids,m.cid)?cids[m.cid]:null;
      if(seat&&timers[m.cid])notifyUser(players[seat]+' снова в комнате');
      if (!seat) {
        seat = [1,2,3,4,5,6,7].find(s => !Object.hasOwn(players,s));
        if (!seat) return emit('full', {to: m.cid});
        cids[m.cid] = seat; players[seat] = 'Игрок ' + (seat + 1);
      }
      if(m.n) act(seat,{k:'name',n:m.n});
      if(m.a) act(seat,{k:'avatar',a:m.a});
      sync();
    });
    channel.on('broadcast', {event: 'act'}, ({payload: m}) => {
      if(!owner||!m||!Object.hasOwn(cids,m.cid))return;
      const seat = cids[m.cid];
      if (!seat || !m.a || typeof m.a !== 'object') return;
      const before=G?.lines?.length||0;
      act(seat, m.a);
      if (m.a.k !== 'lines') return sync();
      if(G?.type==='croc'&&seat===G.lead&&G.lines.length>before){
       const ls=G.lines.slice(before);
       if(bots.size)scheduleBot();onDraw(ls);emit('draw',{ls,paper:G.paper,from:cid,artist:m.cid});save()
      }
    });
  }
  {
    channel.on('broadcast', {event: 'view'}, ({payload: m}) => {
      if (owner||m.to !== cid) return;
      stopJoin();net136.host='OK';view = m.v; me = view.you;if(!myName&&page!=='Профиль')nameInput.value=view.players[me]; ready = true; note = ''; render();
    });
    channel.on('broadcast', {event: 'full'}, ({payload: m}) => { if (m.to === cid){stopJoin();fail('Комната заполнена (8 игроков).')} });
  }
  channel.on('broadcast', {event: 'draw'}, ({payload: m}) => { if (!owner && m.from===view?.hostId && m.artist!==cid && m.paper===view?.paper && Array.isArray(m.ls)) onDraw(m.ls); });

  channel.on('presence', {event: 'sync'}, () => {
    const state = channel.presenceState();
    present = new Set(Object.keys(state));
    if (owner) {
      Object.entries(cids).forEach(([id, seat]) => watch(id, () => { delete cids[id]; leave(seat); }));
      return;
    }
    const host = Object.entries(state).find(([, m]) => m.some(x => x.host));
    net136.host=host?'в сети':'не виден';paintNet136();
    if (host) { clearTimeout(timers.host); delete timers.host; if (!ready) hello(); }
    else timers.host ||= setTimeout(() => { delete timers.host; fail('Хоста нет в комнате. Попроси его открыть свою вкладку: ты подключишься сам.'); }, ready ? GRACE : 8000);
  });

  channel.subscribe(async status => {
    const epoch=++epoch136;
    net136.rt=['SUBSCRIBED','CHANNEL_ERROR','TIMED_OUT','CLOSED'].includes(status)?status:'UNKNOWN';
    net136.track='WAIT';paintNet136();
    if (status === 'SUBSCRIBED') {
      stopJoin();online = true;
      try{
       const result=await channel.track({host: owner});
       if(epoch!==epoch136)return;
       if(result==='error'||result==='timed out')throw Error();
       net136.track='OK';paintNet136()
      }catch{if(epoch!==epoch136)return;stopJoin();net136.track='ERROR';online=false;return fail('Realtime не подтвердил вход. Обнови страницу.')}
      if (!owner) return hello();
      note = location.origin + location.pathname + '?room=' + roomId; ready = true; sync();
    } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
      stopJoin();clearTimeout(timers.host);delete timers.host;online = false;
      fail(status==='CLOSED'?'Канал комнаты закрыт. Повтори вход.':'Связь прервалась. Пробуем подключиться снова…');
    }
  });
}
