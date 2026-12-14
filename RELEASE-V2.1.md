# BangunPro V2.1 — Reliability & Deployment

Patch incremental dari V2.0. Semua proyek masih memakai `bangunpro.projects.v1`. Tidak memerlukan migrasi Firebase. Simpan cadangan JSON setiap proyek sebelum memasang patch. Jangan menghapus data situs pada browser.

## Perubahan
- Proyek saya → Cadangkan semua: ekspor arsip JSON seluruh proyek lokal, tanpa kredensial login dan tanpa relasi ke proyek cloud.
- Pulihkan cadangan: validasi arsip dan tambahkan semua proyek sebagai salinan dengan ID baru. Tidak menimpa proyek normal yang sudah ada. Maksimum 250 proyek dalam arsip/gabungan pemulihan, ukuran arsip 10 MB. Kapasitas localStorage browser dapat lebih rendah.
- Jika data lokal rusak/tidak lolos validasi: aplikasi membuka halaman Proyek saya dan menahan penyimpanan. Ekspor data mentah dahulu; pemulihan dari cadangan yang valid menyimpan salinan mentah ke `bangunpro.projects.v1.recovery` sebelum mengganti data. Bila kuota tidak cukup, pemulihan ditolak. Data mentah dapat mengandung informasi proyek pribadi; simpan dengan aman. Tidak ada pemulihan otomatis atas data yang tidak valid.
- Konflik tab: pemeriksaan data terakhir dibaca sebelum menyimpan; jika terdeteksi perubahan tab lain, ekspor cadangan perubahan lokal, tutup tab lain, muat ulang, dan pulihkan sebagai salinan. Ini bukan penguncian atomik dan tidak menjamin perlindungan pada penulisan tepat bersamaan.
- Validasi impor: batas ukuran koleksi, ID unik, dimensi, lantai, jenis objek, parameter biaya dan atap. Data lama yang tidak lolos pemeriksaan tetap dipertahankan dalam bentuk mentah, bukan dihapus.
- Dinding segaris bertumpuk sebagian: penambahan/pemindahan baru ditolak; desain lama yang memiliki konflik ditandai RAB belum lengkap, bukan dikoreksi otomatis. Persilangan dinding dan sambungan ujung masih diizinkan. Bukaan yang gagal validasi tidak dikurangi dari luas dinding. Belum menangani union volume perpotongan fisik dinding.
- Navigasi HP: menu ringkas yang dapat dibuka/ditutup; area konten lebih luas. Status navigasi `aria-current` ditambahkan.
- PWA: cache aset versi 2.1 dipisahkan menurut scope; cache-first untuk aset yang sudah dipaketkan. Jika update menunggu aktivasi, tombol Update tampil, menyimpan data terlebih dahulu, lalu meminta aktivasi dan reload tab. Tutup tab lain sebelum update untuk mengurangi konflik. Library eksternal tidak dipaketkan offline; renderer cadangan tetap berlaku. Cache V2.0 lama tidak dihapus secara global untuk menghindari mengganggu repositori lain.
- GitHub Actions: tes unit dan pemeriksaan sintaks sebelum deploy. Artefak publik workflow hanya aset aplikasi; tidak termasuk dokumentasi, tes, aturan Firestore. Workflow hanya berlaku jika Settings → Pages menggunakan GitHub Actions. Jika Deploy from a branch tetap digunakan, tes harus dijalankan manual/di workflow terpisah. Aturan Firestore tetap diterapkan melalui Firebase Console.

## Instalasi
1. Dari aplikasi lama, ekspor JSON masing-masing proyek. Simpan juga salinan repository.
2. Ekstrak patch V2.1 di root repository V2.0; pertahankan struktur folder dan timpa file yang sama.
3. Commit dan deploy. Bila menggunakan GitHub Actions, pastikan sumber Pages dipilih GitHub Actions.
4. Tutup semua tab lama. Buka lagi aplikasi. Bila tombol Update tersedia, tekan setelah cadangan dibuat. Jangan hapus data situs.
5. Periksa denah, RAB, cadangan semua proyek, dan pemulihan pada salinan data. Jangan uji pemulihan dengan satu-satunya data produksi.

## Pengujian
`npm test` (Node.js 22). `node --check` pada semua modul JS dan sw.js. Tes browser dicoba tetapi navigasi diblokir `net::ERR_BLOCKED_BY_ADMINISTRATOR`; tidak ada klaim lulus UI, WebGL, iOS, Android, PWA maupun Firebase live. Workflow baru belum dijalankan pada GitHub pengguna.

## Batasan
Harga/koefisien tetap simulasi atau input pengguna, bukan AHSP resmi. Tidak menyelesaikan desain struktur, instalasi, dan verifikasi perizinan. Cloud masih menggunakan sinkronisasi revisi manual; aturan akses belum diuji pada Firebase live. Patch tidak mengubah konfigurasi Firebase maupun mengunggah ke GitHub pengguna.
