# SFT 201 · Jaringan Komputer

Simulator pendamping untuk **Pertemuan 09–15**. Pertemuan 01–08 dan UAS tidak termasuk.

## Cara menjalankan

Unduh `index.html` melalui tombol **Download raw file** di GitHub, lalu buka dengan browser. Tidak perlu server, login ke simulator, atau koneksi internet untuk menjalankan latihan. Internet diperlukan untuk membuka rujukan dan menggunakan ruang komentar.

| Pertemuan | Skenario |
| --- | --- |
| 09 | Perencanaan kapasitas, topologi, dan alamat LAN |
| 10 | Memisahkan perolehan konfigurasi DHCP dari resolusi DNS |
| 11 | Integrasi dan verifikasi jalur LAN |
| 12 | Membedakan port akses, trunk, dan keanggotaan VLAN |
| 13 | Memeriksa rute statis pergi dan pulang |
| 14 | Menentukan titik gagal dari gejala konektivitas |
| 15 | Menilai segmentasi dan kebijakan hak akses minimum |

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
