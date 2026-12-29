'use strict';
const modes6={hang:{classic:'Классика',coop:'Кооператив · BETA',race:'Дуэль',blitz:'Блиц',phrase:'Фразы',run:'Выживание',hard:'Хардкор',custom:'Свой режим'},sea:{classic:'Классика',mini:'Блиц',arsenal:'Арсенал',big:'Адмирал',salvo:'Залп',chaos:'Хаос',custom:'Свой режим'}};
const powers6={radar:['Радар',2,'Считает целые палубы в квадрате 3×3'],plane:['Разведчик',3,'Ищет одну целую палубу в ряду'],bomb:['Бомбы',4,'Бьёт крестом по пяти клеткам'],triple:['Залп',4,'Выбери три разные цели'],fish:['Торпеда',5,'Выбери направление и линию. До первой целой палубы'],guard:['Щит',3,'Защищает зону 3×3 на один ход'],nuke:['Ядерный удар',9,'5×5 без углов · до 21 клетки · один раз за бой']};
const pick6=(x,list,f)=>list.includes(x)?x:f;
function rules6(t,r={}){
 const mode=pick6(r.mode,Object.keys(modes6[t]),'classic'),custom=mode==='custom';
 const o={mode,level:pick6(r.level,[0,1,2,3],1),seconds:mode==='blitz'?45:custom?pick6(r.seconds,[0,15,30,60,90],0):0};
 if(t==='hang')return {...o,together:r.together===true,arcade:mode!=='coop'&&r.arcade===true,lang:r.lang===1?1:0,cat:mode==='phrase'?'':pick6(r.cat,Object.keys(shelves6),''),length:mode==='phrase'?0:pick6(r.length,[0,1,2,3],0),lives:mode==='hard'?3:mode==='run'?10:custom||mode==='coop'?pick6(r.lives,[3,5,7,10],7):7,hints:mode!=='hard'&&r.hints!==false,strict:r.strict!==false};
 const n=mode==='mini'?7:mode==='big'?15:custom?pick6(r.n,[7,8,10,12,15],10):10;
 const fleet=custom?pick6(r.fleet,[0,1,2,3,4],0):0;
 return {...o,n,fleet,extras16:custom&&!!r.powers&&!!r.extras16,ships:fleet===3?[n-1]:fleet===4?[5,3,2,1]:fleet===1?[3,2,2,1,1]:fleet===2?[4,3,2,1]:n<10?[3,2,2,1,1,1]:[4,3,3,2,2,2,1,1,1,1,...(n>10?[5,4,3,2,1]:[])],powers:['arsenal','chaos'].includes(mode)||custom&&!!r.powers}
}
function fresh6(t,start,r){
 const g={type:t,start,turn:start,win:null,o:rules6(t,r),began:0};
 if(t==='hang')return {...g,setter:start,word:'',hint:'',used:[],errors:0,tries:[[],[]],fails:[0,0],solved:0};
 return {...g,fleet:[[],[]],ready:[false,false],shots:[[],[]],energy:[2,2],nuked:[false,false],shield:[[],[]],intel:['',''],turns:0,allow:0,stats:[0,0],free:['radar','radar']}
}
const length6=(w,i)=>!i||(i===1?w.length<=5:i===2?w.length>=6&&w.length<=8:w.length>=9);
function bank6(o){
 if(o.mode==='phrase')return clean6(phrases6[o.lang]).split('|');
 const key=JSON.stringify([o.lang,o.cat,o.length]);
 if(bankCache133.has(key))return bankCache133.get(key);
 const d=lex6[o.lang];const words=[...new Set(o.cat?d[o.cat]:Object.entries(d).filter(([k])=>k!=='География · эксперт').flatMap(([,xs])=>xs))].filter(w=>length6(w,o.length));bankCache133.set(key,words);return words
}
function check6(w,o){
 const phrase=o.mode==='phrase',a=abc6(o.lang);
 if(!o.strict&&w.length>=3&&w.length<=(phrase?60:20)&&(/^[A-Z]+(?:[ '-][A-Z]+)*$/.test(w)||new RegExp("^["+a+"]+(?:[ '-]["+a+"]+)*$").test(w)))return '';
 if(w.length<(phrase?5:3)||w.length>(phrase?60:20)||!new RegExp('^['+a+']+(?:['+(phrase?' ':'')+(o.lang?"'":"-")+']['+a+']+)*$').test(w)||(!phrase&&w.includes('-'))||phrase&&!w.includes(' '))return phrase?'Введи фразу из нескольких слов, 5–60 знаков.':'Нужно 3–20 букв выбранного языка.';
 if(!length6(w,o.length))return 'Проверь длину слова в настройках.';
 const miss=w.split(' ').filter(s=>!dictionary6[o.lang].has(s)&&!inLex133(o.lang,s));
 if(o.strict&&miss.length&&!lex133[o.lang].data&&lex133[o.lang].loading)return lex133[o.lang].failed?'Словарь недоступен. Повтори загрузку.':'Словарь загружается…';
 if(o.strict&&miss.length)return 'Нет в словаре. Проверь написание или выбери свободный ввод.';
 if(o.strict&&o.cat&&!lex6[o.lang][o.cat].includes(w))return 'Выбери слово из категории или поставь «Любая».';
 return ''
}
let recent6=[];
function draw6(g){
 const list=g.pack16||bank6(g.o),pool=list.filter(w=>!recent6.includes(w));
 return rnd(pool.length?pool:list)
}
function set6(g,w,h){
 recent6=[w,...recent6.filter(s=>s!==w)].slice(0,18);
 if(g.o.mode==='run'&&bots.has(g.pl[1-g.setter]))g.setter=1-g.setter;
 g.excluded=[[],[]];g.lastChance=[false,false];g.combo=[0,0];g.reward=[false,false];g.word=w;g.hint=g.o.hints?String(h||'').trim().slice(0,100):'';g.turn=1-g.setter;
 g.began||=Date.now();g.tries=[[],[]];g.used=[];g.deadline=g.o.seconds?Date.now()+1000*g.o.seconds:0
}
function startTeam131(g){
 if(g?.type!=='hang'||g.o.mode!=='coop'||g.word)return;
 const keys=g.pl.map(i=>profiles[i]?.code||players[i]).sort();
 g.recordKey='duo131-'+JSON.stringify([dev,keys,g.o.lang,g.o.lives,g.o.hints,g.o.together,g.o.cat,g.o.length]);
 g.best=Number(pref(g.recordKey))||0;
 set6(g,draw6(g),'');g.turn=g.start
}
function team131(g,p,a){
 if(!g.word||a.seq!==g.solved||(!g.o.together&&g.turn!==p))return;
 const used=g.tries[0],abc=letters7(g);
 if(a.k==='letter'){
  const l=clean6(a.l);
  if(l.length!==1||!abc.includes(l)||used.includes(l))return;
  used.push(l);if(!g.word.includes(l))g.errors++
 }else if(a.k==='clue6'&&g.o.hints&&!used.includes('*')){
  const left=[...g.word].filter(l=>abc.includes(l)&&!used.includes(l));
  if(!left.length)return;
  used.push('*',rnd(left))
 }else if(a.k==='solve'&&typeof a.w==='string'&&clean6(a.w)){
  if(clean6(a.w)===g.word)used.push(...[...new Set(g.word)].filter(l=>abc.includes(l)&&!used.includes(l)));
  else g.errors++
 }else return;
 g.turn=1-p;g.fails=[g.errors,g.errors];g.used=used;g.tries[1]=[...used];
 if(g.errors>=g.o.lives){g.win='draw';g.reason='Жизни закончились';return}
 if([...g.word].every(l=>!abc.includes(l)||used.includes(l))){
  g.solved++;g.previous=g.word;
  if(!g.training9&&g.solved>g.best){g.best=g.solved;pref(g.recordKey,String(g.best))}
  set6(g,draw6(g),'');g.turn=1-p
 }
}
function guess6(g,p,a){
 if(g.o.mode==='coop')return team131(g,p,a);
 const o=g.o,race=o.mode==='race',play=race||o.mode==='run';
 if(!g.word){
  if(a.k==='free7'&&p===g.setter&&!play){o.strict=!o.strict;return}
  if(a.k==='swap6'&&p===g.setter&&bots.has(g.pl[1-p])&&!play){
   g.setter=g.turn=1-p;return
  }
  if(p!==g.setter||!['word','random6'].includes(a.k))return;
  const w=play||a.k==='random6'?draw6(g):clean6(a.w);
  if(w&&(g.pack16?.includes(w)||!check6(w,o)))set6(g,w,play?'':a.h);
  return
 }
 if(a.k==='hint'&&o.hints&&!play&&p===g.setter){g.hint=String(a.h||'').trim().slice(0,100);return}
 if(!race&&p===g.setter)return;
 const arr=g.tries[p],abc=letters7(g),before=g.fails[p];
 if(o.arcade&&a.k==='letter'&&g.excluded[p].includes(clean6(a.l)))return;
 if(o.arcade&&g.lastChance?.[p]&&a.k!=='solve')return;
 if(a.k==='clue6'&&o.hints&&!arr.includes('*')){
  const options=[...g.word].filter(c=>abc.includes(c)&&!arr.includes(c));if(!options.length)return;
  arr.push('*',rnd(options))
 }else if(a.k==='letter'){
  const c=clean6(a.l);if(c.length!==1||!abc.includes(c)||arr.includes(c))return;
  arr.push(c);if(!g.word.includes(c))g.fails[p]++
 }else if(a.k==='solve'){
  const w=clean6(a.w);if(!w)return;
  if(o.arcade&&w===g.word&&!g.lastChance[p]&&arr.length<=2&&o.mode!=='run')g.risk=p;
  if(w===g.word)arr.push(...[...new Set(w)].filter(c=>abc.includes(c)&&!arr.includes(c)));else g.fails[p]++
 }else return;
 if((dev||live132())&&g.infinite&&g.pl[p]===0)g.fails[p]=before;
 if(o.arcade){
  const miss=g.fails[p]>before;
  g.reward[p]=false;
  if(miss){
   g.combo[p]=0;
   const options=[...abc].filter(c=>!arr.includes(c)&&!g.word.includes(c)&&!g.excluded[p].includes(c));
   if(options.length)g.excluded[p].push(rnd(options));
   if(g.fails[p]>=o.lives&&!g.lastChance[p]){g.lastChance[p]=true;g.fails[p]=o.lives-1}
  }else if(a.k==='letter'&&g.word.includes(arr.at(-1))){
   if(++g.combo[p]%3===0){g.fails[p]=Math.max(0,g.fails[p]-1);g.reward[p]=before>0}
  }else if(a.k==='solve'&&g.lastChance[p])g.lastChance[p]=false;
 }
 g.used=arr;g.errors=g.fails[p];
 if(g.fails[p]>=o.lives)g.win=1-p;
 else if([...g.word].every(c=>!abc.includes(c)||arr.includes(c))){
  g.solved++;
  if(o.mode==='run'&&g.solved<5)set6(g,draw6(g),'');else g.win=p
 }
}
function hangView6(g,p){
 const race=g.o.mode==='race',i=race?Math.max(0,p):1-g.setter,used=race&&p<0?[]:g.tries[i];
 const abc=letters7(g),opened=[...g.word].map(c=>!abc.includes(c)||used.includes(c));
 return {best:g.best,previous:g.previous,latin:abc===latin7,excluded:g.o.arcade&&p>=0?g.excluded?.[i]||[]:[],risk:g.risk,category:Object.keys(lex6[g.o.lang]).find(k=>k!=="География · эксперт"&&lex6[g.o.lang][k].includes(g.word)),combo:g.combo?.[i],reward:g.reward?.[i],lastChance:g.o.arcade&&g.lastChance?.[i],setter:g.setter,has:!!g.word,used,errors:g.fails[i],fails:g.fails,solved:g.solved,hint:g.hint,correct:used.filter(c=>g.word.includes(c)),opened,mask:[...g.word].map((c,j)=>opened[j]||(!race&&g.o.mode!=='coop'&&g.o.mode!=='run'&&p===g.setter)||g.win!==null?c:'_').join('')}
}
function think6(v){
 if(v.lastChance)return {k:'solve',w:rnd(bank6(v.o).filter(w=>w.length===v.mask.length))||'—'};
 const {o,used,mask}=v,a=[...(v.latin?latin7:abc6(o.lang))].filter(c=>!used.includes(c));
 const pool=bank6(o).filter(w=>w.length===mask.length&&[...w].every((c,i)=>mask[i]==='_'?!used.includes(c):c===mask[i]));
 if(pool.length===1&&o.level>=2&&mask.split('_').length<=3)return {k:'solve',w:pool[0]};
 const freq=c=>pool.reduce((n,w)=>n+Number(w.includes(c)),0)+('ОАИЕІНТСРВЛКМД'.includes(c)?.1:0);
 const options=a.map(c=>[c,freq(c)]).sort((x,y)=>y[1]-x[1]);
 return {k:'letter',l:rnd(options.slice(0,[12,5,2,1][o.level]))[0]}
}
const cell6=(n,x,y)=>x>=0&&x<n&&y>=0&&y<n?y*n+x:-1;
const line6=(n,i,len,h)=>Array.from({length:len},(_,j)=>cell6(n,i%n+(h?j:0),Math.floor(i/n)+(h?0:j)));
function ray131(n,i,dir){
 const vertical=dir===1||dir===3;
 const ray=line6(n,vertical?i%n:i-i%n,n,!vertical);
 return dir===2||dir===3?ray.reverse():ray
}
function blast131(n,i){
 const cells=[];
 for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++){
  const c=cell6(n,i%n+x,Math.floor(i/n)+y);
  if(c>=0&&Math.abs(x)+Math.abs(y)<=3)cells.push(c)
 }
 return cells
}
function area6(n,i,cross=false){
 const cells=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)if(!cross||!x||!y)cells.push(cell6(n,i%n+x,Math.floor(i/n)+y));
 return cells.filter(c=>c>=0)
}
function place6(o,f,i,len,h){
 if(!Number.isInteger(i)||i<0||i>=o.n**2||o.ships.filter(x=>x===len).length<=f.filter(s=>s.length===len).length)return;
 const s=line6(o.n,i,len,h),taken=new Set(f.flat());
 if(s.every(c=>c>=0&&area6(o.n,c).every(j=>!taken.has(j))))return s
}
function shuffle6(o){
 for(let k=0;k<100;k++){
  const f=[];for(const len of o.ships.slice().sort((a,b)=>b-a)){
   let s;for(let j=0;j<150&&!s;j++)s=place6(o,f,Math.floor(Math.random()*o.n**2),len,Math.random()<.5);
   if(!s)break;f.push(s)
  }if(f.length===o.ships.length)return f
 }return []
}
const sunk6=(g,i)=>g.fleet[i].filter(s=>s.every(c=>g.shots[1-i].includes(c)));
const price6=(v,key)=>v.o.mode==='chaos'&&v.bonus===key?0:powers6[key][1];
function battle6(g,p,a){
 const {n,ships,mode}=g.o,q=1-p,f=g.fleet[p],i=a.i;
 if(!g.ready[p]){
  if(a.k==='shuffle')g.fleet[p]=shuffle6(g.o);
  if(a.k==='clear')g.fleet[p]=[];
  if(a.k==='remove')g.fleet[p]=f.filter(s=>!s.includes(i));
  if(a.k==='place'){
   if(a.from!=null&&!f.some(s=>s.includes(a.from)&&s.length===a.len))return;
   const rest=f.filter(s=>!s.includes(a.from)),s=place6(g.o,rest,i,a.len,!!a.h);
   if(s)g.fleet[p]=[...rest,s]
  }
  if(a.k==='ready'&&f.length===ships.length){
   g.ready[p]=true;
   if(g.ready[q]){g.began=Date.now();g.allow=ships.length;g.deadline=g.o.seconds?g.began+g.o.seconds*1000:0}
  }return
 }
 if(g.ready[q]&&p===g.turn&&g.o.extras16&&['emp16','fix16'].includes(a.k)){
  if(g.jam16===p||g.energy[p]<4||g[a.k]?.[p])return;
  if(a.k==='fix16'){
   const c=damaged16(f,g.shots[q]);if(c==null)return;
   g.shots[q]=g.shots[q].filter(x=>x!==c)
  }else g.jam16=q;
  (g[a.k]??=[false,false])[p]=true;
  g.energy[p]-=4;g.turn=q;g.shield[q]=[];g.shot=null;g.turns++;
  g.event16=a.k==='fix16'?'Восстановлена одна палуба':'ЭМИ · ход без способностей';
  (g.timeline16??=[]).push([p,a.k,-1,[]]);
  if(g.o.seconds)g.deadline=Date.now()+g.o.seconds*1000;
  return
 }
 if(!g.ready[q]||p!==g.turn||a.k!=='move'||!Number.isInteger(i)||i<0||i>=n*n)return;
 const power=a.power||'',shots=g.shots[p],enemy=g.fleet[q].flat(),targets=Array.from({length:n},(_,x)=>i-i%n+x),intact=c=>enemy.includes(c)&&!shots.includes(c);
 if(power&&(g.jam16===p||!g.o.powers||!Object.hasOwn(powers6,power)||price6({o:g.o,bonus:g.free[p]},power)>g.energy[p]||power==='nuke'&&g.nuked[p]))return;
 let cells=[i],intel='',hit=false;
 if(power==='radar'){intel=coord6(n,i)+' · целых палуб в зоне — '+area6(n,i).filter(intact).length;cells=[]}
 if(power==='plane'){const c=targets.find(intact);intel=c==null?'В ряду чисто':'Цель обнаружена · '+coord6(n,c);cells=[]}
 if(power==='guard'){g.shield[p]=area6(n,i);cells=[]}
 const dir=pick6(a.dir,[0,1,2,3],0);
 if(power==='fish'){
  const ray=ray131(n,i,dir),end=ray.findIndex(intact);
  cells=end<0?ray:ray.slice(0,end+1)
 }
 if(power==='bomb')cells=area6(n,i,true);if(power==='nuke')cells=blast131(n,i);
 const left=n*n-shots.length;
 if(power==='triple'){
  if(!Array.isArray(a.cells)||a.cells.length!==Math.min(left,3)||new Set(a.cells).size!==a.cells.length||!a.cells.every(c=>Number.isInteger(c)&&c>=0&&c<n*n&&!shots.includes(c)))return;
  cells=a.cells
 }
 if(cells.length&&cells.every(c=>shots.includes(c)))return;
 if(power)g.energy[p]-=price6({o:g.o,bonus:g.free[p]},power);
 if(power==='nuke')g.nuked[p]=true;
 if(intel){
  g.intel[p]=intel;g.scan??=[null,null];
  g.scan[p]={power,i,turn:g.turns+1,count:area6(n,i).filter(intact).length,target:power==='plane'?targets.find(intact):null}
  if(power==='plane')delete g.scan[p].count
 }
 const fired=cells.filter(c=>!shots.includes(c)),blocked=fired.filter(c=>g.shield[q].includes(c));
 for(const c of fired)if(!blocked.includes(c)){shots.push(c);g.stats[p]++;if(enemy.includes(c))hit=true}
 const dead=sunk6(g,q);
 for(const s of dead)for(const c of s)for(const j of area6(n,c))if(!shots.includes(j))shots.push(j);
 g.jam16=null;g.event16=null;
 g.shot={p,i,power,dir,cells:fired,blocked,hit,id:++g.turns,sank:dead.some(s=>s.some(c=>fired.includes(c)))};
 g.hits16??=[0,0];
 const marks=fired.filter(c=>!blocked.includes(c)).map(c=>[c,+enemy.includes(c)]);
 g.hits16[p]+=marks.filter(m=>m[1]).length;
 (g.timeline16??=[]).push([p,power,power==='guard'?-1:i,marks]);
 g.timeline16=g.timeline16.slice(-600);
 g.log65=[{turn:g.turns,p,power,i:power==='guard'?-1:i,hits:fired.filter(c=>!blocked.includes(c)&&enemy.includes(c)).length,sank:g.shot.sank,blocked:blocked.length},...(g.log65||[])].slice(0,8);
 if((dev||live132())&&g.infinite&&g.pl?.[p]===0){g.energy[p]=10;g.nuked[p]=false}
 if(dead.length===ships.length){g.win=p;return}
 if(mode==='salvo'?--g.allow<=0:power||!hit){
  g.turn=q;g.shield[q]=[];g.allow=ships.length-sunk6(g,q).length;
  g.energy[p]=Math.min(10,g.energy[p]+1);
  if(mode==='chaos')g.free[p]=rnd(Object.keys(powers6).filter(k=>k!=='nuke'))
 }
 if((dev||live132())&&g.repeat&&g.pl?.[p]===0)g.turn=p;
 if(g.o.seconds)g.deadline=Date.now()+g.o.seconds*1000
}
const coord6=(n,i)=>'АБВГДЕЖЗИКЛМНОП'[i%n]+(1+Math.floor(i/n));
function seaView6(g,p){
 const i=Math.max(0,p),q=1-i,show=p>=0||g.win!==null,dead=[sunk6(g,i),sunk6(g,q)];
 const publicBoards=[i,q].map(k=>Array.from({length:g.o.n**2},(_,c)=>!g.shots[1-k].includes(c)?'':g.fleet[k].flat().includes(c)?'×':'•'));
 const ships=show?g.fleet[i]:dead[0];
 return {jam16:g.jam16===p,event16:g.event16,emp16:g.emp16?.[p],fix16:g.fix16?.[p],hits16:g.hits16,timeline16:g.win!==null?g.timeline16:undefined,scan:p>=0?g.scan?.[i]:null,log65:g.log65||[],unlimited:(dev||live132())&&g.infinite&&g.pl?.[p]===0,ready:g.ready,publicBoards,ships,mine:ships.flat(),enemy:g.win!==null||(dev||live132())&&g.reveal&&g.pl?.[p]===0?g.fleet[q]:dead[1],shot:g.shot?.power==='guard'&&g.shot.p!==p?{...g.shot,i:-1}:g.shot,shots:g.shots[i],incoming:g.shots[q],hits:g.shots[i].filter(c=>publicBoards[1][c]==='×'),sunk:dead[1].flat(),lost:dead.map(f=>f.map(s=>s.length)),energy:g.energy[i],bonus:g.free[i],shield:p>=0?g.shield[i]:[],intel:p>=0?g.intel[i]:'',nuked:g.nuked[i],allow:g.allow,stats:g.stats}
}
function hunt6(v){
 const {o,shots,hits,sunk}=v,n=o.n,free=Array.from({length:n*n},(_,i)=>i).filter(c=>!shots.includes(c)),wounds=hits.filter(c=>!sunk.includes(c));
 const ends=wounds.flatMap(i=>area6(n,i,true).filter(c=>free.includes(c)&&(!wounds.some(j=>j!==i&&area6(n,i,true).includes(j))||area6(n,i,true).includes(2*i-c)&&wounds.includes(2*i-c))));
 let i=rnd(ends.length?ends:free);
 if(!ends.length&&o.level>=1){
  const score=Array(n*n).fill(0),lens=o.ships.slice();for(const len of v.lost[1])lens.splice(lens.indexOf(len),1);
  for(const c of free)for(const h of [false,true])for(const l of lens){
   const s=line6(n,c,l,h);if(s.every(x=>x>=0&&!shots.includes(x)))for(const x of s)score[x]++
  }
  free.sort((a,b)=>score[b]-score[a]);i=rnd(free.slice(0,Math.max(1,Math.ceil(free.length*[1,.55,.18,.05][o.level]))))
 }
 const power=o.powers&&!v.jam16&&!ends.length&&o.level>0?['nuke','bomb','fish'].find(k=>!(k==='nuke'&&v.nuked)&&price6(v,k)<=v.energy&&(k!=='fish'||v.bonus===k)):'';
 return {k:'move',i,power}
}
let alarm6;
function clock6(){
 clearTimeout(alarm6);
 const g=G;if(!modes6[g?.type]||!g.o)return;
 if(g.win===null&&g.deadline){
  if(g.deadline<=Date.now()){g.win=1-g.turn;g.reason='Время вышло'}
  else alarm6=setTimeout(()=>{if(G===g&&owner)sync()},g.deadline-Date.now()+5)
 }
 if(g.win!==null)g.ended||=Date.now()
}
function act6(g,p,a){
 if(a.round&&a.round!==g.id)return;
 clock6();
 if(a.k==='again'&&g.win!==null||a.k==='settings6'&&p===0&&!evening.event&&(g.win!==null||!g.began||dev)){
  const r=a.k==='again'?g.o:a.rules||{};
  if(g.type==='hang'&&!bank6(rules6('hang',r)).length)return;
  G={...fresh6(g.type,a.k==='again'?1-g.start:g.start,r),pl:g.pl};
  if(a.k==='again'&&g.pack16)G.pack16=g.pack16;startTeam131(G);if(dev)pref('level552',G.o.level);
  return
 }
 if(g.win!==null)return;
 if(a.k==='resign'){g.win=g.o.mode==='coop'?'draw':1-p;return}
 if(g.type==='sea')battle6(g,p,a);else guess6(g,p,a)
}
