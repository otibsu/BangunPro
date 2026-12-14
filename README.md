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

## V1.2 — Smart RAB Engine

**Pemasangan:** terapkan patch setelah V1.0 + V1.1. Ekspor cadangan JSON dari setiap proyek sebelum menimpa file. Salin isi ZIP ke root repositori dengan struktur folder tetap; commit dan deploy GitHub Pages. Tutup semua tab aplikasi lama sebelum membuka ulang supaya service worker lama dapat diganti. Penyimpanan lokal `bangunpro.projects.v1` dan schema proyek 1 tetap; `priceProfiles` diinisialisasi jika belum ada. Tidak perlu Firebase atau npm untuk menjalankan frontend. Jika menjalankan tes, gunakan Node.js 20+.

### Cara menggunakan

1. Pilih proyek, buka **Smart RAB**. Edit/tambah sumber daya (bahan, tenaga, alat). Harga merupakan harga per satuan dasar. Isi kemasan opsional hanya untuk pembulatan pembelian, bukan pengganda harga. Masukkan sumber, wilayah, tanggal dan pemasok.
2. Buat profil harga wilayah setelah harga diperbarui; profil adalah salinan harga proyek aktif, bukan database harga pasar. Terapkan profil untuk harga dengan kode dan satuan cocok. Profil tersimpan per proyek; bukan sinkronisasi antarproyek atau antarperangkat.
3. Pada AHSP, edit koefisien/rujukan atau tambah analisis custom. Biaya satuan langsung = jumlah koefisien × harga dasar per sumber daya. Item dengan harga yang belum ada tidak diberi nilai nol. Koefisien nol tidak digunakan. Untuk pekerjaan tambahan, pilih **Tambah pekerjaan manual** dari analisis, lalu masukkan volume dan kategori. Jangan menduplikasi pekerjaan otomatis. Data struktur, pondasi, rangka atap, dan instalasi harus berasal dari perencana.
4. Buka RAB untuk melihat subtotal tercatat, overhead dan cadangan, serta rincian harga per satuan. Kategori manual yang telah diisi bukan bukti bahwa semua pekerjaan dalam kategori lengkap. Harga bawaan dan koefisien contoh **bukan** harga regional atau AHSP resmi. Rujukan metodologi (tidak menyertakan koefisien resmi): https://jdih.pu.go.id/detail-dokumen/PermenPUPR-nomor-8-tahun-2023-Pedoman-Penyusunan-Perkiraan-Biaya-Pekerjaan-Konstruksi-Bidang-Pekerjaan-Umum-dan-Perumahan-Rakyat . Periksa ketentuan dan sumber terbaru sebelum digunakan dalam proyek nyata.
5. Simulasi penghematan: masukkan harga alternatif finishing dengan satuan dan spesifikasi setara. Hasil hanya membandingkan subtotal tercatat + overhead + cadangan. Tidak mengubah proyek atau struktur. Jika ada harga yang hilang, penghematan tidak dinyatakan pasti.
6. Penawaran borongan: pilih biaya langsung tercatat, tenaga dari AHSP saja, atau modal input sendiri. Tambahkan biaya operasional yang belum dihitung. Markup = keuntungan/modal, margin = keuntungan/harga jual. Kalkulator tidak menambah overhead RAB lagi; pajak dan biaya yang belum diisi tidak tercakup. Borongan tenaga tidak memasukkan pekerjaan manual tanpa rincian tenaga. Penawaran belum final jika RAB belum lengkap.
7. **Belanja material** dipisahkan dari tenaga dan peralatan. Kemasan pembelian dibulatkan ke atas. Harga pembelian dengan pembulatan bukan subtotal RAB; jangan menambahkan kedua angka sekaligus.
8. **Excel (.xlsx)** menghasilkan workbook 6 sheet: Ringkasan, RAB, AHSP, Harga Dasar, Belanja, Tenaga dan Alat. Angka merupakan snapshot hasil hitung saat ekspor, bukan formula Excel yang dapat menghitung ulang; ubah harga pada aplikasi lalu ekspor kembali. Nilai tidak tersedia dibiarkan kosong. CSV dan JSON tetap tersedia. XLSX writer lokal tanpa CDN. Excel import belum tersedia.

### Batasan V1.2

