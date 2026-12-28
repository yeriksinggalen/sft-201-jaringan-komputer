'use strict';
const M=globalThis.SFTModules || [];
const el=id=>document.getElementById(id);
const make=(tag, str)=>{const n=document.createElement(tag);if(str!==undefined)n.textContent=str;return n};
const svg=(tag,attr)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attr))n.setAttribute(k,v);return n};
const nav=el('modules'), net=el('net');let active;
'use strict';
// Each case fixes the observed settings, the proposed change and a reason.
const casesByLesson = {
  1:[[{"payload": "32", "transport": "tcp", "version": "4"}, {"transport": "udp"}, "Payload 32 B memakai TCP/IPv4. Jika hanya header transport diperkecil, pilihan mana yang mengurangi overhead?", "Gunakan UDP pada model.", "Ubah ke IPv6.", "Perbesar payload.", "UDP pada model menambah 8 B, TCP menambah 20 B."]],
  2:[[{"topology": "star", "fault": "first"}, {"topology": "mesh"}, "Sambungan pertama pada star putus. Topologi mana yang menyediakan jalur alternatif antarnode dalam model?", "Full mesh.", "Star yang sama.", "Ubah ke media 1 Gb/s saja.", "Model full mesh mempertahankan konektivitas melalui jalur lain."]],
  3:[[{"table": "empty", "destination": "b", "port": "up"}, {"table": "learn"}, "Switch belum memiliki MAC B. Bagaimana menguji unicast yang sudah dikenal?", "Pilih tabel yang mengenal MAC B.", "Pilih broadcast.", "Putuskan port B.", "Known unicast hanya menggunakan port B yang aktif."]],
  4:[[{"service": "https", "link": "up", "endpoint": "down"}, {"endpoint": "up"}, "Jalur IP tersedia, tetapi HTTPS tidak merespons. Perubahan mana menguji ketersediaan layanan?", "Aktifkan respons layanan tujuan.", "Putuskan jalur IP.", "Ganti ke ICMP dan anggap HTTPS berhasil.", "Tes jalur dan respons layanan harus dibedakan."]],
  5:[[{"peer": "other", "link": "up", "gateway": "none"}, {"gateway": "route"}, "Dua host menggunakan subnet berbeda. Link aktif tetapi tidak ada rute. Apa yang dibutuhkan?", "Router dengan rute dua arah.", "Ubah link menjadi putus.", "Gunakan alamat duplikat.", "Host beda subnet memerlukan jalur pergi dan balik."]],
  6:[[{"address": "192.0.2.65", "prefix": "28", "need": "20"}, {"prefix": "27"}, "Subnet /28 mempunyai 14 alamat host. Dibutuhkan 20 host. Pilihan mana cukup dengan perubahan minimum?", "Perluas menjadi /27.", "Persempit menjadi /29.", "Tetap /28.", "/27 menyediakan 30 alamat host tradisional."]],
  7:[[{"plan": "60,30,12", "method": "flsm", "ipv6": "48"}, {"method": "vlsm"}, "Tiga segmen membutuhkan 60, 30, dan 12 host. Strategi mana menggunakan blok lebih kecil?", "VLSM.", "FLSM.", "Ubah prefiks IPv6 saja.", "VLSM menggunakan blok 64, 32, dan 16 alamat; FLSM menggunakan tiga blok 64."]],

  9:[
    [{size:'22'}, {capacity:'48'}, 'Ruang A membutuhkan 27 koneksi. Tersedia 23 port klien dan 29 alamat. Bagaimana memenuhi proyeksi tanpa mengurangi cadangan?', 'Gunakan switch 48 port.', 'Perbesar subnet ke /26.', 'Turunkan cadangan menjadi 0%.', 'Bandingkan 27 dengan setiap batas. Hanya port yang kurang, sebanyak empat.'],
    [{prefix:'28'}, {prefix:'27'}, 'Sebanyak 15 klien memerlukan koneksi. Tersedia 23 port dan 13 alamat klien. Perubahan minimum dari pilihan berikut?', 'Perluas subnet ke /27.', 'Tambah port switch.', 'Naikkan cadangan pertumbuhan.', 'Ada dua klien tanpa alamat. Subnet /27 menyediakan 29 alamat klien setelah alokasi gateway.']
  ],
  10:[
    [{pool:'4'}, {clients:'4'}, 'Dari delapan klien, empat menerima alamat dan semuanya berhasil menemukan lab.test. Empat lainnya menunggu. Uji mana yang dapat mengisolasi penyebabnya?', 'Ulangi dengan empat klien dan jumlah alamat yang sama.', 'Hapus rekaman DNS.', 'Matikan resolver DNS.', 'Empat klien berhasil melakukan resolusi. Dengan empat alamat, penurunan jumlah pemohon menguji batas DHCP.'],
    [{record:'absent'}, {record:'present'}, 'Seluruh klien memperoleh alamat. Resolver menjawab, tetapi nama lab.test tidak ditemukan. Apa yang perlu diperiksa?', 'Rekaman untuk lab.test.', 'Jumlah alamat DHCP.', 'Kapasitas port akses.', 'Resolver sudah merespons. Rekaman layanan menentukan hasil pencarian nama.']
  ],
  11:[
    [{segment:'30',service:'archive'}, {service:'guide'}, 'VLAN tamu bisa membuka panduan kelas. Arsip hanya untuk ruang praktik. Apa makna penolakan akses arsip dari ruang tamu?', 'Pembatasan bekerja sesuai aturan. Uji ulang dengan panduan kelas.', 'Semua jalur ke gateway putus.', 'Aplikasi panduan sedang dalam pemeliharaan.', 'Akses ke panduan membuktikan adanya jalur. Kedua layanan memiliki ketentuan berbeda.'],
    [{health:'maintenance'}, {health:'ready'}, 'Gateway terjangkau dan kebijakan mengizinkan akses. Aplikasi sedang dalam pemeliharaan. Apa langkah verifikasi berikutnya?', 'Uji kembali saat aplikasi aktif.', 'Hilangkan jalur VLAN.', 'Ganti VLAN klien tanpa memeriksa aplikasi.', 'Jalur dan izin sudah sesuai. Pertahankan keduanya saat menguji ketersediaan aplikasi.']
  ],
  12:[
    [{trunk:'only20'}, {trunk:'both'}, 'Kedua PC berada di VLAN 10. Trunk hanya membawa VLAN 20. Bagaimana memulihkan koneksi tanpa mengganggu VLAN 20?', 'Izinkan VLAN 10 dan 20 pada trunk.', 'Pindahkan hanya PC B ke VLAN 20.', 'Biarkan trunk membawa VLAN 20 saja.', 'Frame VLAN 10 harus bisa melintasi kedua switch. Pertahankan VLAN 20 saat menambahkan VLAN 10.'],
    [{peer:'20'}, {peer:'10'}, 'Trunk membawa kedua VLAN. PC A di VLAN 10 dan PC B di VLAN 20 seharusnya berada dalam segmen VLAN 10. Tidak ada router. Apa yang diubah?', 'Tetapkan port akses PC B ke VLAN 10.', 'Batasi trunk ke VLAN 20.', 'Ubah server DNS.', 'Trunk dapat mengangkut dua VLAN, tetapi tidak merutekan frame antar-VLAN.']
  ],
  13:[
    [{back:'no'}, {back:'yes'}, 'Permintaan dari PC A mencapai layanan B. Balasan tiba di R2 lalu berhenti. Jalur mana yang harus diperiksa?', 'Rute R2 ke LAN A melalui R1.', 'Rute R1 ke LAN B melalui R2.', 'Tautan PC A ke R1.', 'Permintaan yang tiba membuktikan jalur pergi. R2 membutuhkan rute menuju jaringan sumber.'],
    [{go:'no'}, {go:'yes'}, 'R1 menerima permintaan dari PC A, namun tidak mengenal LAN B. Apa yang terjadi sebelum perbaikan?', 'R1 menghentikan permintaan. Layanan B belum membuat balasan.', 'Permintaan tiba dan balasan berhenti di R2.', 'Balasan kembali ke PC A.', 'Layanan hanya dapat membalas permintaan yang telah diterima.']
  ],
  14:[
    [{fault:'name'}, {fix:'name'}, 'Tautan aktif. Aplikasi dapat dibuka melalui alamat IP, tetapi nama layanan mengarah ke alamat lain. Tindakan mana yang paling tepat?', 'Koreksi pemetaan nama layanan.', 'Pulihkan kabel klien.', 'Ganti gateway klien.', 'Akses IP berhasil. Cocokkan hasil resolusi nama dengan alamat layanan yang berfungsi.'],
    [{fault:'gateway'}, {fix:'gateway'}, 'Klien dapat menjangkau PC satu subnet. Alamat tujuan di luar subnet gagal dijangkau dan alamat gerbang pada klien berbeda dari tabel jaringan. Apa yang diperbaiki?', 'Gateway klien.', 'Rekaman nama layanan.', 'Kabel klien.', 'Tautan lokal bekerja. Tujuan di jaringan lain memerlukan gateway yang benar.'],
    [{fault:'link'}, {fix:'link'}, 'Indikator sambungan klien mati. Perangkat satu subnet juga tidak terjangkau. Dari mana memulai?', 'Pulihkan tautan klien.', 'Ubah DNS.', 'Koreksi gateway terlebih dahulu.', 'Periksa sambungan fisik sebelum menyimpulkan ada gangguan di lapisan lain.']
  ],
  15:[
    [{policy:'broad',target:'academic'}, {policy:'minimal'}, 'Mahasiswa dapat membaca administrasi akademik walau hanya staf yang membutuhkannya. Bagaimana membatasi akses tanpa menutup perpustakaan?', 'Tolak secara bawaan dan izinkan pasangan sesuai kebutuhan.', 'Izinkan semua pasangan.', 'Tutup semua layanan untuk semua peran.', 'Kebijakan minimum menghapus satu izin berlebih dan tetap memenuhi tiga kebutuhan.'],
    [{target:'academic'}, {role:'staff'}, 'Permintaan mahasiswa ke administrasi ditolak sesuai kebijakan. Uji pembanding apa yang membuktikan layanan tetap tersedia untuk peran yang berhak?', 'Uji layanan yang sama sebagai staf dalam simulasi.', 'Uji perpustakaan sebagai mahasiswa.', 'Aktifkan semua izin.', 'Pertahankan layanan dan kebijakan. Ubah hanya peran untuk menguji keputusan akses.']
  ]
};
const shortNames=['Kapasitas','DHCP & DNS','LAN','VLAN','Routing','Diagnosis','Akses'];
const layouts={
  9:['pc switch router switch pc','Ruang A|Switch A|Gateway|Switch B|Ruang B'],
  10:['pc switch server server server','Klien|Switch|DHCP|DNS|lab.test'],
  11:['pc switch router policy server','Klien|Switch|Gateway|Aturan|Layanan'],
  12:['pc switch switch pc','PC A|Switch A|Switch B|PC B'],
  13:['pc router router server','PC A|R1|R2|Layanan B'],
  14:['pc switch router server','Klien|Switch|Gateway|Layanan'],
  15:['pc policy server','Pemohon|Aturan|Tujuan']
};
const icons={
  pc:'M-14 -11h28v18h-28z M0 7v5m-8 0H8',
  switch:'M-15 -8h30V8h-30z M-10 -3h2m5 0h2m5 0h2M-10 3h2m5 0h2m5 0h2',
  router:'M0 -15a15 15 0 1 0 .01 0M-9 -4H8l-4 -4M9 4H-8l4 4',
  server:'M-12 -13h24v11h-24zM-12 2h24v11h-24zM-7 -7h2m-2 14h2',
  policy:'M0 -15L13 -10V0Q12 10 0 16Q-12 10 -13 0V-10Z M-6 0l4 4 8 -9'
};
// Each row carries a title, evidence and the nodes to highlight.
function traceFor(id,s,d){
  if(id<8)return d.links.map(([a,b,ok],i)=>[d.nodes[a]+' → '+d.nodes[b],d.steps[i%d.steps.length]+'. '+(ok?'Jalur atau kondisi terpenuhi.':'Jalur atau kondisi tidak terpenuhi.'),[a,b]]);
  const values=d.metrics.map(pair=>pair[1]), ok=i=>d.links[i][2];
  switch(id){
    case 9:{
      const [need,ports,addresses]=values.map(v=>parseInt(v,10));
      const describe=(n,unit)=> (n>=need?'Sisa '+(n-need):'Kurang '+(need-n))+' '+unit+' per ruang.';
      return [['Proyeksi kebutuhan',d.steps[0],[0,4]],['Port setelah uplink',describe(ports,'port'),[1,3]],['Subnet /'+s.prefix,describe(addresses,'alamat klien'),[2]], [values[4],describe(ports,'port')+' '+describe(addresses,'alamat klien'),[1,2,3]]];
    }
    case 10:{
      const lease=Math.min(+s.pool,+s.clients);
      const a=[['Permintaan DHCP',s.clients+' klien meminta alamat.',[0,1]],['Alokasi DHCP',lease+' mendapat alamat, '+values[1]+' menunggu.',[1,2]]];
      if(lease) a.push(['Uji resolver',ok(2)?'Resolver terjangkau untuk '+lease+' klien.':values[3]+'.',[1,3]]);
      if(ok(2)) a.push(['Resolusi lab.test',ok(3)?lease+' dari '+lease+' klien beralamat berhasil. '+values[1]+' klien belum dapat menguji DNS.':values[3]+'.',[3,4]]);
      return a;
    }
    case 11:{
      const a=[['Port akses',d.nodes[0]+' terhubung ke switch.',[0,1]],['Gateway',values[1]+' dari VLAN '+s.segment+'.',[1,2]]];
      if(ok(1))a.push(['Kebijakan',values[2]+' · '+d.nodes[4]+'.',[2,3]]);
      if(ok(1)&&!(s.segment==='30'&&s.service==='archive'))a.push([d.nodes[4],values[3]+'.',[3,4]]);
      return a;
    }
    case 12:{
      const a=[['Port akses',d.steps[0],[0,1]],['Trunk 802.1Q',d.steps[1],[1,2]]];
      if(ok(1))a.push(['Port tujuan',d.steps[2]+' Frame '+values[1].toLowerCase()+'.',[2,3]]);
      return a;
    }
    case 13:{
      const a=[['Permintaan · PC A → R1',d.steps[0],[0,1]],['Rute pergi',d.steps[1],[1,2]]];
      if(ok(1)){
        a.push(['Permintaan · R2 → LAN B','Layanan B menerima permintaan dan membuat balasan.',[2,3]],['Balasan · LAN B → R2','R2 memeriksa rute ke LAN A.',[3,2]],['Rute balik',ok(1)&&s.back==='yes'?'R2 meneruskan balasan ke R1.':d.steps[2],[2,1]]);
        if(s.back==='yes')a.push(['Balasan · R1 → PC A','PC A menerima balasan. Kedua arah berfungsi.',[1,0]]);
      }
      return a;
    }
    case 14:{
      const a=[['Klien','Mulai dari status sambungan klien ke switch.',[0]],['Tautan',d.steps[0],[0,1]]];
      if(ok(0))a.push(['Gateway',d.steps[1],[1,2]]);
      if(ok(1))a.push(['Uji alamat','Layanan dapat dibuka melalui alamat IP.',[2,3]],['Uji nama',d.steps[2],[3]]);
      return a;
    }
    case 15:return [['Permintaan',d.nodes[0]+' meminta akses baca ke layanan '+d.nodes[2].toLowerCase()+'.',[0,1]],['Kebutuhan',d.steps[1],[1]], [values[0]+' · '+values[2],d.steps[2],[1,2]]];
  }
}
function draw(s,d,focus){
  const id=active.id, compact=net.clientWidth<465;
  const w=compact?320:600, n=d.nodes.length;
  const radial=id===2||id===3;
  const h=radial?(compact?250:240):id===10?190:compact?158:145;
  const y=id===10?77: h/2-11;
  const left=compact?(id===15?42:31):58;
  const points=radial?d.nodes.map((_,i)=>i===0?[w/2,h/2-7]:[w/2+(compact?98:182)*Math.cos((i-1)*Math.PI/2),h/2-7+(compact?72:78)*Math.sin((i-1)*Math.PI/2)]):id===10?[[left,y],[w*.32,y],[w*.6,35],[w*.6,124],[w-left,124]]:
    d.nodes.map((_,i)=>[left+(w-2*left)*i/(n-1),y]);
  const [types,labels]=id<8?[d.nodes.map((label,i)=>/switch/i.test(label)?'switch':/router|ip |internet|mask/i.test(label)?'router':/layanan|aplikasi/i.test(label)?'server':'pc'),d.nodes]:layouts[id].map((s,i)=>s.split(i?'|':' '));
  if(id===15){labels[0]=d.nodes[0]; labels[2]=s.target==='academic'?'Administrasi':'Pustaka'}
  if(id===11) labels[4]=s.service==='guide'?'Panduan':'Arsip';
  const small=compact&&(id<8||n>=5||id===13), r=small?17:24;
  net.replaceChildren();
  net.setAttribute('viewBox','0 0 '+w+' '+h);
  const desc=[],edges=d.links.map(x=>[...x]);
  const dual=id===13, gone=s.go==='yes', returned=gone&&s.back==='yes';
  if(dual){
    if(!gone)edges[2][2]=null;
    edges.push([3,2,gone||null],[2,1,gone?s.back==='yes':null],[1,0,returned||null]);
  }
  if(id===10&&!edges[2][2])edges[3][2]=null;
  if(id===10&&!edges[1][2])edges[2][2]=null;
  if(id===11&&!edges[1][2])edges[2][2]=edges[3][2]=null;
  if(id===12&&!edges[1][2])edges[2][2]=null;
  if(id===14&&!edges[0][2])edges[1][2]=null;
  if(id===14&&!edges[1][2])edges[2][2]=null;
  for(const [a,b,ok] of edges){
    const [x1,y1]=points[a],[x2,y2]=points[b], angle=Math.atan2(y2-y1,x2-x1);
    const dy=dual?(a>b?9:-9):0, gap=dual?r-1:r+1;
    const len=Math.hypot(x2-x1,y2-y1)-2*gap;
    const group=svg('g',{transform:'translate('+x1+' '+(y1+dy)+') rotate('+(angle*180/Math.PI)+') translate('+gap+' 0)'});
    const color=ok===null?'#8390a4':!ok?'#ff928b':dual&&a>b?'#90d4ff':'#ffbf85';
    const running=focus&&focus[0]===a&&focus[1]===b;
    group.append(svg('line',{x1:0,y1:0,x2:len,y2:0,stroke:color,'stroke-width':running?4:2.5,'stroke-dasharray':ok?'none':'4 4'}));
    if(ok&&id!==9){
      if(running)group.append(svg('path',{d:'M0 0H'+len,stroke:'white','stroke-width':3,class:'travel'}));
      group.append(svg('path',{d:'M'+len+' 0l-8 -5v10z',fill:color}));
    }else if(ok===false){
      group.append(svg('path',{d:'M-5 -5L5 5M5 -5L-5 5',transform:'translate('+(len/2)+' 0)',stroke:color,'stroke-width':3}));
    }
    net.append(group);
    desc.push(d.nodes[a]+' ke '+d.nodes[b]+' '+(ok===null?'belum diuji':ok?'terpenuhi':'terhenti'));
  }
  points.forEach(([x,y],i)=>{
    const lit=focus?.includes(i),g=svg('g',{transform:'translate('+x+' '+y+')'});
    const color=lit?'#ffbd87':'#344460';
    g.append(svg('rect',{x:-r,y:-r,width:r*2,height:r*2,rx:10,fill:color,stroke:lit?'white':'#93a4bf','stroke-width':1.4}));
    g.append(svg('path',{d:icons[types[i]],fill:'none',stroke:lit?'#18233a':'#fff','stroke-linecap':'round','stroke-linejoin':'round','stroke-width':2,transform:small?'scale(.83)':'scale(1)'}));
    const label=svg('text',{x:0,y:r+18});
    label.textContent=labels[i];if(compact)label.style.fontSize=id<8?'8px':'11px';
    g.append(label);
    if((id===12&&(i===0||i===3))||(id===11&&i===0)){
      const t=svg('text',{x:0,y:-r-11});t.textContent='VLAN '+(id===11?s.segment:i===0?'10':s.peer);t.style.fontSize='11px';g.append(t);
    }
    net.append(g);
  });
  net.setAttribute('aria-label',desc.join('. '));
  el('legend').textContent=({
    9:'Dua ruang · Tanda × menunjukkan kekurangan kapasitas dalam rencana.',
    10:'Tahap uji DHCP dan DNS · Jalur berlaku bagi klien yang dapat melanjutkan.',
    11:'Urutan pemeriksaan · Akses dapat berhenti sesuai kebijakan.',
    12:'Frame VLAN 10 · Tanda × menandai lokasi frame terhenti.',
    13:'→ Pergi (atas)    ·    ← Balik (bawah)    ·    × Terhenti    ·    Abu-abu belum dilalui',
    14:'Jalur berdasarkan IP · Resolusi nama diuji terpisah.',
    15:'Keputusan akses · Tanda × menunjukkan akses yang ditolak.'
  })[id]||'Diagram konseptual · garis aktif dan tanda × menunjukkan kondisi yang tidak terpenuhi.';
}
let index=-1,timer=null,current,trace;
const sessions={};
const session=()=>sessions[active.id];
const initial=m=>Object.fromEntries(m.controls.map(([key,,opts])=>[key,opts[0][0]]));
function stop(){
  clearInterval(timer);timer=null;
  el('play').textContent=index===trace?.length-1?'↻ Ulangi':'▶ Telusuri';
}
function step(at){
  index=at;
  const [title,details,focus]=trace[at]||trace.at(-1);
  el('phase').textContent=(at<0?'Ringkasan':(at+1)+' / '+trace.length)+' · '+title;
  el('detail').textContent=details;
  el('prev').disabled=at<=0;
  el('next').disabled=at===trace.length-1;
  draw(current,active.run(current),at<0?null:focus);
  if(at===trace.length-1||!timer)stop();
}
el('play').onclick=()=>{
  if(timer){stop();return}
  if(index===trace.length-1)index=-1;
  step(index<0?0:index);
  el('play').textContent='Ⅱ Jeda';
  timer=setInterval(()=>step(index+1),3200);
};
el('prev').onclick=()=>{stop();step(Math.max(0,index-1))};
el('next').onclick=()=>{stop();step(Math.min(trace.length-1,index+1))};
window.addEventListener('resize',()=>{if(current&&!el('lab').hidden)draw(current,active.run(current),trace[index]?.[2])});
function compare(d){
  const saved=session().base,prev=active.run(saved);
  const changes=active.controls.filter(([k])=>current[k]!==saved[k]).map(([k,label,opts])=>{
    const name=v=>opts.find(([value])=>value===v)[1];
    return label+' · '+name(saved[k])+' → '+name(current[k]);
  });
  el('changes').textContent=changes.length?changes.join('  /  '):'Acuan dan hasil sekarang sama. Ubah satu pengaturan untuk melihat dampaknya.';
  el('diff').replaceChildren(...d.metrics.map(([name,value],i)=>{
    const row=make('tr'),before=prev.metrics[i][1];
    if(before!==value)row.className='changed';
    row.append(make('th',name),make('td',before),make('td',value));return row;
  }));
}
el('pin').onclick=()=>{session().base={...current};el('pininfo').textContent='Acuan disimpan untuk pertemuan ini. Ubah satu pilihan.';compare(active.run(current))};

