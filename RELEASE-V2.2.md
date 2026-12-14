# BangunPro V2.2 — Advanced Architectural Designer

Patch incremental setelah V2.1. Tidak memerlukan migrasi Firebase atau perubahan kunci localStorage. Backup semua proyek sebelum update. Ekstrak patch dan timpa file di root repositori sesuai struktur. Jangan hapus data situs. Commit, deploy, dan gunakan Update PWA bila tersedia.

## Cara pakai
1. Buka proyek, tentukan jumlah lantai di Desain 2D / 3D.
2. Buka **Arsitektur lanjutan**. Klik Atur pada lantai untuk mengubah tinggi bersih dan tebal pelat atas. Opsi penyesuaian tinggi dinding akan mengubah semua dinding di lantai tersebut, ditolak bila bukaan melebihi tinggi baru. Elevasi dihitung kumulatif; lantai pertama 0 m.
3. Klik Tambah elemen. Masukkan dimensi dan koordinat pusat X/Y dalam meter (dari kiri atas denah). Rotasi dalam derajat. Pondasi: lantai pertama, dasar negatif, bagian atas maksimal 0. Kolom/balok: dimensi dan dasar relatif terhadap elevasi lantai. Tangga lurus: pilih lantai bawah, panjang lintasan, lebar, jumlah anak tangga; tinggi dihitung ke lantai berikutnya. Jalur pipa dan listrik berupa segmen lurus dengan panjang, penampang, posisi dan rotasi. Ukuran bukan rekomendasi struktur.
4. Cek denah, model 3D dan proyeksi empat tampak. Pilih warna dinding, simpan. Ekspor gambar tampak SVG dan kuantitas bruto CSV dari menu tersebut.
5. Masukkan kuantitas struktur yang sudah diverifikasi sebagai pekerjaan manual RAB. Jangan menghitung ulang pekerjaan yang sudah ada. Kuantitas struktur tambahan tidak otomatis dibebankan pada RAB; peringatan tersedia di layar RAB dan Ringkasan XLSX.

## Batasan
- Tangga hanya geometri konseptual (tanpa lubang pelat, bordes, railing, headroom atau traversal antarlantai). Walkthrough tetap memakai dinding asli, elemen tambahan disembunyikan dalam mode tersebut; bukan simulasi akses tangga.
- Pondasi/balok/sloof/kolom berupa prisma berdasarkan input, bukan desain struktur aman atau rekomendasi dimensi. Volume bruto belum mengurangi irisan, tidak menghitung tulangan, bekisting, analisis beban atau detail struktur.
- Utilitas berupa segmen skematik, bukan desain jaringan listrik/plumbing, sambungan atau analisis kelayakan.
- Tampak merupakan proyeksi ortografis sederhana dengan urutan kedalaman rata-rata (occlusion dapat tidak sempurna), bukan gambar kerja skala cetak; potongan teknis belum tersedia.
- Warna fasad mengubah visual dinding secara global, bukan material fotorealistik dan tidak mengubah harga. Denah dan dinding masih objek terpisah; elemen tambahan diedit melalui formulir, bukan drag & drop.
- 68 pengujian unit lulus dan semua modul lolos pemeriksaan sintaks. Browser Chromium berhasil diluncurkan, namun navigasi ke origin uji dan localhost ditolak ERR_BLOCKED_BY_ADMINISTRATOR; skenario browser belum dijalankan. Firebase live, WebGL, PWA dan perangkat fisik belum diverifikasi. AHSP resmi/harga terkini belum disertakan.
