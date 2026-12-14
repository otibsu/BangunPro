# BangunPro 1.1 — Professional Building Designer

Rancang rumah, hitung biaya, wujudkan bangunan.

Aplikasi web tahap awal berdasarkan Master Prompt BangunPro. Ini adalah versi konseptual yang dapat diedit, bukan perangkat CAD/BIM konstruksi tersertifikasi. Harga dan koefisien awal hanya simulasi. RAB yang belum lengkap ditandai; pondasi, struktur, rangka atap, listrik, sanitasi dan pekerjaan lain memerlukan input manual dari data perencana. Tidak untuk menyatakan keamanan struktur atau kepatuhan izin.

## Jalankan

Tidak memerlukan npm install atau build. Gunakan HTTP(S), jangan membuka index.html melalui file:// karena modul ES dan service worker memerlukan server.

```sh
python -m http.server 8080
```

Buka `http://localhost:8080` di browser. Alternatif: gunakan ekstensi Live Server VS Code.

## Deploy GitHub Pages

1. Buat repositori GitHub bernama `BangunPro` (atau nama lain).
2. Ekstrak ZIP dan unggah seluruh isinya ke root repositori. Pastikan `index.html`, `style.css`, folder `js/` berada langsung di root, bukan di dalam folder ZIP tambahan.
3. Masuk ke Settings > Pages > Build and deployment. Pilih Deploy from a branch, `main`, `/ (root)`, lalu Save. Alternatif: pilih GitHub Actions dan gunakan workflow yang disertakan.
4. Setelah deployment selesai, buka URL yang diberikan GitHub Pages (biasanya `https://USERNAME.github.io/BangunPro/`).
5. Untuk PWA, gunakan menu browser Install app / Add to Home Screen jika tersedia. Cache lokal dapat digunakan setelah service worker berhasil terpasang. Uji akses offline pada perangkat sebelum mengandalkannya.

## Cara menggunakan

1. Proyek saya > Proyek baru. Pilih kanva kosong atau contoh tipe 45 pada lahan yang cukup.
2. Pada Desain, pilih + Ruang lalu tarik bidang persegi panjang pada grid. Pilih + Dinding lalu tarik garis antara dua titik. Ruang dan dinding adalah elemen terpisah; sesuaikan masing-masing saat mengubah geometri. Ruang adalah bidang bruto, bukan luas bersih otomatis. Gunakan satu garis untuk setiap dinding bersama.
3. Pilih + Pintu / + Jendela, lalu ketuk garis dinding. Pilih objek untuk mengubah posisi, ukuran dan material. Pengeditan numerik, undo/redo, zoom, pan, lantai, SVG tersedia.
4. Model 3D berasal dari objek yang sama. Seret untuk putar dan gunakan roda mouse untuk zoom. Potongan menunjukkan ruang; nonaktifkan potongan untuk melihat dinding penuh dan atap. Atap pelana, perisai, miring satu arah dan datar hanya mendukung tapak persegi panjang utuh pada lantai teratas. Model konseptual tidak menghitung rangka.
5. Harga & AHSP: ubah harga material, upah, koefisien, dan sumber. Harga kosong berarti belum diketahui. Koefisien yang digunakan tidak diklaim sebagai AHSP resmi. Jangan mencampur biaya langsung dengan biaya yang sudah memuat overhead.
6. RAB: tambah item manual dengan volume dan harga satuan dari perencana/penawaran. Periksa kategori yang belum dihitung. Biaya sementara tidak mencakup item yang belum diketahui; jangan jadikan sisa anggaran sementara sebagai kepastian biaya akhir.
7. Belanja material: rekap material dan upah pekerjaan otomatis. Item manual tidak memiliki rincian komponen sehingga tidak dimasukkan dalam daftar belanja. Kalkulator terpisah membantu menghitung keramik, bata, cat, beton berdasarkan dimensi, serta estimasi per m².
8. Pelaksanaan: catat pengeluaran aktual; angka penggunaan anggaran bukan progres fisik.
9. Ekspor proyek JSON untuk backup/transfer antarperangkat. CSV dapat dibuka di Excel; cetak/PDF menggunakan fitur browser. SVG denah bersifat konseptual dan belum mendukung skala cetak teknik terverifikasi.

## Arsitektur dan keputusan implementasi

