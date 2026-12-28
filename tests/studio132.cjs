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
console.log(h('[Object.keys(THEMES).length,new Set(Object.values(THEMES).flat()).size,THEMES.Абсурд.length]'))
assert(h('THEMES.Абсурд.length>10000'));
stage('croc',{skill:3,cats:['Абсурд']});
assert(h('G.word.includes(" ")'));assert(!b('view.word'))
const paper=h('view.paper');
send(h,{k:'lines',paper,ls:[[12,20,25,20,'#112233',5,0,22],[25,20,52,20,'#112233',5,0,22]]})
send(b,{k:'erase132',paper,x:18,y:20});assert.equal(h('visible132(G.lines).length'),2)
send(h,{k:'erase132',paper,x:18,y:20});assert.equal(z('visible132(view.lines).length'),0)
send(h,{k:'undo'});assert.equal(b('visible132(view.lines).length'),2)
send(h,{k:'redo7'});assert.equal(b('visible132(view.lines).length'),0)
send(z,{k:'guess',w:'фантазия'});assert.equal(h('view.feed[0].name'),'Cat')
send(b,{k:'guess',w:h('G.word')});assert(z('view.feed[1].ok'));assert.equal(b('view.lead'),1)
send(h,{k:'menu'})
stage('precision',{goal:3,pace:4,digits:2,range:-1,custom:1278});
assert.equal(h('G.target'),1280)
for(let i=0;i<3;i++){
 const key=h('G.roundKey');
 send(h,{k:'stop',key,ms:1279});assert.equal(b('view.results[0]'),null)
 send(b,{k:'stop',key,ms:1400});assert.equal(b('view.points[0]'),i+1)
 if(i<2){send(h,{k:'stop',key,ms:10});assert(!h('view.done[0]'))}
}
assert.equal(h('G.win'),0)
send(b,{k:'again'});assert(h('G.clock132.goal===3&&G.target===1280&&!G.points[0]'))
for(const tab of ['Игроки','Матч','Лаборатория','Диагностика','BETA'])h("sections132('"+tab+"',node(''))")
console.log('13.2 · studio and precision series OK')
;(async()=>{
 send(h,{k:'menu'})
 h(`function flatten132(n){return [n,...(n?.children||[]).flatMap(flatten132)]}
 function press132(text){
  const root=app.children.find(x=>x?.className==='lab65')
  const button=flatten132(root).find(x=>x?.tag==='button'&&x.textContent===text)
  if(!button)throw Error(text)
  return button.onclick()
 }
 let grant=false;socialClient={rpc:async()=>({data:grant})}`)
 await h('toggleLive132()');assert(!h('live132()'))
 stage('sea',{mode:'arsenal'})
 const id=h('G.id')
 await h('grant=true;toggleLive132()')
 assert(h("live132()&&roomId==='ABC234'&&!dev&&!bots.size&&!G.training9"))
 assert.equal(id,h('G.id'))
 await h("press132('Сразу в бой')");flush()
 assert(b("view.ready.every(Boolean)&&view.training9&&!live132()"))
 await h("press132('∞ Энергия')");flush()
 assert(h('view.unlimited'));assert(!b('view.unlimited'))
 await h("press132('Сменить ход')");flush()
 assert.equal(h('G.turn'),b('view.turn'))
 const prev=h('G.turn')
 await h("grant=false;press132('Сменить ход')");flush()
 assert.equal(prev,h('G.turn'));assert(!h('live132()'))
 assert.equal(id,b('view.roundId'))
 await h('grant=true;toggleLive132()')
 await h("press132('В каталог')");flush()
 assert(!b('view.type'))
 await h("press132('Крокодил')");flush()
 assert(b("view.setup9.config.training&&view.type==='croc'"))
 assert.equal(h('roomId'),b('roomId'))
 console.log('Live session and access checks OK')
})().catch(e=>{console.error(e);process.exitCode=1})
