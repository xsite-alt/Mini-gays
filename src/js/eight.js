'use strict';
// Never consult the host's fleet here. The public loss list works for either spectator side.
function vessels8(v,k){
 const remaining=v.o.ships.slice();
 for(const size of v.lost[k]){
  const i=remaining.indexOf(size);
  if(i>=0)remaining.splice(i,1)
 }
 if(k===0&&v.p>=0)return v.ships.filter(s=>s.some(c=>v.publicBoards[0][c]!=='×'))
  .map(s=>s.map(c=>v.publicBoards[0][c]==='×')).sort((a,b)=>b.length-a.length);
 return remaining.sort((a,b)=>b-a).map(n=>Array(n).fill(false))
}
function dock8(v,k,fresh){
 const fleet=vessels8(v,k),box=node('dock8 side8'+k,el('strong',{},'В строю · '+fleet.length));
 box.setAttribute('aria-label',k?'Флот справа':'Флот слева');
 const draw=(parts,sinking=false)=>{
  const icon=vessel6(parts.map((_,i)=>i));
  icon.style.width='100%';
  const hull=node('model8'+(sinking?' gone8':''),icon);
  hull.style.setProperty('--size',parts.length);
  parts.forEach((hit,j)=>{if(hit)hull.append(el('span',{style:'left:'+100*(j+.5)/parts.length+'%'},'×'))});
  hull.setAttribute('aria-label',parts.length+' палуб, повреждено '+parts.filter(Boolean).length);
  if(k||v.p<0)hull.setAttribute('aria-label',parts.length+' палуб');
  box.append(hull)
 };
 for(const s of fleet)draw(s);
 if(fresh&&v.shot?.sank&&k===Number(v.shot.p===Math.max(0,v.p))&&!reduced()&&pref('eco6')!=='1'){
  for(const s of (k?v.enemy:v.ships))if(s.every(c=>v.publicBoards[k][c]==='×')&&s.some(c=>v.shot.cells.includes(c)))draw(s.map(()=>true),true)
 }
 return box
}
function wake8(hull,s){
 if(s.length>1&&s[1]!==s[0]+1)hull.classList.add('vertical8');
 return hull
}
function missile8(nuclear){
 const art=svg55('0 0 146 42',`<path fill="#89e8ff" d="M0 21 45 14v14Z"/><path fill="#fff" d="M16 21 46 18v6Z"/>
 <path fill="#425977" stroke="#172941" stroke-width="2" d="M38 6h8l20 10v10L46 36h-8Z"/>
 <path fill="#cbe3ee" stroke="#172941" stroke-width="2" d="M44 13h68q17 0 30 8-13 8-30 8H44Z"/>
 <path fill="#ed564d" d="M113 14q14 0 27 7-13 7-27 7Z"/><path stroke="#456882" stroke-width="3" d="M54 14v14m6-14v14m47-14v14"/>
 <path stroke="white" stroke-width="2" d="M65 16h37"/>`);
 return node('rocket8 '+(nuclear?'arc8':'sub8'),art)
}
function navalSound8(shot,cast){
 if(!audio||!sound||audio.state==='closed'||lab65.auto&&lab65.fast||shot.i<0)return;
 const ac=audio,base=ac.currentTime,p=shot.power,T=cast?duration7(p)/1000:0;
 function slide(t,len,from,to,vol,type='sine'){
  const osc=ac.createOscillator(),amp=ac.createGain(),s=base+t;
  osc.type=type;osc.frequency.setValueAtTime(from,s);osc.frequency.exponentialRampToValueAtTime(to,s+len);
  amp.gain.setValueAtTime(.0001,s);amp.gain.linearRampToValueAtTime(vol,s+Math.min(.04,len/4));amp.gain.exponentialRampToValueAtTime(.0001,s+len);
  osc.connect(amp).connect(ac.destination);osc.start(s);osc.stop(s+len+.01)
 }
 if(p==='nuke'&&T){
  for(let j=0;j<3;j++)slide(j*T*.12,T*.19,340,780,.047,'triangle');
  slide(T*.32,T*.28,1230,80,.043)
 }
 if(p==='radar'||p==='plane'||p==='guard'){
  slide(0,T||.45,p==='plane'?150:660,p==='plane'?580:490,.05,'triangle');return
 }
 if(p==='fish'&&T)slide(0,T*.8,68,350,.05,'triangle');
 const big=p==='nuke',at=T*(big ? .60:p==='fish' ? .78 : .38);
 const len=big?1.4:(shot.hit||p) ? .54:.26;
 slide(at,len,shot.hit||p?140:420,shot.hit||p?33:120,.095);
 if(!ac.createBuffer)return;
 const data=ac.createBuffer(1,Math.ceil(ac.sampleRate*len),ac.sampleRate),out=data.getChannelData(0);
 for(let i=0;i<out.length;i++)out[i]=(Math.random()*2-1)*(1-i/out.length)**3;
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
 src.buffer=data;filter.type='lowpass';filter.frequency.value=big?640:shot.hit||p?1100:2300;
 gain.gain.value=big ? .34:.13;src.connect(filter).connect(gain).connect(ac.destination);
 for(let j=0;j<(big?3:['triple','bomb'].includes(p)?2:0);j++)slide(at+j*T*.115,.43,110,30,.07);
 src.start(base+at)
}

