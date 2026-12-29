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
function start(type,rules){
 send(h,{k:'stage9',type,rules:{...rules,countdown:false}})
 cmd(b,'ready9');cmd(h,'launch9')
}
function submit(c,k,rest={}){
 send(c,{k,id:c('view.roundId'),rev134:c('view.rev134'),...rest})
}
start('identity',{manual:true,lang:1,voice:true})
assert(h('view.setting&&view.lang===1'))
submit(h,'pick134',{name:'Велосипед',aliases:['велик']})
assert(!b('JSON.stringify(view).includes("Велосипед")||JSON.stringify(view).includes("велик")'))
assert(b("view.peerReady&&view.setting"))
submit(h,'edit134');assert(!b('view.peerReady'))
submit(h,'pick134',{name:'Велосипед',aliases:['велик']})
submit(b,'pick134',{name:'Ёжик',aliases:['ёж']})
assert(!h("view.setting||view.own||JSON.stringify(view).includes('Ёжик')"))
assert(!z("JSON.stringify(view).includes('Ёжик')||JSON.stringify(view).includes('Велосипед')"))
submit(h,'pick134',{name:'Замена'});assert.equal(h('view.other'),'Велосипед')
submit(h,'ask',{text:'Я живой?'})
submit(h,'answer',{text:'Да'});assert.equal(h('view.questions[0].answer'),null)
submit(b,'answer',{text:'Скорее да'});assert.equal(h('view.turn'),1)
submit(b,'guess',{w:'самокат'});assert.equal(h('view.turn'),0)
submit(h,'guess',{w:'ЕЖ!'});assert.equal(b('view.win'),0)
assert.equal(h('view.own'),'Ёжик')
send(h,{k:'again'});assert(b('view.setting&&view.voice&&view.turn===1&&!view.other'))
submit(h,'pick134',{name:'лампа'});submit(b,'pick134',{name:'чайник'})
submit(b,'voice134');assert.equal(h('view.win'),null)
submit(h,'voice134');assert.equal(h('view.win'),1)
send(h,{k:'menu'})
start('identity',{topic:'Предметы',lang:1})
assert(h("!view.setting&&G.characters[0]!==G.characters[1]&&G.characters.every(w=>pool134('Предметы',1).includes(w))"))
submit(h,'guess',{w:'лампочкаа'});submit(b,'accept134');assert.equal(b('view.win'),0)
send(h,{k:'menu'})
send(z,{k:'watch'})
for(const t of ['chain','hang']){
 send(h,{k:'stage9',type:t,rules:{countdown:false}})
 cmd(h,'rule9',{key:'lang',value:1});assert.equal(b('view.setup9.config.lang'),1)
 cmd(b,'ready9');cmd(h,'launch9');assert.equal(b(t==='chain'?'view.cfg.lang':'view.o.lang'),1)
 send(h,{k:'menu'})
}
console.log('13.4 · language, secrets, rematch, voice, aliases, random OK')
