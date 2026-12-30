'use strict';
// Signed pieces: white moves toward rank 8 (row zero).
const squares19=(()=>{
 const dirs=[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
 const knights=[[1,2],[1,-2],[-1,2],[-1,-2],[2,1],[2,-1],[-2,1],[-2,-1]];
 const at=(i,x,y)=>i%8+x<0||i%8+x>=8||i+y*8<0||i+y*8>=64?-1:i+x+y*8;
 const sign=g=>g.turn===g.white?1:-1;
 function threatened(b,i,s){
  if(knights.some(([x,y])=>b[at(i,x,y)]===-2*s))return true;
  for(const [k,[x,y]] of dirs.entries()){
   for(let j=at(i,x,y),d=1;j>=0;j=at(j,x,y),d++){
    if(!b[j])continue;
    const a=-s*b[j];
    if(a===5||a===(k<4?3:4)||d===1&&(a===6||a===1&&y===-s&&k<4))return true;
    break
   }
  }
  return false
 }
 function step(b,m){
  const a=b.slice(),v=a[m.i];
  a[m.i]=0;if(m.cap!=null)a[m.cap]=0;
  if(m.rook!=null){a[(m.i+m.j)/2]=a[m.rook];a[m.rook]=0}
  a[m.j]=m.up?Math.sign(v)*m.up:v;
  return a
 }
 function chess(g){
  const b=g.board,s=sign(g),out=[];
  for(let i=0;i<64;i++){
   const t=s*b[i];if(t<=0)continue;
   const add=(j,opt={})=>{
    if(j<0||b[j]*s>0||b[j]===-6*s)return;
    const m={i,j,...opt},a=step(b,m);
    if(threatened(a,a.indexOf(6*s),s))return;
    if(t===1&&(j<8||j>=56))for(const up of [5,4,3,2])out.push({...m,up});
    else out.push(m)
   };
   if(t===1){
    const j=i-8*s;
    if(b[j]===0){add(j);if((i>>3)===(s>0?6:1)&&!b[j-8*s])add(j-8*s)}
    for(const x of [-1,1]){
     const k=at(i,x,-s);
     if(k<0)continue;
     if(b[k]*s<0)add(k);else if(k===g.ep)add(k,{cap:k+8*s})
    }
   }else if(t===2)knights.forEach(([x,y])=>add(at(i,x,y)));
   else{
    for(const [k,[x,y]] of dirs.entries()){
     if(t===3&&k>=4||t===4&&k<4)continue;
     for(let j=at(i,x,y);j>=0;j=at(j,x,y)){
      add(j);if(b[j]||t===6)break
     }
    }
    if(t===6&&i===(s>0?60:4)&&!threatened(b,i,s)){
     for(const x of [-1,1]){
      const rook=i+(x===1?3:-4);
      if(!g.rights.includes(rook)||b[rook]!==4*s||b[i+x]||b[i+2*x]||x<0&&b[i-3])continue;
      if(!threatened(step(b,{i,j:i+x}),i+x,s))add(i+2*x,{rook})
     }
    }
   }
  }
  return out
 }
 function draughts(g){
  const b=g.board,s=sign(g),quiet=[],takes=[];
  for(let i=0;i<64;i++){
   if(b[i]*s<=0||g.force!=null&&g.force!==i)continue;
   const king=b[i]*s===2;
   for(const [x,y] of dirs.slice(0,4)){
    const english=g.rule19?.variant==='Английские';
    if(english&&!king&&y!==-s)continue;
    let cap=null;
    for(let j=at(i,x,y);j>=0;j=at(j,x,y)){
     if(g.removed.includes(j)||b[j]*s>0)break;
     if(b[j]){
      if(cap!=null)break;
      cap=j;continue
     }
     const m={i,j,up:!king&&(j>>3)===(s>0?0:7)?2:0};
     if(cap!=null)takes.push({...m,cap});else if(king||y===-s)quiet.push(m);
     if(!king||english)break
    }
   }
  }
  return takes.length||g.force!=null?takes:quiet
 }
 const list=g=>g.type==='chess'?chess(g).filter(m=>!g.rule19?.autoQueen||!m.up||m.up===5):draughts(g);
 function key(g,moves){return [g.turn,g.board.join(','),g.rights.join(','),moves.some(m=>m.cap!=null&&g.type==='chess')?g.ep:''].join('/')}
 function init(g){
  g.white=g.start;g.turn=g.start;g.ep=-1;g.removed=[];g.half=0;g.rights=[];
  const back=[4,2,3,5,6,3,2,4];
  g.board=Array.from({length:64},(_,i)=>{
   const row=i>>3,s=row<4?-1:1;
   if(g.type==='chess')return s*([0,7].includes(row)?back[i%8]:[1,6].includes(row)?1:0);
   return (row+i)%2&&(row<3||row>4)?s:0
  });
  if(g.type==='chess')g.rights=[0,7,56,63];
  g.history={[key(g,list(g))]:1}
 }
 function play(g,m){
  const s=sign(g),b=g.board,isC=g.type==='chess',t=b[m.i]*s;
  g.half=t===1||b[m.j]||m.cap!=null?0:g.half+1;
  g.board=step(b,m);g.last=m;
  if(isC){
   g.ep=t===1&&Math.abs(m.i-m.j)===16?(m.i+m.j)/2:-1;
   g.rights=g.rights.filter(i=>i!==m.i&&i!==m.j&&!(t===6&&(i>>3)===(m.i>>3)))
  }else if(m.cap!=null){
   g.removed.push(m.cap);g.force=m.j;
   if(!(m.up&&g.rule19?.variant==='Английские')&&draughts(g).length)return;
   g.force=null;g.removed=[]
  }
  g.turn=1-g.turn;
  const moves=list(g);
  g.check=isC&&threatened(g.board,g.board.indexOf(-6*s),-s);
  if(g.check&&g.rule19?.variant==='Три шаха'){
   g.checks??=[0,0];
   if(++g.checks[1-g.turn]>=3){g.win=1-g.turn;g.reason='Третий шах';return}
  }
  const hash=key(g,moves)+(g.rule19?.variant==='Три шаха'&&g.checks?g.checks.join(':'):'');
  if(!moves.length){
   if(!isC&&g.rule19?.variant==='Поддавки'){g.win=g.turn;g.reason='Поддавки · нет доступных ходов';return}
   g.win=isC&&!g.check?'draw':1-g.turn;
   g.reason=isC?g.check?'Мат':'Пат':'Нет ходов';return
  }
  if(isC){
   const pieces=g.board.map(Math.abs).filter(x=>x&&x!==6);
   if(g.rule19?.variant!=='Три шаха'&&(!pieces.length||pieces.length===1&&pieces[0]===2||pieces.every(x=>x===3)&&new Set(g.board.flatMap((x,i)=>Math.abs(x)===3?[(i+(i>>3))%2]:[])).size===1)||!pieces.length)g.reason='Недостаточно материала'
  }
  if(!g.half)g.history={};
  if((g.history[hash]=(g.history[hash]||0)+1)>=3)g.reason='Повтор позиции';
  if(g.half>=(isC?100:30))g.reason=isC?'50 ходов без взятия и хода пешкой':'15 ходов дамками без взятия';
  if(g.reason)g.win='draw'
 }
 function bot(g,moves,level){
  if(!level)return rnd(moves);
  const values=g.type==='chess'?[0,1,3,3.2,5,9,99]:[0,1,3];
  const worth=(b,s)=>b.reduce((n,v,i)=>n+Math.sign(v)*s*(values[Math.abs(v)]+.01*(7-Math.abs(i%8-3.5)-Math.abs((i>>3)-3.5))),0);
  const s=sign(g);
  let best=-Infinity,choice;
  for(const m of moves){
   const a={...g,checks:g.checks?.slice(),history:{...g.history},removed:g.removed.slice()};play(a,m);
   const inverse=g.rule19?.variant==='Поддавки';
   let score=a.win==='draw'?0:a.win!=null?(a.win===g.turn?1000:-1000):worth(a.board,s)*(inverse?-1:1);
   if(!inverse&&level>1&&a.win==null&&a.turn!==g.turn)score=Math.min(...list(a).map(r=>worth(step(a.board,r),s)));
   score+=Math.random()*(level===1?.6:.025);
   if(score>best){best=score;choice=m}
  }
  return choice
 }
 return {init,list,play,bot,step}
})();
