'use strict';
// Two independent margins keep the composition clear of the central board on ultrawide screens.
const palette10={
 ttt:['#b091ff','#52efda'],four:['#72afff','#ff85b6'],hang:['#ffc170','#b59aff'],sea:['#5eefff','#b8e1ff'],
 spy:['#bba1ff','#68caff'],precision:['#61edcf','#679bff'],identity:['#f69bc3','#ffca79'],memory:['#baa0ff','#6fe9f9'],
 rps:['#ffb557','#ff727a'],croc:['#63e7c3','#fa86bd'],alias:['#ffc471','#8ad6ff']
};
const repeats10=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function margin10(t,side){
 const g='lit10'+side,fill='url(#'+g+')',motif=side?'#ffb967':'#79e0f3';
 const path=(d,w=3,col='currentColor')=>'<path d="'+d+'" stroke="'+col+'" stroke-width="'+w+'" fill="none"/>';
 const disc=(x,y,r,color='currentColor')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
 const ring=(x,y,r,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="currentColor" stroke-width="'+w+'"/>';
 const group=(s,cls='float10')=>'<g class="'+cls+'">'+s+'</g>';
 const text=(s,x,y,size)=>'<text fill="currentColor" font-size="'+size+'" font-weight="800" x="'+x+'" y="'+y+'">'+s+'</text>';
 let art='';
 if(table19(t)){
  const glyph=t==='chess'?(side?'♞':'♛'):['durak','nines','blackjack'].includes(t)?(side?'♦':'♣'):t==='draughts'?'◉':'';
  art=group('<g transform="translate(55 270) scale(3)">'+pictures[t][1]+'</g>')+group(glyph?text(glyph,115,590,92):path('M65 500H246V570H142V540',11))
 }else if(t==='chain'){
  art=group(repeats10(5,j=>{
   const x=side?155+60*Math.sin(j*2):145-60*Math.sin(j*2),y=126+j*105;
   return '<g transform="translate('+x+' '+y+') rotate('+(j%2?12:-14)+')"><rect x="-40" y="-40" width="80" height="80" rx="18" fill="'+fill+'" stroke="currentColor" stroke-width="3"/>'+text((side?'СЛОВА':'БУКВЫ')[j],-19,18,52)+'</g>'
  }))
 }else if(t==='ember'){
  art=group(repeats10(5,j=>ring(150,315,49+j*22,2))+disc(150,315,43,fill))+repeats10(12,j=>group(path('M'+(j*27)+' 695l20 -87 11 64Z',3),'wave10'));
 }else if(t==='orbit'){
  art=group(repeats10(16,j=>ring(42+j%4*65,225+Math.floor(j/4)*65,17,j%3?2:7))+path('M42 225h130v130H42v65h195',6))+group(disc(172,355,13,fill));
 }else if(t==='ttt'){
  art=group(side?ring(157,294,93,22)+ring(157,294,93,4):path('M80 217L234 371M234 217L80 371',23)+path('M80 217L234 371M234 217L80 371',4,'white'))+
   repeats10(12,j=>path('M'+(j*75-410)+' 770L450 445M-20 '+(447+j*j*2.6)+'H410',1.3));
 }else if(t==='four'){
  art=group(disc(148,300,109,fill)+ring(148,300,112)+
   '<ellipse cx="148" cy="300" rx="187" ry="36" transform="rotate(-27 148 300)" stroke="currentColor" stroke-width="9" fill="none"/>'+
   group(disc(138,137,18,motif)+disc(148,487,26,fill)+disc(271,400,12),'spin10'))+
   repeats10(4,j=>disc(43+j*62,590,25,fill));
 }else if(t==='precision'){
  art=ring(134,342,162)+ring(134,342,151,1)+disc(134,342,12)+
   repeats10(60,j=>'<g transform="rotate('+j*6+' 134 342)">'+path('M134 205v'+(j%5?8:23),j%5?2:5)+'</g>')+
   group(path('M134 229V369',5)+disc(134,225,6),'dial10')+text(side?'60':'00',100,423,48);
 }else if(t==='spy'){
  art=disc(144,152,68,fill)+group('<path d="M81 427L-32 19H162Z" fill="currentColor" opacity=".3"/>','beam10')+
   repeats10(8,i=>{
    const x=i*48-32,y=320+(i*73+side*41)%187;
    return '<path d="M'+x+' 755V'+y+'h46V755" fill="'+fill+'"/>'+path('M'+(x+23)+' '+y+'v-35',2)+
     repeats10(22,j=>(j+i)%3?'<rect x="'+(x+8+17*(j%2))+'" y="'+(y+13+18*Math.floor(j/2))+'" width="10" height="6" fill="currentColor"/>':'')
   })+path('M14 245l34-12 42 13 86-31 105 20',2)
 }else if(t==='hang'){
  art=group(side?path('M32 220L278 122 217 283 146 231 98 293 107 236 277 123M32 220l75 16M98 293l48-62',5)+
   '<path d="M97 308Q25 422 162 430T158 547Q73 535 22 617" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="10 13"/>':
   '<g transform="rotate(-17 147 320)">'+repeats10(3,j=>'<rect x="'+(30+j*82)+'" y="249" width="75" height="90" rx="13" fill="'+fill+'" stroke="currentColor" stroke-width="3"/>'+text('АБВ'[j],44+j*82,315,60))+
   path('M44 385Q147 374 248 388M60 403L227 398M51 492l123-45 47 9-30 29-127 42zM175 447l16 38M74 488l14 30',4)+'</g>');
 }else if(t==='memory'){
  art=group(repeats10(3,j=>'<g transform="rotate('+(j*20-21)+' 140 441)"><rect x="62" y="200" width="171" height="249" rx="21" fill="var(--bg)" stroke="currentColor" stroke-width="4"/><rect x="73" y="211" width="149" height="227" rx="14" fill="'+fill+'"/>'+text(side?'✦':'♦',101,359,107)+'</g>'))+
   path('M28 558L116 505 208 559 282 478',2)+disc(116,505,7)+disc(208,559,7);
 }else if(t==='croc'){
  art=group(repeats10(23,i=>disc(143+Math.sin(i*7)*130,326+Math.cos(i*3)*214,3+(i*13)%24,i%2?motif:fill))+
   '<g transform="rotate(34 159 317)"><rect x="140" y="94" width="39" height="303" rx="20" fill="'+fill+'" stroke="currentColor" stroke-width="4"/>'+path('M140 359h39m-39 12h39m-39 13h39',5)+'<path d="M139 399Q84 468 104 511Q131 480 154 474Q199 453 179 399Z" fill="currentColor"/></g>');
 }else if(t==='alias'){
  art=group(path('M64 183H229Q269 183 269 223V303Q269 340 229 340H144L86 386 91 340H64Q25 340 25 303V223Q25 183 64 183Z',6)+
   repeats10(13,j=>'<rect class="bar10" style="animation-delay:-'+j*.17+'s" x="'+(52+j*15)+'" y="'+(251-(j*31)%37)+'" width="8" height="'+(20+2*((j*31)%37))+'" rx="4" fill="currentColor"/>')+
   path('M119 374h131q40 0 40 40v60q0 40-40 40h-8l8 40-54-40H118q-40 0-40-40v-58',5)+repeats10(3,j=>disc(140+j*39,446,10)));
 }else if(t==='identity'){
  art=group('<g transform="rotate(-16 150 340)"><path d="M34 217Q149 276 273 217Q279 427 154 469Q21 428 34 217Z" fill="'+fill+'" stroke="currentColor" stroke-width="4"/>'+
   path('M70 291q32-9 59 24-49 8-59-24M180 315q28-33 60-24-10 32-60 24M107 '+(side?'399q46-50 92 0':'373q46 52 92 0'),7)+'</g>'+text('?',203,189,106));
 }else if(t==='rps'){
  art=disc(157,242,112,fill)+repeats10(3,j=>'<path transform="translate(0 '+j*68+')" fill="currentColor" opacity="'+(.2+.19*j)+'" d="M-35 428L65 322 112 362 189 274 243 337 287 324 419 431V755H-35Z"/>')+
   path('M59 558V353M224 558V353M25 377H258M13 325Q134 355 270 325M140 336V377',12)+group(repeats10(5,i=>path('M'+(57+i*32)+' '+(96+i%3*25)+'q9-5 17 3 8-8 15-5',3)));
 }else if(t==='sea'){
  art=repeats10(9,j=>group(path('M-60 '+(546+j*17)+'q46-9 94 0t94 0t94 0t94 0',1+j%3),'wave10'))+
   group(path('M18 195q13-8 23 6 10-13 26-9M87 177q13-8 23 6 10-13 26-9',3));
 }
 const svg=svg55('0 0 360 720','<defs><linearGradient id="'+g+'" x2="0" y2="1"><stop stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".09"/></linearGradient></defs><g stroke-linejoin="round" stroke-linecap="round">'+art+'</g>');
 return svg
}
const backdrop10=node('backdrop10');
backdrop10.setAttribute('aria-hidden','true');document.body.append(backdrop10);
function season10(){
 if(skin15())return 'none';
 const key=pref('season10'),month=new Date().getMonth();
 if(['winter','spring','summer','fall','none'].includes(key))return key;
 if(pref('winter')==='on'||(winterDates()&&pref('winter')!=='off'))return 'winter';
 return month>=2&&month<5?'spring':month>=5&&month<8?'summer':month>=8&&month<11?'fall':'none'
}
function scene10(t,season){
 const enabled=t!=='sea'&&t&&palette10[t]&&pref('art10')!=='off'&&!(isBoard55(t)&&pref('back55')==='1'||t==='hang'&&pref('paper6')==='2');
 const sky=!t&&skin15();
 const key=sky?'vista'+sky:enabled?t:(!t&&['spring','summer','fall'].includes(season)?season:'');
 const root=document.documentElement;
 root.classList.toggle('illustrated10',!!enabled);
 backdrop10.className='backdrop10 '+(on9('parallax10')&&!reduced()&&pref('eco6')!=='1'?'depth10 ':'')+(pref('live10')==='off'?'freeze10 ':'')+key;
 backdrop10.style.setProperty('--strength10',String((Number(pref('strength10'))||65)/100));
 if(backdrop10.dataset.key===key)return;
 backdrop10.dataset.key=key;backdrop10.replaceChildren();
 if(!key)return;
 if(sky){backdrop10.append(vista15(sky));return}
 const colors=palette10[key]||({spring:['#ff92ba','#96f8cb'],fall:['#ff853c','#ffce55'],summer:['#68efec','#faf576']})[key];
 for(const j of [0,1]){
  const layer=node('margin10');
  layer.style.setProperty('--ink10',colors[j]);
  if(enabled)layer.append(margin10(t,j));
  for(let i=0;i<18;i++){
   const spark=el('i',{});spark.style.left=(i*37+j*3)%100+'%';spark.style.top=(i*61+j*11)%100+'%';
   spark.style.animationDelay=-i*.81+'s';spark.style.animationDuration=7+i%9+'s';layer.append(spark)
  }
  backdrop10.append(layer)
 }
}
addEventListener('pointermove',e=>{
 if(!backdrop10.dataset.key||!on9('parallax10')||e.pointerType!=='mouse'||reduced()||pref('eco6')==='1')return;
 backdrop10.style.setProperty('--px10',(e.clientX/innerWidth-.5)*26+'px');
 backdrop10.style.setProperty('--py10',(e.clientY/innerHeight-.5)*18+'px')
});
