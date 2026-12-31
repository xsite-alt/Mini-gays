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
for(const w of ['сталь','пентхаус','привет','торт','тартар','рот','подшипник','электромагнитный','обезьяна','ёлка']){
 assert.equal(h("check6(clean6('"+w+"'),rules6('hang'))"),'',w)
}
assert(h("inLex133(1,'ПРИВІТ')&&!inLex133(0,'ЯЯЯЯЯЯЯ')"))
assert(h("next133('ДЕНЬ')==='Н'&&next133('СЫРЫ')==='Р'&&next133('ЧАЙ')==='А'"))
function stage(rules){
 send(h,{k:'stage9',type:'chain',rules:{countdown:false,...rules}})
 cmd(b,'ready9');cmd(h,'launch9')
 assert(h("G.type==='chain'&&!G.setup9"))
}
const word=(client,w,seq=client('view.words.length'))=>send(client,{k:'word133',id:client('view.roundId'),seq,w})
send(z,{k:'watch'})
stage({goal:5})
word(b,'рот');word(z,'рот');word(h,'яяяяяяяя')
assert(!h('G.words.length'))
word(h,'  Привет  ');word(b,'рыба');word(b,'торт',0)
assert.equal(h('G.words.length'),1)
word(b,'торт');word(h,'тартар');word(b,'рот');word(h,'ТОРТ')
assert.equal(z('view.words.length'),4)
for(const [i,w] of ['тень','нос','сталь','луна','арбуз'].entries())word(i%2?b:h,w)
assert.equal(b('view.win'),0)
assert.equal(z('view.words.length'),9)
send(h,{k:'again'});assert(b('!view.words.length&&view.turn===1'))
send(h,{k:'menu'})
stage({lang:1,limit:15})
word(h,'місто');word(b,'озеро');word(h,'осінь');word(b,'ніч')
assert.equal(h('G.letter'),'Ч')
h('G.deadline133=Date.now()-100;sync()');flush()
assert.equal(b('view.win'),1)
send(h,{k:'menu'});stage({strict:false});word(h,'абракадабрище')
assert.equal(b('view.words.length'),1)
send(b,{k:'give133',seq:1,id:b('view.roundId')})
assert.equal(h('view.win'),0)
console.log('Chain · RU/UK, turn, validation, repeat, timer, spectator, win, rematch, free mode OK')

send(h,{k:'menu'});
stage({category:'Города',lang:0});
for(const [client,city] of [[h,'Киев'],[b,'валенсия'],[h,'Ялта'],[b,'Астрахань'],[h,'новгород'],[b,'Днепр'],[h,'Ростов на Дону']]){
 const prev=h('G.words.length');word(client,city);assert.equal(h('G.words.length'),prev+1,city+' '+client('view.error133'));
}
assert.equal(h("G.words.at(-1)"),'РОСТОВ-НА-ДОНУ');
assert(h("check16(G,'Великий Новгород')").includes('уже'));
assert(!h("used25(G,'Нижний Новгород')"));
assert(h("check16(G,'Неттакогогорода')"));
assert(!h("check16({...G,letter:''},'Кривой‑Рог')"));
assert(h("check16({...G,letter:''},'РоСтоВ-на-Дону')").includes('уже'));
assert(!h("check16({...G,letter:'',words:[],cfg:{...G.cfg,lang:1}},'Кам’янець Подільський')"));
assert(!h("check16({...G,letter:'',words:[],cfg:{...G.cfg,lang:1}},'Валенсія')"));
assert(h("check16({...G,letter:'',cfg:{...G.cfg,mix:true}},'Валенсія')").includes('уже'));
assert(!h("choices16({...G,letter:'В'}).includes('ВЕЛИКИЙ НОВГОРОД')"));
assert(h("packs16[0]['Существительные'].size>50000"));
console.log(h("packs16.map((p,l)=>[p['Города'].size,p['Существительные'].size,nouns133[l].length])"));
for(const l of [0,1]){
 const failures=h("(()=>{const g={cfg:{lang:"+l+",category:'Города'},words:[]};return pool16(g).filter(w=>check16(g,w)||answer25(g,w)!==w)})()");
 assert.equal(failures.length,0,failures.slice(0,5).join(', '));
}
