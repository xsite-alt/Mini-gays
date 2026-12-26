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
const run=(fn,code)=>{fn(code);flush()};
const host=code=>run(h,code);
const menu=()=>host("send({k:'menu'})");
const play=()=>host("partySend('play')");
for(const mode of ['vote','cup','series','spin','recap',''])host("mode5='"+mode+"';render()");
run(b,"partySend('cup',{game:'ttt'})");assert.equal(h('evening.event'),null);
host("partySend('vote',{pool:['spy','alias']})");
run(z,"partySend('pick',{game:'alias'})");
run(b,"partySend('pick',{game:'spy'})");
run(z,"partySend('pick',{game:'spy'})");
host("partySend('close')");play();assert.equal(b('view.type'),'spy');menu();
const roll=()=>host("partySend('spin',{pool:['ttt','four'],pair:true})");
roll();const game=b('view.evening.event.game');play();menu();roll();
assert.notEqual(z('view.evening.event.game'),game);play();menu();
host("partySend('series',{length:3,other:2})");
assert.equal(h('new Set(evening.event.games).size'),3);
for(let i=0;i<3;i++){
 play();run(z,"send({k:'menu'})");assert.ok(h('G'));
 host('G.win=0;sync();sync()');menu()
}
assert.equal(h('evening.event.wins[0]'),3);
host("partySend('cancel');partySend('reset')");
host("partySend('cup',{game:'ttt'})");play();
host("G.win='draw';sync()");menu();
assert.equal(h('evening.event.results.length'),0);
for(let i=0;i<2;i++){
 play();host("for(const n of [0,3,1,4,2])act(G.pl[G.turn],{k:'move',i:n});sync();sync()");
 assert.equal(z('view.win'),0);menu()
}
assert.equal(b('view.evening.event.done'),true);
assert.equal(h('evening.log.length'),3);
assert.equal(h('Object.values(scores).reduce((a,b)=>a+b,0)'),2);
host("partySend('cancel');send({k:'start',type:'hang'});send({k:'word',w:'МОРЕ'})");
run(b,"send({k:'solve',w:'ПОЛЕ'})");assert.equal(z('view.errors'),1);
run(b,"send({k:'solve',w:'МОРЕ'})");assert.equal(h('G.win'),1);menu();
host("send({k:'start',type:'croc'});send({k:'lines',ls:[[0,0,1,1],[2,2,3,3],[3,3,4,4]]});send({k:'undo'})");
assert.equal(b('view.lines.length'),1);menu();
host("send({k:'start',type:'rps'});send({k:'goal',goal:5})");
for(let i=0;i<5;i++){host("send({k:'choose',i:1})");run(b,"send({k:'choose',i:0})");assert.equal(z('view.win'),i===4?0:null)}
menu();
for(let count=3;count<=8;count++){
 host("players["+(count-1)+"]='Test';partySend('cup',{game:'precision'})");
 for(let i=0;i<count-1;i++){play();host('G.win=1;sync()');menu()}
 assert.equal(h('evening.event.done'),true);host("partySend('cancel')")
}
console.log('Party 5.0 · voting, wheel, series, brackets 3–8, draws, scoring, undo, solve and RPS OK')
host("partySend('series',{length:3,other:1});partySend('play');G.win=0;sync();partySend('advance')");
assert.equal(z('view.type'),h('evening.event.games[1]'));
assert.equal(b('view.win'),null);
host('leave(1);sync()');assert.equal(z('view.evening.event'),null);
console.log('Next match and disconnect OK')
