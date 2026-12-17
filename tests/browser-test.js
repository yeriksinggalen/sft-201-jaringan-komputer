(async()=>{try{
const good=(b,m)=>{if(!b)throw Error(m)};
const q=(x)=>document.querySelector(x), all=x=>[...document.querySelectorAll(x)];
const snapshot=()=>['#metrics','#steps','#takeaway'].map(e=>q(e).textContent).join('|');
const set=(x,i)=>{x.selectedIndex=i;x.dispatchEvent(new Event('change'))};
good(all('nav a').length===7,'7 modules');let changing=0, states=0;
for(const m of SFTModules){
location.hash='#p'+String(m.id).padStart(2,'0');window.dispatchEvent(new HashChangeEvent('hashchange'));
good(q('#lesson').textContent===m.title,'navigation '+m.id);good(all('#net line').length>=2,'diagram');
good(new URL(q('#source').href).protocol==='https:','source protocol');
const sel=all('#controls select');good(sel.length>=2,'controls');const start=snapshot();let count=0;
for(const s of sel){for(let k=1;k<s.options.length;k++){set(s,k);if(snapshot()!==start)count++;}set(s,0);}
good(count>0,'reactivity '+m.id);changing+=count;
set(sel[0],1);q('#reset').click();good(snapshot()===start,'reset '+m.id);
good(document.documentElement.scrollWidth<=window.innerWidth,'overflow '+m.id+' '+window.innerWidth);
function cases(i,s){if(i===m.controls.length){const d=m.run(s);good(d.bars.every(([,v])=>Number.isFinite(v)&&v>=0&&v<=100),'meter');good(d.links.every(([a,b,k])=>d.nodes[a]&&d.nodes[b]&&typeof k==='boolean'),'edges');states++;return}const [key,_,opts]=m.controls[i];for(const [v] of opts)cases(i+1,{...s,[key]:v})}cases(0,{});
}
document.body.dataset.test='PASS '+SFTModules.length+' modules '+states+' combinations '+changing+' changed singles '+innerWidth+'px';
}catch(e){document.body.dataset.test='FAIL '+e.message}})();
