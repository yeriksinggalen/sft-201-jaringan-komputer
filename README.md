# SFT 201 · Jaringan Komputer

Simulator pendamping untuk **Pertemuan 09–15**. Pertemuan 01–08 dan UAS tidak termasuk.

## Cara menjalankan

Unduh `index.html` melalui tombol **Download raw file** di GitHub, lalu buka dengan browser. Tidak perlu server, login ke simulator, atau koneksi internet untuk menjalankan latihan. Internet hanya diperlukan untuk membuka rujukan.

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

## Lingkup dan verifikasi

Ini model pembelajaran sintetis, bukan peniruan jaringan operasional atau pengganti Cisco Packet Tracer. Simulator tidak mengirim paket maupun mengambil data jaringan nyata. Sumber resmi tercantum per modul. Berkas praktikum Packet Tracer dikelola terpisah; repo ini tidak memuat kredensial, data mahasiswa, atau soal ujian.

Kode pengembangan ada di `src/` dan pemeriksaan browser di `tests/`. `browser-test.js` memeriksa tujuh modul, navigasi, indikator, dan pengaturan ulang. `lab-test.js` memeriksa 146 kombinasi parameter dan 15 kasus. `guide-browser-test.js` memeriksa panduan dan gambar. Jalankan skrip ini pada salinan lokal halaman untuk menguji perubahan. Untuk membangun ulang, jalankan `python3 src/build.py`, lalu salin hasil `SFT201-Simulasi-P09-P15.html` ke `index.html`.

## Panduan Packet Tracer

Di setiap modul, buka **Panduan Cisco Packet Tracer** untuk langkah konfigurasi, uji hasil, dan bukti yang perlu disimpan. Panduan P09–P11 dilengkapi cuplikan Packet Tracer dari arsip kelas. P12–P15 masih menggunakan skema rancangan yang diberi label; skema bukan screenshot aplikasi. Tangkapan layar P09–P11 sudah tertanam dalam `index.html`, sehingga ikut tersedia tanpa internet. Panduan tidak menyertakan file praktikum atau ujian.
