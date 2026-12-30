'use strict';
// Inline artwork, one paint server per instance so tiny recent-game icons work independently.
let stamp21=0,cache21;
function art(t){
 const box=node('art');
 cache21??=build21();
 box.innerHTML=cache21[t].replaceAll('mg21-token-', 'mg21-'+(++stamp21)+'-');
 return box
}
function build21(){
 const id='mg21-token-',url=k=>'url(#'+id+k+')';
 const colors={mint:['#acfff2','#19c6b0','#08717c'],ice:['#b8f4ff','#4fafff','#3451bb'],lilac:['#f1daff','#a784ff','#633ecc'],rose:['#ffd3e5','#ff709f','#ae285a'],sun:['#fff7ba','#ffbc47','#c75a24'],paper:['#fff','#edf3ff','#8caadc'],night:['#576199','#272950','#131534'],fire:['#ffda75','#ff7844','#d62e49']};
 const defs=Object.entries(colors).map(([k,c])=>'<linearGradient id="'+id+k+'" x1="0" y1="0" x2=".28" y2="1"><stop stop-color="'+c[0]+'"/><stop offset=".65" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></linearGradient>').join('');
 const fill=c=>colors[c]?url(c):c;
 const path=(d,c='none',s='none',w=2)=>'<path d="'+d+'" fill="'+fill(c)+'" stroke="'+fill(s)+'" stroke-width="'+w+'"/>';
 const line=(d,c='white',w=3)=>path(d,'none',c,w);
 const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill(c)+'"/>';
 const rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill(c)+'"/>';
 const group=(transform,s)=>'<g transform="'+transform+'">'+s+'</g>';
 const tilt=(a,s)=>group('rotate('+a+' 44 36)',s);
 const text=(x,y,size,val,c='#212047')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="'+size+'" fill="'+c+'">'+val+'</text>';
 const glint=(x,y,n=1)=>group('translate('+x+' '+y+') scale('+n+')',path('M0 -9Q1 -1 8 0Q1 1 0 9Q-1 1 -8 0Q-1 -1 0 -9','white'));
 const gem=(x,y,r,c)=>circle(x,y+2,r,colors[c][2])+circle(x,y,r,c)+circle(x-r*.28,y-r*.4,r*.23,'#ffffffac');
 const card=(x,y,c,s)=>group('translate('+x+' '+y+')',rect(0,3,36,48,6,colors[c][2])+rect(0,0,36,48,6,c)+line('M4 12V7Q4 4 8 4H26','#ffffffaa',2)+s);
 const diamond=path('M18 10L29 24L18 39L7 24Z','rose');
 const tiles=(a,b)=>tilt(-13,card(12,9,a,text(18,33,25,'А')))+tilt(13,card(40,11,b,text(18,33,25,'Б')));
 const spark=path('M0 -16L5 -6L17 -4L8 4L10 16L0 10L-10 16L-8 4L-17 -4L-5 -6Z','sun','#fff4ab',1.4);
 const art={
 ttt:line('M12 21L37 49M37 21L12 49','lilac',11)+line('M12 19L21 29M36 19L31 25','#fff9',2)+circle(60,36,20,'mint')+circle(60,36,10,'night')+line('M47 27Q55 16 68 22','#fff9',3)+glint(76,12,.65),
 four:rect(5,13,78,47,10,'ice')+rect(8,15,72,40,7,'night')+sequence20(8).map(i=>gem(17+i%4*18,i<4?25:44,7,i<4?['rose','sun','ice','rose'][i]:'sun')).join('')+line('M15 44H73','#fff8',2)+glint(68,9),
 sea:path('M21 36V21H38V11H53V22H65V36','paper')+line('M28 28H57','#164279',5)+line('M45 13V4','#fff',2)+path('M46 3L62 7L46 11Z','rose')+path('M6 35L82 29L68 52H21Z','ice')+line('M11 38L75 33','#fff',2)+line('M7 55q9 -8 18 0t18 0t18 0t18 0','mint',6),
 hang:tilt(-6,rect(12,10,47,49,9,'fire')+rect(12,7,47,48,9,'sun')+rect(17,12,37,38,6,'#fff1bd')+text(35,42,31,'А','#a95227'))+line('M61 53H79','sun',6)+glint(67,16),
 alias:path('M32 22H73Q81 22 81 30V47Q81 55 73 55H70L71 65L56 55H32Z','ice')+path('M14 7H53Q61 7 61 15V36Q61 44 53 44H33L18 55L20 44H14Q6 44 6 36V15Q6 7 14 7','mint')+line('M17 19H49M17 29H37','#0e646a',4),
 croc:line('M9 59Q29 46 45 56T79 51','rose',5)+tilt(40,rect(30,2,24,47,5,'rose')+rect(30,12,24,6,1,'paper')+path('M30 48H54L42 66Z','sun')+path('M37 59H47L42 66Z','night')+line('M35 22V44','#ffecf3',3))+glint(17,20),
 spy:path('M14 33L25 7L44 12L64 7L74 33Z','lilac')+path('M17 25Q41 31 71 25L73 33H16','night')+line('M6 34Q43 29 82 34','lilac',7)+path('M13 42H75Q70 68 50 55L44 49L38 55Q17 68 13 42','night','#c6b4fa',4)+line('M24 51L29 46M56 51L61 46','#fff9',2),
 rps:path('M35 37L12 5Q30 8 49 31L63 43L54 49Z','paper')+path('M33 45L65 6Q72 21 41 45Z','sun')+circle(26,51,13,'sun')+circle(26,51,7,'night')+circle(60,51,13,'sun')+circle(60,51,7,'night')+gem(43,33,5,'rose'),
 memory:tilt(-16,card(12,8,'ice',diamond))+tilt(14,card(40,8,'lilac',group('translate(18 24) scale(.73)',spark))),
 precision:rect(36,2,16,12,4,'paper')+line('M61 21L68 14','mint',7)+circle(43,38,28,'mint')+circle(43,38,21,'night')+line('M43 21V25M26 38H29M57 38H60M43 52V55','white',2)+line('M43 38L53 26','sun',4)+gem(43,38,4,'sun'),
 identity:tilt(-6,rect(18,9,51,51,12,'rose')+text(44,49,44,'?','#72254f'))+glint(70,13)+glint(16,48,.7),
 ember:path('M40 3Q72 25 67 50Q57 70 32 62Q9 51 24 22L33 34Q44 22 40 3','fire')+path('M44 28Q67 58 44 62Q25 59 36 42L40 48Z','sun')+glint(68,16,.75)+gem(17,15,3,'sun'),
 orbit:line('M12 50L22 16L57 19L69 46','mint',4)+gem(12,50,7,'ice')+gem(22,16,6,'mint')+gem(57,19,7,'lilac')+group('translate(62 46) scale(1.18)',spark)+glint(36,39,.75),
 chain:tiles('mint','lilac'),
 durak:tilt(-17,card(12,9,'mint',rect(6,7,24,34,3,'#006955')))+tilt(10,card(39,9,'paper',diamond)),
 nines:tilt(12,card(26,8,'paper',text(18,33,25,'9','#c42c56')+path('M29 33L33 39L29 44L25 39Z','rose')))+glint(69,20),
 blackjack:tilt(-14,card(11,9,'night',text(18,32,22,'♠','white')))+tilt(10,card(40,8,'paper',text(18,32,23,'21','#097459')))+gem(18,54,10,'sun'),
 draughts:[[25,43,'fire'],[57,24,'sun']].map(([x,y,c])=>group('translate('+x+' '+y+') scale(1 .7)',circle(0,8,21,colors[c][2])+circle(0,0,21,c)+circle(0,0,15,colors[c][2])+circle(0,1,13,c))).join(''),
 chess:path('M21 53Q24 40 36 34L23 39L13 31L34 10L33 3Q68 7 66 53Z','lilac')+line('M45 11Q62 19 60 45','#faf1ff',3)+circle(34,20,3,'#44307e')+rect(14,53,58,10,5,'lilac'),
 corridor:line('M11 55V12H48V29H75V56H35V34','ice',8)+gem(11,55,9,'sun')+gem(74,13,9,'fire')+line('M26 19V44','paper',4),
 domino:tilt(-20,rect(25,4,38,61,7,'paper')+line('M28 34H60','#385e90',2)+[[35,12],[44,19],[53,26],[35,42],[53,42],[35,56],[53,56],[44,49]].map(([x,y])=>circle(x,y,3.6,y>34?'#274372':'#e25867')).join('')),
 boxes:rect(15,10,55,47,5,'fire')+line('M16 11H70V57H16Z','#fff6ca',4)+[[16,11],[70,11],[16,57],[70,57]].map(([x,y])=>gem(x,y,6,'sun')).join('')+line('M31 33L40 42L55 25','white',5),
 sudoku:rect(13,5,60,60,9,'lilac')+rect(16,8,54,54,6,'paper')+line('M43 8V62M16 35H70','#876fc3',3)+text(29,29,20,'7')+text(57,56,20,'3')+text(29,56,20,'1','#8061b6')
 };
 return Object.fromEntries(Object.entries(art).map(([k,s])=>[k,'<svg aria-hidden="true" viewBox="0 0 88 70" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs>'+defs+'</defs>'+s+'</svg>']))
}
