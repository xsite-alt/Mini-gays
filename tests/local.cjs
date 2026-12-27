const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8');
const ctx=vm.createContext({console,URLSearchParams,URL,crypto:require('node:crypto').webcrypto,
 location:{protocol:'file:',search:'',pathname:'/index.html',href:'file:///index.html'},
 setTimeout:()=>1,setInterval:()=>1,clearTimeout(){},clearInterval(){},queueMicrotask(){},confirm:()=>true});
const run=s=>vm.runInContext(s,ctx);
run(read('tests/dom-stub.js'));
run("const saved=new Map();localStorage.setItem=(k,v)=>saved.set(k,String(v));localStorage.getItem=k=>saved.get(k)??null");
for(const [,file] of read('index.html').matchAll(/<script src="([^"]+)"/g))run(read(file));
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
