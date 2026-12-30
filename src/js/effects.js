'use strict';
function switchTheme(e){pref('day15','off');
 const rect=e.currentTarget.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2;
 const apply=()=>{const t=isDark()?'light':'dark';document.documentElement.dataset.theme=t;pref('theme',t);render()};
 if(reduced()||!document.startViewTransition)return apply();
 const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 const transition=document.startViewTransition(apply);
 transition.ready.then(()=>document.documentElement.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:600,easing:'cubic-bezier(.3,.05,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})
}
const snow=el('canvas',{id:'flakes',ariaHidden:'true'}),light=node('halo');
document.body.append(snow,light);
const ctx=snow.getContext('2d');
let flakes=[],frame=0,lastFrame=0;
const rand=(a,b)=>a+Math.random()*(b-a);
function resizeSnow(){
 const d=Math.min(devicePixelRatio||1,2);snow.width=innerWidth*d;snow.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);
 flakes=Array.from({length:Math.min(185,Math.max(38,innerWidth*innerHeight/8500))},()=>{
 const z=Math.random()**2;return {x:rand(0,innerWidth),y:rand(-20,innerHeight),size:.6+z*1.7,vy:rand(14,32)+z*32,phase:rand(0,7),spin:rand(-.8,.8),drift:rand(-9,9),freq:rand(.35,1.4),alpha:rand(.22,.66),star:Math.random()<.11}
 })
}
function snowfall(t){
 frame=requestAnimationFrame(snowfall);
 if(t-lastFrame<(document.documentElement.classList.contains('quiet9')?65:30))return;
 const dt=Math.min(.05,(t-lastFrame)/1000);lastFrame=t;
 ctx.clearRect(0,0,innerWidth,innerHeight);
 ctx.fillStyle=ctx.strokeStyle=isDark()?'#e2f4ff':'#6c93be';
 const wind=9*Math.sin(t*.00035)+5*Math.cos(t*.00075);
 for(const f of flakes){
 const a=f.phase+t*.001*f.freq;
 f.x+=(wind+f.drift+14*Math.sin(a))*dt;f.y+=f.vy*dt;
 if(f.y>innerHeight+12){f.y=-12;f.x=rand(0,innerWidth)}
 if(f.x>innerWidth+12)f.x=-10;if(f.x< -12)f.x=innerWidth+10;
 ctx.globalAlpha=f.alpha*(.8+.2*Math.sin(a));ctx.beginPath();
 if(!f.star){ctx.arc(f.x,f.y,f.size,0,Math.PI*2);ctx.fill();continue}
 ctx.save();ctx.translate(f.x,f.y);ctx.rotate(t*.001*f.spin+f.phase);
 const s=3+2*f.size;ctx.lineWidth=.9;ctx.lineCap='round';
 for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.moveTo(0,0);ctx.lineTo(0,s);ctx.moveTo(-s*.26,s*.78);ctx.lineTo(0,s*.53);ctx.lineTo(s*.26,s*.78)}
 ctx.stroke();ctx.restore()
 }}
