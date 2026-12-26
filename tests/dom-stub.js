class Element{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={setProperty(){}};this.classList={toggle(){},contains(){return true},add(){},remove(){}}}
 get firstChild(){return this.children[0]}
 append(...kids){if(kids.includes(null))throw Error('null in '+this.className);this.children.push(...kids)}
 replaceChildren(...kids){this.children=kids}
 setAttribute(k,v){this[k]=v}
 addEventListener(){}
 getContext(){return new Proxy({},{get:()=>()=>{}})}
 click(){this.onclick({currentTarget:this})}
 focus(){}showModal(){}close(){}
}
const app=new Element(),document={body:new Element(),createElement:t=>new Element(t),createElementNS:(x,t)=>new Element(t),getElementById:()=>app,documentElement:new Element(),querySelector:()=>null},matchMedia=q=>({matches:q.includes('dark')}),window=globalThis,addEventListener=()=>{},localStorage={getItem(){},setItem(){}},sessionStorage=localStorage;
window.addEventListener=addEventListener;
document.head=new Element();
const innerWidth=1280,innerHeight=800,devicePixelRatio=1,requestAnimationFrame=()=>1,cancelAnimationFrame=()=>{},scrollTo=()=>{};window.scrollTo=scrollTo;Element.prototype.remove=function(){}
document.addEventListener=addEventListener
const db=new Map();localStorage.getItem=k=>db.get(k)||null;localStorage.setItem=(k,v)=>db.set(k,v);
