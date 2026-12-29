'use strict';
// The auxiliary document has no game client, channel, URL parameters or message listener.
let desk14=null,masked14=tab('shield14')||'';
function attached14(){
 try{return !!desk14&&!desk14.win.closed&&desk14.win.document===desk14.doc}
 catch{return false}
}
function discard14(){
 const old=desk14;
 if(!old)return;
 const here=attached14();desk14=null;
 old.doc.body.replaceChildren();
 if(here)old.win.close()
}
function stopDesk14(){
 discard14();closeLive132()
}
function openDesk14(dlg){
 if(attached14()){desk14.win.focus();return}
 if(dev||!owner||!ready||!online||transfer)return;
 const w=window.open('about:blank','_blank','popup,width=540,height=850,resizable=yes,scrollbars=yes');
 if(!w){notifyUser('Разреши всплывающие окна для сайта и повтори');return}
 const doc=w.document,entry={win:w,doc,room:roomId,client:socialClient};
 desk14=entry;
 doc.title='Обзор · MiniGays';
 doc.documentElement.lang='ru';doc.documentElement.dataset.theme='dark';
 for(const link of document.querySelectorAll('link[rel=stylesheet]'))doc.head.append(el('link',{rel:'stylesheet',href:link.href}));
 doc.body.className='desk14';
 try{w.sessionStorage.removeItem('host');w.sessionStorage.removeItem('cid')}catch{}
 const root=el('main',{id:'app'},'Проверка доступа…');
 doc.body.replaceChildren(root);entry.root=root;
 w.addEventListener('pagehide',()=>{if(desk14===entry){desk14=null;closeLive132()}},{once:true});
 w.addEventListener('keydown',e=>{
  if(desk14!==entry||e.repeat)return;
  if(e.key==='F2')stopDesk14();
  if(e.altKey&&e.code==='KeyP')panel13()
 });
 dlg?.close();
 if(last&&view?.type==="croc"){last=null;flush()}
 if(G?.type==='sea'&&G.reveal){G.reveal=false;view=viewFor(0)}
 if(live132()){render();return}
 return toggleLive132().then(()=>{if(desk14===entry&&!live132())discard14()})
}
function refresh14(){
 if(view&&ready&&masked14&&masked14!==view.roundId){masked14='';tab('shield14','')}
 if(!desk14)return;
 if(!attached14()||!owner||transfer||desk14.room!==roomId||desk14.client!==socialClient||!ready||!online){
  discard14();lab65.open=false;access132=null;clearInterval(lease132);return
 }
 if(!live132())return;
 const g=G;
 if(g&&!g.setup9&&g.lead===0&&['croc','alias'].includes(g.type)){masked14=g.id;tab('shield14',g.id)}
 const roster=node('roster14',...Object.entries(players).map(([id,name])=>
  node(g?.pl?.[g.turn]===+id||g?.lead===+id?'active14':'',el('span',{},name),el('b',{},spectators[id]?'◉':String(scores[id]||0)))));
 const heading=node('heading14',el('small',{},'ОБЗОР  /  '+roomId),el('h1',{},NAMES[g?.type]||'Комната'),roster);
 desk14.root.replaceChildren(heading,livePanel132())
}
function extra14(g){
 if(g.setup9)return;
 if(g.type==='identity')return node('extra14',...g.pl.map((s,i)=>el('div',{},players[s]+' · '+(g.characters[i]||'…'))));
 if(g.type==='alias')return node('extra14',...(g.summary||[]).slice(-4).reverse().map(x=>el('div',{},x.word+' · '+(players[x.s]||'Пропуск'))));
 if(g.type==='croc')return node('extra14',...(g.feed||[]).slice(-4).reverse().map(x=>el('div',{},x.name+' · '+x.w)));
 if(!['memory','sea','ttt','four'].includes(g.type))return;
 const grid=node('map14'),sea=g.type==='sea',memory=g.type==='memory';
 const n=sea?g.o.n:memory?Math.sqrt(g.cards.length):g.o.w;
 grid.style.setProperty('--cols',n);
 if(sea){
  const p=g.pl.indexOf(0);if(p<0)return;
  const ships=new Set(g.fleet[1-p].flat()),hits=new Set(g.shots[p]);
  for(let i=0;i<n*n;i++)grid.append(node(hits.has(i)?'spent14':ships.has(i)?'active14':'',hits.has(i)?ships.has(i)?'×':'·':ships.has(i)?'●':''))
 }else if(memory)g.cards.forEach((c,i)=>grid.append(node(g.matched.includes(i)?'spent14':'',symbol7(c))));
 else g.b.forEach(c=>grid.append(node(c===0?'active14':'',c===null?'':c?'○':'×')));
 return grid
}
addEventListener('pagehide',discard14)
