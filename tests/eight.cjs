const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8');
const ctx=vm.createContext({console,URLSearchParams,URL,crypto:require('node:crypto').webcrypto,
 location:{protocol:'file:',search:'',pathname:'/index.html',href:'file:///index.html'},
 setTimeout:()=>1,setInterval:()=>1,clearTimeout(){},clearInterval(){},queueMicrotask(){},confirm:()=>true});
const run=s=>vm.runInContext(s,ctx);
run(read('tests/dom-stub.js'));
run("const saved=new Map();localStorage.setItem=(k,v)=>saved.set(k,String(v));localStorage.getItem=k=>saved.get(k)??null");
for(const [,file] of read('index.html').matchAll(/<script src="([^"]+)"/g))run((file.endsWith('main.js')?'dev=true;':'')+read(file));
run(`autoBot=false;lab65.open=true;
function visit65(root){return [root,...(root?.children||[]).flatMap(visit65)]}
function click65(s){
 const x=visit65(app.children.find(n=>n.className==='lab65')).find(n=>n?.tag==='button'&&n.textContent===s);
 if(!x)throw Error('No action '+s+' in '+G?.type);
 x.click()
}`);
for (const mode of run("Object.keys(modes6.sea)")){
 run("launch65('sea','"+mode+"');fleet65();sync()");
 assert(run('vessels8(view,0).length===G.o.ships.length'));
 run(`G.shots[0]=G.fleet[1].find(s=>s.length>1).slice(0,1);sync()`);
 assert(run("!vessels8(view,1).flat().some(Boolean)"));
 assert(run("vessels8(viewFor(1),0).flat().filter(Boolean).length===1"));
 assert(run("!vessels8(viewFor(5),1).flat().some(Boolean)"));
 run("G.shots[0]=G.fleet[1].find(s=>s.length>1).slice();sync()");
 assert(run("vessels8(view,1).length===G.o.ships.length-1"));
 assert(run("vessels8(viewFor(1),0).length===G.o.ships.length-1"));
 assert(run("visit65(app).filter(n=>n?.className?.startsWith('dock8')).length===2"))
}
for(const power of ['fish','nuke']){
 run(`launch65('sea','arsenal');fleet65();G.energy[0]=10;G.turn=0;sync();
 send({k:'move',power:'${power}',i:44})`);
 assert(run('playback7.frame?.casting'));
 assert(run("visit65(app).some(n=>n?.className?.includes('flight10'))"));
 assert(run('view.shot.cells.join()===G.shot.cells.join()'))
}
run("launch65('rps');sync();act(0,{k:'choose',i:0});act(1,{k:'choose',i:2});sync()");
assert(run("frame8(view).count8&&frame8(view).points[0]===0&&!frame8(view).last&&view.points[0]===1"));
run("throw8.before=null;render()");
assert(run("frame8(view).last.w===0"));
for(const word of ['сталь','пентхаус','комп','чигур','клатч','дерун','катка','компьютер']){
 assert.equal(run("check6(clean6('"+word+"'),rules6('hang'))"),'',word)
}
assert(run("dictionary6.every(d=>d.size>10000)"));
assert(run("check6('ЩЩЩЩЩ',rules6('hang'))&&!check6('ЩЩЩЩЩ',rules6('hang',{strict:false}))"));
run("launch65('spy');sync();click65('+ Бот в партию')");
assert(run('G.in.length===4&&G.phase==="setup"'));
for(const game of ['alias','croc']){
 run("launch65('"+game+"');sync();click65('Я угадываю')");
 assert(run("G.lead!==0&&!view.word"));
 run("click65('Я ведущий')");
 assert(run("G.lead===0"))
}
run("lab65.open=false;for(const t of Object.keys(NAMES)){launch65(t);sync()}");
assert(run("document.body.children.filter(x=>x.className==='intro8').length===0"));
console.log('8.0 · remaining fleets, public view, casts, delayed score, words, roles and no intros OK')