const throw8={};
function frame8(v){
 const state=throw8,id=v.roundId+':'+v.round;
 if(id!==state.id){
  clearTimeout(state.timer);
  const previous=state.last;state.id=id;state.before=null;
  if(previous?.roundId===v.roundId&&previous?.round+1===v.round&&v.last&&!reduced()&&pref('eco6')!=='1'&&!lab65.auto){
   state.before={...previous,chosen:true,locked:true,count8:true,last:null};
   state.timer=setTimeout(()=>{
    state.before=null;
    if(view?.roundId===v.roundId&&page==='Игры'&&!catalog552)render()
   },990/(lab65.speed||1))
  }
 }
 state.last={...v,points:v.points.slice(),log7:v.log7.slice()};
 return state.before||v
}
function hand8(j,i){
 const pose=[
  'M35 39Q46 35 58 20Q68 10 81 15L111 22Q126 26 121 41Q131 53 122 63Q127 75 116 82Q114 96 96 95L69 96Q54 96 35 84Z',
  'M35 39L80 9Q97 2 98 14L89 26L153 13Q169 12 165 26L120 39L179 33Q196 35 186 48L125 56L176 58Q191 64 177 74L120 73L157 80Q169 91 152 94L74 96Q55 94 35 84Z',
  'M35 39Q58 17 82 23L163 5Q184 4 177 21L117 43L182 61Q194 76 175 80L124 69Q129 83 114 86Q109 99 83 96L62 94L35 84Z'
 ][j];
 const id='skin8'+i;
 return svg55('0 0 200 110',`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#fff3bc"/><stop offset=".44" stop-color="#ffca77"/><stop offset="1" stop-color="#db7748"/></linearGradient></defs>
 <g stroke="#793b32" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="url(#${id})">
 <path d="M12 38H45V85H12Z"/><path d="${pose}"/>
 ${j===0?'<path d="M121 41l-25-4q-15 5-5 17l31 9m-31-9q-15 6-3 18l28 10m-28-10q-10 6-3 15M49 43l22-23 32 6q7 16-13 15l-13-1q0 17-16 20"/>':j===2?'<path d="M124 69l-25-8q-17-2-9 15l24 10M90 76q-13 2-6 14M48 45l25-20 32 3q10 17-15 16L76 45q0 13-14 15"/>':'<path d="M89 26Q72 35 66 54M73 80Q91 72 90 52" fill="none" stroke-opacity=".42"/>'}
 <rect x="3" y="31" width="40" height="62" rx="11" fill="${i?'#f27798':'#8271ed'}" stroke="#27254d"/><path d="M33 36v51" stroke="#ffffff73" stroke-width="5"/><circle cx="17" cy="76" r="4" fill="#fff" stroke="none"/></g>`)
}


const distance8=(a,b,n)=>Math.hypot(a%n-b%n,Math.floor(a/n)-Math.floor(b/n));
const introState8={};
function intro8(v){
 const s=introState8;
 if(!v.roundId||v.roundId===s.id)return;
 const repeat=s.type===v.type;
 s.card?.remove();s.id=v.roundId;s.type=v.type;s.card=null;
 if(v.win!==null||v.remaining||v.left>0||pref('intro8')==='off'||pref('eco6')==='1'||reduced()||lab65.open||lab65.auto)return;
 const ids=v.pl||Object.keys(v.players).filter(i=>!v.spectators?.[i]);
 const cast=node('cast8');
 for(const [j,i] of ids.entries()){
  if(j===1&&ids.length===2)cast.append(el('strong',{},'VS'));
  cast.append(node('guest8',framed(v.avatars[i],v.profiles[i]?.rim),el('b',{},v.players[i])))
 }
 const card=node('intro8',node('introBody8',art(v.type),el('h2',{},NAMES[v.type]),cast,btn('Пропустить',()=>card.remove())));
 card.dataset.kind=v.type;s.card=card;
 document.body.append(card);setTimeout(()=>card.remove(),repeat?800:2000)
}
addEventListener('keydown',e=>{
 if(e.key!=='Escape'||e.repeat||document.fullscreenElement||document.querySelector('dialog[open]')||!view?.type||catalog552||page!=='Игры')return;
 if(introState8.card?.isConnected){introState8.card.remove();return}
 if(!owner&&(isWatching(view)||view.evening?.event))return home552();
 if(view.win===null)leave6(view,true)
});

// Keep a stable cell size on both boards, reserving space for radar feedback.
function fitSea8(){
 const maps=document.querySelector('.navy6 .maps6:not(.port6)');
 if(!maps||!maps.getBoundingClientRect)return;
 maps.style.removeProperty('width');
 if(innerWidth<1100)return;
 const shell=maps.parentElement,board=maps.querySelector('.sea6');
 const grid=maps.getBoundingClientRect(),side=board.getBoundingClientRect().width;
 const log=shell.querySelector('.log65');
 const extra=shell.getBoundingClientRect().bottom+scrollY-side-(log?.open?log.offsetHeight-32:0);
 const reserve=shell.querySelector('.tools6')&&!shell.querySelector('.read65')?46:0;
 const space=innerHeight-extra-reserve-10;
 const limit=Math.floor(grid.width+2*(space-side));
 const minimum=Number(board.style.getPropertyValue('--n'))>10?760:610;
 maps.style.width=Math.min(grid.width,Math.max(minimum,limit))+'px'
}
addEventListener('resize',fitSea8);