Belum ada dataset resmi AHSP terverifikasi atau integrasi harga pasar live. Data contoh harus diganti dengan data proyek. Belum ada Firebase, kolaborasi, riwayat versi RAB formal atau kontrol kontrak. Profil hanya menyimpan harga, bukan salinan seluruh RAB. V1.1 masih menggunakan Three.js CDN + fallback Canvas; browser Android/iOS dan service worker belum teruji langsung di lingkungan ini. Hasil merupakan alat bantu estimasi, bukan pengesahan keamanan konstruksi. Lihat TEST-RESULTS.txt untuk pengujian aktual.

---
# BangunPro V2.0 — pembaruan kumulatif V1.3–V2.0

**Basis patch:** V1.2 yang sudah terpasang. Patch ini bukan installer mandiri. Salin file sesuai path dan timpa file yang sama. Kunci `bangunpro.projects.v1` dan `schema: 1` tetap sama. Data lokal disimpan pada origin browser yang sama; jangan hapus site data/cache storage sebagai langkah update. Sebelum update, ekspor JSON semua proyek penting. `planning` bersifat opsional; proyek lama tetap dapat dibuka. Uji pemulihan dari JSON sebelum memakai data penting.

## Cara memakai fitur baru
- **Generator denah:** masukkan luas bruto, jumlah kamar tidur (1–5), kamar mandi (1–3), serta margin lahan. Algoritma membuat hingga tiga alternatif persegi panjang satu lantai dengan koridor tengah, ruang tamu dan dapur; semua pintu ruangan mengarah ke koridor. Luas bruto termasuk koridor dan belum dikurangi ketebalan dinding. Alternatif dibuat sebagai proyek baru, tanpa membawa biaya manual atau pengeluaran proyek asal. Harga dan spesifikasi contoh tetap simulasi. Tidak ada jaminan target anggaran, kecukupan ventilasi/akses lingkungan atau kepatuhan peraturan. Denah yang tidak muat ditolak.
- **Simulasi pembangunan:** gunakan tombol tahap, putar atau jeda untuk lima tahap visual. Ini menampilkan model dari desain, bukan metode konstruksi lengkap. Tahap penutup atap hanya muncul bila atap diaktifkan dan geometri didukung. Pondasi, rangka, struktur, dan MEP belum dihasilkan otomatis.
- **Jelajah rumah:** pilih lantai; tombol maju/mundur, geser, menoleh atau keyboard W/A/S/D dan panah. Three.js/WebGL diperlukan untuk pandangan orang pertama. Jika gagal, denah navigasi 2D tetap berfungsi. Collision dengan dinding dan batas lahan, serta bukaan pintu; belum ada collision furnitur, naik tangga, atau gravitasi. Berpindah lantai melalui pilihan manual.
- **Jadwal & progres:** tentukan tanggal mulai, isi dari RAB (hanya item berharga) atau tambah pekerjaan sendiri. Durasi awal satu hari dan urutan impor hanyalah placeholder, bukan durasi konstruksi. Edit durasi, satuan, volume aktual/rencana, bobot biaya baseline dan pendahulu. Jadwal dihitung dalam hari kalender dengan ketergantungan selesai-mulai. Bobot tetap sampai diedit, agar perubahan harga tidak otomatis mengubah progres. Progress = jumlah bobot × proporsi volume selesai dibagi total bobot. Kurva S rencana linear dalam durasi pekerjaan; catat snapshot aktual pada hari pencatatan. Ganti baseline mereset snapshot. Ekspor CSV tersedia. Apabila RAB belum lengkap, jadwal juga belum mewakili seluruh pekerjaan.
- **Stok material:** input mutasi masuk/keluar dengan nama, spesifikasi, satuan, tanggal, jumlah. Nama dan satuan harus konsisten; stok negatif ditolak menurut urutan pencatatan (bukan urutan tanggal). Belum ada konversi satuan atau tautan otomatis ke belanja/RAB. Ekspor CSV tersedia.
- **Catatan lapangan:** catatan teks dengan tanggal; pengeluaran lama tetap dikelola di menu Pelaksanaan.

