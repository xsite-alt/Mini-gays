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
function start(rules){
 send(h,{k:'stage9',type:'hang',rules:{...rules,countdown:false}})
 cmd(b,'ready9');cmd(h,'launch9')
}
start({mode:'coop',lives:3})
assert(h("view.has&&view.mask.includes('_')&&!view.mask.includes(G.word)"))
assert.equal(h('view.mask'),b('view.mask'))
assert.equal(z('view.mask'),b('view.mask'))
send(b,{k:'letter',l:'А',seq:0})
assert.equal(h('view.used.length'),0)
send(h,{k:'solve',w:'ошибка0',seq:0})
assert.equal(b('view.errors'),1)
send(b,{k:'solve',w:h('G.word'),seq:0})
assert.equal(b('view.best'),1)
assert.equal(b('view.errors'),1)
send(h,{k:'solve',w:'wrong',seq:0})
assert.equal(b('view.errors'),1)
send(h,{k:'clue6',seq:1})
assert(b("view.used.includes('*')"))
send(b,{k:'clue6',seq:1})
assert.equal(b('view.turn'),1)
send(b,{k:'solve',w:'wrong',seq:1})
send(h,{k:'solve',w:'wrong',seq:1})
assert.equal(h('G.win'),'draw')
assert.equal(h('G.solved'),1)
send(b,{k:'again'})
assert.equal(h('view.best'),1)
assert.equal(h('view.errors'),0)
send(h,{k:'menu'})
start({mode:'coop',together:true})
for(const c of [b,b,h])send(c,{k:'solve',w:h('G.word'),seq:h('G.solved')})
assert.equal(b('view.solved'),3)
send(h,{k:'menu'})
start({mode:'classic',strict:false})
send(h,{k:'word',w:'СТАЛЬ'})
h(`function findInput(x){return x?.dataset?.answer?x:(x?.children||[]).map(findInput).find(Boolean)}
 const field=findInput(app);field.value='очень твёрдая';field.oninput({target:field});
 Object.assign(field,{selectionStart:2,selectionEnd:5,selectionDirection:'backward',scrollLeft:7});
 document.activeElement=field;
 Element.prototype.focus=function(){document.activeElement=this};
 Element.prototype.setSelectionRange=function(...args){this.range=args};
 document.querySelector=s=>s==='[data-answer]'?findInput(app):null`)
b("ui6.letter(letter131({key:'c'},view))");flush()
assert(b("view.used.includes('С')"))
assert(h("document.activeElement!==field&&document.activeElement.value===field.value&&document.activeElement.range.join()==='2,5,backward'&&document.activeElement.scrollLeft===7"))
assert.equal(b("letter131({key:'і'},view)"),'І')
assert.equal(h('blast131(10,44).length'),21)
assert.equal(h('blast131(10,0).length'),8)
for(const [dir,end] of [43,34,46,64].entries()){
 h(`const sea${dir}=fresh6('sea',0,{mode:'arsenal'});
 {const g=sea${dir};g.ready=[true,true];g.energy[0]=10;g.fleet[1]=[[43],[34],[46],[64]];
 battle6(g,0,{k:'move',power:'fish',dir:${dir},i:44})}`)
 assert.equal(h('sea'+dir+'.shot.cells.at(-1)'),end)
 assert.equal(h('flight10(sea'+dir+'.shot,10,.5)[0].a'),dir*Math.PI/2)
}
h("const seaN=fresh6('sea',0,{mode:'arsenal'});seaN.ready=[true,true];seaN.energy[0]=9;seaN.fleet[1]=[[46],[0]];battle6(seaN,0,{k:'move',power:'nuke',i:44})")
assert(h('seaN.nuked[0]&&seaN.stats[0]===21&&seaN.shot.hit&&seaN.energy[0]===1'))
console.log('13.1 · shared series, hint cursor, keyboard, torpedo and blast OK')
