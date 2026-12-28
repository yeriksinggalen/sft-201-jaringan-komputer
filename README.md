# SFT 201 · Jaringan Komputer

[**Buka simulasi**](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/) · 14 pertemuan reguler

## Mulai dari satu percobaan

1. Buka daftar pertemuan lengkap pada halaman mana pun: P01–P07 dan P09–P15. Pada P09–P15, gunakan juga pilihan pertemuan atau **Cari topik** untuk menjangkau seluruh modul.
2. Buka **Bandingkan dua percobaan**. Catat kondisi awal dan hasil A. Ubah satu pilihan di simulasi, lalu catat hasil B dengan ukuran yang sama.
3. Jelaskan perubahan berdasarkan bukti. Unduh catatan pribadi sebelum memuat ulang atau berpindah halaman. Catatan ini tidak dikirim ke forum.

Komentar dan ulasan yang sengaja dikirim dapat dibaca publik. Gunakan nama samaran dan hindari NIM, nomor kontak, serta data pribadi.

## Peta belajar

| Pertemuan | Alur konsep | Pertanyaan pengamatan |
| --- | --- | --- |
| [P01 · Komunikasi Data, OSI dan TCP/IP](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p01) | Payload → Header → Frame | Bagaimana lapisan menambah overhead? |
| [P02 · Topologi, Media dan Perangkat](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p02) | Node → Link → Jalur | Apakah jalur lain masih tersedia setelah link terputus? |
| [P03 · Ethernet dan Switching](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p03) | MAC sumber → Tabel → Port | Kapan switch melakukan flooding? |
| [P04 · Protokol dan Layanan](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p04) | Protokol → Port → Layanan | Apakah akses tergantung jalur atau layanan? |
| [P05 · Jaringan LAN Dasar](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p05) | Host → Switch → Gateway | Kapan gateway dibutuhkan? |
| [P06 · IPv4 dan CIDR](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p06) | Prefix → Network → Host | Berapa alamat host yang tersedia? |
| [P07 · Subnetting dan IPv6](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p07) | Kebutuhan → Blok → Sisa | Bagaimana kebutuhan menentukan ukuran subnet? |
| [P09 · Kapasitas LAN](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p09) | Perangkat → Subnet → Sisa alamat | Berapa banyak perangkat tambahan yang masih dapat dilayani? |
| [P10 · DHCP dan DNS](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p10) | Konfigurasi IP → Akses lewat IP → Resolusi nama | Jika alamat IP dapat dijangkau tetapi nama gagal, layanan apa yang perlu diperiksa? |
| [P11 · Integrasi LAN](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p11) | Klien → Gateway → Server | Di tahap mana paket berhenti saat satu konfigurasi berubah? |
| [P12 · VLAN dan trunk](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p12) | Port akses → Trunk → VLAN tujuan | Mengapa koneksi fisik saja belum menjamin komunikasi satu VLAN? |
| [P13 · Routing](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p13) | Permintaan → Tujuan → Balasan | Apakah paket yang berhasil tiba di tujuan selalu mendapat balasan? |
| [P14 · Diagnosis](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p14) | Gejala → Hasil uji → Titik gagal | Bukti mana yang paling mempersempit dugaan penyebab gangguan? |
| [P15 · Hak akses](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p15) | Zona asal → Kebijakan → Layanan | Apakah kebijakan membatasi akses terlarang sambil menjaga layanan yang diperlukan? |

## Cara menjalankan

Buka `index.html` secara daring, atau unduh seluruh repository agar navigasi P01–P15 beserta materi awal dan aset QR tersedia secara lokal. Tautan lama seperti `index.html#p09` tetap aktif. Tidak perlu login atau koneksi internet untuk simulasi inti. Internet diperlukan untuk membuka rujukan dan menggunakan ruang komentar P09–P15.

## Materi awal P01–P07

Seluruh 14 pertemuan menggunakan renderer, navigasi, alur belajar, pengaturan, perbandingan, evaluasi dan tampilan SFT 201 yang sama di index.html. P01–P07 tetap memuat lima kasus nyata dan QR sumber per pertemuan; model aslinya tidak berubah. Ulasan bersama untuk P01–P07 belum didukung layanan komentar, sehingga formulir dinonaktifkan; P09–P15 mempertahankan ruang komentar asli. Tautan materi-awal.html tetap mengalihkan ke pertemuan yang sama. Jalankan `python3 src/build.py` untuk membangun dan `node tests/materi-awal-model-test.cjs` untuk menguji model dasar.

