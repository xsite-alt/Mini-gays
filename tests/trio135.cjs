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
for(const c of [h,b,z]){
 for(const key of ['ru','uk'])c(read('assets/lex/'+key+'133.js'));
 assert(c("lex133.every(d=>!!d.data)"))
}
function launch(rules={}){
 send(h,{k:'stage9',type:'chain',rules:{countdown:false,...rules}})
 cmd(b,'ready9');cmd(h,'launch9')
 assert(z('view.setup9.ids.length===3'))
 cmd(z,'ready9');cmd(h,'launch9')
 assert(z('view.p===2&&view.points.length===3'))
}
const move=(c,w)=>send(c,{k:w?'word133':'give133',id:c('view.roundId'),seq:c('view.words.length'),w})
launch({first:3,goal:5})
move(b,'привет')
assert.equal(h('G.words.length'),0)
for(const [i,w] of 'привет торт тартар рот тень нос сталь луна арбуз зуб банан нож жук'.split(' ').entries()){
 move([z,h,b][i%3],w)
 assert.equal(h('G.words.length'),i+1,w)
}
assert(z("view.win===2&&view.points.join()==='4,4,5'"))
assert(h('scores[2]===1'))
send(z,{k:'again'})
assert(b('view.turn===0&&view.points.join()==="0,0,0"'))
move(h,'привет');move(b);move(z,'торт');move(h,'тартар')
assert(z("view.turn===2&&view.authors.join()==='Fox,Cat,Fox'"))
move(z);assert.equal(b('view.win'),0)
send(h,{k:'menu'});launch({lang:1,limit:15})
move(h,'місто')
h('G.deadline133=Date.now()-1;sync()');flush()
assert(z("view.turn===2&&view.win===null&&view.letter==='О'&&view.left133>0"))
move(b,'озеро');move(z,'озеро');assert(h("G.turn===0&&G.words.length===2"))
send(h,{k:'menu'})
send(h,{k:'party5',op:'spin',pool:['chain']});send(h,{k:'party5',op:'play'})
assert(h('G.pl.length===3&&G.points.length===3'))
send(h,{k:'menu'});launch()
move(h,'привет');h('leave(1)');flush()
assert(z('view.turn===1&&view.p===1&&view.letter==="Т"'))
move(z,'торт');assert.equal(h('G.turn'),0)
console.log('Trio OK')
