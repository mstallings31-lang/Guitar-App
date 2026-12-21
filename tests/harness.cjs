const fs=require('node:fs'), vm=require('node:vm'),path=require('node:path');
function load(options={}){
 const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
 const elements=new Map(),store=new Map(options.storage||[]);
 class El{
  constructor(id){this.id=id;this.style={};this.children=[];this.value='';this.textContent='';this.checked=false;this.disabled=false;this.hidden=false;this.selectedOptions=[{textContent:'Exercise'}];}
  replaceChildren(){this.children=[]}
  append(...args){this.children.push(...args)}
  setAttribute(k,v){this[k]=v}
  addEventListener(){}
  remove(){}
 }
 const document={head:new El('head'),getElementById(id){if(!elements.has(id))elements.set(id,new El(id));return elements.get(id)},createElement(){return new El()},createTextNode(t){return t},addEventListener(){}};
 for(const [,id,v] of html.matchAll(/id="([^"]+)"[^>]*?value="([^"]+)"/g))document.getElementById(id).value=v;
 for(const [id,v] of Object.entries({exercise:'0',progression:'0',pattern:'0',bpm:'70',chordBpm:'60',sub:'1',lat:'0',sensitivity:'2.8',learnChord:'G',planChoice:'0'}))document.getElementById(id).value=v;
 const context=vm.createContext({document,window:{addEventListener(){},location:{origin:'https://example.test'},open(){},...options.window},fetch:options.fetch||globalThis.fetch,localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},console,confirm:()=>true,requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout,clearTimeout,setInterval,clearInterval,performance});
 const body=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const keys=Object.keys(context);
 const run=new Function(...keys,body+'\nreturn fn=>eval("("+fn.toString()+")()");')(...keys.map(k=>context[k]));
 return {run,context,elements,store};
}
module.exports={load};
