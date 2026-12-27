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
const client=(fn,k,data={})=>{fn("send55(view,"+JSON.stringify(k)+","+JSON.stringify(data)+")");flush()};
const start=type=>{h("send({k:'start',type:'"+type+"'})");flush()};
const move=(fn,i)=>client(fn,'move',{i});
const rules=rules=>client(h,'rules55',{rules});
start('ttt');
h('settings55(view);d55.popup.children[1].children[1].click()');assert.equal(h('d55.popup.children[2].hidden'),true);h('help55(view);d55.popup=null');
client(b,'rules55',{rules:{mode:'big'}});assert.equal(h('G.b.length'),9);
rules({mode:'fade',goal:2});
for(const [i,m] of [0,1,3,4,8,6,5].entries())move(i%2?b:h,m);
assert.equal(z('view.b[0]'),null);
assert.equal(h('G.ply'),7);
client(h,'draw');client(b,'draw');
assert.equal(b('view.win'),'draw');
h('replay55(view,3,false)');assert.equal(h('d55.replay'),3);
client(h,'again');assert.equal(z('view.win'),'draw');
client(b,'again');assert.equal(z('view.turn'),1);
client(b,'resign');assert.equal(h('G.tally[0]'),1);
client(h,'again');client(b,'decline');assert.equal(h('G.rematch.length'),0);
client(h,'menu');start('four');rules({mode:'pop'});
move(h,0);h('brand4().click()');assert.equal(h('$app.dataset.game'),'home');move(b,0);assert.equal(h('G.ply'),2);h('resume552()');assert.equal(h('$app.dataset.game'),'four');move(h,-1);
assert.equal(z('view.b[35]'),1);assert.equal(b('view.b[28]'),null);
client(h,'menu');start('four');rules({mode:'gravity',period:3});
move(h,0);move(b,0);move(h,1);
assert.equal(z('view.up'),true);assert.equal(z('view.b[0]'),1);assert.equal(b('view.b[7]'),0);
client(h,'menu');start('ttt');rules({mode:'inverse'});
for(const [i,m] of [0,3,1,4,2].entries())move(i%2?b:h,m);
assert.equal(b('view.win'),1);client(h,'menu');
start('four');rules({mode:'blitz'});h('G.deadline=Date.now()-10;sync();sync()');flush();assert.equal(b('view.win'),1);
client(h,'menu');
for(const t of ['ttt','four']){
 for(const mode of h('Object.keys(presets55.'+t+')')){
  start(t);rules({mode,w:8,h:7,k:5});
  assert.equal(b('view.o.mode'),mode);
  h('settings55(view);help55(view);menu55(view)');
  const match=h(`(()=>{
   let g=G,steps=[];
   while(g.win===null){
    const m=rnd(legal55(g));steps.push(m);g=advance55(g,m);
    if(!g||steps.length>200)throw Error('Illegal transition')
   }
   const r=steps.reduce((s,m)=>advance55(s,m),G);
   return JSON.stringify(g.b)===JSON.stringify(r.b)&&g.win===r.win
  })()`);
  assert.ok(match);client(h,'menu')
 }
}
assert.equal(h(`(()=>{
 const g=board55('ttt',options55('ttt',{level:3}));
 function rivals(s,p){
  if(s.win!==null)return s.win!==1-p;
  const moves=s.turn===p?[bot55(s)]:legal55(s);
  return moves.every(m=>rivals(advance55(s,m),p))
 }
 return rivals(g,0)&&rivals(g,1)
})()`),true);
console.log('Duels · 15 modes · legal moves, replay, offers, scores, clock, rules and optimal bot OK')
const thread=vm.createContext({self:{postMessage(i){assert.equal(i,2)}}});
vm.runInContext(h("workerSource55()"),thread);
thread.self.onmessage({data:structuredClone(h("({...board55('ttt'),b:[0,0,null,1,1,null,null,null,null]})"))});
console.log('Worker script · winning move OK')