function weather(on){
 document.documentElement.classList.toggle('quiet',!motion);
 if(on&&!document.hidden&&!reduced()){
 if(!frame){resizeSnow();frame=requestAnimationFrame(snowfall)}
 }else if(frame){cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,innerWidth,innerHeight)}
}
addEventListener('resize',()=>{if(frame)resizeSnow()});
document.addEventListener('visibilitychange',()=>weather(document.documentElement.classList.contains('winter-on')&&!document.documentElement.classList.contains('duel55')));
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!reduced())light.style.transform='translate3d('+(e.clientX-210)+'px,'+(e.clientY-210)+'px,0)'});
// Лампы и провод используют одну и ту же кривую, в координатах панели.
function drawLights(w,center=w){
 const spans=w<540?[0,.47,1]:w<860?[0,.31,.68,1]:[0,.22,.49,.73,1];
 const margin=Math.max(0,(w-center)/2);
 if(margin>75){
  const extra=Math.ceil(margin/245),end=margin/(w-10);
  for(let i=0;i<spans.length;i++)spans[i]=end+spans[i]*(1-2*end);
  for(let i=extra-1;i>=0;i--){spans.unshift(i*end/extra);spans.push(1-i*end/extra)}
 }
 let cables='',lights='',hooks='',i=0;
 const palette=['#ffbf5c','#f86f6e','#ffda8e','#6ce4ca','#ffb749','#8ebfff','#ffdb84','#f67f95','#86dabc'];
 const anchor=j=>[5+(w-10)*spans[j],[6,3,7,4,6][j%5]];
 for(let j=0;j<spans.length;j++){
  const [x,y]=anchor(j);
  hooks+='<g transform="translate('+x+' '+y+')"><path d="M0 -3V-19" stroke="#595f71" stroke-width="2"/><rect x="-4" y="-21" width="8" height="4" rx="2" fill="#82899d"/><circle r="4.2"  fill="#202535" stroke="#697080"/><circle r="1.7" cy="-.7" fill="#b7bac8"/></g>';
  if(!j)continue;
  const [a,b]=anchor(j-1),depth=[20,17,22,16,20][j%5],cy=(b+y)/2+depth*2;
  cables+='M'+a+' '+b+'Q'+(x+a)/2+' '+cy+' '+x+' '+y;
  const count=Math.max(3,Math.round((x-a)/35));
  for(let k=0;k<count;k++,i++){
   const u=(k+.5+.08*Math.sin(i*29))/(count),v=1-u;
   const px=a+(x-a)*u,py=v*v*b+2*u*v*cy+u*u*y;
   const hue=palette[i%palette.length],tilt=Math.round(12*Math.sin(i*3.82)+7*(2*u-1));
   lights+='<g transform="translate('+px+' '+py+') rotate('+tilt+')" color="'+hue+'">'+
    '<path d="M0 -1V5" stroke="#333745" stroke-width="2"/><rect x="-3" y="2" width="6" height="5.5" rx="1.4" fill="#303544" stroke="#767886" stroke-width=".65"/>'+
    '<g class="lit" style="animation-duration:'+(2.6+i%7*.43)+'s;animation-delay:-'+(i*.79%5)+'s"><circle cy="12" r="19" fill="url(#glow'+(i%palette.length)+')"/>'+
    '<path d="M-2.4 7C-6 14-1 19 0 19S6 14 2.4 7Z" fill="currentColor"/><ellipse cy="12.5" rx="1.8" ry="4" fill="#fffad6" opacity=".86"/><ellipse cx="-2" cy="10" rx=".7" ry="1.65" fill="white"/></g></g>'
  }
 }
 return '<svg viewBox="0 -21 '+w+' 80" style="height:80px;position:relative;top:-21px" preserveAspectRatio="none"><defs>'+palette.map((h,n)=>'<radialGradient id="glow'+n+'"><stop stop-color="'+h+'" stop-opacity=".68"/><stop offset=".43" stop-color="'+h+'" stop-opacity=".17"/><stop offset="1" stop-color="'+h+'" stop-opacity="0"/></radialGradient>').join('')+'</defs><path d="'+cables+'" fill="none" stroke="#131824" stroke-width="3"/><path d="'+cables+'" fill="none" stroke="#626878" stroke-width="1" transform="translate(0 -.7)"/>'+hooks+lights+'</svg>'
}
const wire=node('strand');wire.ariaHidden='true';
let wireWidth=-1;
function fitLights(w){
 w=Math.round(w);if(w<1)return;
 const full=Math.max(w,document.documentElement.clientWidth||w),key=w+'-'+full;
 if(key===wireWidth)return;
 wireWidth=key;wire.innerHTML=drawLights(full,w);
 if(wire.firstChild?.style)Object.assign(wire.firstChild.style,{width:full+'px',marginLeft:(w-full)/2+'px',overflow:'hidden'})
}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(entries=>fitLights(entries[0].contentRect.width)).observe(wire);
window.addEventListener('resize',()=>fitLights(wire.clientWidth||0));
function garland(){
 if(document.documentElement.classList.contains('winter-on')&&wireWidth<0)fitLights(Math.min(1176,innerWidth-32));
 return wire
}
function cap(n){
 const ice=node('powder');ice.ariaHidden='true';
 const path=n?'M0 20Q5 6 26 6Q43 2 60 7Q92 13 124 9Q145 3 172 7T225 10Q253 11 274 7Q291 1 311 6Q350 1 384 8Q419 12 451 9Q475 4 507 9T578 9Q615 1 652 7Q680 11 711 9Q734 4 761 7Q796 12 818 6Q838 1 857 7Q868 7 872 20Q862 15 849 15Q845 23 841 16Q830 13 794 15Q767 16 744 14Q731 13 728 18Q725 24 719 17Q715 13 681 15Q635 12 605 16Q586 19 566 15Q503 12 479 15Q467 18 433 14Q392 13 386 17Q381 24 377 17Q370 14 349 16Q318 18 288 14Q265 13 251 16T197 15Q152 13 134 15Q125 20 122 16Q119 14 97 15Q63 13 45 17Q29 18 20 15Q7 15 0 20Z':'M0 21Q5 9 19 8Q35 1 53 6Q72 10 88 8Q108 4 132 9Q163 12 183 7Q201 1 226 7Q236 10 251 7Q274 5 280 20Q267 15 256 16Q248 22 245 17Q241 14 221 16Q201 20 177 15Q146 14 120 16Q105 21 89 16Q72 13 57 16Q53 24 48 17Q42 14 28 16Q8 15 0 21Z';
 const id='snowcap'+n;
 ice.innerHTML='<svg preserveAspectRatio="none" viewBox="0 0 '+(n?872:280)+' 25"><defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="white"/><stop offset=".5" stop-color="#eef9ff"/><stop offset="1" stop-color="#adcae9"/></linearGradient></defs><path transform="translate(0 1.7)" fill="#779dc6" d="'+path+'"/><path fill="url(#'+id+')" d="'+path+'"/></svg>';
 return ice
}
function winterScene(){
 const scene=node('village',node('haze'),node('figurine fir'),node('figurine maiden'),node('bank'));
 for(const figure of [scene.children[1],scene.children[2]]){
 const gift=btn('',()=>{figure.classList.add('cheer4');setTimeout(()=>figure.classList.remove('cheer4'),530);partyEgg()},'secretParcel');
 gift.ariaLabel='Открыть подарок';figure.append(gift)
 }
 const bank=scene.children[3];
 bank.innerHTML='<svg viewBox="0 0 1440 65" preserveAspectRatio="none"><defs><linearGradient id="bankTone" x2="0" y2="1"><stop stop-color="#f0f9ff"/><stop offset="1" stop-color="#96b3d9"/></linearGradient></defs><path fill="#7491bb" d="M0 10Q100 4 220 39T480 44T770 54T1050 39T1300 22L1440 6V65H0Z"/><path fill="url(#bankTone)" d="M0 20Q58 10 138 29T300 44Q350 37 434 48T618 53Q717 48 838 55T1068 47Q1160 35 1220 41T1345 25Q1401 6 1440 17V65H0Z"/><path fill="#e5f2ff" opacity=".8" d="M0 45Q100 29 205 55T409 58Q575 67 760 60T1036 60Q1150 58 1220 53T1440 40V65H0Z"/></svg>';
 return scene
}
document.body.append(winterScene());
function navigation(){
 const nav=node('nav');
 for(const key of ['Игры','Друзья','Профиль']){
 const b=btn(key,()=>key==='Игры'?resume552():go(key),key==='Друзья'?'friendTab'+(pendingRequests?' pending':''):'');b.setAttribute('aria-pressed',key===page);nav.append(b)
 }return nav
}
Object.assign(glyphs,{crown:'M3 6l5 5 4-8 4 8 5-5-2 12H5zM6 21h12',gear:'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M10 2h4l1 3 3-1 2 3-1 3 3 1v3l-3 1 1 3-3 2-3-1-1 3h-3l-1-3-3 1-2-3 1-3-3-1v-3l3-1-1-3 3-2 2 1z',heart:'M12 21 3 12C-2 5 7 0 12 7 17 0 26 5 21 12Z'});
let lastSeats=null;
function changes(v){
 const now={...v.players};if(lastSeats){
 for(const s in now)if(!(s in lastSeats)&&+s!==me){chime('join');notifyUser(now[s]+' в комнате')}
 for(const s in lastSeats)if(!(s in now))notifyUser(lastSeats[s]+' покидает комнату')
 }lastSeats=now
}