## Firebase (opsional) — Cloud & kolaborasi
Mode lokal tidak memerlukan akun dan dapat digunakan tanpa konfigurasi. Cloud adalah sinkronisasi revisi manual dengan salinan lokal, bukan editor simultan realtime.
1. Buat **proyek Firebase khusus BangunPro** di https://console.firebase.google.com/; tambahkan Web App, salin nilai `apiKey`, `authDomain`, `projectId`, `appId` ke `js/firebase-config.js`. Jangan pernah memasukkan service account atau private key. Config web bukan kredensial admin.
2. Authentication > Sign-in method > aktifkan Email/Password. Pada Settings > Authorized domains tambahkan domain hosting (mis. `ictcikpus.github.io`) bila belum terdaftar.
3. Buat Cloud Firestore dalam mode production. Salin aturan `firestore.rules` ke Firestore Database > Rules dan Publish. Jangan gunakan test mode atau aturan publik. Jika memakai proyek Firebase yang sudah berisi aplikasi lain, jangan menimpa rules lama; gabungkan match secara hati-hati, pastikan tidak ada match lain yang memberikan izin luas. File `firebase.json` disediakan untuk deployment rules via Firebase CLI pada proyek khusus setelah memilih project yang benar.
4. Deploy ulang GitHub Pages. Buka Cloud & kolaborasi, daftar akun atau masuk. Publikasikan proyek lokal baru; salin ID cloud. Untuk berkolaborasi, anggota harus sudah mempunyai akun dan memberikan UID (tampil setelah login). Owner memasukkan UID, memilih Viewer/Editor, lalu membagikan ID cloud kepada anggota. Anggota masuk dan membuka ID sebagai salinan lokal.
5. Editor mengubah desain lokal lalu memilih Kirim revisi. Firestore memeriksa revision, role dan hak akses; jika versi berbeda, kiriman ditolak. Unduh revisi terkini sebagai salinan baru, bandingkan perubahan dan edit ulang secara manual. Tidak ada merge otomatis. Mengubah anggota juga menaikkan revisi; unduh revisi terbaru sebelum kirim berikutnya. Salinan lama tetap ada.
6. Viewer hanya memiliki izin baca dokumen cloud (boleh mengedit salinan lokal). Owner dapat mengubah atau mencabut role. Role cloud bukan role granular arsitek/tukang/mandor, tidak ada superadmin global. Koleksi tidak bisa di-list; pemilik/anggota membuka proyek melalui ID. Data cloud maksimal 400 KB per payload di client, maks 30 anggota. Tidak ada upload foto atau Storage.
7. **Penting:** cloud belum diuji pada instance Firebase nyata maupun emulator; sebelum mengundang pengguna, uji akun owner/editor/viewer/akun asing, tulis dengan versi lama, cabut izin, dan cek rules. Jangan menganggap pemeriksaan helper client sebagai uji keamanan backend. Firestore menyimpan payload JSON opak; rules membatasi dokumen, keanggotaan, ukuran dan revisi, bukan seluruh validitas geometri. Import cloud memvalidasi schema client. Aktifkan kontrol penggunaan/billing yang sesuai.
8. Data lokal dan tautan revisi tetap berada pada browser setelah logout, termasuk salinan yang sudah diunduh. Pencabutan cloud tidak menghapus salinan lama. Gunakan perangkat/profil browser pribadi, dan jangan menyimpan informasi sensitif di perangkat bersama. Untuk penghapusan proyek cloud, gunakan Firebase Console dengan otorisasi yang sesuai (belum ada tombol hapus cloud).

Referensi: https://firebase.google.com/docs/firestore/security/rules-conditions dan https://firebase.google.com/docs/firestore/manage-data/transactions .

## Batas rilis
V2.0 menambah implementasi inti dari tahap V1.3–V2.0, bukan penyelesaian seluruh persyaratan Master Prompt. Belum ada AHSP resmi terverifikasi, harga regional real-time, perhitungan struktur profesional, generator bebas/multi-lantai, desain BIM/CAD lengkap, kolaborasi realtime, role profesi granular, otomatisasi harga pemasok, dokumen teknis final, pengujian browser/perangkat dan uji Firestore nyata. Sistem masih alat simulasi/estimasi, bukan gambar kerja atau jaminan keselamatan dan biaya. Gunakan tenaga ahli untuk validasi konstruksi.

## V2.1
Lihat [RELEASE-V2.1.md](RELEASE-V2.1.md) untuk catatan rilis, cara update, pemulihan, dan batasan.

## V2.2
Lihat [RELEASE-V2.2.md](RELEASE-V2.2.md) untuk modul Arsitektur lanjutan, cara penggunaan, dan batasan.
