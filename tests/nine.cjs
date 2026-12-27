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
h('open9()')
for(const type of h('Object.keys(NAMES)')){
 send(h,{k:'stage9',type,rules:{countdown:false,training:true}})
 assert(b('!!view.setup9&&!view.word&&!view.place&&!view.cards&&!view.fleet'),type)
 cmd(h,'launch9');assert(h('!!G.setup9'))
 cmd(b,'rule9',{key:'training',value:false});assert(h('G.setup9.config.training'))
 if(type==='spy'){cmd(h,'custom9',{words:'Река, Дом'});assert(!b('JSON.stringify(view).includes("Река")'))}
 cmd(b,'ready9');if(z('view.playing'))cmd(z,'ready9')
 cmd(h,'launch9');assert(h('!G.setup9&&G.training9&&!G.prep'),type)
 send(h,{k:'menu'})
}
console.log('9.0 · preparation in 11 games with three clients OK')
send(h,{k:'stage9',type:'ttt'})
cmd(b,'ready9')
cmd(h,'rule9',{key:'mode',value:'wide'})
assert.equal(h('G.setup9.ok.length'),0)
send(b,{k:'ready9',round:h('G.id'),rev:0})
assert.equal(h('G.setup9.ok.length'),0)
cmd(h,'pass9',{to:1});cmd(h,'ready9');cmd(b,'launch9')
assert(h('G.setup9.until>Date.now()'))
send(h,{k:'move',i:1});assert(h('!!G.setup9'))
h('G.setup9.until=Date.now()-1;sync()');flush()
assert(b('!view.setup9&&view.b.length===25'))
send(h,{k:'menu'})
send(h,{k:'stage9',type:'rps',rules:{training:true,countdown:false}})
cmd(b,'ready9');cmd(h,'launch9')
const before=h('JSON.stringify(scores)')
for(let i=0;i<3;i++){send(h,{k:'choose',i:1});send(b,{k:'choose',i:0})}
assert(h('G.win===0'));assert.equal(before,h('JSON.stringify(scores)'))
send(h,{k:'again'});assert(h('G.training9&&G.win===null&&!G.setup9'))
send(h,{k:'menu'})
h(`const modal9=document.body.children.find(x=>x.className==='dialog9');
const walk9=x=>[x,...(x.children||[]).flatMap(walk9)];
const search9=walk9(modal9).find(x=>x.type==='search');
search9.value='звук';search9.oninput()`)
assert.equal(h("walk9(modal9).filter(x=>x.type==='range').length"),6)
h(`const param9=()=>({setTargetAtTime(v){this.value=v}});
audio={currentTime:0,destination:{},createGain:()=>({gain:param9(),connect(v){return v}})};
pref('vol9-master','23');pref('vol9-game','50');pref('voice9','on');bus9('game')`)
assert.equal(h("bus9('master').gain.value"),.23)
assert.equal(h("bus9('game').gain.value"),.225)
assert.equal(h("bus9('notice').gain.value"),.8)
h('sound=false;mix9()');assert.equal(h("bus9('master').gain.value"),0)
console.log('9.0 · transfer, stale actions, countdown, training, search and gain controls OK')
// Drop the initial guest join, then deliver one retry and the host response.
b("stopJoin();ready=false;let retryJoin;setTimeout=fn=>{retryJoin=fn;return 42};hello()");
queue.length=0;
b("retryJoin()");flush();
assert(b("ready&&joinTries===0&&me===1"));
console.log("Room recovery after dropped join OK")