- HTML/CSS/JavaScript ES modules tanpa React/Vite pada tahap ini agar mudah diunggah ke GitHub Pages tanpa instalasi dependency.
- SVG untuk denah. `model.js` menyimpan model geometri dan estimator. `view3d.js` mencoba memuat Three.js 0.160.1 dari jsDelivr saat jaringan tersedia. Jika gagal, renderer Canvas proyeksi 3D interaktif digunakan; bukan Three.js. CDN tidak dibundel karena jaringan npm/CDN tidak tersedia pada lingkungan pembuatan. Untuk penggunaan produksi, vendor file Three.js resmi berlisensi MIT ke repo dan ubah konstanta CDN pada `view3d.js` ke URL lokal. Three.js belum diuji dalam lingkungan ini.
- Penyimpanan proyek menggunakan localStorage (bukan IndexedDB) dengan ekspor JSON dan undo/redo dalam sesi. Data terpisah per proyek, tetapi tidak ada akun pengguna. Penghapusan data browser dapat menghapus proyek; lakukan backup JSON secara berkala.
- PWA menggunakan manifest dan service worker; mode offline belum diuji melalui browser dalam lingkungan ini.
- Data demo: 6×12 m lahan, 45 m² bidang ruang bruto, enam ruang termasuk kamar mandi. Denah adalah contoh konseptual, bukan desain terverifikasi. Harga demonstrasi tersedia pada `model.js`, termasuk koefisien dan sumber label simulasi.

## Status fitur

| Sudah diimplementasikan | Belum tersedia / tahap berikutnya |
| --- | --- |
| Proyek lokal, template tunggal, kanva kosong, salin/hapus, JSON | Firebase login, multi-role, kolaborasi, sinkronisasi, IndexedDB |
| SVG editor ruang persegi panjang/dinding/bukaan, input dimensi, multi-lantai, undo/redo, zoom, pan | Deteksi ruang otomatis, poligon bebas, generator denah, furnitur, MEP, drag objek, pinch zoom, library template lengkap |
| Visualisasi 3D Canvas, integrasi Three.js via CDN, potongan, atap pelana | Three.js offline vendor, walkthrough, collision, material texture, GLB, simulasi tahapan pembangunan |
| RAB dari dinding/lantai/plester/cat/pintu/jendela/plafon/penutup atap, harga dan koefisien, manual item | AHSP resmi terverifikasi, database alat, struktur rinci, optimizer anggaran, snapshot RAB permanen |
| Rekap belanja, kalkulator dasar, pengeluaran, CSV/JSON/SVG/print | XLSX asli, PDF terformat khusus, skala teknik, Gantt/Kurva S, inventori, laporan borongan |

## Pengujian

`npm test` menjalankan pengujian Node.js tanpa dependency. Hasil saat pembuatan: 8 lulus, 0 gagal (lihat TEST-RESULTS.txt). Pemeriksaan sintaks modul aplikasi juga lulus. Uji browser Playwright disertakan sebagai skenario awal; lingkungan pembuatan memblokir navigasi Chromium (ERR_BLOCKED_BY_ADMINISTRATOR), sehingga pengujian UI, WebGL, PWA dan perangkat nyata belum selesai. Jangan menyatakan versi ini siap produksi sebelum uji tersebut.

## Pembaruan

Pertahankan schema proyek dan ID. Jangan hapus localStorage. Untuk perubahan file aplikasi, ubah nama versi cache di `sw.js` dan uji kembali. Simpan backup JSON sebelum update. 

## Pembaruan V1.1

- Cadangkan setiap proyek melalui Ekspor proyek JSON sebelum update. Ekstrak patch ke root repositori V1.0, pertahankan folder `js/` dan `tests/`, commit dan deploy pada URL yang sama. Jangan hapus data situs/localStorage. Kunci penyimpanan dan schema 1 dipertahankan. Properti furnitur dan atap ditambahkan saat membuka proyek lama. Tutup semua tab aplikasi lama lalu buka ulang setelah deployment; bila cache lama masih aktif, lakukan reload.
- Template: buat proyek dengan kanva kosong atau pilih lantai kosong, lalu tekan Template dan pilih tipe 36, 45, 60 atau 72. Tidak menimpa lantai berisi objek.
- Pilih: ketuk objek untuk properti, tarik untuk memindahkan; dinding membawa bukaan, tetapi ruang dan dinding tetap objek terpisah. Pengubahan ukuran menggunakan panel properti. Gunakan grid dan pinch zoom.
- Furnitur: pilih + Furnitur, pilih jenis, ketuk pusat posisi. Panel properti mendukung dimensi, rotasi, duplikasi dan penghapusan. Furnitur merupakan ilustrasi, tidak masuk RAB. Warna lantai visual tidak mengubah harga; ubah harga pada Harga & AHSP.
- Atap: batalkan pilihan objek, aktifkan penutup atap dan pilih bentuk. Lihat 3D tanpa Potongan. Luas penutup atap disinkronkan dengan bidang 3D, tidak termasuk rangka, struktur, drainase, atau waterproofing.
- Layar penuh menggunakan overlay aplikasi agar tetap aktif saat mengedit; keluar melalui tombol atau Escape. 3D mendukung pinch dan scroll zoom.
- Fitur belum mencakup model tekstur fotorealistik, pengujian akses ruang otomatis, struktur terverifikasi, atau AHSP resmi.
- `npm test` menjalankan 21 unit test; browser test masih diblokir kebijakan lingkungan pengujian.
