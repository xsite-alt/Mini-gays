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
h('while(add15()){};sync()');flush();
assert.equal(b('view.botIds9.length'),5);
stage('chain',{category:'Города',mix:true,first:0});
assert.equal(b('view.pl.length'),8);
for(const [client,w] of [[h,'Київ'],[b,'Воронеж'],[z,'Житомир']]){
 send(client,{k:'word133',id:client('view.roundId'),seq:client('view.words.length'),w})
}
assert.equal(h('G.words.length'),3);
h('botTick15()');flush();assert.equal(b('view.words.length'),4);
send(h,{k:'menu'});h('for(const s of [...bots])remove15(s);sync()');flush();
stage('rps',{five:true,lock16:true});
send(h,{k:'choose',i:3});send(b,{k:'choose',i:0});assert.equal(h('G.last.w'),0);
send(h,{k:'choose',i:3});assert.equal(h('G.choices[0]'),null);
send(h,{k:'menu'});send(h,{k:'stage9',type:'hang',rules:{mode:'coop',countdown:false}});
cmd(h,'custom9',{words:'зебракот\n123'});assert.equal(b('view.setup9.customCount'),1);
assert(!b('JSON.stringify(view).includes("ЗЕБРАКОТ")'));
cmd(b,'ready9');cmd(h,'launch9');assert.equal(h('G.word'),'ЗЕБРАКОТ');assert(!b('JSON.stringify(view).includes("ЗЕБРАКОТ")'));
send(h,{k:'menu'});stage('sea',{mode:'custom',fleet:3,n:10});
for(const client of [h,b]){send(client,{k:'shuffle'});send(client,{k:'ready'})}
assert(h('G.ready.every(Boolean)'));assert.equal(h('G.fleet[1][0].length'),9);
h('for(const i of G.fleet[1][0])battle6(G,0,{k:"move",i});sync()');flush();
assert.equal(b('view.timeline16.length'),9);assert.equal(b('view.hits16[0]'),9);
send(h,{k:'menu'});
for(let i=1;i<=8;i++)h("pref('skin15','"+i+"');render();gallery15(()=>{})");
console.log('16 OK')
stage('sea',{mode:'custom',powers:true,extras16:true});
for(const client of [h,b]){send(client,{k:'shuffle'});send(client,{k:'ready'})}
h('G.energy=[10,10]');
send(h,{k:'emp16'});assert.equal(b('view.jam16'),true);
send(b,{k:'move',power:'bomb',i:50});assert.equal(h('G.turns'),1);
const cell=h('G.fleet[0][0][0]');
send(b,{k:'move',i:cell});assert.equal(b('view.jam16'),false);
send(b,{k:'move',i:h('Array.from({length:100},(_,i)=>i).find(i=>!G.fleet[0].flat().includes(i))')});
send(h,{k:'fix16'});assert(!b('view.shots.includes('+cell+')'));
send(h,{k:'menu'});stage('spy',{mission16:true});
send(h,{k:'open7'});assert(h('view.task16'));assert(!b('view.task16'));
