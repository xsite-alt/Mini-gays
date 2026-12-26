'use strict';
/* ---------- Интерфейс ---------- */
function beep(...notes) {
  if (!sound || !audio) return;
  notes.forEach((f, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .09;
    o.frequency.value = f; g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .12);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .13);
  });
}
addEventListener('pointerdown', () => { const Audio=window.AudioContext||window.webkitAudioContext;if(Audio){audio ||= new Audio();audio.resume().catch(()=>{})} });
function sounds(v) {                                  // звук по изменению состояния
  const now = JSON.stringify([v.type, v.win, v.turn, v.b, v.shots, v.incoming, v.used, v.scores, v.voted]);
  if (before && now !== before && v.type) {
    if (v.win != null) (v.type === 'spy' ? (v.win === 'spy') === v.isSpy : v.win === v.p) ? (chime('win'), reduced()?null:confetti()) : beep(392, 330, 262);
    else beep(v.turn === v.p ? 660 : 440);
  }
  before = now;
}
function confetti() {
  for (let i = 0; i < 60; i++) {
    const c = el('div', {className: 'confetti', style: `left:${Math.random() * 100}vw;background:hsl(${Math.random() * 360} 80% 60%);animation-delay:${Math.random() * .4}s`});
    document.body.append(c); setTimeout(() => c.remove(), 2800);
  }
}
let seen = new Set();                                 // чтобы анимировать только новые фишки
const fresh = (key, on) => on && !seen.has(key) ? (seen.add(key), ' pop') : '';
function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids.filter(k => k != null));
  return n;
}
const btn = (text, onclick, cls = '', disabled = false) => el('button', {textContent: text, onclick, className: cls, disabled});
/* эти элементы переживают перерисовку, чтобы не терять набранный текст и рисунок */
function mark(c){const n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.setAttribute('viewBox','0 0 100 100');n.setAttribute('fill','none');n.setAttribute('stroke',c?'#ff7898':'#817cff');n.setAttribute('stroke-width','12');n.setAttribute('stroke-linecap','round');n.innerHTML=c?'<circle cx="50" cy="50" r="34"/>':'<path d="M25 25L75 75M75 25L25 75"/>';return n}
function hangArt(errors){const n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.setAttribute('viewBox','0 0 180 200');n.setAttribute('class','hang-art');n.innerHTML='<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M15 185H155M40 185V15H120V35M40 50L75 15"/></g>';const parts=['<circle cx="120" cy="52" r="17"/>','<path d="M120 69V119"/>','<path d="M120 80L91 101"/>','<path d="M120 80L149 101"/>','<path d="M120 119L95 155"/>','<path d="M120 119L145 155"/>','<path d="M113 48l4 4m0-4l-4 4m10-4l4 4m0-4l-4 4"/>'];n.innerHTML+='<g class="part" fill="none" stroke-width="4" stroke-linecap="round">'+parts.slice(0,errors).join('')+'</g>';return n}
const hangWord=el('input',{type:'password',placeholder:'Слово по-русски, 3–20 букв',maxLength:20,autocomplete:'off'}),hangHint=el('input',{placeholder:'Например: предмет на кухне',maxLength:120});
let hintSent='';const hintInput=el('input',{placeholder:'Напиши подсказку сопернику',maxLength:120});
const nameInput = el('input', {placeholder: 'Твоё имя', maxLength: 16, value: myName, ariaLabel: 'Твоё имя'});
const guessInput = el('input', {placeholder: 'Твой вариант', maxLength: 30, autocomplete: 'off', ariaLabel: 'Твой вариант'});
const canvas = el('canvas', {width: 640, height: 480});
let precisionStart=null, precisionKey='', last = null, timer = null, flushTimer = null, batch = [];
const point = e => { const r = canvas.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 640 / r.width), Math.round((e.clientY - r.top) * 480 / r.height)]; };
function stroke([x1, y1, x2, y2]) {
  const c = (document.querySelector('#spectatorCanvas')||canvas).getContext('2d');
  c.lineWidth = 5; c.lineCap = 'round'; c.strokeStyle = '#111';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function draw(e) {
  if (view?.type !== 'croc' || view.lead !== me || !last || !e.buttons) return;
  const p = point(e);
  if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 6) return;
  const l = [...last, ...p];
  last = p; stroke(l);
  if (view.lines.length + batch.length < 3000) batch.push(l);
  flushTimer ||= setTimeout(flush, 200);
}
function flush() {
  flushTimer = null;
  const ls = batch.splice(0);
  if (!ls.length || view?.type !== 'croc') return;
  if (me !== 0) { view.lines.push(...ls); emit('draw', {ls, from: cid}); }
  send({k: 'lines', ls});
}
canvas.onpointerdown = e => { last = point(e); };
canvas.onpointermove = draw;
canvas.onpointerup = () => { last = null; };

