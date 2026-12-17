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

Pilih pertemuan, ubah satu pilihan, lalu bandingkan indikator dan diagram. Pilih **Atur ulang** untuk mengembalikan kondisi awal. Tautan fragmen seperti `#p12` membuka pertemuan yang sesuai ketika berkas disajikan sebagai halaman web.

## Lingkup dan verifikasi

Ini model pembelajaran sintetis, bukan peniruan jaringan operasional atau pengganti Cisco Packet Tracer. Simulator tidak mengirim paket maupun mengambil data jaringan nyata. Sumber resmi tercantum per modul. Berkas praktikum Packet Tracer dikelola terpisah; repo ini tidak memuat kredensial, data mahasiswa, atau soal ujian.

Kode pengembangan ada di `src/` dan pemeriksaan browser di `tests/`. Chromium memeriksa tujuh modul pada viewport 390 dan 1440 piksel, termasuk 146 kombinasi parameter, navigasi, perubahan indikator, dan pengaturan ulang. Untuk membangun ulang, jalankan `python3 src/build.py`, lalu salin hasil `SFT201-Simulasi-P09-P15.html` ke `index.html`.

## Panduan Packet Tracer

Di setiap modul, buka **Panduan Cisco Packet Tracer** untuk langkah konfigurasi, uji hasil, dan bukti yang perlu disimpan. Panduan P09–P11 dilengkapi cuplikan Packet Tracer dari arsip kelas. P12–P15 masih menggunakan skema rancangan yang diberi label; skema bukan screenshot aplikasi. Tangkapan layar P09–P11 sudah tertanam dalam `index.html`, sehingga ikut tersedia tanpa internet. Panduan tidak menyertakan file praktikum atau ujian.
