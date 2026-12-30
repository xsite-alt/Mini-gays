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
for(const type of ['blackjack','domino','boxes','sudoku']){
 stage(type,{house:true,size:3,blanks:24});
 assert.equal(z('view.actions.length'),0);
 assert(!b('view.deck||view.key20'));
 if(type==='blackjack')assert(b('view.hands[0].every(c=>c===-1)'));
 if(type==='domino')assert.equal(z('view.hand.length'),0);
 let n=0;
 while(h('G.win===null')){
  assert(++n<100);const a=h('bot19(G)');assert(a.index>=0);
  send(h('G.turn')?b:h,a);assert.equal(b('view.seq19'),n)
 }
 if(type==='boxes'){assert.equal(n,24);assert.equal(h('G.points[0]+G.points[1]'),9)}
 if(type==='sudoku'){assert.equal(n,24);assert(h('G.cells.every((x,i)=>x===G.key20[i])'))}
 assert.equal(z('view.win'),h('G.win'));
 send(h,{k:'again',id:h('G.id')});assert.equal(b('view.seq19'),0);
 send(h,{k:'menu'});console.log(type,n)
}
for(const type of ['ember','orbit']){
 stage(type,{size:6,diag:true,reverse:true,maxTake:4});
 assert(h(type==='ember'?'moves13(G).includes(4)':'moves13(G).includes(7)'));
 while(h('G.win===null'))send(h('G.turn')?b:h,{k:'step13',i:h('smart20(G)'),id:h('G.id')});
 if(type==='ember')assert.equal(h('G.win'),h('G.turn'));
 send(h,{k:'again',id:h('G.id')});assert(h(type==='ember'?'G.rules13.reverse':'G.rules13.diag'));send(h,{k:'menu'})
}
assert(!h("drawLights(2560,1400).includes('NaN')"));
h("function nodes20(x){return [x,...(x?.children||[]).flatMap(nodes20)]};nodes20(app).find(x=>x?.textContent==='Карты').click()");
assert.equal(h("nodes20(app).filter(x=>x?.className==='tile').length"),3);
stage('sudoku',{});
h("nodes20(app).find(x=>x?.className==='sudo20').children[G.cells.indexOf(0)].click();nodes20(app).find(x=>x?.className==='digits20').children[G.key20[G.cells.indexOf(0)]-1].click()");flush();
assert.equal(b('view.points[0]'),1)
assert.equal(h('total20([48,49,28])'),21)
send(h,{k:'menu'});
stage('sudoku',{blanks:51});
h(`
function pick21(){return nodes20(app).find(x=>x?.className==='digits20')}
function notesBtn21(){return nodes20(app).find(x=>x?.textContent?.includes?.('Заметки'))}
const empty21=G.cells.indexOf(0),right21=G.key20[empty21];
nodes20(app).find(x=>x?.className==='sudo20').children[empty21].click();
notesBtn21().click();pick21().children[right21-1].click();
`);
assert.equal(h('G.seq19'),0);
assert(h('notebook21.marks[empty21].includes(right21)'));
assert(!b('view.marks||view.notebook21'));
h('notesBtn21().click();pick21().children[right21-1].click()');flush();
assert.equal(b('view.seq19'),1);
assert(h('Object.keys(NAMES).length===23&&Object.keys(NAMES).every(k=>!NAMES[k].includes("BETA")&&art(k).innerHTML.includes("</svg>")&&!art(k).innerHTML.includes("undefined"))'));
assert(h('[320,768,1920,2560,3440].every(w=>!drawLights(w,Math.min(1400,w)).includes("NaN"))'));
assert(h('gain21({cells:[0,0,0,0],n:2,edges:[1,1,1,1,0,0,1,0,1,0,0,0]},7)===2'));
assert(h('related21(0,10)&&related21(0,72)&&!related21(0,40)'));
