// Run with Node.js 22+. No network or third-party packages.
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const list=[...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
for (const [,file] of read('index.html').matchAll(/(?:src|href)=["'](?:\.\/)?(src\/[^"'?#]+\.(?:js|css))["'?#]/g)) {
 assert.ok(read(file).trim(), 'Empty dependency: '+file);
}
const peers=[],queue=[];
function participant(id,guest){
 const c=vm.createContext({console,URLSearchParams,URL,Date,crypto:require('node:crypto').webcrypto,confirm:()=>true,
  setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},queueMicrotask:()=>{},
  location:{protocol:'https:',pathname:'/Mini-gays/',href:'https://example.org/Mini-gays/',search:guest?'?room=ABC234':''}});
 const run=s=>vm.runInContext(s,c);
 run(read('tests/dom-stub.js'));
 c.history={replaceState(){}};
 c.supabase={createClient:()=>({channel:()=>c.testChannel})};
 c.testChannel={
  handlers:{},track(){},subscribe(fn){this.start=fn},presenceState:()=>({}),
  on(kind,{event},callback){this.handlers[event]=callback;return this},
  send({event,payload}){for(const peer of peers)if(peer!==c)queue.push(()=>peer.testChannel.handlers[event]?.({payload:structuredClone(payload)}))}
 };
 for(const f of list)vm.runInContext(read(f),c,{filename:f});
 run("initFriends=()=>{}; entryPending=false;myName='"+id+"';connect();roomId='ABC234';online=true;ready=true");
 peers.push(c);
 return run
}
function flush(){let i=0;while(queue.length){assert(++i<250);queue.shift()()}}
const h=participant('Fox',false),b=participant('Owl',true),z=participant('Cat',true);
h("players[0]='Fox';sync()");b('hello()');z('hello()');flush();
assert.equal(z('me'),2);
const send=(client,a)=>{client('send('+JSON.stringify(a)+')');flush()};
function cmd(client,k,data={}){
 send(client,{k,round:client('view.roundId'),rev:client('view.setup9.rev'),...data})
}
function stage(type,rules){
 send(h,{k:'stage9',type,rules:{...rules,countdown:false}})
 cmd(b,'ready9');if(z('view.playing'))cmd(z,'ready9')
 cmd(h,'launch9');assert(!h('G.setup9'))
}
const clients=[h,b,z];
const menu=()=>send(h,{k:'menu'});
for(const type of ['blackjack','boxes','domino','nines','durak']){
 stage(type,{all24:true,rounds:3,market:true,autoPass:true,deck:52,center:8,transfer:true,ride:true,height24:3,gold24:true,red24:true,seed24:true});
 assert.equal(h('G.pl.length'),3,type);
 let count=0;
 while(h('G.win===null')){
  assert(++count<800,type);
  const p=h('G.turn');
  if(type!=='boxes')assert(h('!view19(G,-1).deck'));
  send(clients[p],h('bot19(G)'));
  for(const c of clients)assert.equal(c('view.seq19'),h('G.seq19'))
 }
 console.log(type,count);menu()
}
stage('chess',{clock24:'3+2',variant:'Три шаха'});
const ask=(c,op)=>send(c,{k:'control24',op,id:h('G.id'),seq:h('G.seq19')});
const before=h('JSON.stringify(G.board)');
send(h,{k:'move19',id:h('G.id'),seq:0,index:0});
assert.notEqual(h('JSON.stringify(G.board)'),before);
ask(b,'undo');ask(b,'accept');assert.equal(h('G.seq19'),1);
ask(h,'accept');assert.equal(h('JSON.stringify(G.board)'),before);
ask(h,'pause');ask(b,'accept');assert(h('G.paused24'));
ask(h,'resume');ask(b,'draw');ask(h,'accept');assert.equal(b('view.win'),'draw');menu();
stage('corridor',{break24:true,stock24:5,scatter:true,path24:true});
assert.equal(h('G.walls.length'),2);
send(h,{k:'move19',seq:0,id:h('G.id'),index:h('options19(G).findIndex(m=>m.remove===0)')});
assert.equal(h('G.walls.length'),1);menu();
for(const mini24 of [true,false]){
 stage('sudoku',{mini24,blanks:51,coop24:true,help24:true});
 assert.equal(h('solutions24(G.cells,G.n24)'),1);assert(h('!view.key20'));
 while(h('G.win===null'))send(clients[h('G.turn')],h('bot19(G)'));
 assert.equal(h('G.reason'),'Решили вместе!');menu()
}
for(const type of ['ember','orbit']){
 stage(type,{holes24:true,gold24:true,warp24:true,jump24:true,mirror24:true,piles24:3,wins24:3,curse24:true,vary24:true,gift24:true});
 let n=0;
 while(h('G.win===null')){
  assert(++n<150);
  const c=clients[h('G.turn')];
  assert(!c('view.trap24'));
  send(c,{k:'step13',id:h('G.id'),i:c('moves13(view)[0]')})
 }
 menu()
}
stage('chain',{skip24:true,link:'Три буквы',need24:'Т',strict:false});
send(h,{k:'skip24',id:h('G.id'),seq:0});assert.equal(h('G.turn'),1);
send(b,{k:'word133',w:'привет',seq:0,id:h('G.id')});assert.equal(h('G.words.length'),1);
assert(h("extraWord24(G,'ВОДА')"));menu();
stage('chess',{variant:'Три шаха',clock24:'1+0'});
h("G.board=Array(64).fill(0);G.board[60]=6;G.board[4]=-6;G.board[8]=4;G.checks=[2,0];G.rights=[];bot19(G)");
assert.equal(h('G.checks[0]'),2);
send(h,{k:'move19',id:h('G.id'),seq:0,index:h("options19(G).findIndex(m=>m.j===12&&m.i===8)")});
assert.equal(h('G.reason'),'Третий шах');menu();
stage('draughts',{variant:'Поддавки'});
h('G.board=Array(64).fill(0);G.board[42]=1;G.board[33]=-1');
send(h,{k:'move19',id:h('G.id'),seq:0,index:0});
assert.equal(h('G.win'),1);menu();
stage('draughts',{variant:'Английские',clock24:'1+0'});
h('G.board=Array(64).fill(0);G.board[42]=1;G.board[51]=-1');
assert(!h('options19(G).some(m=>m.cap!=null)'));
h('G.time24.since-=61000;sync()');flush();assert.equal(b('view.win'),1);menu();
console.log('2.4 OK')
