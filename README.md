# Etalase Karya Edukasi — Muhammad Safe'i, S.Pd.

Portal web katalog modern untuk pusat unduhan dan akses aplikasi serta game edukasi interaktif lintas platform (**Web App Online**, **File HTML Offline**, **Android `.apk`**, dan **Windows `.exe`**).

---

## Fitur Utama

1. **Desain Modern Educational Portal**
   - Cerah, bersih, responsif untuk Smartboard/PC maupun Smartphone.
   - Palet warna utama Biru Langit (`#0284C7`), Hijau Zamrud (`#10B981`) untuk lisensi Gratis, dan Kuning/Oranye (`#F59E0B`) untuk sorotan atau lisensi Pro/Berbayar.
2. **Filter & Pencarian Real-Time**
   - Pencarian instan berdasarkan judul maupun deskripsi.
   - Filter berdasarkan **Platform**, **Kategori/Jenjang** (`PAUD/TK`, `Sekolah Dasar (SD)`, `Umum/Manajemen Sekolah`), dan **Lisensi** (`Gratis`, `Berbayar/Donasi`).
3. **Kartu Aplikasi & Modal Detail Dinamis**
   - Mendukung URL gambar eksternal maupun tema ikon ilustrasi edukasi otomatis.
   - Tombol akses dan unduhan muncul secara dinamis sesuai tautan platform yang tersedia, lengkap dengan tombol pemesanan/lisensi WhatsApp untuk karya berbayar.
4. **Panel Admin Visual + Portabilitas Data**
   - Klik **ikon gembok kecil** di bagian kanan bawah *footer* untuk masuk ke Mode Admin.
   - **PIN Default Admin:** `1234` (dapat diubah kapan saja pada file `src/config/adminConfig.js`).
   - Mendukung **Tambah, Edit, Hapus, dan Urutkan** aplikasi secara visual dengan penyimpanan otomatis di `localStorage`.
   - Dilengkapi tombol **Export Data (JSON)**, **Import Data (JSON)**, dan **Salin Kode Data Awal** agar perubahan dapat ditempel permanen ke `src/data/initialApps.js` sebelum di-*deploy*.

---

## Cara Menjalankan di Komputer Lokal

```bash
# 1. Pasang dependensi (jika belum)
npm install

# 2. Jalankan server pengembangan
npm run dev

# 3. Build untuk produksi (Vercel / Netlify / GitHub Pages)
npm run build
```

---

## Panduan Menyimpan Data Permanen Sebelum Deploy

1. Buka website di browser lokal, gulir ke *footer*, lalu klik **ikon gembok** dan masukkan PIN Admin.
2. Tambah atau edit daftar aplikasi dan tautan unduhannya melalui **Panel Admin**.
3. Klik tombol **"Salin Kode Data Awal"** pada bagian *Portabilitas Data*.
4. Buka file `src/data/initialApps.js`, hapus seluruh isinya, lalu **Tempel (Paste)** kode yang baru disalin dan simpan file.
5. Jalankan `npm run build` atau *push* ke repositori GitHub untuk dipublikasikan ke Vercel, Netlify, atau GitHub Pages.

---

> *Dikembangkan oleh Muhammad Safe'i, S.Pd. — Didedikasikan untuk Kemajuan Dunia Pendidikan.*