el('download').onclick=()=>{
  const lines=['SFT 201 · P'+String(active.id).padStart(2,'0')+' · '+active.title,'Catatan uji simulasi dengan data sintetis'];
  for(const [name,s] of [['ACUAN',session().base],['SEKARANG',current]]){
    lines.push('',name);
    for(const [k,label,options] of active.controls)lines.push(label+' — '+options.find(([v])=>v===s[k])[1]);
    for(const [label,value] of active.run(s).metrics)lines.push(label+' — '+value);
  }
  lines.push('','PERUBAHAN',el('changes').textContent,'',active.source.join(' '));
  const link=make('a');link.download='SFT201-P'+String(active.id).padStart(2,'0')+'-catatan.txt';
  link.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500);
};
for(const m of M){const a=make('a','P'+String(m.id).padStart(2,'0'));a.href='#p'+String(m.id).padStart(2,'0');a.setAttribute('aria-label','Pertemuan '+m.id+': '+m.title);a.append(make("small",m.id<8?['OSI/TCP-IP','Topologi','Ethernet','Protokol','LAN dasar','IPv4/CIDR','Subnetting'][m.id-1]:shortNames[m.id-9]));nav.append(a)}
function show(){
 const m=M.find(m=>Number(location.hash.slice(2))===m.id)||M.find(m=>m.id===9)||M[0];
 if(!m){el('lesson').textContent='Modul belum tersedia';return}
 if(active===m)return;stop();active=m;
 sessions[m.id]??={base:initial(m),state:initial(m),caseNo:0};
 for(const n of nav.children){if(n.firstChild.textContent==='P'+String(m.id).padStart(2,'0')) n.setAttribute('aria-current','true');else n.removeAttribute('aria-current')}
 el('edition').textContent='Pertemuan '+String(m.id).padStart(2,'0');el('lesson').textContent=m.title;el('intro').textContent=m.intro;
 el('source').textContent='Rujukan resmi: '+m.source[0];el('source').href=m.source[1];
 el('controls').replaceChildren();
 for(const [key,label,opts] of m.controls){const l=make('label',label),sel=make('select');l.htmlFor=sel.id='c-'+key;sel.name=key;for(const [v,d] of opts){const o=make('option',d);o.value=v;sel.append(o)}sel.value=session().state[key];sel.onchange=render;el('controls').append(l,sel)}
 el('pininfo').textContent='Acuan berlaku untuk pertemuan ini.';
 mode(false);
 if(m.id>=9)showForum();else {showFoundationForum(m);showFoundationSources(m);}
 if(typeof showGuide==='function' && globalThis.SFTGuides && document.getElementById('pt-body'))showGuide(m);
}
function render(){
 const state=Object.fromEntries([...el('controls').querySelectorAll('select')].map(n=>[n.name,n.value]));

 stop();current=session().state=state;
 const d=active.run(state);
 trace=traceFor(active.id,state,d);step(-1);
 el('metrics').replaceChildren(...d.metrics.map(([k,v])=>{const n=make('div');n.append(make('dt',k),make('dd',v));return n}));
 el('bars').replaceChildren(...d.bars.map(([k,v])=>{const n=make('div');n.className='barline';const m=make('meter');m.min=0;m.max=100;m.value=Math.min(100,Math.max(0,v));m.setAttribute('aria-label',k);n.append(make('span',k),m,make('span',m.value+'%'));return n}));
 el('steps').replaceChildren(...d.steps.map(s=>make('li',s)));el('takeaway').textContent=d.takeaway;
 extras(d);compare(d);
}

