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
for(const type of ['chess','draughts','corridor','durak']){
 stage(type,{transfer:true,low:false});
 const action={k:'move19',id:h('G.id'),seq:0,index:0};
 assert.equal(z('view.actions.length'),0);
 if(type==='durak'){
  assert.equal(z('view.hand.length'),0);assert.equal(b('view.hand.length'),6);
  assert(!b('view.hands||view.deck'));assert.equal(h('G.deck.length'),24)
 }
 send(z,action);send(b,action);send(h,{...action,index:-1});assert.equal(h('G.seq19'),0);
 send(h,action);send(h,action);assert.equal(b('view.seq19'),1);
 send(b,{k:'resign19',id:action.id,seq:1});assert.equal(z('view.win'),0);
 send(b,{k:'again',id:action.id});assert.notEqual(h('G.id'),action.id);assert.equal(h('G.turn'),1);
 send(h,{k:'menu'})
}
h(`
function verify19(ok,why){if(!ok)throw Error(why)}
function perft19(g,d){
 if(!d)return 1;
 let sum=0;
 for(const m of options19(g)){
  const a={...g,history:{...g.history}};
  squares19.play(a,m);sum+=perft19(a,d-1)
 }
 return sum
}
function sample19(t){const g=newGame(t);g.id='unit';g.pl=[0,1];return g}
function move19(g,i,j,up){
 const index=options19(g).findIndex(m=>m.i===i&&m.j===j&&(!up||up===m.up));
 verify19(index>=0,'bad move '+i+' '+j);
 play19(g,g.turn,{k:'move19',seq:g.seq19,id:g.id,index})
}
{
 const g=sample19('chess');
 verify19(perft19(g,3)===8902,'opening');
 move19(g,53,45);move19(g,12,28);move19(g,54,38);move19(g,3,39);
 verify19(g.win===1&&g.check,'mate')
}
{
 const g=sample19('chess');
 g.board.fill(0);g.board[60]=6;g.board[4]=-6;g.board[63]=4;
 move19(g,60,62);verify19(g.board[61]===4&&!g.board[63],'castle');
 g.board[54]=-1;move19(g,54,61,2);verify19(g.board[61]===-2,'underpromotion')
}
{
 const g=sample19('chess');
 for(const [i,j] of [[52,36],[8,16],[36,28],[11,27],[28,19]])move19(g,i,j);
 verify19(!g.board[27]&&g.board[19]===1,'en passant')
}
{
 const g=sample19('draughts');
 g.board.fill(0);g.board[17]=1;g.board[10]=-1;g.board[12]=-1;
 verify19(options19(g).length===1,'forced capture');move19(g,17,3);
 verify19(g.board[3]===2&&g.turn===0&&g.force===3,'crown');move19(g,3,21);
 verify19(g.win===0,'chain')
}
{
 const g=sample19('corridor');
 for(let i=0;i<15;i++){
  const m=options19(g).find(x=>x.x!=null);routes19.play(g,m);
  verify19([0,1].every(p=>isFinite(routes19.distance(g,p))),'path')
 }
}
{
 const g=sample19('durak');g.transfer=true;g.hands=[[16,21,25],[17,31]];g.cap=2;
 durak19.play(g,{kind:'attack',i:16});
 const pass=options19(g).find(m=>m.kind==='pass');verify19(pass,'pass');
 durak19.play(g,pass);verify19(g.attack===1&&g.turn===0&&g.table.length===2,'transferred')
}
for(const deck of [24,36,52])for(const transfer of [false,true]){
 const g=sample19('durak');init19(g,{deck,transfer});
 for(let i=0;g.win===null&&i<300;i++){
  const m=bot19(g);verify19(m.index>=0,'stuck');play19(g,g.turn,m);
  const cards=g.hands.flat().concat(g.deck,g.table.flat());
  verify19(new Set(cards).size===cards.length&&cards.length+g.discard===deck,'card conservation')
 }
}
`)
console.log('Tables · synchronized games, rematches, private views, chess, capture chains, routes, card conservation OK')
send(h,{k:'menu'});stage('nines',{});
assert.equal(z('view.hand.length'),0);
for(let i=0;i<75&&h('G.win==null');i++){
 const client=h('G.turn')===0?h:b;
 send(client,{k:'move19',id:h('G.id'),seq:i,index:0});
 assert.equal(h('G.seq19'),i+1)
}
assert(h('G.win!=null'));assert.equal(h('G.win'),b('view.win'));
send(h,{k:'menu'});stage('chess',{});
h("function nodes19(x){return [x,...(x?.children||[]).flatMap(nodes19)]};function tap19(k){nodes19(app).find(x=>x?.title===k||x?.textContent===k).click()};tap19('e2');tap19('e4')");flush();
assert.equal(b('view.board[36]'),1);
send(h,{k:'menu'});stage('corridor',{});
h("tap19('Стена ↔');nodes19(app).find(x=>x?.className?.includes('ghost19')).click();tap19('Поставить стенку')");flush();
assert.equal(b('view.walls.length'),1);
send(h,{k:'menu'});
h('spectators[1]=spectators[2]=true;add15();sync()');flush();
for(const type of ['chess','draughts','corridor','durak','nines']){
 send(h,{k:'stage9',type,rules:{countdown:false,first:1,low:false,anyNine:true}});
 cmd(h,'launch9');
 assert.equal(h('G.pl[G.turn]'),7);
 h('botTick15()');flush();
 assert.equal(h('G.seq19'),1,type);assert.equal(z('view.seq19'),1);
 send(h,{k:'menu'})
}
console.log('Online bot opened all five games')
