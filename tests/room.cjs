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
z("send({k:'watch'})");flush();
for(const t of h('Object.keys(NAMES)')){
 if(t==='spy')continue;
 b("send({k:'start',type:'"+t+"'})");flush();
 assert.equal(z('isWatching(view)'),true);
 z("send({k:'menu'})");flush();assert.equal(b('view.type'),t);
 if(t==='sea'){assert.equal(z('view.mine.length'),0);assert.equal(z('view.publicBoards.flat().join("")'),'')}
 if(t==='ttt'){
  for(const [i,client] of [[0,h],[3,b],[1,h],[4,b],[2,h]]){client("send({k:'move',i:"+i+"})");flush()}
  h('sync()');flush();assert.equal(h('journal.length'),1);assert.equal(b('journal[0].result'),'loss');assert.equal(z('journal.length'),0);
 }
 h("send({k:'menu'})");flush();
}
z("send({k:'watch'})");flush();h("send({k:'start',type:'spy'})");flush();
assert.equal(z('view.type'),'spy');h("send({k:'menu'})");flush();
h("present=new Set(Object.keys(cids)); askTransfer(1)");flush();
b("offer.children[2].children[0].click()");flush();
assert.equal(h('owner'),false);assert.equal(b('owner'),true);assert.equal(b('me'),0);assert.equal(h('me'),1);
assert.equal(z('view.players[0]'),'Owl');assert.equal(z('view.scores[1]'),1);
z("send({k:'start',type:'four'})");flush();assert.equal(h('view.type'),'four');
console.log('3 peers · 11 games · spectators · journal · handover OK')
assert.equal(h('isWatching(view)'),true);
h("send({k:'move',i:3})");flush();
assert.equal(z('view.b.every(x=>x===null)'),true);
b("send({k:'menu'})");flush();
h("send({k:'profile45',code:'ABCD01234567',rim:1})");flush();
assert.equal(z("view.profiles[1].rim"),1);
assert.equal(z("view.profiles[1].code"),'ABCD01234567');
b("send({k:'start',type:'sea'})");flush();
assert.equal(h("recent.some(p=>p.name==='Owl')"),true);
assert.equal(b("recent.some(p=>p.code==='ABCD01234567')"),true);
assert.equal(b('milestones[1][2]()'),true);
assert.equal(b('milestones[2][2]()'),false);
assert.equal(h('milestones[2][2]()'),true);
assert.equal(h("profileURL('ABCD01234567')"),'https://example.org/Mini-gays/?profile=ABCD01234567');
console.log('Metadata, recent players and milestones OK');