function extras(d){
 const box=el('extra');box.replaceChildren();
 if(active.id===9){
   const [need,p,a]=d.metrics.map(([,v])=>parseInt(v,10));
   box.append(make('p','Kebutuhan per ruang · '+need+' dari '+p+' port dan '+need+' dari '+a+' alamat. Persentase pemakaian dibatasi hingga 100%.'));
 }
 if(active.id===10&&+current.pool===0)box.append(make('p','Belum ada klien yang dapat menguji DNS. Sediakan alamat DHCP lebih dahulu.'));
 else if(active.id===10)box.append(make('p','DNS berhasil untuk '+(d.links[3][2]?Math.min(+current.pool,+current.clients):0)+' dari '+Math.min(+current.pool,+current.clients)+' klien beralamat. '+d.metrics[1][1]+' klien masih menunggu DHCP.'));
 if(active.id===15){
   const table=make('table'),head=make('tr');table.append(make('caption','Matriks izin baca'));
   head.append(make('th','Peran'),make('th','Pustaka'),make('th','Administrasi'));table.append(head);
   for(const role of ['student','staff']){
     const row=make('tr');row.append(make('th',role==='staff'?'Staf':'Mahasiswa'));
     for(const target of ['library','academic']){
       const v=active.run({...current,role,target}).metrics;
       const cell=make('td',v[2][1]==='Akses berlebih'?'Izin berlebih':v[0][1]);
       if(role===current.role&&target===current.target)cell.className='chosen';row.append(cell);
     }table.append(row);
   }box.append(table);
 }
}
function mode(test){
 stop();
 for(const name of ['lab','comparison','explanation','pt-guide','pt-shortcut','forum','forumLink','foundation-sources'])el(name).hidden=test;
 const early=active.id<8;
 el('pt-guide').hidden=el('pt-shortcut').hidden=test||early;
 el('forum').hidden=el('forumLink').hidden=test;
 el('foundation-sources').hidden=test||!early;
 el('case').hidden=!test;
 el('challenge').setAttribute('aria-pressed',String(test));
 el('explore').setAttribute('aria-pressed',String(!test));
 el('modeinfo').textContent=test?'Pilih jawaban berdasarkan gejala.':'Gunakan Telusuri untuk mengikuti setiap tahap.';
 if(!test){render();return}
 const list=casesByLesson[active.id],num=session().caseNo;
 const [base,solution,q,correct,b,c,why]=list[num];
 el('caseno').textContent='Kasus '+(num+1)+' dari '+list.length;
 el('question').textContent=q;
 el('feedback').textContent='';el('apply').hidden=true;
 const answers=[correct,b,c],offset=(active.id+num)%3;
 el('answers').replaceChildren(...answers.slice(offset).concat(answers.slice(0,offset)).map(text=>{
   const btn=make('button',text);
   btn.onclick=()=>{
     if(text===correct){
       btn.className='right';el('feedback').textContent='Tepat. '+why;
       for(const choice of el('answers').children)choice.disabled=true;
       el('apply').hidden=false;el('apply').focus();
     }else{
       btn.className='wrong';btn.disabled=true;el('feedback').textContent='Belum tepat. '+(active.id<8?'Cocokkan parameter dengan hasil model.':['Hitung selisih kebutuhan dan kapasitas.','Pisahkan klien yang sudah memperoleh IP dari yang belum.','Periksa jalur, kebijakan, lalu aplikasi.','Bandingkan VLAN port akses dengan daftar pada trunk.','Tentukan arah perjalanan yang terhenti.','Mulai dari pengujian pertama yang gagal.','Pertahankan hak yang dibutuhkan setiap peran.'][active.id-9]);
     }
   };return btn;
 }));
 el('apply').onclick=()=>{
   const before={...initial(active),...base};session().base=before;
   setControls({...before,...solution});mode(false);
   el('pininfo').textContent='Acuan memakai kondisi awal kasus '+(num+1)+'. Solusi sudah diterapkan.';
   el('comparison').scrollIntoView({block:'start'});
 };
}
function setControls(values){for(const sel of el('controls').querySelectorAll('select'))sel.value=values[sel.name]}
el('reset').onclick=()=>{
 session().base=initial(active);setControls(initial(active));render();
 el('pininfo').textContent='Pengaturan dan acuan kembali ke kondisi awal.';
};
el('explore').onclick=()=>mode(false);
el('challenge').onclick=()=>mode(true);
el('nextcase').onclick=()=>{session().caseNo=(session().caseNo+1)%casesByLesson[active.id].length;mode(true)};
window.addEventListener('hashchange',show);

