'use strict';
/* ---------- Правила (считает только хост) ---------- */
function newGame(type, start = 0) {
  const g = {type, turn: start, start, win: null};
  if (type === 'ttt') g.b = Array(9).fill(null);
  if (type === 'four') g.b = Array(42).fill(null);
  if (type === 'sea') Object.assign(g, {fleet: [[], []], ready: [false, false], shots: [[], []]});
  if (type === 'hang') Object.assign(g, {setter: start, word: '', used: [], errors: 0, hint: '', turn: start});
  if(type==='rps') Object.assign(g,{choices:[null,null],points:[0,0],last:null,round:1});
  if(type==='memory') Object.assign(g,{cards:shuffleCards(4),matched:[],open:[],points:[0,0],pending:false});
  if(type==='precision') Object.assign(g,{roundKey:crypto.randomUUID(),target:rnd([1001,3021,5000,2345,4321]),results:[null,null],round:1});
  if(type==='identity') Object.assign(g,{characters:[rnd(CHARACTERS),rnd(CHARACTERS)],questions:[],guesses:[0,0]});
  return g;
}
function makeFleet() {
  for (;;) {
    const ships = [], taken = new Set();
    for (const len of [4,3,3,2,2,2,1,1,1,1]) {
      for (let t = 0; t < 200; t++) {
        const h = Math.random() < .5, x = Math.random() * (h ? 11 - len : 10) | 0, y = Math.random() * (h ? 10 : 11 - len) | 0;
        const cells = Array.from({length: len}, (_, i) => (y + (h ? 0 : i)) * 10 + x + (h ? i : 0));
        if (cells.every(c => around(c).every(n => !taken.has(n)))) { cells.forEach(c => taken.add(c)); ships.push(cells); break; }
      }
    }
    if (ships.length === 10) return ships;
  }
}
const LENS = [4,3,3,2,2,2,1,1,1,1];
function placeShip(fleet, i, len, h) {
  if (!Number.isInteger(i) || i < 0 || i > 99 || LENS.filter(n => n === len).length <= fleet.filter(s => s.length === len).length) return;
  const x = i % 10, y = i / 10 | 0;
  if ((h ? x : y) + len > 10) return;
  const cells = Array.from({length: len}, (_, k) => i + k * (h ? 1 : 10)), taken = new Set(fleet.flat());
  if (cells.every(c => around(c).every(n => !taken.has(n)))) fleet.push(cells);
}
function around(c) {
  const out = [], x = c % 10, y = c / 10 | 0;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++)
    if (x+dx >= 0 && x+dx < 10 && y+dy >= 0 && y+dy < 10) out.push((y+dy)*10 + x+dx);
  return out;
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
const nextSeat = s => { const all = seats(); return all[(all.indexOf(s) + 1) % all.length]; };
function freshWord(g) { let w; const list = topics.flatMap(t => THEMES[t]); do w = rnd(list); while (w === g.word); g.word = w; }
function startGame(type, by, start = 0) {
  const all = seats();
  if (all.length < (type === 'spy' ? 3 : 2)) return;
  if (DUEL.includes(type)) {
    const pl=all.includes(0)&&by!==0?[0,by]:[by,all.find(s=>s!==by)];
    G = Object.assign(newGame(type, start), {pl});
  } else if (type === 'alias') G = {type, win: null, lead: by, word: '', until: 0};
  else if (type === 'croc') { G = {type, win: null, lead: by, word: '', lines: [], last: ''}; freshWord(G); }
  else G = {type, win: null, in: all, spy: rnd(all), place: rnd(PLACES), votes: {}, out: null};
}
function act(seat, a) {
  if(a.k==='party5'){event5(seat,a);return}
  if(evening.event&&(['start','again','watch'].includes(a.k)||(a.k==='menu'&&seat!==0)))return;
  if(roleAction(seat,a))return;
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
    if(G?.delta) log5(Object.entries(G.delta).map(([i,n])=>players[i]+' '+(n>0?'+':'')+n).join(', '));
    if(G&&G.win===null)evening.event=null;
     for(const s in flags)delete flags[s];G = null; return; }
  if (a.k === 'start') { if (!G && Object.hasOwn(NAMES, a.type)) startGame(a.type, seat); return; }
  if (!G) return;
  if (!DUEL.includes(G.type)) return party(seat, a);
  const p = G.pl.indexOf(seat);
  if (p < 0) return;                            // зрители не ходят
  if(a.k==='memorySize'&&G.type==='memory'&&p===0&&[4,6,8,10].includes(a.size)&&!G.moves&&!G.matched.length&&!G.open.length){G.cards=shuffleCards(a.size);return;}
  if (a.k === 'again') { if (G.win !== null) {seen.clear(); const size=G.type==='memory'?Math.sqrt(G.cards.length):0; G = Object.assign(newGame(G.type, 1 - G.start), {pl: G.pl});if(size)G.cards=shuffleCards(size); } }
  else if (G.win !== null) return;
  else if(EXTRA.includes(G.type)) extraAct(p,a);
  else if (G.type === 'ttt' && a.k === 'move') {
    if (p !== G.turn || !Number.isInteger(a.i) || G.b[a.i] !== null) return;
    G.lastCell=a.i; G.b[a.i] = p; G.win = lineWin(G.b, 3, 3, 3); G.turn = 1 - p;
  }
  else if (G.type === 'four' && a.k === 'move') {
    if (p !== G.turn || !Number.isInteger(a.i) || !(a.i >= 0 && a.i < 7)) return;
    for (let y = 5; y >= 0; y--) if (G.b[y*7 + a.i] === null) {
      G.drop = {i:y*7+a.i, from:Number.isInteger(a.row)?Math.max(0,Math.min(y,a.row)):0}; G.b[y*7 + a.i] = p; G.win = lineWin(G.b, 7, 6, 4); G.turn = 1 - p; break;
    }
  }
  else if (G.type === 'sea') {
    if (a.k === 'shuffle' && !G.ready[p]) G.fleet[p] = makeFleet();
    if (!G.ready[p]) {
      if (a.k === 'place') placeShip(G.fleet[p], a.i, a.len, !!a.h);
      if (a.k === 'remove') G.fleet[p] = G.fleet[p].filter(s => !s.includes(a.i));
      if (a.k === 'clear') G.fleet[p] = [];
    }
    if (a.k === 'ready' && G.fleet[p].length === 10) G.ready[p] = true;
    if (a.k === 'move') {
      const shots = G.shots[p];
      if (!G.ready[0] || !G.ready[1] || p !== G.turn || !Number.isInteger(a.i) || !(a.i >= 0 && a.i < 100) || shots.includes(a.i)) return;
      shots.push(a.i);G.shot={p,i:a.i};
      const ship = G.fleet[1-p].find(s => s.includes(a.i));
      if (!ship) { G.turn = 1 - p; return; }
      if (ship.every(c => shots.includes(c)))   // потопил: отмечаем клетки вокруг
        ship.forEach(c => around(c).forEach(n => { if (!shots.includes(n)) shots.push(n); }));
      if (G.fleet[1-p].every(s => s.every(c => shots.includes(c)))) G.win = p;
    }
  }
  else if (G.type === 'hang') {
    if (a.k === 'word' && p === G.setter && !G.word) {
      const w = normalizeWord(a.w);
      if (/^[А-Я]{3,20}$/.test(w)) { G.word = w; G.hint=String(a.h||'').trim().slice(0,120); G.turn = 1 - p; }
    }
    if (a.k === 'hint' && p === G.setter && G.word) G.hint = String(a.h || '').trim().slice(0,120);
    if(a.k==='solve'&&p!==G.setter&&G.word){
      const w=normalizeWord(a.w);
      if(!/^[А-Я]{3,20}$/.test(w))return;
      if(w===G.word){G.used=[...new Set([...G.used,...w])];G.win=p}
      else if(++G.errors>=7)G.win=G.setter;
    }
    if (a.k === 'letter' && p !== G.setter && G.word && ABC.includes(a.l) && !G.used.includes(a.l)) {
      G.used.push(a.l);
      if (!G.word.includes(a.l)) G.errors++;
      if ([...G.word].every(c => G.used.includes(c))) G.win = p;
      else if (G.errors >= 7) G.win = G.setter;
    }
  }
}
function extraAct(p,a){const g=G;
 if(g.type==='rps'&&p===0&&a.k==='goal'&&[3,5].includes(a.goal)&&g.round===1&&g.choices.every(x=>x===null))g.goal=a.goal;
 if(g.type==='rps'&&a.k==='choose'&&[0,1,2].includes(a.i)&&g.choices[p]===null){g.choices[p]=a.i;if(g.choices.every(x=>x!==null)){const [x,y]=g.choices;const w=x===y?-1:(x-y+3)%3===1?0:1;g.last={choices:[x,y],w};if(w>=0&&++g.points[w]>=(g.goal||3))g.win=w;g.choices=[null,null];g.round++;}}
 if(g.type==='memory'&&a.k==='flip'&&p===g.turn&&!g.pending&&Number.isInteger(a.i)&&a.i>=0&&a.i<g.cards.length&&!g.matched.includes(a.i)&&!g.open.includes(a.i)){g.open.push(a.i);if(g.open.length===2){g.moves=(g.moves||0)+1;const [x,y]=g.open;if(g.cards[x]===g.cards[y]){g.matched.push(x,y);g.points[p]++;g.open=[];if(g.matched.length===g.cards.length)g.win=g.points[0]===g.points[1]?'draw':g.points[0]>g.points[1]?0:1;}else{g.pending=true;setTimeout(()=>{if(G!==g)return;g.open=[];g.pending=false;g.turn=1-p;sync();},1100);}}}
 if(g.type==='precision'&&a.k==='stop'&&g.results[p]===null&&Number.isFinite(a.ms)&&a.ms>=0&&a.ms<=60000){g.results[p]=Math.round(a.ms);if(g.results.every(x=>x!==null)){const d=g.results.map(x=>Math.abs(x-g.target));g.win=d[0]===d[1]?'draw':d[0]<d[1]?0:1;}}
 if(g.type==='identity'){if(a.k==='ask'&&p===g.turn&&!g.questions.some(q=>q.answer===null)&&String(a.text||'').trim())g.questions.push({p,text:String(a.text).trim().slice(0,120),answer:null});if(a.k==='answer'&&['Да','Нет','Не знаю'].includes(a.text)){const q=g.questions.at(-1);if(q&&q.p!==p&&q.answer===null){q.answer=a.text;g.turn=1-p;}}if(a.k==='guess'&&String(a.w||'').trim()&&p===g.turn&&!g.questions.some(q=>q.answer===null)){g.guesses[p]++;if(String(a.w).trim().toLowerCase()===g.characters[p].toLowerCase())g.win=p;else{g.questions.push({p,text:'Попытка: '+String(a.w).slice(0,60),answer:'Нет'});g.turn=1-p;}}}
}
function party(seat, a) {
  const point = (s,n)=>{scores[s]=(scores[s]||0)+n;G.delta??={};G.delta[s]=(G.delta[s]||0)+n};
  if (G.type === 'alias') {
    const running = G.until > Date.now();
    if (a.k === 'take' && !running) G.lead = seat;
    if (seat !== G.lead) return;
    if (a.k === 'go' && !running) { const ms=[30,60,90].includes(a.seconds)?a.seconds*1000:60000;G.until=Date.now()+ms; freshWord(G); setTimeout(sync,ms+100); }
    if (running && a.k === 'got' && a.s !== seat && players[a.s] && !spectators[a.s]) { point(seat, 1); point(a.s, 1); freshWord(G); }
    if (running && a.k === 'skip') { point(seat, -1); freshWord(G); }
  }
  if (G.type === 'croc') {
    if (a.k === 'lines' && seat === G.lead && Array.isArray(a.ls) && G.lines.length + a.ls.length <= 3100) G.lines.push(...a.ls.filter(l => Array.isArray(l) && l.length === 4 && l.every(Number.isFinite)));
    if(a.k==='undo'&&seat===G.lead){
      let line=G.lines.pop();
      while(line&&G.lines.length&&G.lines.at(-1)[2]===line[0]&&G.lines.at(-1)[3]===line[1])line=G.lines.pop();
    }
    if (a.k === 'clear' && seat === G.lead) G.lines = [];
    if (a.k === 'newword' && seat === G.lead) { G.lines = []; freshWord(G); }
    if (a.k === 'guess' && seat !== G.lead) {
      const norm = w => String(w).trim().toLowerCase().replaceAll('ё', 'е');
      if (norm(a.w) === norm(G.word)) {
        point(seat, 1); point(G.lead, 1);
        G.last = players[seat] + ' угадал слово «' + G.word + '»';
        G.lead = seat; G.lines = []; freshWord(G);
      } else G.last = players[seat] + ': ' + String(a.w).slice(0, 30);
    }
  }
  if (G.type === 'spy') {
    if (a.k === 'again' && G.win !== null) return startGame('spy', seat);
    if (G.win !== null || !G.in.includes(seat)) return;
    if (a.k === 'guess' && seat === G.spy) G.win = a.w === G.place ? 'spy' : 'town';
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
  G.out = +top[0]; G.win = G.out === G.spy ? 'town' : 'spy';
}
/* Что видит игрок: чужие секреты ему не отправляются */
function viewFor(seat) {
  const base = {evening,hostId:cid,profiles:{...profiles},spectators:{...spectators},roundId:G?.id,flags:{...flags},you: seat, players: {...players}, avatars: {...avatars}, topics, scores: {...scores}, type: G?.type ?? null};
  if (!G) return base;
  const v = {...base, win: G.win};
  if (G.type === 'alias') Object.assign(v, {lead: G.lead, left: Math.max(0, G.until - Date.now()), word: seat === G.lead && G.until > Date.now() ? G.word : ''});
  if (G.type === 'croc') Object.assign(v, {lead: G.lead, lines: [...G.lines], last: G.last, word: seat === G.lead ? G.word : ''});
  if (G.type === 'spy') {
    const playing = G.in.includes(seat), spy = seat === G.spy;
    Object.assign(v, {in: G.in, playing, revotes:G.revotes||0, isSpy: spy, voted: Object.keys(G.votes).length, myVote: G.votes[seat],
      place: G.win !== null || (playing && !spy) ? G.place : '', spy: G.win !== null ? G.spy : null, out: G.out});
  }
  if (!DUEL.includes(G.type)) return v;
  const p = G.pl.indexOf(seat);
  Object.assign(v, {turn: G.turn, p, pl: G.pl});
  if(G.type==='rps')Object.assign(v,{goal:G.goal||3,locked:G.choices.some(x=>x!==null),points:G.points,last:G.last,round:G.round,chosen:p>=0&&G.choices[p]!==null});
  if(G.type==='memory')Object.assign(v,{cards:G.cards.map((c,i)=>G.matched.includes(i)||G.open.includes(i)?c:null),moves:G.moves||0,matched:G.matched,open:G.open,points:G.points,pending:G.pending});
  if(G.type==='precision')Object.assign(v,{roundKey:G.roundKey,target:G.target,results:G.results.map((x,i)=>i===p||G.win!==null?x:null),done:G.results.map(x=>x!==null)});
  if(G.type==='identity')Object.assign(v,{other:p>=0?G.characters[1-p]:'',own:G.win!==null&&p>=0?G.characters[p]:'',guesses:G.guesses,questions:G.questions});
  if (G.b) { v.b = G.b; v.lastCell=G.lastCell; v.drop = G.drop; v.winning = winningCells(G.b,G.type==='ttt'?3:7,G.type==='ttt'?3:6,G.type==='ttt'?3:4); }
  if (G.type === 'sea') {
    Object.assign(v, {shot:G.shot,ready: G.ready, mine: [], incoming: [], shots: [], hits: []});
    if(p<0)v.publicBoards=[0,1].map(i=>Array.from({length:100},(_,c)=>!G.shots[1-i].includes(c)?'':G.fleet[i].flat().includes(c)?'×':'•'));
    if (p >= 0) {
      const enemy = G.fleet[1-p].flat();
      Object.assign(v, {mine: G.fleet[p].flat(), lens: G.fleet[p].map(s => s.length), incoming: G.shots[1-p], shots: G.shots[p], hits: G.shots[p].filter(c => enemy.includes(c)), sunk: G.fleet[1-p].filter(s=>s.every(c=>G.shots[p].includes(c))).flat(), sunkCount:G.fleet[1-p].filter(s=>s.every(c=>G.shots[p].includes(c))).length, ownLost:G.fleet[p].filter(s=>s.every(c=>G.shots[1-p].includes(c))).length, ownSunkLens:G.fleet[p].filter(s=>s.every(c=>G.shots[1-p].includes(c))).map(s=>s.length), foeSunkLens:G.fleet[1-p].filter(s=>s.every(c=>G.shots[p].includes(c))).map(s=>s.length)});
    }
  }
  if (G.type === 'hang') Object.assign(v, {setter: G.setter, has: !!G.word, used: G.used, errors: G.errors,
    hint: G.hint || '', correct: G.used.filter(c => G.word.includes(c)), opened: [...G.word].map(c => G.used.includes(c)), mask: [...G.word].map(c => p === G.setter || G.win !== null || G.used.includes(c) ? c : '_').join('')});
  return v;
}
