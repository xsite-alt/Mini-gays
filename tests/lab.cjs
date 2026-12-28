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
for(const t of run('Object.keys(NAMES)')){
 for(const end of ['Победа','Поражение','Ничья']){
  if(t==='spy'&&end==='Ничья')continue;
  run(`launch65('${t}');sync();click65('${end}')`);
  assert(run('G.win!==null||G.preview65'));
  run("click65('↶ Назад')");
  assert(run("G.win===null&&!G.preview65"))
 }
}
run(`launch65('sea','arsenal');sync();click65('Сразу в бой');click65('∞ Энергия');click65('Мой ход всегда');click65('Радар');
send({k:'move',power:'radar',i:44});`);
assert.equal(run('view.scan.count'),run('G.fleet[1].flat().filter(c=>area6(10,44).includes(c)).length'));
assert.equal(run("viewFor(1).scan"),null);
assert.equal(run("viewFor(6).scan"),null);
assert(run("G.energy[0]===10&&G.turn===0"));
run("click65('Видеть флот')");
assert(run('view.enemy.length===10&&!viewFor(7).enemy.length'));
run("launch65('hang','classic',{arcade:true});sync();word65('ПРИМЕР');sync();click65('Показать слово');click65('Последняя жизнь');click65('Ошибка')");
assert(run("view.lastChance"));
run("send({k:'solve',w:G.word})");assert.equal(run('G.win'),0);
run("launch65('hang','classic',{arcade:true});word65('ПРИМЕР');sync();click65('Ошибка');for(let i=0;i<3;i++)click65('Верная буква')");
assert(run("view.reward&&view.errors===0"));
for(const k of ['spin','vote','series','cup','recap']){
 run(`lab65.page='Игры';render();click65(modes5['${k}'])`);
 if(k==='recap')continue;
 run("click65('Начать партию');click65('Победа')");
 if(['series','cup'].includes(k))run("click65('Следующая пара / раунд')")
}
run('checks65()');assert(run("lab65.checks.every(s=>s.startsWith('✓'))"),run("lab65.checks.join(' ')"));
assert(run("!journal.length&&history.length===1"));
run("online=true");assert(run("!local65()&&!labPanel65()"));
console.log('7.0 · all results, undo, quick play, private scan, arcade, party, local isolation OK')
run("online=false;lab65.open=false");
for(const t of run("DUEL")){
 const steps=run(`(()=>{launch65('${t}');sync();lab65.fast=lab65.auto=true;let n=0;while(G.win===null&&n<650){botStep();n++}return n})()`);
 console.log(t,steps);assert(run("G.win!==null"),t)
}
console.log(run("[0,1].map(lang=>[bank6(rules6('hang',{lang})).length,new Set(Object.values(lex6[lang]).flat()).size])"));
for(const lang of [0,1])assert(run(`Object.keys(shelves6).every(cat=>{const o=rules6('hang',{lang:${lang},cat});return bank6(o).every(w=>!check6(w,o))})`))
for(const t of run('Object.keys(NAMES)')){
 run("lab65.open=true;launch65('"+t+"');sync();click65('Подготовка')");
 assert(run("view.setup9.ids.every(i=>i===me||view.setup9.ok.includes(i))"),t)
 run("visit65(app).find(x=>x?.textContent==='Начать игру').click()")
 assert(run("!G.setup9||!!G.setup9.until"),t)
 run("if(G.setup9){G.setup9.until=Date.now();sync()}")
 assert(run("!G.setup9&&G.win===null"),t)
}
console.log('9.0 · all eleven local bot lobbies OK')
