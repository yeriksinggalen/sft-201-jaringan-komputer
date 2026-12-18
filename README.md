# SFT 201 · Jaringan Komputer

[**Buka simulasi**](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/) · 7 pertemuan reguler

## Mulai dari satu percobaan

1. Pilih topik pada tabel atau gunakan **Cari topik** di dalam simulasi. Baca pertanyaan fokus dan ikuti tiga konsep yang ditampilkan.
2. Buka **Bandingkan dua percobaan**. Catat kondisi awal dan hasil A. Ubah satu pilihan di simulasi, lalu catat hasil B dengan ukuran yang sama.
3. Jelaskan perubahan berdasarkan bukti. Unduh catatan pribadi sebelum memuat ulang atau berpindah halaman. Catatan ini tidak dikirim ke forum.

Komentar dan ulasan yang sengaja dikirim dapat dibaca publik. Gunakan nama samaran dan hindari NIM, nomor kontak, serta data pribadi.

## Peta belajar

| Pertemuan | Alur konsep | Pertanyaan pengamatan |
| --- | --- | --- |
| [P09 · Kapasitas LAN](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p09) | Perangkat → Subnet → Sisa alamat | Berapa banyak perangkat tambahan yang masih dapat dilayani? |
| [P10 · DHCP dan DNS](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p10) | Konfigurasi IP → Akses lewat IP → Resolusi nama | Jika alamat IP dapat dijangkau tetapi nama gagal, layanan apa yang perlu diperiksa? |
| [P11 · Integrasi LAN](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p11) | Klien → Gateway → Server | Di tahap mana paket berhenti saat satu konfigurasi berubah? |
| [P12 · VLAN dan trunk](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p12) | Port akses → Trunk → VLAN tujuan | Mengapa koneksi fisik saja belum menjamin komunikasi satu VLAN? |
| [P13 · Routing](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p13) | Permintaan → Tujuan → Balasan | Apakah paket yang berhasil tiba di tujuan selalu mendapat balasan? |
| [P14 · Diagnosis](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p14) | Gejala → Hasil uji → Titik gagal | Bukti mana yang paling mempersempit dugaan penyebab gangguan? |
| [P15 · Hak akses](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p15) | Zona asal → Kebijakan → Layanan | Apakah kebijakan membatasi akses terlarang sambil menjaga layanan yang diperlukan? |

## Cara menjalankan

Unduh `index.html` melalui tombol **Download raw file** di GitHub, lalu buka dengan browser. Tidak perlu server, login ke simulator, atau koneksi internet untuk menjalankan latihan. Internet diperlukan untuk membuka rujukan dan menggunakan ruang komentar.

## Menggunakan simulator

1. Pilih pertemuan P09–P15. Tautan seperti [P13](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/#p13) membuka modul secara langsung.
2. Dalam **Eksplorasi**, pilih **Simpan sebagai acuan** dan ubah satu pengaturan. Gunakan **Telusuri** atau tombol panah untuk melihat bukti per tahap. Di P13, jalur atas menunjukkan permintaan dan jalur bawah menunjukkan balasan.
3. Buka **Bandingkan hasil**, tuliskan kesimpulan, lalu pilih **Unduh catatan uji** untuk menyimpan konfigurasi dan hasil dalam berkas teks. Acuan dan kesimpulan setiap pertemuan bertahan selama halaman tetap terbuka tanpa dimuat ulang. **Atur ulang** memulihkan konfigurasi dan acuan awal.
4. Pilih **Latihan diagnosis** untuk mencoba satu dari 15 kasus. Setelah jawaban tepat, pilih **Uji solusi di simulator** untuk mengganti acuan dengan kondisi awal kasus dan membandingkannya dengan hasil perubahan. Gunakan **Ganti kasus** untuk melanjutkan ke kasus lain dalam pertemuan yang sama.

## Komentar dan ulasan

Setiap pertemuan memiliki ruang tersendiri. **Kesimpulan saya** muncul sebagai pratinjau pribadi. Untuk membagikannya, jawab penjumlahan lalu tekan **Kirim kesimpulan sebagai komentar**. Pilih **Tulis ulasan lain** untuk menulis pesan terpisah, atau **Balas** di bawah komentar peserta lain. Tombol **Perbarui** memuat kiriman terbaru.

Peserta dapat mengosongkan nama samaran agar tampil sebagai Anonim. Nama samaran tidak diverifikasi. Pesan yang dikirim bersifat publik. Jangan sertakan identitas, data kontak atau tautan. Maksimal 800 karakter per komentar dan 30 karakter untuk nama samaran. Catatan uji dan konfigurasi simulasi tetap berada di perangkat.

Komentar disimpan di properti proyek Google Apps Script khusus SFT 201. Pemilik dapat meninjau konten melalui Project Settings → Script Properties. Setiap properti komentar memiliki awalan p, nomor pertemuan, dan ID komentar. Apabila kapasitas tercapai, layanan menolak kiriman baru tanpa menghapus riwayat. Untuk menguji perilaku antarmuka dengan dua sesi lokal, jalankan `node tests/comments-test.cjs` dengan jsdom terpasang. Pengujian ini memakai layanan tiruan sehingga tidak memublikasikan data uji.

## Rekap lintas mata kuliah

[Rekap belajar dan diskusi](https://yeriksinggalen.github.io/sft-201-jaringan-komputer/rekap.html) merangkum kiriman publik dari delapan mata kuliah. Filter berdasarkan mata kuliah, pertemuan, jenis, atau kata kunci. Tombol Unduh CSV menyertakan hasil yang sesuai filter. Angka merupakan jumlah kiriman sukarela, bukan jumlah peserta atau nilai. Layanan Apps Script memakai properti terpisah untuk setiap mata kuliah dan pertemuan.

## Lingkup dan verifikasi

Ini model pembelajaran sintetis, bukan peniruan jaringan operasional atau pengganti Cisco Packet Tracer. Simulator tidak mengirim paket maupun mengambil data jaringan nyata. Sumber resmi tercantum per modul. Berkas praktikum Packet Tracer dikelola terpisah; repo ini tidak memuat kredensial, data mahasiswa, atau soal ujian.

Kode pengembangan ada di `src/` dan pemeriksaan browser di `tests/`. `browser-test.js` memeriksa tujuh modul, navigasi, indikator, dan pengaturan ulang. `lab-test.js` memeriksa 146 kombinasi parameter dan 15 kasus. `guide-browser-test.js` memeriksa panduan dan gambar. Jalankan skrip ini pada salinan lokal halaman untuk menguji perubahan. Untuk membangun ulang, jalankan `python3 src/build.py`, lalu salin hasil `SFT201-Simulasi-P09-P15.html` ke `index.html`.

## Panduan Packet Tracer

Di setiap modul, buka **Panduan Cisco Packet Tracer** untuk langkah konfigurasi, uji hasil, dan bukti yang perlu disimpan. Panduan P09–P11 dilengkapi cuplikan Packet Tracer dari arsip kelas. P12–P15 masih menggunakan skema rancangan yang diberi label; skema bukan screenshot aplikasi. Tangkapan layar P09–P11 sudah tertanam dalam `index.html`, sehingga ikut tersedia tanpa internet. Panduan tidak menyertakan file praktikum atau ujian.
