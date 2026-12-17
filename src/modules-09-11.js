// SFT 201 P09–P11. Parameter, alamat, dan hasil merupakan model kelas sintetis.
globalThis.SFTModules.push({
  id:9,title:'Perencanaan Kapasitas dan Topologi LAN',
  intro:'Rancang jaringan untuk dua ruang praktik. Tambahkan cadangan port dan alamat, lalu amati apakah topologi dan subnet masih mencukupi. Semua jumlah dan alamat dalam skenario ini sintetis.',
  source:['Cisco: Campus LAN and Wireless LAN Solution Design Guide','https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'],
  controls:[
    ['size','Perangkat per ruang',[['12','12 perangkat'],['22','22 perangkat'],['30','30 perangkat']]],
    ['capacity','Port switch per ruang',[['24','24 port'],['48','48 port']]],
    ['reserve','Cadangan pertumbuhan',[['20','20%'],['0','0%'],['35','35%']]],
    ['prefix','Subnet per ruang',[['27','/27'],['28','/28'],['26','/26']]]
  ],
  run(s={}){
    const size=Number(s.size||12), cap=Number(s.capacity||24), reserve=Number(s.reserve||20), prefix=Number(s.prefix||27);
    const forecast=Math.ceil(size*(1+reserve/100)), ports=cap-1, addresses=2**(32-prefix)-3;
    const portOK=forecast<=ports, subnetOK=forecast<=addresses, max=Math.min(ports,addresses);
    return {
      nodes:['Klien Ruang A','Switch A','Distributor / Gateway','Switch B','Klien Ruang B'],
      links:[[0,1,portOK&&subnetOK],[1,2,true],[2,3,true],[3,4,portOK&&subnetOK]],
      metrics:[['Perangkat proyeksi',forecast+' per ruang'],['Port klien',ports+' per ruang'],['Alamat klien',addresses+' per ruang'],['Kapasitas efektif',max+' klien per ruang'],['Kelayakan',portOK&&subnetOK?'Keduanya mencukupi':'Kurang '+(!portOK&&!subnetOK?'port dan alamat':!portOK?'port':'alamat')]],
      bars:[['Pemakaian port',Math.min(100,Math.round(100*forecast/ports))],['Pemakaian alamat',Math.min(100,Math.round(100*forecast/addresses))]],
      steps:['Hitung proyeksi per ruang: '+size+' perangkat × '+(100+reserve)+'% dibulatkan ke atas menjadi '+forecast+'.','Sediakan subnet terpisah dengan prefiks /'+prefix+' untuk tiap ruang. Dalam model IPv4 ini satu alamat host dicadangkan bagi gateway.','Switch A dan B masing-masing memakai satu port untuk uplink ke distributor. Diagram menunjukkan kecukupan rencana, bukan status kabel sebenarnya.'],
      takeaway:portOK&&subnetOK?'Uji opsi cadangan yang lebih besar. Rencana menampung kebutuhan hanya jika kapasitas fisik dan alamat sama-sama cukup.':'Perbaiki batas terkecil terlebih dahulu. Menambah port tidak menyelesaikan kekurangan alamat, dan sebaliknya.'
    };
  }
});

globalThis.SFTModules.push({
  id:10,title:'Layanan DHCP dan DNS',
  intro:'Amati bagaimana klien memperoleh konfigurasi jaringan dan menemukan nama layanan. Simulasi ini tidak mengirim paket atau melakukan kueri DNS; nama dan angka hanya untuk latihan.',
  source:['IETF RFC 2132: DHCP Options and BOOTP Vendor Extensions','https://datatracker.ietf.org/doc/html/rfc2132'],
  controls:[
    ['pool','Alamat DHCP yang tersisa',[['12','12 alamat'],['4','4 alamat'],['0','Tidak ada alamat']]],
    ['clients','Klien yang baru bergabung',[['8','8 klien'],['4','4 klien'],['16','16 klien']]],
    ['resolver','Resolver DNS yang diberikan DHCP',[['ok','Resolver dapat dijangkau'],['off','Resolver tidak dapat dijangkau']]],
    ['record','Rekaman nama layanan',[['present','Tersedia'],['absent','Tidak tersedia']]]
  ],
  run(s={}){
    const pool=Number(s.pool??12), clients=Number(s.clients||8), leases=Math.min(pool,clients);
    const resolver=s.resolver!=='off', record=s.record!=='absent', resolved=resolver&&record?leases:0;
    const reason=leases===0?'Belum ada klien dengan lease':!resolver?'Resolver tidak terjangkau':!record?'Rekaman nama tidak tersedia':'Nama dapat ditemukan';
    return {
      nodes:['Klien baru','Switch akses','Server DHCP','Resolver DNS','Layanan lab.test'],
      links:[[0,1,true],[1,2,leases>0],[1,3,leases>0&&resolver],[3,4,resolved>0]],
      metrics:[['Lease diterima',leases+' dari '+clients],['Klien menunggu alamat',String(clients-leases)],['Resolusi nama berhasil',resolved+' dari '+clients],['Status DNS',reason]],
      bars:[['Klien dengan lease',Math.round(100*leases/clients)],['Klien bisa menemukan nama',Math.round(100*resolved/clients)]],
      steps:['Klien baru meminta konfigurasi DHCP. Simulasi membagikan maksimum satu lease per klien sampai '+pool+' alamat tersedia habis.','Pada DHCPv4, opsi 6 menyampaikan alamat resolver DNS; opsi tersebut bukan rekaman nama untuk layanan yang diminta.','Klien dengan lease dapat mencoba menemukan nama lab.test. Resolver harus dapat dijangkau dan rekaman harus tersedia. Nama dan hasil hanya dihitung dalam model.'],
      takeaway:resolved===clients?'Berhasil memperoleh alamat tidak sama dengan berhasil menemukan nama. Ubah kondisi resolver atau rekaman untuk membandingkannya.':'Pisahkan diagnosis perolehan alamat, keterjangkauan resolver, dan ketersediaan rekaman agar tidak salah memperbaiki layanan.'
    };
  }
});

