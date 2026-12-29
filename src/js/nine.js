'use strict';
const channels9={master:'Общая громкость',ui:'Интерфейс',game:'Игровые действия',powers:'Способности',notice:'Уведомления',sea:'Шум моря'};
const buses9=new Map();
let ocean9,pingAt9=0,ping9,monitor9,watch9,warning9;
const level9=k=>Math.min(100,Math.max(0,Number(pref('vol9-'+k)??(k==='sea'?0:80))||0));
const on9=k=>pref(k)==='on';
function bus9(k,side=0){
 const id=k+side;
 if(!buses9.has(id)){
  const gain=audio.createGain(),out=k==='master'?audio.destination:bus9('master');
  const pan=side&&audio.createStereoPanner?.();
  if(pan)gain.connect(pan).connect(out);else gain.connect(out);
  gain.gain.value=0;buses9.set(id,{gain,k,pan,side});mix9()
 }
 return buses9.get(id).gain
}
function mix9(){
 if(!audio)return;
 for(const {gain,k,pan,side} of buses9.values()){
  let v=level9(k)/100;
  if(k==='master')v*=!sound?0:document.hidden&&pref('duck9')!=='off' ? .18 : 1;
  if(on9('voice9')&&k!=='notice'&&k!=='master')v*=.45;
  gain.gain.setTargetAtTime(v,audio.currentTime,.018);
  if(pan)pan.pan.setTargetAtTime(on9('stereo9')?side*.55:0,audio.currentTime,.03)
 }
}
function sea9(){
 const active=audio&&sound&&level9('sea')&&view?.type==='sea'&&!view.setup9&&view.win===null&&!catalog552&&page==='Игры';
 if(!active){if(ocean9){ocean9.stop();ocean9=null}return}
 if(ocean9||!audio.createBuffer)return;
 const n=audio.sampleRate*6,b=audio.createBuffer(1,n,audio.sampleRate),arr=b.getChannelData(0);
 let x=0;
 for(let i=0;i<n;i++){
  x=.97*x+.03*(Math.random()*2-1);
  arr[i]=x*(.4+.28*Math.sin(2*Math.PI*i/n))*Math.min(1,i/800,(n-i)/800)
 }
 ocean9=audio.createBufferSource();ocean9.buffer=b;ocean9.loop=true;ocean9.connect(bus9('sea'));ocean9.start()
}
function sample9(k){
 if(!sound||!audio)return;
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
 o.type=pref('pack9')==='bright'?'triangle':'sine';
 if(pref('pack9')==='soft')o.detune.value=-420;
 o.frequency.value=({ui:680,notice:940,powers:170,sea:290})[k]||440;
 o.frequency.exponentialRampToValueAtTime(o.frequency.value*.55,t+.17);
 g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.0001,t+.22);
 o.connect(g).connect(bus9(k));o.start();o.stop(t+.23)
}
document.addEventListener('visibilitychange',mix9);
addEventListener('pointerdown',sea9);
function volume9(b){
 const label=()=>b.title=(sound?'Выключить звук':'Включить звук')+' · '+level9('master')+'% · колесо меняет громкость';
 label();b.addEventListener('wheel',e=>{
  e.preventDefault();const n=Math.max(0,Math.min(100,level9('master')-Math.sign(e.deltaY)*5));
  pref('vol9-master',n);mix9();label();notifyUser('Громкость · '+n+'%')
 },{passive:false});return b
}
function update9(){
 style15();mix9();sea9();
 const root=document.documentElement;
 root.classList.toggle('large9',on9('large9'));
 root.classList.toggle('quiet9',pref('eco6')==='1');
 const color=['#aa94ff','#56e4c8','#ffb56f'][+pref('pointer9')]||'#aa94ff';
 root.style.setProperty('--cursor9','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26"><path d="M4 3L22 15L13 16L9 23Z" stroke="white" stroke-width="2" fill="'+color+'"/></svg>')+'")');
 if(!on9('stats9')&&!on9('auto9')){cancelAnimationFrame(watch9);watch9=0;monitor9?.remove();monitor9=null}
 else{
  if(on9('stats9')&&!monitor9){monitor9=node('stats9','FPS …');document.body.append(monitor9)}
  if(!on9('stats9')){monitor9?.remove();monitor9=null}
  if(!watch9){
   let t0=0,n=0,slow=0;
   const frame=t=>{
    watch9=requestAnimationFrame(frame);
    if(document.hidden||!t0||t-t0>2200){t0=t;n=0;slow=0;return}
    n++;
    if(t-t0<1000)return;
    const fps=Math.round(n*1000/(t-t0));t0=t;n=0;
    slow=fps<35?slow+1:0;
    if(slow>=3&&on9('auto9')&&pref('eco6')!=='1'){
     pref('eco6','1');notifyUser('Снижены эффекты из-за низкого FPS');render();return
    }
    if(monitor9){
     const local=dev||!online||owner;
     if(!local&&Date.now()-pingAt9>5000){pingAt9=Date.now();ping9=null;emit('ping9',{to:view?.hostId,from:cid,time:pingAt9})}
     monitor9.textContent=fps+' FPS · '+(local?(dev||!online?'локально':'хост'):ping9==null?'…':ping9+' мс')
    }
   };watch9=requestAnimationFrame(frame)
  }
 }
 clearTimeout(warning9);
 const ms=view?.left||view?.remaining;
 if(view?.win===null&&ms>3000&&!view.setup9&&pref('warn9')!=='off')warning9=setTimeout(()=>sample9('notice'),ms-3000)
}
function beta9(){
 const tag=el('span',{className:'beta9',tabIndex:0,title:'Экспериментальная функция. Можно отключить в любой момент.'},'БЕТА');
 return tag
}
function switch9(title,val,fn,disabled=false,beta=false){
 const b=btn('',fn,'switch9',disabled);b.setAttribute('role','switch');b.setAttribute('aria-checked',String(!!val));b.ariaLabel=title;
 return node('line9',el('span',{},title,beta?beta9():null),b)
}
function open9(){
 const dlg=el('dialog',{className:'dialog9',ariaLabel:'Настройки',onclose:()=>dlg.remove()});
 const nav=node('nav9'),panel=node('options9'),tabs=['Оформление','Звук','Управление','Производительность','О проекте'];
 let tab=0;
 const find=el('input',{type:'search',value:'',placeholder:'Найти настройку',ariaLabel:'Поиск настроек',oninput:draw});
 const links=tabs.map((name,i)=>action(name,['sun','sound','gear','sliders552','help55'][i],()=>{tab=i;find.value='';draw()}));
 nav.append(...links);
 const close=btn('✕',()=>dlg.close());close.ariaLabel='Закрыть';
 dlg.append(node('bar9',el('h2',{},'Настройки'),find,close),node('grid9',nav,panel));
 function refresh(){
  const y=panel.scrollTop;render();draw();panel.scrollTop=y
 }
 function draw(){
  const q=find.value.trim().toLowerCase();panel.replaceChildren();
  links.forEach((b,i)=>b.classList.toggle('current9',!q&&i===tab));
  let total=0;
  function group(i){
   const box=node('group9',el('h3',{},tabs[i]));let n=0;
   function row(name,x){if(q?!((name+' '+tabs[i]).toLowerCase().includes(q)):i!==tab)return;box.append(x);n++}
   const toggle=(name,k,yes=on9(k),beta=false,apply=v=>pref(k,v?'on':'off'))=>row(name,switch9(name,yes,()=>{apply(!yes);refresh()},false,beta));
   const pick=(label,k,opts)=>{
    const select=el('select',{ariaLabel:label,onchange:e=>{pref(k,e.target.value);if(k==='season10'){pref('skin15','0');pref('winter','auto')}refresh()}},...opts.map(([value,title])=>el('option',{value,selected:pref(k)===value},title)));
    row(label,el('label',{className:'line9'},label,select))
   };
   if(i===0){
    toggle('Отключить эффекты от игроков','block13');
    row('Тема светлая тёмная',node('themes9',...['dark','light'].map((key,j)=>{
     const b=btn(j?'Светлая':'Тёмная',()=>{document.documentElement.dataset.theme=key;pref('day15','off');pref('theme',key);refresh()},'preview9 '+key);
     b.setAttribute('aria-pressed',String(isDark()===!j));return b
    })));
    toggle('Светлая тема с 8 до 20 · BETA','day15');
    pick('Цвет кнопок','accent15',[['auto','Игровой'],['mint','Мята'],['rose','Роза'],['blue','Лазурь']]);
    row('Фон каталога',node('sky15',el('h4',{},'Фон каталога · BETA'),gallery15(refresh)));
    toggle('Анимации','motion',motion,false,v=>{motion=v;pref('motion',v?'on':'off')});
    pick('Сезон каталога','season10',[['auto','По календарю'],['winter','Зима'],['spring','Весна'],['summer','Лето'],['fall','Осень'],['none','Без сезона']]);
    toggle('Тематические фоны игр','art10',pref('art10')!=='off');
    toggle('Движение фона','live10',pref('live10')!=='off');
    pick('Яркость иллюстраций','strength10',[['65','Обычная'],['35','Приглушённая'],['100','Яркая']]);
    toggle('Параллакс от курсора','parallax10',on9('parallax10'),true);
    toggle('Эмоции аватаров','emotes10',pref('emotes10')!=='off');

    toggle('Крупный текст','large9',on9('large9'),true)
   }
   if(i===1){
    toggle('Звук','sound',sound,false,v=>{sound=v;pref('sound',v?'on':'off')});
    for(const [k,name] of Object.entries(channels9)){
     const num=el('output',{},level9(k)+'%'),slider=el('input',{type:'range',min:0,max:100,value:level9(k),ariaLabel:name,oninput:e=>{
      pref('vol9-'+k,e.target.value);num.textContent=e.target.value+'%';mix9();sea9()
     },onchange:()=>sample9(k)});
     const test=btn('▶',()=>sample9(k),'test9',!sound);test.title=test.ariaLabel='Проверить · '+name;
     row(name,node('range9',el('span',{},name),slider,num,test))
    }
    pick('Звуки интерфейса','pack9',[['normal','Классика'],['soft','Мягкие'],['bright','Яркие']]);
    toggle('Мягкий режим для Discord','voice9');
    toggle('Стерео в морском бою','stereo9',on9('stereo9'),true);
    toggle('Приглушать фоновую вкладку','duck9',pref('duck9')!=='off');
    toggle('Сигнал за 3 секунды','warn9',pref('warn9')!=='off')
   }
   if(i===2){
    toggle('Игровой курсор','cursor4');
    pick('Цвет курсора','pointer9',[['0','Сирень'],['1','Мята'],['2','Янтарь']]);
    pick('Разворот корабля','rotate9',[['KeyR','R'],['KeyF','F'],['KeyT','T']]);
    pick('Остановить таймер','timer9',[['Space','Пробел'],['KeyS','S'],['KeyT','T']]);
    row('горячие клавиши',el('p',{className:'note9'},'Esc — выход из партии с подтверждением. В «Крокодиле» Ctrl + Z отменяет штрих, Ctrl + Y возвращает.'))
   }
   if(i===3){
    toggle('Минимум эффектов','eco6',pref('eco6')==='1',false,v=>pref('eco6',v?'1':'0'));
    toggle('Снижать эффекты при низком FPS','auto9',on9('auto9'),true);
    toggle('Показывать FPS и пинг','stats9',on9('stats9'),true);
    row('пинг',el('p',{className:'note9'},'Задержка измеряется до ведущего комнаты. Автонастройка включает минимум эффектов после трёх секунд ниже 35 FPS.'))
   }
   if(i===4)row('версия обновления',node('line9','MiniGays 9.0',btn('Что нового',()=>{dlg.close();updates()})));
   if(n){panel.append(box);total+=n}
  }
  tabs.forEach((_,i)=>{if(q||i===tab)group(i)});
  if(!total)panel.append(el('p',{className:'note9'},'Ничего не найдено. Попробуй «звук» или «курсор».'));
  panel.scrollTop=0
 }
 draw();document.body.append(dlg);dlg.showModal()
}
