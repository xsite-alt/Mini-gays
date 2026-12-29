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
 h(`let grant=true;socialClient={rpc:async()=>({data:grant})};
 document.querySelectorAll=()=>[];
 function fakeDoc(){return {documentElement:new Element(),head:new Element(),body:new Element(),querySelector:()=>null}}
 let win;window.open=()=>win={document:fakeDoc(),closed:false,close(){this.closed=true},addEventListener(){}};
 function texts(n){return typeof n==='string'?n:n?[n.textContent,...(n.children||[]).map(texts)].join(' '):''}`)
 send(h,{k:'stage9',type:'chain',rules:{countdown:false}})
 cmd(b,'preset14',{rules:{goal:50}})
 assert.equal(h('G.setup9.config.goal'),5)
 cmd(b,'ready9');cmd(h,'preset14',{rules:{goal:10,limit:55,lang:1,countdown:false}})
 assert(h("!G.setup9.ok.length&&G.setup9.config.goal===10&&G.setup9.config.limit===0"))
 send(h,{k:'menu'})
 stage('croc',{})
 await h('openDesk14()')
 h("G.word='Проверкаэкрана';sync()");flush()
 assert(h("attached14()&&live132()&&texts(win.document.body).includes(G.word)&&!texts(app).includes(G.word)"))
 assert(z("view.word===''&&Object.keys(view.players).length===3"))
 h("stopDesk14()")
 assert(h("win.closed&&!live132()&&!texts(app).includes(G.word)"))
 send(h,{k:'menu'})
 stage('alias',{})
 send(h,{k:'go',seconds:30})
 await h('openDesk14()')
 assert(h("G.word&&texts(win.document.body).includes(G.word)&&!texts(app).includes(G.word)"))
 send(h,{k:'menu'})
 for(const t of h('Object.keys(NAMES)')){
  stage(t,{})
  assert(h("attached14()&&!app.children.some(n=>n.className==='lab65')"))
  send(h,{k:'menu'})
 }
 h('online=false;render()')
 assert(h("!desk14&&win.closed&&!live132()"))
 await h("online=true;grant=false;openDesk14()")
 assert(h("!desk14&&win.closed&&!live132()"))
 await h("grant=true;const pending14=openDesk14();discard14();pending14")
 assert(h("!live132()"))
 console.log('Companion, session cleanup, private prompts and presets OK')
})().catch(e=>{console.error(e);process.exitCode=1})