// The textarea is private. Only display plain text, including for public posts.
const questions={
  9:'Apa yang lebih dulu membatasi kapasitas ruang, jumlah port atau alamat IP?',
  10:'Bagaimana Anda membedakan klien yang belum mendapat alamat dari klien yang mengalami gangguan DNS?',
  11:'Bukti apa yang membedakan gangguan jalur, pembatasan akses, dan pemeliharaan aplikasi?',
  12:'Di mana frame berhenti ketika VLAN tidak diizinkan pada trunk?',
  13:'Bagaimana Anda membuktikan permintaan sudah tiba meskipun balasan gagal?',
  14:'Pemeriksaan mana yang paling membantu Anda menemukan penyebab gangguan?',
  15:'Kapan penolakan akses justru menunjukkan bahwa kebijakan bekerja dengan benar?'
};
const lessonCode=id=>'P'+String(id).padStart(2,'0');
function previewPost(){
  const f=session().forum;
  const text=f.draft.trim();
  if(el('review').value!==f.draft)el('review').value=f.draft;
  el('replyBox').hidden=!f.reply;
  el('replyTarget').textContent=f.reply?'Membalas '+f.reply.name+' · '+f.reply.body.slice(0,90):'';
  el('charCount').textContent=text.length+' / 800'+(text.length>800?' · Persingkat sebelum mengirim.':'');
  el('sendPost').textContent=f.sending?'Mengirim…':f.reply?'Kirim balasan':'Kirim komentar';
  el('sendPost').disabled=!!(f.sending||f.loading||!text||text.length>800||!f.challenge||!el('sumInput').value.trim());
  el('review').disabled=el('nickname').disabled=el('cancelReply').disabled=f.sending;
  el('sumInput').disabled=f.sending||!f.challenge;
  el('refreshPosts').disabled=el('morePosts').disabled=!!(f.loading||f.sending);
  el('sendStatus').textContent=f.status;
  el('sendStatus').dataset.error=String(!!f.error);
  return text;
}
el('review').oninput=()=>{const f=session().forum;f.draft=el('review').value;f.status='';previewPost()};
el('nickname').oninput=()=>{session().forum.name=el('nickname').value;previewPost()};
el('sumInput').oninput=()=>previewPost();
el('cancelReply').onclick=()=>{const f=session().forum;f.reply=null;f.status='';previewPost()};
el('forumLink').onclick=e=>{
  e.preventDefault();
  el('forumTitle').focus({preventScroll:true});
  el('forum').scrollIntoView({block:'start'});
  if(active.id>=9)loadForum();
};
function forumStatus(text,state=''){
  el('postStatus').textContent=text;
  el('postStatus').dataset.state=state;
}
function makePost(author,body,date){
  const article=make('article'),head=make('div'),initial=make('span',Array.from(author)[0].toUpperCase());
  article.className='post';initial.className='initial';initial.setAttribute('aria-hidden','true');
  const stamp=new Date(date);
  head.append(make('strong',author));
  if(Number.isFinite(+stamp)){
    const when=make('small',stamp.toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}));
    head.append(when);
  }
  const message=make('p',body);
  message.dir='auto';head.append(message);
  article.append(initial,head);return article;
}
let observer;
function showForum(){
  const id=active.id;
  el('forumLesson').textContent=lessonCode(id)+' · '+shortNames[id-9];
  el('promptPost').textContent=questions[id];
  el('totalPosts').textContent='Diskusi peserta';
  el('posts').replaceChildren();el('morePosts').hidden=true;
  el('refreshPosts').disabled=false;
  forumStatus('');
  prepareRoom(id);
  previewPost();
  observer?.disconnect();
  if('IntersectionObserver' in window){
    observer=new IntersectionObserver(items=>{
      if(items.some(i=>i.isIntersecting)&&id===active.id){
        observer.disconnect();loadForum();
      }
    },{rootMargin:'160px'});
    observer.observe(el('forum'));
  }else if(typeof fetch==='function')loadForum();
}
el('refreshPosts').onclick=()=>{if(active.id>=9)loadForum(true)};

