'use strict';
const M=globalThis.SFTModules || [];
const el=id=>document.getElementById(id);
const make=(tag, str)=>{const n=document.createElement(tag);if(str!==undefined)n.textContent=str;return n};
const svg=(tag,attr)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attr))n.setAttribute(k,v);return n};
const nav=el('modules'), net=el('net');let active;
for(const m of M){const a=make('a','P'+String(m.id).padStart(2,'0'));a.href='#p'+String(m.id).padStart(2,'0');a.setAttribute('aria-label','Pertemuan '+m.id+': '+m.title);nav.append(a)}
function show(){
 const m=M.find(m=>Number(location.hash.slice(2))===m.id)||M[0];
 if(!m){el('lesson').textContent='Modul belum tersedia';return}
 if(active===m)return;active=m;
 for(const n of nav.children){if(n.textContent==='P'+String(m.id).padStart(2,'0')) n.setAttribute('aria-current','true');else n.removeAttribute('aria-current')}
 el('edition').textContent='Pertemuan '+String(m.id).padStart(2,'0');el('lesson').textContent=m.title;el('intro').textContent=m.intro;
 el('source').textContent='Rujukan resmi: '+m.source[0];el('source').href=m.source[1];
 el('controls').replaceChildren();
 for(const [key,label,opts] of m.controls){const l=make('label',label),sel=make('select');l.htmlFor=sel.id='c-'+key;sel.name=key;for(const [v,d] of opts){const o=make('option',d);o.value=v;sel.append(o)}sel.onchange=render;el('controls').append(l,sel)}
 render();
 if(typeof showGuide==='function' && globalThis.SFTGuides && document.getElementById('pt-body'))showGuide(m);
}
function render(){
 const state=Object.fromEntries([...el('controls').querySelectorAll('select')].map(n=>[n.name,n.value]));
 const d=active.run(state);const n=d.nodes.length;const w=500,h=151, y=h/2;
 const pairs=active.id===10 ? [[50,y],[150,y],[285,35],[285,113],[450,113]] : Array.from({length:n},(_,i)=>[45+i*(w-90)/Math.max(1,n-1),y]);
 net.replaceChildren();net.setAttribute('viewBox','0 0 '+w+' '+h);
 const live=[];
 for(const [a,b,ok] of d.links){if(!pairs[a]||!pairs[b])continue;const [x1,y1]=pairs[a], [x2,y2]=pairs[b];net.append(svg('line',{x1,y1,x2,y2,class:ok?'on':'off','stroke-width':4}));live.push((a+1)+'–'+(b+1)+' '+(ok?'terpenuhi':'belum'))}
 net.setAttribute('aria-label','Diagram: '+live.join(', '));
 el('nodes').replaceChildren();
 for(const [i,label] of d.nodes.entries()){const [cx,cy]=pairs[i];net.append(svg('circle',{cx,cy,r:22,fill:'#20263a'}));const t=svg('text',{x:cx,y:cy+6,'text-anchor':'middle'});t.textContent=String(i+1);net.append(t);const a=make('div');a.className='node';const k=make('span',String(i+1));k.className='num';a.append(k,document.createTextNode(label));el('nodes').append(a)}
 el('metrics').replaceChildren(...d.metrics.map(([k,v])=>{const n=make('div');n.append(make('dt',k),make('dd',v));return n}));
 el('bars').replaceChildren(...d.bars.map(([k,v])=>{const n=make('div');n.className='barline';const m=make('meter');m.min=0;m.max=100;m.value=Math.min(100,Math.max(0,v));m.setAttribute('aria-label',k);n.append(make('span',k),m,make('span',m.value+'%'));return n}));
 el('steps').replaceChildren(...d.steps.map(s=>make('li',s)));el('takeaway').textContent=d.takeaway;
}
el('reset').onclick=()=>{for(const sel of el('controls').querySelectorAll('select'))sel.selectedIndex=0;if(active)render()};
window.addEventListener('hashchange',show);
