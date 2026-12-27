// Run with Node.js 22+. No network or third-party packages.
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const list=[...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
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
const begin=type=>send(h,{k:'start',type});
const finish=()=>send(h,{k:'menu'});
begin('spy');
assert.equal(z('view.phase'),'setup');
send(h,{k:'cfg7',words:'сталь,кино,город'});
send(b,{k:'cfg7',minutes:10});
assert.equal(h('G.cfg.minutes'),3);
send(h,{k:'deal7'});assert.equal(b("view.phase"),'setup');
for(const client of [h,b,z])send(client,{k:'ready7'});
send(h,{k:'deal7'});
for(const c of [h,b,z]){assert.equal(c('view.place'),'');assert.equal(c('view.isSpy'),false);send(c,{k:'open7'})}
const clients=[h,b,z],spy=h('G.spy');
assert.equal(clients[spy]('view.place'),'');
assert.equal(clients[spy]('view.isSpy'),true);
assert.equal(h('view.phase'),'talk');
const town=clients.filter((_,i)=>i!==spy);
assert(town.every(c=>c('view.place')===h('G.place')));
send(town[0],{k:'vote',s:spy});assert.equal(h('view.voted'),0);
send(h,{k:'vote7'});
for(let i=0;i<3;i++)send(clients[i],{k:'vote',s:i===spy?(i+1)%3:spy});
assert.equal(z("view.win"),'town');finish();
begin('croc');
send(h,{k:'begin7'});
const line=[1,1,22,45,'#123456',5,4,2];
send(h,{k:'lines',paper:h('G.paper'),ls:[line]});
assert.equal(z('view.lines[0][4]'),'#123456');
send(h,{k:'undo'});assert(!b('view.lines.length'));
send(h,{k:'redo7'});assert.equal(z('view.lines.length'),1);
send(h,{k:'newword'});send(h,{k:'redo7'});assert(!b('view.lines.length'));
send(b,{k:'guess',w:h('G.word')});
send(b,{k:'lines',paper:b('view.paper'),ls:[line]});
assert.equal(z('view.lines.length'),1);assert.equal(h('G.lines.length'),1);
finish();
begin('hang');
for(const w of ['СТАЛЬ','ЧИГУР','ПЕНТХАУС'])assert.equal(h("check6('"+w+"',G.o)"),'');
send(h,{k:'free7'});send(h,{k:'word',w:'TEST'});
assert.equal(b('view.mask'),'____');send(b,{k:'letter',l:'T'});assert.equal(b('view.mask'),'T__T');
finish();
begin('memory');send(h,{k:'deck7',deck:'Космос'});send(h,{k:'memorySize',size:10});send(h,{k:'begin7'});
assert.equal(h('new Set(G.cards).size'),50);assert.equal(b('view.cards.filter(Boolean).length'),0);
send(h,{k:'flip',i:0});send(h,{k:'flip',i:h('G.cards.lastIndexOf(G.cards[0])')});assert.equal(b('view.owners[0]'),0);
finish();begin('precision');send(h,{k:'blind7'});send(h,{k:'begin7'});send(h,{k:'stop',ms:h('G.target')});
assert.equal(b('view.results[0]'),null);send(b,{k:'stop',ms:0});assert.equal(h('view.win'),0);
finish();begin('alias');send(h,{k:'go',seconds:60});send(h,{k:'skip'});assert.equal(b('view.summary.length'),0);
h("G.until=1;sync()");flush();assert.equal(b('view.summary.length'),1);
console.log('7.0 · role gating, votes, live ink, undo, RU/Latin words, 100 cards, hidden results and Alias summary OK')
