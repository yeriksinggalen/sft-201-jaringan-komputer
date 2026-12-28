"use strict";
const M=globalThis.SFTFirstModels, cases=globalThis.SFTFirstCases;
const el=x=>document.getElementById(x),mk=(t,s)=>{let x=document.createElement(t);if(s!==undefined)x.textContent=s;return x};
const svg=(n,attrs)=>{let x=document.createElementNS("http://www.w3.org/2000/svg",n);Object.entries(attrs).forEach(([k,v])=>x.setAttribute(k,v));return x};
let active,base=null;const state={};
const parameter=()=>Object.fromEntries([...el('inputs').querySelectorAll('select')].map(x=>[x.dataset.key,x.value]));
function draw(result){
 const n=result.nodes.length,w=650,h=230,points=active.id===2||active.id===3?result.nodes.map((_,i)=>i===0?[w/2,h/2]:[w/2+200*Math.cos((i-1)*Math.PI*2/(n-1)),h/2+77*Math.sin((i-1)*Math.PI*2/(n-1))]):result.nodes.map((_,i)=>[83+(w-166)*i/(n-1),h/2]);
 const root=el('network');root.replaceChildren();root.setAttribute('viewBox','0 0 '+w+' '+h);
 result.edges.forEach(([a,b,ok])=>{const [x1,y1]=points[a],[x2,y2]=points[b],color=ok?'#ffbf85':'#ff928b';
 root.append(svg('line',{x1,y1,x2,y2,stroke:color,'stroke-width':3,'stroke-dasharray':ok?'none':'7 6'}));if(!ok){const x=(x1+x2)/2,y=(y1+y2)/2;root.append(svg('path',{d:`M${x-6} ${y-6}L${x+6} ${y+6} M${x+6} ${y-6}L${x-6} ${y+6}`,stroke:color,'stroke-width':3}));}});
 result.nodes.forEach((label,i)=>{const [x,y]=points[i],g=svg('g',{});const r=svg('rect',{x:x-52,y:y-22,width:104,height:44,rx:9,fill:'#273652',stroke:'#ffbf85','stroke-width':2});g.append(r);const words=label.split(' ');let lines=[''];for(const word of words){if((lines.at(-1)+' '+word).length>15)lines.push(word);else lines[lines.length-1]+=(lines.at(-1)?' ':'')+word}const text=svg('text',{x,y:y-(lines.length-1)*7+4,fill:'white','font-size':12,'text-anchor':'middle','font-weight':650});for(let i=0;i<lines.length;i++){const span=svg('tspan',{x,dy:i?'14':'0'});span.textContent=lines[i];text.append(span)}g.append(text);root.append(g)});
}
function update(){const input=parameter(),r=active.run(input);el('stats').replaceChildren(...r.result.map(([k,v])=>{let div=mk('div');div.append(mk('dt',k),mk('dd',v));return div}));draw(r);el('note').textContent=r.note;el('diff').replaceChildren();if(base){const prev=new Map(base.result);r.result.forEach(([k,v])=>{const p=mk('p',k+': '+prev.get(k)+' → '+v);if(prev.get(k)!==v)p.className='changed';el('diff').append(p)})}else el('diff').append(mk('p','Pilih Simpan acuan, lalu ubah satu parameter untuk membandingkan hasil.'));state[active.id]=input;document.body.dataset.module=active.id;}
function show(){
 const id=Number(location.hash.replace(/^#p/,''));
 active=M.find(x=>x.id===id)||M[0];base=null;
 [...el('nav').children].forEach(a=>{if(a.dataset.id==active.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 el('code').textContent='Pertemuan '+String(active.id).padStart(2,'0');el('title').textContent=active.title;el('desc').textContent=active.desc;
 el('inputs').replaceChildren();for(const [key,c] of Object.entries(active.controls)){let lab=mk('label',c.label),select=mk('select');select.id='control-'+key;lab.htmlFor=select.id;select.dataset.key=key;for(const [v,text] of c.values){const o=mk('option',text);o.value=v;select.append(o)}if(state[active.id]?.[key])select.value=state[active.id][key];select.addEventListener('change',update);el('inputs').append(lab,select)}
 el('standard').replaceChildren(mk('span','Sumber teknis: '));let a=mk('a',active.source[0]);a.href=active.source[1];a.target='_blank';a.rel='noopener noreferrer';el('standard').append(a);
 el('cases').replaceChildren(...cases.filter(x=>x.meeting===active.id).map(x=>{const box=mk('article');box.className='card case';let left=mk('div'),tag=mk('div','Kasus nyata '+String(x.case).padStart(2,'0'));tag.className='tag';let h=mk('h3',x.title),p=mk('p',x.summary),link=mk('a','Sumber asli ↗');link.href=x.source_url;link.target='_blank';link.rel='noopener noreferrer';left.append(tag,h,p,link);let qr=mk('div'),im=mk('img');im.src=x.qr;im.alt='QR sumber asli '+x.title;const qrLink=mk('a');qrLink.href=x.source_url;qrLink.target='_blank';qrLink.rel='noopener noreferrer';qrLink.append(im);qr.append(qrLink,mk('small','Pindai sumber'));box.append(left,qr);return box}));update();
}
// Complete course navigation, original seven foundation simulations unchanged.
const late=[{id:9,title:'Kapasitas LAN'},{id:10,title:'DHCP dan DNS'},{id:11,title:'Integrasi LAN'},{id:12,title:'VLAN dan trunk'},{id:13,title:'Routing'},{id:14,title:'Diagnosis'},{id:15,title:'Hak akses'}];
const shortCourse={"01":"OSI/TCP-IP","02":"Topologi","03":"Ethernet","04":"Protokol","05":"LAN dasar","06":"IPv4/CIDR","07":"Subnetting","09":"Kapasitas","10":"DHCP/DNS","11":"Integrasi LAN","12":"VLAN","13":"Routing","14":"Diagnosis","15":"Hak akses"};
[...M,...late].forEach(m=>{
 if(m.id===9){const exam=mk('span');exam.className='exam';exam.setAttribute('aria-label','Pertemuan 08: UTS, tidak ada simulasi reguler');exam.append(mk('b','P08'),mk('small','UTS'));el('nav').append(exam)}
 const n=String(m.id).padStart(2,'0'),a=mk('a');a.dataset.id=m.id;a.href=(m.id<8?'':'./index.html')+'#p'+n;a.title=m.title;a.setAttribute('aria-label','Pertemuan '+n+': '+m.title);a.append(mk('b','P'+n),mk('small',shortCourse[n]));el('nav').append(a)
});
el('baseline').onclick=()=>{base=active.run(parameter());update()};el('reset').onclick=()=>{delete state[active.id];show()};window.addEventListener('hashchange',show);show();
