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
run(`
const probe10=new Proxy({}, {get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop(){}}):(...args)=>{
 if(args.some(x=>typeof x==='number'&&!Number.isFinite(x)))throw Error('Invalid canvas '+k)
}});
for(const n of [7,8,10,12,15]){
 for(const power of Object.keys(powers6)){
  for(const i of [0,n-1,n*n-n,n*n-1,Math.floor(n*n/2)]){
   const shot={power,i,cells:power==='triple'?[i,2,3]:power==='fish'?[i]:area6(n,i,power==='bomb')};
   const original=JSON.stringify(shot);let count=0;
   for(let step=0;step<=50;step++)for(const event of flight10(shot,n,step/50)){
    paint10(probe10,event,n);count++
   }
   if(!count||JSON.stringify(shot)!==original)throw Error(power);
  }
 }
}
for(const power of Object.keys(powers6)){
 launch65('sea','arsenal');fleet65();G.energy[0]=10;G.turn=0;sync();
 send({k:'move',power,i:44,cells:[44,55,66]});
 if(!visit65(app).some(n=>n?.className==='flight10'))throw Error(power+' missing');
 if(power==='guard'&&viewFor(1).shot.i!==-1)throw Error('shield exposed')
}
`);
for(let a=0;a<3;a++)for(let b=0;b<3;b++){
 run(`launch65('rps');sync();act(0,{k:'choose',i:${a}});act(1,{k:'choose',i:${b}});sync();throw10(view,throw8,throw8.id)`);
 const win=a===b?-1:(a-b+3)%3===1?a:b;
 assert.equal(run("visit65(app).find(x=>x?.className==='hands7 hit10').dataset.move"),['smash','cover','cut'][win]||'draw');
 assert.equal(run('frame8(view).points.join()'),'0,0')
}
run("pref('eco6','1');render()");assert(!run('frame8(view).strike10'));
run("pref('eco6','0');pref('waves8','on')");
for(const t of run('Object.keys(NAMES)')){
 run("launch65('"+t+"');sync()");
 if(t==='sea'){assert.equal(run('backdrop10.dataset.key'),'');assert.equal(run('backdrop10.children.length'),0);continue}
 assert.equal(run('backdrop10.dataset.key'),t);
 assert.equal(run('backdrop10.children.length'),2);
}
run("pref('art10','off');render()");assert.equal(run('backdrop10.dataset.key'),'');
for(const s of ['winter','summer','fall','spring','none'])assert.equal(run("pref('season10','"+s+"');season10()"),s)
console.log('10.0 · seven casts × five field sizes, nine gesture pairs, eleven scenes, five seasonal options OK')