const course='SFT201';
const commentsEndpoint='https://script.google.com/macros/s/AKfycby31KnadX_UzmJT46y1SARwfEZnBnQMocWurpzn4Ti2hAu12NojXkuxD_v84kyhK95x1w/exec';
function prepareRoom(id){
  const f=session().forum??={items:[],total:0,more:false,draft:'',name:'',status:'',sending:false};
  el('nickname').value=f.name;
  setChallenge(f.challenge);
  if(f.loaded||f.items.length)renderPosts(f);
}
function setChallenge(ch){
  el('sumLabel').textContent=ch?'Verifikasi · '+ch.a+' + '+ch.b+' = ?':'Verifikasi';
  el('sumInput').value='';
}
function renderPosts(f){
  el('totalPosts').textContent=f.total+' komentar';
  el('morePosts').hidden=!f.more;
  el('posts').replaceChildren(...f.items.map(p=>{
    const article=makePost(p.name,p.body,p.time), content=article.lastChild;
    const badge=make('small',p.reply?'Balasan':'Ulasan');
    badge.style.cssText='display:inline-block;margin:0 8px 0 0;border-radius:6px;background:#fff0e2;color:#89330d;padding:2px 7px;font-weight:650';
    content.prepend(badge);
    if(p.reply){
      const ref=f.items.find(x=>x.id===p.reply);
      const context=make('div',ref?'Membalas '+ref.name+' · '+ref.body.slice(0,95)+(ref.body.length>95?'…':''):'Balasan untuk komentar sebelumnya');
      context.className='replyRef';content.querySelector('p').before(context);
    }
    const reply=make('button','Balas');
    reply.className='replyButton';reply.setAttribute('aria-label','Balas komentar '+p.name);
    reply.onclick=()=>{
      if(f.sending)return;
      f.reply=p;f.status='';previewPost();el('review').focus();
      el('replyBox').scrollIntoView({block:'center'});
    };
    content.append(reply);return article;
  }));
  if(!f.total)forumStatus('Belum ada komentar. Jadilah yang pertama berbagi di '+lessonCode(active.id)+'.','empty');
  else forumStatus('');
}
async function requestForum(suffix,options={}){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),30000);
  try{
    const result=await fetch(commentsEndpoint+suffix,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,...options});
    if(!result.ok)throw Error('service');
    return await result.json();
  }finally{clearTimeout(timeout)}
}
async function loadForum(force=false,more=false){
  const id=active.id,f=session().forum;
  if(f.loading||f.sending||(!force&&Date.now()-f.loaded<60000))return;
  f.loading=true;
  const cursor=more?f.items.at(-1)?.time:0;
  forumStatus('Memuat komentar…');previewPost();
  try{
    const data=await requestForum('?course='+course+'&lesson='+id+(cursor?'&before='+cursor:''));
    if(!data.ok||data.lesson!==id||!Array.isArray(data.items)||!data.key)throw Error('room');
    f.items=cursor?[...f.items,...data.items]:data.items;
    f.total=data.total;f.more=data.more;f.loaded=Date.now();
    f.challenge={key:data.key,a:data.a,b:data.b};
    if(active.id===id){setChallenge(f.challenge);renderPosts(f)}
  }catch{
    if(active.id===id)forumStatus('Komentar belum dapat dimuat. Periksa koneksi, lalu pilih Perbarui. Draf Anda tetap ada selama halaman terbuka.','error');
  }finally{f.loading=false;if(active.id===id)previewPost()}
}
el('morePosts').onclick=()=>loadForum(true,true);
window.addEventListener('online',()=>{if(active?.id>=9&&!el('forum').hidden)loadForum(true)});
const sendErrors={
 answer:'Verifikasi salah atau sudah kedaluwarsa. Coba hitungan baru.',
 format:'Periksa isi komentar dan nama samaran. Batas komentar 800 karakter.',
 personal:'Hapus tautan, nomor telepon, atau alamat surel dari komentar dan nama.',
 duplicate:'Komentar yang sama baru saja dikirim. Periksa daftar komentar.',
 reply:'Komentar yang hendak dibalas sudah tidak tersedia. Batalkan balasan.',
 busy:'Terlalu banyak kiriman. Coba lagi sebentar.',
 full:'Ruang penyimpanan penuh. Hubungi pengelola kelas.'
};
el('sendPost').onclick=async()=>{
  const id=active.id,f=session().forum;
  const text=previewPost();
  if(f.sending||f.loading||el('sendPost').disabled)return;
  const payload={course,kind:'ulasan',lesson:id,name:f.name.trim(),body:text,reply:f.reply?.id||'',key:f.challenge.key,answer:el('sumInput').value.trim(),website:el('website').value};
  f.sending=true;f.error=false;f.status='Menunggu konfirmasi penyimpanan…';previewPost();
  try{
    const data=await requestForum('',{method:'POST',body:JSON.stringify(payload)});
    if(!data.ok||data.lesson!==id||!data.item?.id)throw Error(data.error||'save');
    f.draft='';
    f.reply=null;f.status='Komentar berhasil diterbitkan di '+lessonCode(id)+'.';
    f.items.unshift(data.item);f.total++;f.challenge=null;
    if(active.id===id){renderPosts(f);setChallenge(null)}
  }catch(e){
    f.error=true;
    f.status=sendErrors[e.message]||'Kiriman belum terkonfirmasi. Periksa daftar komentar sebelum mencoba lagi.';
  }finally{
    f.sending=false;f.loaded=0;
    if(active.id===id){previewPost();await loadForum(true)}
  }
};

