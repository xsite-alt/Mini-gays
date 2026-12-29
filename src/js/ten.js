'use strict';
// Geometry in cells keeps the effect registered to the grid at every board size.
function flight10(shot,n,u){
 const {i,power:k,cells}=shot,xy=j=>[j%n+.5,Math.floor(j/n)+.5], [x,y]=xy(i);
 const clamp=t=>Math.max(0,Math.min(1,t));
 const events=[];
 function add(kind,x,y,t,r=1,a=0){if(t>=0&&t<=1)events.push({kind,x,y,t,r,a})}
 function hit(x,y,start,size){add('burst',x,y,(u-start)/(1-start),size)}
 if(k==='radar')add('scan',x,y,u);
 if(k==='guard')for(const j of area6(n,i)){
  const [a,b]=xy(j),d=Math.hypot(a-x,b-y);
  add('hex',a,b,(u-.12*d)/(1-.12*d))
 }
 if(k==='plane'){
  const f=(n+3)*u-1.5;
  add('plane',f,y,u)
 }
 if(k==='fish'){
  const [ex,ey]=xy(cells.at(-1)??i),t=u/.78,d=shot.dir||0;
  const sx=[-1,x,n+1,x][d],sy=[y,-1,y,n+1][d];
  add('fish',sx+(ex-sx)*t*t,sy+(ey-sy)*t*t,t,1,d*Math.PI/2);hit(ex,ey,.78,1.3)
 }
 if(k==='triple')cells.forEach((j,s)=>{
  const [a,b]=xy(j),start=.12*s,t=(u-start)/.55;
  add('shell',a*t,b*t+(n+1)*(1-t)-n*t*(1-t),t,1,Math.atan2(b-n-1-n*(1-2*t),a));
  hit(a,b,start+.55,1)
 });
 if(k==='bomb'){
  const t=u/.38;
  add('bomb',x+1.7*(1-t),y-5*(1-t*t),t,1,Math.atan2(10*t,-1.7));
  for(const j of cells){const [a,b]=xy(j);hit(a,b,j===i ? .38 : .53,j===i?1.45:.84)}
 }
 if(k==='nuke'){
  const t=u/.6;
  add('missile',x-2.4*(1-t),y-(n+2)*(1-t*t),t,1,Math.atan2(2*(n+2)*t,2.4));
  hit(x,y,.6,3.5);add('cloud',x,y,(u-.62)/.38)
 }
 return events
}
function paint10(c,e,n){
 const {kind:k,x,y,t,r,a}=e,pi=Math.PI;
 const cyan='#75ecff',hot='#ffc360',mint='#65ffca';
 c.save();c.translate(x,y);c.rotate(a);c.scale(r,r);c.lineJoin=c.lineCap='round';
 const path=(pts,color,w=0)=>{
  c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  if(w){c.lineWidth=w;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
 };
 const circle=(x,y,r,color,w=0)=>{
  c.beginPath();c.arc(x,y,r,0,2*pi);
  if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}else{c.fillStyle=color;c.fill()}
 };
 const glow=(x,y,r,color)=>{
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');circle(x,y,r,g)
 };
 if(k==='scan'){
  circle(0,0,.2+1.45*(t*2%1),mint,.025);
  c.globalAlpha=Math.min(1,t*9,(1-t)*7);
  for(const d of [.57,1.08,1.6])circle(0,0,d,'#68ffd76b',.025);
  path([-1.6,0,1.6,0],'#66ffcf80',.025);path([0,-1.6,0,1.6],'#66ffcf80',.025);
  c.rotate(4*pi*t);
  for(let j=0;j<22;j++){
   c.beginPath();c.moveTo(0,0);c.arc(0,0,1.6,-.08*(j+1),-.08*j);c.fillStyle='rgba(58,255,184,'+(.55-j*.025)+')';c.fill()
  }
  path([0,0,1.6,0],mint,.055);glow(1.6,0,.23,mint)
 }else if(k==='hex'){
  const d=.54*(1-(1-Math.min(1,t*2))**3),pts=[];
  for(let j=0;j<=6;j++)pts.push(d*Math.cos(j*pi/3),d*Math.sin(j*pi/3));
  c.globalAlpha=Math.min(1,t*6);path(pts,'#38b4ff55');path(pts,cyan,.048);
  glow(0,0,.45+.16*Math.sin(t*pi*3),"#93eaff");path([-.19,0,-.05,.13,.2,-.15],'white',.065)
 }else if(k==='plane'){
  c.fillStyle='#41eaff30';c.fillRect(-n,-.48,n,.96);
  path([0,0,-2,-.48,-2,.48],'#62eaff66');
  for(const j of [-1,1])path([-.45,j*.14,-2.4,j*.18],'#e0faff88',.05);
  path([1,0,.55,-.15,.16,-.15,-.34,-.94,-.56,-.94,-.3,-.14,-.7,-.1,-.96,-.37,-1,-.35,-.85,0,-1,.35,-.96,.37,-.7,.1,-.3,.14,-.56,.94,-.34,.94,.16,.15,.55,.15],'#c7e6ff');
  path([.78,0,.2,-.11,.1,0,.2,.11],'#205395');glow(-.85,0,.34,cyan)
 }else if(k==='burst'){
  const q=1-(1-t)**3;c.globalAlpha=1-t;
  c.save();c.scale(1,.52);for(let j=0;j<3;j++)circle(0,0,(.2+q*1.9)*(1-j*.16),j?"#aeedff8a":cyan,.05*(1-t)+.01);c.restore();
  glow(0,0,1.6-q*.25,hot);circle(0,0,q*1.5,'#ffedaf',.1*(1-t)+.01);
  for(let j=0;j<19;j++){
   const angle=j*2.4,d=(.6+(j*37%13)/12)*q,b=Math.sin(angle)*d+.6*t*t,h=Math.cos(angle)*d;
   path([h*.78,b*.78,h,b],j%3?'#ffdb82':'#ff744a',.05)
  }
  glow(0,0,1.05*(1-t)+.01,'#fffef2')
 }else if(k==='cloud'){
  c.globalAlpha=Math.min(1,t*6)*(1-t*t);
  for(let i=0;i<18;i++){
   const dx=i<6?.18*Math.sin(i):Math.cos(i*2.4)*(1.3+t),dy=i<6?-i*.42:-2.3+.48*Math.sin(i*2.4);
   glow(dx,dy-t,.78+t*.45,i%3?'#ff9c51':'#fbe9bd')
  }
 }else{
  const water=k==='fish',bomb=k==='bomb';
  if(k==='shell')c.scale(.58,.58);
  if(water){
   for(let j=0;j<35;j++)circle(-.65-j*.1,Math.sin(17*j+t*26)*(.05+j*.009),.04+j%3*.015,'#98faff88');
   for(const s of [-1,1])path([.3,s*.15,-2.4,s*.49],'#a7eaff99',.04)
  }else if(!bomb){
   for(let j=0;j<16;j++)glow(-.65-.12*j,.06*Math.sin(j+t*45),.34-j*.015,j<6?hot:'#ff9966')
  }
  const w=bomb ? .29 : .18;
  path([-.65,-w,-.86,-.34,-.86,.34,-.65,w,.38,w,.72,0,.38,-w],'#677fa1');
  path([-.64,-w,.34,-w,.74,0,.34,w,-.64,w],bomb?'#314264':'#e6f6ff');
  path([.33,-w,.74,0,.33,w],water?cyan:'#ff5e56');
  path([-.55,-w,-.55,w],hot,.09)
 }
 c.restore()
}
function cast10(sea,tiles,shot,n){
 const canvas=el('canvas',{className:'flight10',ariaHidden:'true'});sea.append(canvas);
 const ctx=canvas.getContext('2d'),ms=duration7(shot.power);
 const start=playback7.at10||Date.now();
 let last=-100;
 function frame(now){
  if(!canvas.isConnected||reduced()||pref("eco6")==="1"){canvas.remove();return}
  const t=(Date.now()-start)/ms;
  if(t>=1){canvas.remove();return}
  if(now-last>=(document.hidden?120:15)){
   last=now;
   const bounds=canvas.getBoundingClientRect(),origin=tiles[0].getBoundingClientRect(),edge=tiles[1].getBoundingClientRect();
   const unit=edge.left-origin.left,dpr=Math.min(devicePixelRatio,2,1400/bounds.width);
   if(unit>0){
    const w=Math.round(bounds.width*dpr),h=Math.round(bounds.height*dpr);
    if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
    ctx.setTransform(unit*dpr,0,0,unit*dpr,(origin.left-bounds.left+(origin.width-unit)/2)*dpr,(origin.top-bounds.top+(origin.height-unit)/2)*dpr);
    for(const e of flight10(shot,n,t))paint10(ctx,e,n)
   }
  }
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}

function duel10(v,labels){
 const result=v.strike10||v.last,win=result?.w;
 const root=node('hands7'+(v.count8?' clash7':v.strike10?' hit10':''));
 const left=result?.choices[0]??0,right=result?.choices[1]??0;
 root.dataset.move=win<0?'draw':['smash','cover','cut'][result?.choices[win]]||'idle';
 root.style.setProperty('--contact',([.625,.915,.915,.8,.8][left]+[.625,.915,.915,.8,.8][right]));
 for(const i of [0,1]){
  const pose=i?right:left,svg=pose>=3?el("span",{style:"font-size:52px"},pose===3?"🌊":"⚡"):hand8(pose,i),hand=el('b',{ariaLabel:labels[pose]},svg);
  const arm=node(i===win?'winner10':'',el('small',{},v.players[v.pl[i]]),hand);
  if(v.strike10&&pose===2){
   const moving=hand8(pose,i);moving.innerHTML=moving.innerHTML.replaceAll('skin8'+i,'blade10'+i);
   svg.classList.add('lower10');moving.classList.add('upper10');moving.setAttribute('aria-hidden','true');arm.classList.add('scissors10');
   hand.append(moving)
  }
  if(result&&pref('emotes10')!=='off')arm.append(el('span',{className:'reaction10'},win<0?'🤝':win===i?'😎':'😵'));
  root.append(arm)
 }
 if(v.strike10){
  const flash=el('span',{className:'spark10',ariaHidden:'true'});
  flash.style.left=50+([.625,.915,.915,.8,.8][left]-[.625,.915,.915,.8,.8][right])*22+'%';
  for(let j=0;j<12;j++){const ray=el('i',{});ray.style.setProperty('--angle10',30*j+'deg');flash.append(ray)}
  root.append(flash)
 }
 return root
}
function throw10(v,state,id){
 const speed=lab65.speed||1;
 const valid=()=>state.id===id&&view?.roundId===v.roundId&&page==='Игры'&&!catalog552;
 state.before={...state.before,count8:false,strike10:v.last};
 if(valid())render();
 setTimeout(()=>{if(valid()&&state.before?.strike10)contact10(v.last)},345/speed);
 state.timer=setTimeout(()=>{if(state.id!==id)return;state.before=null;if(valid())render()},860/speed)
}
// Short non-musical impact sounds, through the game channel.
function contact10(last){
 if(!audio?.createBuffer||!sound||audio.state==='closed')return;
 const move=last.w<0?-1:last.choices[last.w],len=[.24,.32,.19][move]||.13;
 const b=audio.createBuffer(1,Math.floor(audio.sampleRate*len),audio.sampleRate),d=b.getChannelData(0);
 let low=0;
 for(let i=0;i<d.length;i++){
  const t=i/audio.sampleRate,f=t/len,noise=2*Math.random()-1;
  low+=.18*(noise-low);
  const thud=Math.sin(2*Math.PI*t*(125-65*f));
  const signal=move===1?low*Math.sin(f*Math.PI)*(1+.4*Math.sin(t*90)):
   move===2?(noise-low)*(.36*Math.exp(-40*f)+.28*Math.exp(-48*Math.abs(f-.48))):
   (thud*.55+noise*.24)*Math.exp(-6*f);
  d[i]=signal*.22*Math.min(1,i/45,(d.length-i)/90)
 }
 const source=audio.createBufferSource();source.buffer=b;source.connect(bus9('game'));source.start()
}