globalThis.SFTModules.push({
  id:11,title:'Integrasi dan Verifikasi LAN',
  intro:'Verifikasi jaringan dua VLAN dari sisi pengguna: port yang tepat, jalur ke gateway, dan akses ke layanan internal. Ini model kebijakan sederhana yang seluruh konfigurasi dan hasilnya sintetis.',
  source:['Cisco: Configure Inter-VLAN Routing with Catalyst Switches','https://www.cisco.com/c/en/us/support/docs/lan-switching/inter-vlan-routing/41260-189.html'],
  controls:[
    ['segment','VLAN pada port klien',[['20','VLAN 20 (Ruang Praktik)'],['30','VLAN 30 (Ruang Tamu)']]],
    ['uplink','Jalur VLAN menuju gateway',[['both','VLAN 20 dan 30 tersedia'],['only20','Hanya VLAN 20 tersedia'],['none','Kedua jalur belum tersedia']]],
    ['service','Layanan internal yang diuji',[['guide','Panduan kelas (VLAN 20 dan 30)'],['archive','Arsip latihan (hanya VLAN 20)']]],
    ['health','Status aplikasi',[['ready','Aktif'],['maintenance','Dalam pemeliharaan']]]
  ],
  run(s={}){
    const vlan=s.segment||'20', uplink=s.uplink||'both', service=s.service||'guide', healthy=s.health!=='maintenance';
    const gateway=uplink==='both'||(uplink==='only20'&&vlan==='20'), allowed=service==='guide'||vlan==='20';
    const serviceRoute=gateway&&allowed, served=serviceRoute&&healthy;
    return {
      nodes:['Klien VLAN '+vlan,'Switch akses','Gateway antar-VLAN','Kebijakan layanan',service==='guide'?'Panduan kelas':'Arsip latihan'],
      links:[[0,1,true],[1,2,gateway],[2,3,gateway],[3,4,served]],
      metrics:[['VLAN klien',vlan],['Gateway',gateway?'Terjangkau':'Tidak terjangkau'],['Kebijakan akses',allowed?'Diizinkan untuk VLAN ini':'Dibatasi untuk VLAN ini'],['Status uji layanan',served?'Layanan berfungsi':!gateway?'Jalur belum tersedia':!allowed?'Akses memang dibatasi':'Aplikasi dalam pemeliharaan']],
      bars:[['Port klien',100],['Jalur menuju gateway',gateway?100:0],['Jalur yang diizinkan',serviceRoute?100:0],['Uji layanan internal',served?100:0]],
      steps:['Cocokkan VLAN port klien dengan ruang yang dimaksud; perangkat pada VLAN lain memiliki cakupan akses berbeda.','Verifikasi jalur VLAN ke gateway sebelum menilai layanan antar-subnet.','Jika gateway terjangkau, bandingkan kebijakan dengan layanan yang diuji; penolakan yang sesuai aturan bukan gangguan.','Periksa status aplikasi setelah jalur dan kewenangan diketahui. Diagram merekam checklist, bukan hasil pengukuran jaringan sungguhan.'],
      takeaway:served?'Simpan hasil verifikasi per lapisan. Uji VLAN tamu dengan kedua layanan untuk memastikan kebijakan berjalan sesuai rencana.':'Mulai dari kondisi pertama yang tidak terpenuhi. Jangan menyamaratakan gangguan jalur, pembatasan sesuai kebijakan, dan status aplikasi.'
    };
  }
});
