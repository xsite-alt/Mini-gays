const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8');
const ctx=vm.createContext({console,URLSearchParams,URL,crypto:require('node:crypto').webcrypto,
 location:{protocol:'file:',search:'',pathname:'/index.html',href:'file:///index.html'},
 setTimeout:()=>1,setInterval:()=>1,clearTimeout(){},clearInterval(){},queueMicrotask(){},confirm:()=>true});
const run=s=>vm.runInContext(s,ctx);
run(read('tests/dom-stub.js'));
run("const saved=new Map();localStorage.setItem=(k,v)=>saved.set(k,String(v));localStorage.getItem=k=>saved.get(k)??null");
for(const [,file] of read('index.html').matchAll(/<script src="([^"]+)"/g))run((file.endsWith('main.js')?'dev=true;':'')+read(file));
run("autoBot=false;players[1]='Bot';bots.add(1);sync();function pick552(i,x){const s=testing552(view)[0].children[i].children[1];s.value=x;s.onchange()}");
for(const t of ['ttt','four'])for(const [key,win] of [['win',0],['loss',1],['draw','draw']]){
 run("G=null;startGame('"+t+"',0);sync()");
 if(t==='four')assert.equal(run("G.o.level"),0);
 run("pick552(0,'0');settings55(view);d55.popup.children[1].children[1].click();d55.popup=null");
 assert.equal(run("G.o.level"),0);
 run("pick552(1,'"+key+"')");
 assert.equal(run("view.win"),win);
 assert.equal(run("journal.length+history.length+(scores[0]||0)+(scores[1]||0)"),0);
}
console.log('Local file · saved difficulty, both previews, simulated outcomes without scoring OK');
for(const lang of [0,1])for(const mode of ['classic','phrase']){
 const bad=run("(()=>{const o=rules6('hang',{lang:"+lang+",mode:'"+mode+"'});return bank6(o).filter(w=>check6(w,o))})()");
 assert.equal(bad.length,0);
}
run("G=null;startGame('hang',0);sync();settings6(view);d55.popup=null;send({k:'word',w:'ЪЪЪ'})");
assert.equal(run("G.word"),'');
run("send({k:'word',w:'ШАХМАТЫ'})");
assert.equal(run("viewFor(1).mask"),'_______');
assert.equal(run("viewFor(7).mask"),'_______');
run("act(1,{k:'letter',l:'а'});sync()");
assert.equal(run("viewFor(1).mask"),'_А__А__');
run("act(1,{k:'solve',w:'шахматы'});sync()");
assert.equal(run("view.win"),1);
assert.equal(run("rate6(30,1000,true)"),0);
assert.equal(run("rate6(30,1200,true)"),-1);
run("for(let t=2000;t<=5000;t+=1000)rate6(30,t,true)");
assert.equal(run("rate6(30,5000)"),15);
run("for(let t=20000;t<=24000;t+=1000)rate6(30,t,true)");
assert.equal(run("rate6(30,24000)"),60);
run("G=null;startGame('sea',0);sync();settings6(view);d55.popup=null;send({k:'shuffle'});send({k:'ready'});botStep()");
assert.equal(run("G.ready.every(Boolean)"),true);
assert.equal(run("viewFor(1).enemy.length+viewFor(7).ships.length+viewFor(7).enemy.length"),0);
assert.equal(run("hunt6({...view,o:{...view.o,level:0},shots:[0,1],hits:[0,1]}).i"),2);
for(const mode of ['classic','mini','salvo','big','arsenal','chaos','custom']){
 run("G=null;startGame('sea',0);sync();send({k:'settings6',rules:{mode:'"+mode+"',level:1}});send({k:'shuffle'});send({k:'ready'});botStep();for(let j=0;j<500&&G.win===null;j++){const s=G.pl[G.turn];act(s,hunt6(viewFor(s)))}sync()");
 assert.notEqual(run('G.win'),null,mode);
}
console.log('6.0 · masks, repeat limits, pursuit, private fleets and 7 naval modes OK');
assert.equal(run("check6(clean6('м’яч'),rules6('hang',{lang:1}))"),'');
assert.equal(run("check6('ЪЪЪ',rules6('hang',{strict:false}))"),'');
for(const mode of ['classic','race','blitz','phrase','run','hard','custom']){
 run("G=null;startGame('hang',0);sync();send({k:'settings6',rules:{lang:1,mode:'"+mode+"'}});send({k:'random6'});for(let j=0;j<5&&G.win===null;j++){act(G.pl[G.turn],{k:'solve',w:G.word});sync()}");
 assert.notEqual(run("G.win"),null,mode);
}
run("G=null;startGame('hang',0);sync();send({k:'swap6'});botStep()");
assert.equal(run("view.turn===0&&view.has&&!view.mask.includes(G.word)"),true);
for(const power of ['guard','plane','radar','bomb','fish','triple','nuke']){
 run("G=null;startGame('sea',0);sync();send({k:'settings6',rules:{mode:'arsenal'}});send({k:'shuffle'});send({k:'ready'});botStep();G.energy[0]=10;send({k:'move',i:22,cells:[0,1,2],power:'"+power+"'})");
 assert.equal(run('G.shot.power'),power);
 assert.equal(run('G.turn'),1);
 if(power==='guard')assert.equal(run('viewFor(1).shot.i'),-1);
}
console.log('Both dictionaries, 7 word modes and all powers OK',run("dictionary6.map(d=>d.size)"));