let catalogFilter = 'all', catalogQuery = '';
const gameSearch = el('input', {placeholder:'Поиск игры…', ariaLabel:'Поиск игры', type:'search'});
const glyphs={
 logo:'M5 6h14l3 12-6-3H8l-6 3zM7 10h4m-2-2v4m6-2h.1m2 2h.1',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12',mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 moon:'M21 14A10 10 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
 copy:'M9 9h11v12H9zM5 15H3V3h11v2',plus:'M12 4v16M4 12h16',arrow:'M5 12h14m-6-6 6 6-6 6',
 snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m12 14-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1',
 people:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 20q0-5 7-5t7 5m0-16q6 4 0 8m2 3q3 1 3 5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',edit:'M4 16 17 3l4 4-13 13-5 1zM14 6l4 4',
 dice:'M4 4h16v16H4zM8 8h.1M12 12h.1M16 16h.1'
};
function icon(key){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
 s.innerHTML='<path d="'+glyphs[key]+'"/>';return s;
}
const node=(cls,...kids)=>el('div',{className:cls},...kids);
function action(label,key,fn,cls='',compact=false){
 const b=btn('',fn,'action '+cls); b.title=b.ariaLabel=label;b.append(icon(key));if(!compact)b.append(label);return b
}
const pictures={
 ttt:['#a996ff','<path d="M13 20l27 27m0-27L13 47" stroke="#b4a0ff"/><circle cx="63" cy="43" r="16" stroke="#71eddb"/>'],
 four:['#ff9084',Array.from({length:8},(_,i)=>'<circle cx="'+(14+i%4*20)+'" cy="'+(25+Math.floor(i/4)*21)+'" r="8" fill="'+(i<4?'#ffca62':i===6?'#ffffff35':'#ff777f')+'"/>').join('')],
 sea:['#67c4ff','<path d="M23 36V23h29v13M32 23V11h10v12" fill="#d6f4ff"/><path fill="#59baff" d="M6 32h47l28-7-15 23H17z"/><path d="M9 56q9-8 18 0t18 0 18 0 16 0" stroke="#95f4ff" stroke-width="5"/>'],
 hang:['#ffbc63','<rect x="10" y="11" width="44" height="48" rx="8" fill="#ffd389"/><path d="M21 46l11-23 11 23m-18-7h14" stroke="#9e5427" stroke-width="5"/><path d="M60 57h16" stroke="#ffcc77" stroke-width="5"/>'],
 alias:['#68decd','<path fill="#55cabd" d="M32 30h49v26H70v10L56 56H32z"/><path fill="#b1fff1" d="M6 10h55v32H32L19 53V42H6z"/><path d="M19 22h29M19 31h18" stroke="#258e8a" stroke-width="4"/>'],
 croc:['#fea0c6','<path fill="#ff96c5" d="M21 45 60 6l15 15-39 39-21 5z"/><path fill="#ffe1b0" d="m21 45 15 15-21 5z"/><path d="m53 13 15 15M45 58h30" stroke="#ffe2ec" stroke-width="6"/>'],
 spy:['#ad9aff','<path fill="#c0acff" d="M6 32 21 25 28 6l16 6 15-6 7 19 15 7z"/><path stroke="#e8dcff" stroke-width="5" d="M14 42h23q0 20-17 12zM51 42h23l-6 12q-17 8-17-12zM37 44h14"/>'],
 rps:['#ffc877','<g stroke="#ffd080" stroke-width="6"><circle cx="23" cy="49" r="10"/><circle cx="63" cy="49" r="10"/><path d="M31 42 68 6M55 42 18 6"/></g>'],
 memory:['#90aaff','<rect x="13" y="9" width="37" height="46" rx="6" fill="#778dff" transform="rotate(-14 32 32)"/><g transform="rotate(12 55 36)"><rect x="38" y="13" width="36" height="46" rx="6" fill="#d3dfff"/><path fill="#7885fc" d="m56 23 9 13-9 13-9-13z"/></g>'],
 precision:['#65e5be','<g stroke="#8ffad7" stroke-width="6"><circle cx="44" cy="39" r="23"/><path d="M44 39l10-12M37 6h14m-7 0v8m20 6 5-5"/></g>'],
 identity:['#ff96aa','<rect x="16" y="7" width="56" height="53" rx="13" fill="#ffa4be"/><path d="M34 25q0-10 12-8t4 14q-6 2-6 7m0 10v.2" stroke="#913d68" stroke-width="6"/>']
};
function art(t){
 const box=node('art'),base=pictures[t][1];
 const extra={
 sea:'<path d="M40 12V4l17 5-17 4" fill="#ff817f"/><path d="M29 29h4m5 0h4m5 0h1" stroke="#3773a8" stroke-width="3"/><path d="M16 36h42" stroke="#acf3ff" stroke-width="2.5"/><circle cx="60" cy="40" r="2" fill="#2166ad"/>',
 ttt:'<path d="m13 18 11 11M40 18l-7 7M51 35q7-11 20-6" stroke="white" stroke-opacity=".62" stroke-width="2.6"/>',
 four:Array.from({length:8},(_,i)=>'<path d="M'+(9+i%4*20)+' '+(23+Math.floor(i/4)*21)+'q2-4 6-3" stroke="#fff9" stroke-width="2.2"/>').join(''),
 hang:'<path d="M16 28V19q0-3 4-3h15" stroke="#fff9" stroke-width="3"/>',
 alias:'<path d="M61 44h10M12 20v-5h18" stroke="#fffa" stroke-width="3"/>',
 croc:'<path d="m28 44 23-23" stroke="#ffd5e8" stroke-width="4"/><path d="m15 65 3-10 7 7z" fill="#633858"/>',
 spy:'<path d="M22 46l5 5m31-5 5 5" stroke="#ffffff94" stroke-width="3"/><path d="M25 21q17 6 36 0" stroke="#7252b2" stroke-width="5"/>',
 rps:'<path d="M44 29 19 6l30 19zM45 29 68 6 39 24z" fill="#fff0d8"/><circle cx="43" cy="29" r="3" fill="#985f39"/>',
 memory:'<path d="M17 26 15 17l12-3M46 28l2-9 10 2" stroke="#fffc" stroke-width="2.5"/>',
 precision:'<path d="M44 22v3M44 53v3M27 39h3M58 39h3" stroke="#cfffee" stroke-width="3"/><circle cx="44" cy="39" r="4" fill="#ebfff6"/>',
 identity:'<path d="M21 25q0-14 12-13h8" stroke="#ffdbdf" stroke-width="3"/>'
 };
 box.innerHTML='<svg aria-hidden="true" viewBox="0 0 88 70" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="9">'+base+extra[t]+'</svg>';return box
}
let noticeTimer;
function notifyUser(msg){
 let box=document.querySelector('.notice');if(!box){box=node('notice');box.role='status';document.body.append(box)}
 box.textContent=msg;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>box.remove(),2600)
}
async function copyValue(value,msg){
 try{await navigator.clipboard.writeText(value);notifyUser(msg)}
 catch{prompt('Скопируй вручную',value)}
}
