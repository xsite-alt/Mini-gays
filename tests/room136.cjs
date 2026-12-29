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
;(async()=>{
 h("socialClient={rpc:async()=>({data:true})}")
 await h("toggleLive132()")
 for(const t of h('Object.keys(NAMES)')){
  stage(t,{})
  assert(h('live132()&&details136(G).length>=2'),t)
  if(t==='alias'||t==='croc'){
   h("G.lead=1;G.word='проверка';G.until=Date.now()+60000;sync()");flush()
   assert.equal(h('details136(G)[1]'),'проверка')
   assert.equal(z('view.word'),'')
   assert.equal(h('view.word'),'')
   assert(!h('G.training9'))
   h('access132.hidden=true;sync()');flush()
   assert(h("peek136(G,access132).children.length===1"))
   h('access132.hidden=false')
  }
  if(t==='identity'){
   h("G.characters=['ночник','фонарь'];sync()");flush()
   assert.equal(h('details136(G)[1]'),'ночник')
   assert(!h('view.own'));assert(!z('view.other'))
  }
  send(h,{k:'menu'})
 }
 b("stopJoin();ready=false;let cb;setTimeout=f=>{cb=f;return 1};hello()")
 for(let i=0;i<6;i++){queue.length=0;b('cb()')}
 assert(b("joinTries===7&&!report136().includes(roomId)&&!report136().includes(SUPABASE_KEY)"))
 flush();assert(b('ready&&joinTries===0'))
 await b("testChannel.start('CHANNEL_ERROR')")
 assert(b("!ready&&!online&&report136().includes('CHANNEL_ERROR')"))
 await b("testChannel.start('SUBSCRIBED')");flush()
 assert(b("online&&ready&&net136.track==='OK'"))
 z("let starts=0;connect=()=>starts++;loadSDK136();const primary=document.head.children.at(-1);primary.onerror();const backup=document.head.children.at(-1);backup.onload();primary.onload()")
 assert(z("backup.src.includes('unpkg.com')&&starts===1"))
 await z("globalThis.AbortController=class{signal={}};globalThis.fetch=async()=>({status:200});probe136()")
 assert(z("net136.http==='200'"))
 console.log('All games, private display, network recovery, backup and HTTPS probe OK')
})().catch(e=>{console.error(e);process.exitCode=1})
