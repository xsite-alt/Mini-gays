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
for(const type of ['ember','orbit']){
 send(h,{k:'stage9',type,rules:{countdown:false,size:5,amount:25}})
 cmd(b,'ready9');cmd(h,'launch9')
 const id=h('G.id'),before=h('JSON.stringify(G)')
 for(const client of [z,b])send(client,{k:'step13',i:1,id})
 send(h,{k:'step13',i:1,id:'stale'})
 send(h,{k:'step13',i:99,id})
 assert.equal(h('JSON.stringify(G)'),before)
 let left=30
 while(h('G.win===null')){
  assert(--left>0)
  send(h('G.turn')?b:h,{k:'step13',i:h('moves13(G)[0]'),id})
  assert.equal(b('view.win'),h('G.win'))
  assert.equal(z('view.win'),h('G.win'))
 }
 send(b,{k:'again'})
 assert.equal(h('G.pile||G.track.length'),25)
 send(h,{k:'menu'})
}
send(h,{k:'stage9',type:'identity',rules:{countdown:false,voice:true}})
cmd(b,'ready9');cmd(h,'launch9')
assert(b('view.voice&&!view.own'))
send(h,{k:'ask',text:'Вопрос в Discord'});send(b,{k:'answer',text:'Да'})
assert.equal(b('view.questions[0].answer'),'Да')
send(h,{k:'menu'})
h("Object.assign(players,{3:'A',4:'B',5:'C'});sync()");flush()
send(h,{k:'stage9',type:'alias',rules:{countdown:false,team:true,trio:true,source:'enemy',letter:'П',cats:['На кухне']}})
h("G.setup9.ok=[1,2,3,4,5];sync()");flush();cmd(h,'launch9')
assert(h('G.trio&&team7(0)===team7(3)&&team7(2)===team7(5)'))
send(h,{k:'go'})
assert(b("view.options13.length===3&&view.options13.every(w=>w.toUpperCase().startsWith('П'))"))
assert(!z('view.options13.length'))
const pick={k:'pick13',i:0,token:b('view.token13')},word=b('view.options13[0]')
send(z,pick);assert.equal(h('view.word'),'')
send(b,pick);assert.equal(h('view.word'),word);assert.equal(b('view.word'),'')
send(h,{k:'got',s:1});assert.equal(h('view.word'),word)
send(h,{k:'got',s:3});assert.equal(h('view.word'),'')
assert.equal(h('G.delta[3]'),1)
send(h,{k:'menu'})
;(async()=>{
 await h("socialClient={rpc:async()=>({data:false})};panel13()")
 assert(!h("document.body.children.some(x=>x.className==='panel13')"))
 await h("socialClient={rpc:async()=>({data:true})};panel13()")
 assert(h("document.body.children.some(x=>x.className==='panel13')"))
 h("pref('block13','on');show13('kraken')");assert(!h('active13'))
 h("pref('block13','off');show13('kraken')");assert(h('!!active13'));h('stop13()')
 await h("socialClient={rpc:async()=>({data:null})};receive13('11111111-1111-1111-1111-111111111111')")
 assert(!h('active13'))
 console.log('13.0 · duel simulation, voice, three pairs, host filtering, owner panel and opt-out OK')
})().catch(e=>{console.error(e);process.exitCode=1})
