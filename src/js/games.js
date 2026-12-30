'use strict';
/* ---------- Правила (считает только хост) ---------- */
function newGame(type, start = 0) {
  const g = {type, turn: start, start, win: null};
  if(isBoard55(type))return board55(type,options55(type,dev?{level:level552()}:{}),start);
  if(modes6[type])return fresh6(type,start,{level:dev?level552():1});
  if(type==='rps') Object.assign(g,{choices:[null,null],points:[0,0],last:null,round:1});
  if(type==='memory') Object.assign(g,{cards:deck7(4),matched:[],open:[],points:[0,0],pending:false});
  if(type==='precision') Object.assign(g,{points:[0,0],roundKey:crypto.randomUUID(),target:rnd([1001,3021,5000,2345,4321]),results:[null,null],round:1});
  if(type==='identity') Object.assign(g,{characters:[rnd(CHARACTERS),rnd(CHARACTERS)],questions:[],guesses:[0,0]});
  if(type==='chain')initChain133(g);if(new13(type))init13(g);if(table19(type))init19(g);return g;
}
function lineWin(b, w, h, n) {
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (const [dx, dy] of [[1,0],[0,1],[1,1],[1,-1]]) {
    const p = b[y*w+x]; if (p === null) continue;
    let k = 1;
    while (k < n && x+dx*k < w && y+dy*k >= 0 && y+dy*k < h && b[(y+dy*k)*w + x+dx*k] === p) k++;
    if (k === n) return p;
  }
  return b.every(v => v !== null) ? 'draw' : null;
}
function winningCells(b,w,h,n){for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){const p=b[y*w+x];if(p===null)continue;const a=[];for(let k=0;k<n;k++){const xx=x+dx*k,yy=y+dy*k;if(xx>=w||yy<0||yy>=h||b[yy*w+xx]!==p)break;a.push(yy*w+xx)}if(a.length===n)return a}return []}
const seats = () => Object.keys(players).map(Number).filter(s=>!spectators[s]);
const nextSeat = s => { const all = seats().sort((a,b)=>Number(bots.has(a))-Number(bots.has(b))); return all[(all.indexOf(s) + 1) % all.length]; };
function freshWord(g) { if(g.type==='alias')deal13(g);else g.word=drawWord132(g.skill);if(g.lines){g.lines=[];g.redo=[];g.paper=uid()} }
function startGame(type, by, start = 0) {
  const all = seats().sort((a,b)=>Number(bots.has(a))-Number(bots.has(b)));
  if (all.length < (type === 'spy' ? 3 : 2)) return;
  if (DUEL.includes(type)) {
    const pl=all.includes(0)&&by!==0?[0,by]:[by,all.find(s=>s!==by)];
    if(type==='chain')pl.push(...all.filter(s=>!pl.includes(s)));
    G = Object.assign(newGame(type, start), {pl});
    if(type==='chain')initChain133(G);
  } else if (type === 'alias') G = {type, win: null, lead: by, word: '', until: 0};
  else if (type === 'croc') { G = {type, win: null, lead: by, word: '', lines: [], last: ''}; freshWord(G); }
  else G = spyGame7(all,by);
  G.prep=['rps','precision','memory','croc'].includes(type);
}
function act(seat,a){
 const old=G;applyAction9(seat,a);
 if(old?.training9&&G&&G!==old&&old.type===G.type)G.training9=true
}
function applyAction9(seat, a) {
  if(a.k==='party5'){event5(seat,a);return}
  if(evening.event&&(['start','again','watch'].includes(a.k)||(a.k==='menu'&&seat!==0)))return;
  if(roleAction(seat,a))return;
  if(G&&setupAction9(G,seat,a))return;
  if(a.k==='stage9'){
    if(!G&&!evening.event&&typeof a.type==='string'&&Object.hasOwn(NAMES,a.type)&&seats().includes(seat)){startGame(a.type,seat);stage9(G,seat,a.rules)}
    return
  }
  if(G&&special7(G,seat,a))return;
  if(a.k==='lobbyReady'&&!G){flags[seat]=!flags[seat];return}
  if (a.k === 'avatar') { if (AVATARS.includes(a.a)) avatars[seat] = a.a; return; }
  if (a.k === 'topic') {
    if (!G || !['alias','croc'].includes(G.type) || seat !== G.lead || (G.type === 'alias' && G.until > Date.now())) return;
    if (!Object.hasOwn(THEMES, a.t)) return;
    const next = topics.includes(a.t) ? topics.filter(t => t !== a.t) : [...topics, a.t];
    if (next.length) { topics = next; if (G.type === 'croc') { G.lines = []; freshWord(G); } }
    return;
  }
  if (a.k === 'name') {
    const n = String(a.n).trim().slice(0, 16);
    if (n) players[seat] = n;
    return;
  }
  if (a.k === 'menu') {
    if(a.round&&a.round!==G?.id)return;
    if(G?.delta) log5(Object.entries(G.delta).map(([i,n])=>players[i]+' '+(n>0?'+':'')+n).join(', '));
    if(G&&G.win===null)evening.event=null;
     for(const s in flags)delete flags[s];G = null; return; }
  if (a.k === 'start') { if (!G && Object.hasOwn(NAMES, a.type)) startGame(a.type, seat); return; }
  if (!G) return;
  if (!DUEL.includes(G.type)) return party(seat, a);
  const p = G.pl.indexOf(seat);
  if (p < 0) return;                            // зрители не ходят
  if(modes6[G.type])return act6(G,p,a);
  if(isBoard55(G.type))return act55(p,a);
  if(G.win===null&&a.k==='memorySize'&&G.type==='memory'&&p===0&&[4,6,8,10].includes(a.size)&&!G.moves&&!G.matched.length&&!G.open.length){G.cards=deck7(a.size,G.deck);return;}
  if(table19(G.type)){
   if(a.k==='again'&&G.win!==null&&a.id===G.id&&!evening.event){
    const g={type:G.type,win:null,id:uid(),pl:G.pl,start:next24(G,G.start),training9:G.training9};
    init19(g,{...G.rule19,first:g.start});G=g
   }else play19(G,p,a);
   return
  }
  if (a.k === 'again') { if (G.win !== null) {if(G.type==='identity'){const old=G;G={...newGame('identity',1-old.start),pl:old.pl,id:uid()};init134(G,config9('identity',old));return}if(G.type==='chain'){const old=G;G={...newGame('chain',(old.start+1)%old.pl.length),pl:old.pl,id:uid()};initChain133(G,old.cfg);return}if(new13(G.type)){const old=G;G={...newGame(old.type,1-old.start),pl:old.pl};G.id=uid();init13(G,old.rules13);return}if(G.type==='precision'&&G.clock132){const old=G;G={...newGame('precision'),pl:old.pl,id:uid(),training9:old.training9};target132(G,old.clock132);return}seen.clear(); const size=G.type==='memory'?Math.sqrt(G.cards.length):0; G = Object.assign(newGame(G.type, 1 - G.start), {pl:G.pl,five:G.five,lock16:G.lock16,shuffle16:G.shuffle16,voice:G.voice,deck:G.deck,blind:G.blind,goal:G.goal});if(size)G.cards=deck7(size,G.deck); } }
  else if (G.win !== null) return;
  else if(G.type==='chain')playChain133(G,p,a);
  else if(new13(G.type))play13(G,p,a);
  else if(EXTRA.includes(G.type)) extraAct(p,a);
}
function extraAct(p,a){const g=G;
 if(g.type==='rps'&&p===0&&a.k==='goal'&&[3,5].includes(a.goal)&&g.round===1&&g.choices.every(x=>x===null))g.goal=a.goal;
 if(g.type==='rps'&&a.k==='choose'&&(g.five?[0,1,2,3,4]:[0,1,2]).includes(a.i)&&(!g.lock16||g.last?.choices[p]!==a.i)&&g.choices[p]===null){g.choices[p]=a.i;if(g.choices.every(x=>x!==null)){const [x,y]=g.choices;const w=x===y?-1:[[2,4],[0,3],[1,4],[0,2],[1,3]][x].includes(y)?0:1;g.last={choices:[x,y],w};(g.log7??=[]).push(g.last);if(w>=0&&++g.points[w]>=(g.goal||3))g.win=w;g.choices=[null,null];g.round++;}}
 if(g.type==='memory'&&a.k==='flip'&&p===g.turn&&!g.pending&&Number.isInteger(a.i)&&a.i>=0&&a.i<g.cards.length&&!g.matched.includes(a.i)&&!g.open.includes(a.i)){g.open.push(a.i);if(g.open.length===2){g.moves=(g.moves||0)+1;const [x,y]=g.open;if(g.cards[x]===g.cards[y]){g.matched.push(x,y);g.owners??={};g.owners[x]=g.owners[y]=p;g.points[p]++;g.open=[];if(g.matched.length===g.cards.length)g.win=g.points[0]===g.points[1]?'draw':g.points[0]>g.points[1]?0:1;}else{g.pending=true;setTimeout(()=>{if(G!==g)return;if(g.shuffle16){
 const pile=shuffled5(g.cards.filter((_,i)=>!g.matched.includes(i)));
 g.cards=g.cards.map((x,i)=>g.matched.includes(i)?x:pile.pop())
 }g.open=[];g.pending=false;g.turn=1-p;sync();},1100);}}}
 if(g.type==='precision'&&a.k==='stop')stop132(g,p,a);
 if(g.type==='identity')play134(g,p,a);
}
function party(seat, a) {
  const point = (s,n)=>{if(G.training9)return;scores[s]=(scores[s]||0)+n;G.delta??={};G.delta[s]=(G.delta[s]||0)+n};
  if (spectators[seat])return;
  if (G.type === 'alias') {
    const running = G.until > Date.now();
    if(running&&G.options13?.length){
      if(a.k==='pick13'&&seat===G.picker&&Number.isInteger(a.i)&&G.options13[a.i]&&a.token===G.token13){G.word=G.options13[a.i];G.options13=[]}
      return
    }
    if (a.k === 'take' && !running) G.lead = seat;
    if (seat !== G.lead) return;
    if (a.k === 'go' && !running) { if(!pool13(topics,G.letter).length)return; const ms=1000*(G.duration9||([30,60,90].includes(a.seconds)?a.seconds:60));G.summary=[];G.until=Date.now()+ms; freshWord(G); setTimeout(sync,ms+100); }
    if (running && a.k === 'got' && Number.isInteger(a.s) && a.s !== seat && players[a.s] && !spectators[a.s]) { if(G.team&&team7(a.s)!==team7(seat))return; (G.summary??=[]).push({word:G.word,s:a.s}); point(seat, 1); point(a.s, 1); freshWord(G); }
    if (running && a.k === 'skip') { (G.summary??=[]).push({word:G.word,s:null});point(seat, -1); freshWord(G); }
  }
  if (G.type === 'croc') {
    if(seat===G.lead)inkAction7(G,a);
    if (a.k === 'newword' && seat === G.lead) { G.lines = []; freshWord(G); }
    if (a.k === 'guess' && seat !== G.lead) {
      const norm = w => String(w).trim().toLowerCase().replaceAll('ё', 'е');
      if(typeof a.w!=='string'||!a.w.trim()||a.w.length>100)return;
      G.feed=[...(G.feed||[]),{id:uid(),name:players[seat],face:avatars[seat],w:a.w.trim(),near:near16(norm(a.w),norm(G.word)),ok:norm(a.w)===norm(G.word)}].slice(-40);
      if (norm(a.w) === norm(G.word)) {
        point(seat, 1); point(G.lead, 1);
        G.last = players[seat] + ' угадал слово «' + G.word + '»';
        if(dev||!bots.has(seat))G.lead = seat; G.lines = []; freshWord(G);
      } else G.last = players[seat] + ': ' + String(a.w).slice(0, 30);
    }
  }
  if (G.type === 'spy') {
    if (a.k === 'again' && G.win !== null) {
      const {cfg,by}=G;startGame('spy',seat);
      if(cfg&&G?.phase==='setup'){G.cfg=cfg;G.by=G.in.includes(by)?by:seat;deal7(G)}
      return
    }
    if (G.win !== null || !G.in.includes(seat)) return;
    if (a.k === 'guess' && isSpy7(G,seat)) G.win = clean6(a.w) === clean6(G.place) ? 'spy' : 'town';
    if (a.k === 'vote' && G.in.includes(a.s) && a.s !== seat) G.votes[seat] = a.s;
    countVotes();
  }
}
function countVotes() {
  const voters = G.in.filter(s => players[s]);
  if (G.win !== null || !voters.every(s => s in G.votes)) return;
  const n = {};
  voters.forEach(s => n[G.votes[s]] = (n[G.votes[s]] || 0) + 1);
  const max = Math.max(...Object.values(n)), top = Object.keys(n).filter(s => n[s] === max);
  if (top.length > 1) { G.revotes=(G.revotes||0)+1;G.votes = {}; return; }   // ничья — голосуем заново
  G.out = +top[0]; G.win = isSpy7(G,G.out) ? 'town' : 'spy';
}
/* Что видит игрок: чужие секреты ему не отправляются */
function viewFor(seat) {
  const base = {botIds9:[...bots],evening,hostId:cid,profiles:{...profiles},spectators:{...spectators},roundId:G?.id,flags:{...flags},you: seat, players: {...players}, avatars: {...avatars}, topics, scores: {...scores}, type: G?.type ?? null};
  if (!G) return base;
  if(G.setup9)return {...base,win:null,setup9:{...G.setup9,left:Math.max(0,G.setup9.until-Date.now())},pl:G.pl,p:G.pl?.indexOf(seat),playing:G.setup9.ids.includes(seat),botIds9:[...bots]};
  Object.assign(base,{training9:G.training9,duration9:G.duration9});
  const v = {...base, prep:G.prep&&G.win===null,win: G.win, simulated:G.simulated,streak:G.streak};
  if (G.type === 'alias') Object.assign(v, {forbid16:G.until>Date.now()?G.forbid16:null,trio:G.trio,letter:G.letter,source:G.source,picker:G.options13?.length?G.picker:null,options13:seat===G.picker&&G.until>Date.now()?G.options13:[],token13:G.token13,team:G.team,summary:G.until>Date.now()?[]:G.summary||[],lead: G.lead, left: Math.max(0, G.until - Date.now()), word: seat === G.lead && G.until > Date.now() ? G.word : ''});
  if (G.type === 'croc') Object.assign(v, {feed:G.feed,paper:G.paper,redo:G.redo?.length,lead: G.lead, lines: [...G.lines], last: G.last, word: !G.prep&&seat === G.lead ? G.word : ''});
  if (G.type === 'spy') {
    const playing = G.in.includes(seat), spy = isSpy7(G,seat),visible=G.win!==null||G.opened.includes(seat);
    Object.assign(v, {...spyView7(G,seat),in: G.in, playing, revotes:G.revotes||0, isSpy: visible&&spy, voted: Object.keys(G.votes).length, myVote: G.votes[seat],
      place: G.win !== null || (playing && visible && !spy) ? G.place : '', spy: G.win !== null ? G.spy : null, out: G.out});
  }
  if (!DUEL.includes(G.type)) return v;
  const p = G.pl.indexOf(seat);
  Object.assign(v, {turn: G.turn, p, pl: G.pl});
  if(G.type==='chain')Object.assign(v,{cfg:G.cfg,skipPlayers:G.skipPlayers,start:G.start,words:G.words,faces16:G.faces16,current16:G.current16,authors:G.authors,out133:G.out133,notice133:G.notice133,points:G.points,letter:G.letter,error133:p===G.turn?G.error133:'',reason133:G.reason133,left133:G.cfg.clock==="Бомба"?0:Math.max(0,G.deadline133-Date.now())});
  if(table19(G.type))Object.assign(v,view19(G,p));
  if(new13(G.type))Object.assign(v,{pile:G.pile,heaps:G.heaps,limit24:G.limit24,wins24:G.wins24,note24:G.note24,gifts:G.gifts,jumps:G.jumps,portals:G.portals,holes:G.holes,size:G.size,initial:G.initial,track:G.track,pos:G.pos,points:G.points,last13:G.last13,rules13:G.rules13,trail13:G.trail13});
  if(G.type==='rps')Object.assign(v,{five:G.five,lock16:G.lock16,log7:G.log7||[],goal:G.goal||3,locked:G.choices.some(x=>x!==null),points:G.points,last:G.last,round:G.round,chosen:p>=0&&G.choices[p]!==null});
  if(G.type==='memory')Object.assign(v,{deck:G.deck,owners:G.owners||{},cards:G.cards.map((c,i)=>(dev&&G.reveal&&seat===0)||G.matched.includes(i)||G.open.includes(i)?c:null),moves:G.moves||0,matched:G.matched,open:G.open,points:G.points,pending:G.pending});
  if(G.type==='precision')Object.assign(v,{points:G.points,previous132:G.previous132,clock132:G.clock132,blind:G.blind,roundKey:G.roundKey,target:G.target,results:G.results.map((x,i)=>i===p||G.win!==null?x:null),done:G.results.map(x=>x!==null)});
  if(G.type==='identity')Object.assign(v,project134(G,p));
  if(isBoard55(G.type)){
    const {o,b,lastCell,winning,order,ply,trail,tally,up,offer,rematch,start,reason,flipped,popped}=G;
    Object.assign(v,{legacyBoard:G.legacyBoard,o,b,lastCell,winning,order,ply,trail,tally,up,offer,rematch,start,reason,flipped,popped,remaining:G.deadline?Math.max(0,G.deadline-Date.now()):0});
  }
  if(modes6[G.type])Object.assign(v,G.type==="sea"?seaView6(G,p):hangView6(G,p),{o:G.o,reason:G.reason,began:G.began,remaining:G.deadline?Math.max(0,G.deadline-Date.now()):0,duration:G.began?Math.floor(((G.ended||Date.now())-G.began)/1000):0});
  return v;
}