## Menggunakan simulator P09–P15

1. Pilih pertemuan P09–P15. Tautan seperti [P13](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p13) membuka modul secara langsung.
2. Dalam **Eksplorasi**, pilih **Simpan sebagai acuan** dan ubah satu pengaturan. Gunakan **Telusuri** atau tombol panah untuk melihat bukti per tahap. Di P13, jalur atas menunjukkan permintaan dan jalur bawah menunjukkan balasan.
3. Buka **Bandingkan hasil**, lalu pilih **Unduh catatan uji** untuk menyimpan konfigurasi dan hasil dalam berkas teks. Acuan setiap pertemuan bertahan selama halaman tetap terbuka tanpa dimuat ulang. **Atur ulang** memulihkan konfigurasi dan acuan awal.
4. Pilih **Latihan diagnosis** untuk mencoba satu dari 15 kasus. Setelah jawaban tepat, pilih **Uji solusi di simulator** untuk mengganti acuan dengan kondisi awal kasus dan membandingkannya dengan hasil perubahan. Gunakan **Ganti kasus** untuk melanjutkan ke kasus lain dalam pertemuan yang sama.

## Komentar dan ulasan

Setiap pertemuan memiliki ruang tersendiri. Isi **Ulasan Anda**, jawab penjumlahan, lalu pilih **Kirim komentar**. Gunakan **Balas** untuk menanggapi kiriman lain. Tombol **Perbarui** memuat kiriman terbaru.

Peserta dapat mengosongkan nama samaran agar tampil sebagai Anonim. Nama samaran tidak diverifikasi. Pesan yang dikirim bersifat publik. Jangan sertakan identitas, data kontak atau tautan. Maksimal 800 karakter per komentar dan 30 karakter untuk nama samaran. Catatan uji dan konfigurasi simulasi tetap berada di perangkat.

Komentar disimpan di properti proyek Google Apps Script khusus SFT 201. Pemilik dapat meninjau konten melalui Project Settings → Script Properties. Setiap properti komentar memiliki awalan p, nomor pertemuan, dan ID komentar. Apabila kapasitas tercapai, layanan menolak kiriman baru tanpa menghapus riwayat. Untuk menguji perilaku antarmuka dengan dua sesi lokal, jalankan `node tests/comments-test.cjs` dengan jsdom terpasang. Pengujian ini memakai layanan tiruan sehingga tidak memublikasikan data uji.

## Rekap lintas mata kuliah

[Rekap belajar dan diskusi](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/rekap.html) merangkum kiriman publik dari delapan mata kuliah. Filter berdasarkan mata kuliah, pertemuan, jenis, atau kata kunci. Tombol Unduh CSV menyertakan hasil yang sesuai filter. Angka merupakan jumlah kiriman sukarela, bukan jumlah peserta atau nilai. Layanan Apps Script memakai properti terpisah untuk setiap mata kuliah dan pertemuan.

## Lingkup dan verifikasi

Ini model pembelajaran sintetis, bukan peniruan jaringan operasional atau pengganti Cisco Packet Tracer. Simulator tidak mengirim paket maupun mengambil data jaringan nyata. Sumber resmi tercantum per modul. Berkas praktikum Packet Tracer dikelola terpisah; repo ini tidak memuat kredensial, data mahasiswa, atau soal ujian.

Kode pengembangan ada di `src/` dan pemeriksaan browser di `tests/`. `browser-test.js` memeriksa tujuh modul, navigasi, indikator, dan pengaturan ulang. `lab-test.js` memeriksa 146 kombinasi parameter dan 15 kasus. `guide-browser-test.js` memeriksa panduan dan gambar. Jalankan skrip ini pada salinan lokal halaman untuk menguji perubahan. Untuk membangun ulang, jalankan `python3 src/build.py`, lalu salin hasil `SFT201-Simulasi-P09-P15.html` ke `index.html`.

## Panduan Packet Tracer

Di setiap modul, buka **Panduan Cisco Packet Tracer** untuk langkah konfigurasi, uji hasil, dan bukti yang perlu disimpan. Panduan P09–P11 dilengkapi cuplikan Packet Tracer dari arsip kelas. P12–P15 masih menggunakan skema rancangan yang diberi label; skema bukan screenshot aplikasi. Tangkapan layar P09–P11 sudah tertanam dalam `index.html`, sehingga ikut tersedia tanpa internet. Panduan tidak menyertakan file praktikum atau ujian.
