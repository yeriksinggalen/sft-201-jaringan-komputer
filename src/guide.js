'use strict';
const W = globalThis.SFTGuides;
const guideBox=document.getElementById('pt-guide'), gPart=document.getElementById('pt-body');
function showGuide(m) {
 const g=W[m.id];
 if(!g)return;
 guideBox.open=false;
 const p=make('p',g.preamble);
 const f=make('figure');
 if(g.image){
   const img=make('img');img.src=globalThis.SFTGuideImages[m.id];img.alt=g.alt;img.width=1200;img.height=700;img.loading='lazy';f.append(img,make('figcaption',g.caption));
 }else{
   const row=make('div');row.className='guide-map';row.setAttribute('aria-label','Skema ilustratif');
   g.scheme.forEach((s,i)=>{if(i)row.append(make('span','→'));const p=make('div',s);p.className='guide-device';row.append(p)});
   f.append(row,make('figcaption','Skema rancangan lab. Tangkapan layar Cisco Packet Tracer belum tersedia untuk pertemuan ini.'));
 }
 const ol=make('ol');
 for(const [title,body] of g.steps){const li=make('li');li.append(make('span',title+' — '),document.createTextNode(body));ol.append(li)}
 const check=make('p',g.evidence);check.className='takeaway';
 gPart.replaceChildren(p,f,make('h3','Langkah konfigurasi dan verifikasi'),ol,check);
}
document.getElementById('pt-shortcut').onclick=(event)=>{event.preventDefault();guideBox.open=true;guideBox.scrollIntoView({block:'start'});guideBox.querySelector('summary').focus();};
show();
