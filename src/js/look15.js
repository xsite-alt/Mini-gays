'use strict';
const skins15=[
 ['Сезон','#567a9a','#bbdfff','❄'],
 ['Орбита','#35216b','#bd9dfd','✧'],
 ['Неоновый город','#321452','#fe66ba',''],
 ['Сакура','#6f3559','#ffbcbc',''],
 ['Ливень','#183a54','#78c8eb',''],
 ['Глубина','#0b4858','#66f5de',''],
 ['Тёплый вечер','#673524','#ffb769',''],
 ['Пиксели','#253175','#81afff',''],
 ['Светлячки','#154941','#d3fe86','']
];
function skin15(){const i=Number(pref('skin15'));return skins15[i]?i:0}
function vista15(i){
 const [,bg,light,symbol]=skins15[i],scene=node('vista15');
 scene.style.setProperty('--light15',light);
 scene.style.background='linear-gradient(175deg,transparent 10%,'+bg+' 95%)';
 const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const city=repeat(33,j=>{const y=240-j*71%120;return '<path fill="#070d21" d="M'+j*32+' '+y+'h30v200h-30Z"/>'+repeat(4,k=>'<path d="M'+(j*32+6)+' '+(y+k*18+9)+'h5m5 0h7" stroke="currentColor" opacity=".5" stroke-width="4"/>')});
 const trees=repeat(26,j=>'<path transform="translate('+j*40+' 307) scale('+(1+j*13%9/10)+')" d="M-40 0L0 -90L40 0Z" fill="#071e21"/>');
 const art=[
 '<text x="104" y="163" font-size="84">'+symbol+'</text>',
 '<circle cx="148" cy="162" r="70"/><ellipse cx="148" cy="162" rx="118" ry="18" fill="none" stroke="currentColor" stroke-width="8" transform="rotate(-24 148 162)"/>',
 city,
 '<path fill="#261530" d="M0 300L70 120L74 74L82 114L190 53L118 105L228 108L98 127L0 333Z"/>'+repeat(58,j=>'<circle cx="'+(66+j*47%173)+'" cy="'+(64+j*31%54)+'" r="'+(4+j%8)+'" opacity=".54"/>'),
 city,
 repeat(13,j=>'<path transform="translate('+j*81+' '+(125+j*37%146)+')" d="M0 0Q20 -19 42 0Q20 19 0 0L-12 9V-9Z" opacity=".36"/>'),
 '<path fill="#251823" d="M35 88H200V300H35Z"/><path d="M43 96H113V160H43ZM121 96H192V160H121ZM43 168H113V236H43ZM121 168H192V236H121Z"/><path fill="#291924" d="M814 300V194H778L799 132H838L862 194H822V300Z"/>',
 repeat(50,j=>'<path fill="#121e42" d="M'+j*20+' '+(240+20*Math.round(Math.sin(j*.44)*2))+'h20v130h-20Z"/>'),
 trees
 ];
 scene.innerHTML='<svg aria-hidden="true" viewBox="0 0 1024 300" fill="currentColor">'+art[i]+'</svg>';
 for(let j=0;j<42;j++){
  const b=el('i',{});b.style.cssText='left:'+j*37%100+'%;top:'+j*23%100+'%;animation-delay:-'+j*.73+'s;animation-duration:'+(i===4?1:5+j%12)+'s';scene.append(b)
 }
 scene.dataset.sky=i;return scene
}
function gallery15(refresh){
 return node('gallery15',...skins15.map(([label],i)=>{
  const b=btn(label,()=>{pref('skin15',String(i));refresh()},i===skin15()?'picked15':'');
  b.append(vista15(i));return b
 }))
}
function style15(){
 const r=document.documentElement;
 if(on9('day15')){const h=new Date().getHours();r.dataset.theme=h>=8&&h<20?'light':'dark'}
 r.style.setProperty('--pick15',({mint:'#11766b',rose:'#b13564',blue:'#305fd2'})[pref('accent15')]||'');
}