function showFoundationForum(m){
 observer?.disconnect();session().forum??={items:[],total:0,more:false,draft:'',name:'',status:'',sending:false};
 el('forumLesson').textContent=lessonCode(m.id)+' · '+m.title;
 el('promptPost').textContent='Bagaimana perubahan salah satu parameter memengaruhi hasil simulasi?';
 el('totalPosts').textContent='Ruang diskusi';
 el('posts').replaceChildren();el('morePosts').hidden=true;
 el('replyBox').hidden=true;el('review').value='';el('nickname').value='';el('sumInput').value='';
 el('charCount').textContent='';el('sendStatus').textContent='';
 el('sumLabel').textContent='Verifikasi';
 for(const id of ['review','nickname','sumInput','sendPost','refreshPosts','cancelReply'])el(id).disabled=true;
 forumStatus('Ulasan bersama belum tersedia untuk pertemuan ini. Gunakan catatan uji pribadi pada simulasi.','empty');
}
function showFoundationSources(m){
 const box=el('foundation-case-list');box.replaceChildren();
 for(const c of globalThis.SFTFoundationCases.filter(x=>x.meeting===m.id)){
   const article=make('article');article.className='card foundation-case';
   const left=make('div');left.append(make('h3',c.title),make('p',c.summary));
   const a=make('a','Sumber asli ↗');a.href=c.source_url;a.target='_blank';a.rel='noopener noreferrer';left.append(a);
   const link=make('a');link.href=c.source_url;link.target='_blank';link.rel='noopener noreferrer';
   const im=make('img');im.src=c.qr;im.alt='QR sumber asli '+c.title;im.width=96;im.height=96;link.append(im);article.append(left,link);box.append(article);
 }
}
