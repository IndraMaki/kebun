# Kebun App — Dokumentasi

## Ringkasan
Aplikasi manajemen tanaman berbasis Next.js (serverless) dengan fitur:
- Upload gambar tanaman di admin
- Auto‑generate QR Code yang mengarah ke halaman user detail
- Halaman user menampilkan deskripsi dengan modal untuk "Manfaat" dan "Perawatan"
- Cetak label tanaman ke PDF (25cm × 15cm) berisi nama, nama latin, QR, dan logo kiri/kanan
- Dashboard admin menampilkan ringkasan jumlah data

## Persyaratan
- Node.js & npm
- Next.js (App Router)
- Tailwind CSS
- Koneksi internet untuk pembuatan QR via layanan eksternal
- Akun Vercel untuk deploy (opsional)

## Menjalankan Aplikasi (Windows)
```powershell
# install dependencies
npm install

# jalankan server dev
npm run dev

# build production
npm run build

# start production (lokal)
npm start
```
Buka `http://localhost:3000` di browser.

## Struktur Fitur
- Admin
  - `Kategori`: daftar, tambah, edit (UI stub; integrasi API bisa ditambahkan)
  - `Tanaman`: daftar, tambah, edit (UI stub) + QR + Cetak
  - `Dashboard`: ringkasan jumlah tanaman/kategori
- User
  - Detail tanaman: tampilan target QR, deskripsi, gambar, tombol modal "Manfaat" dan "Perawatan" (UI dapat dikembangkan)

## Routing Utama
- Root: `/`
- Admin:
  - `/admin` → Dashboard
  - `/admin/kategori` → daftar kategori
  - `/admin/kategori/create` → tambah kategori
  - `/admin/kategori/[id]/edit` → edit kategori
  - `/admin/tanaman` → daftar tanaman
  - `/admin/tanaman/create` → tambah tanaman
  - `/admin/tanaman/[id]/edit` → edit tanaman
  - `/admin/tanaman/[id]/cetak` → halaman cetak label
- User:
  - `/user/tanaman/[id]` → detail tanaman (target QR)
- API:
  - `/api/kategori` → daftar kategori
  - `/api/tanaman` → daftar tanaman
  - `/api/tanaman/[id]` → detail tanaman

## Upload Gambar
- Saat pengembangan: taruh file contoh di `public/images/`.
- Untuk production/serverless di Vercel: gunakan storage eksternal (mis. S3, Supabase Storage) dan simpan hanya URL di data.

## QR Code
- Dapat dibuat via layanan eksternal:
  - `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=<target-url>`
- Simpan file di `public/storage/qrcodes/` atau gunakan URL langsung dari layanan eksternal.
- Pastikan target URL mengarah ke `/user/tanaman/[id]`.

## Halaman User (Scan)
- Path: `src/app/user/tanaman/[id]/page.tsx`
- Layout: gambar, deskripsi, QR (opsional)
- Tombol modal:
  - "Manfaat →" (modal isi manfaat)
  - "Perawatan →" (modal isi perawatan)

## Cetak Label (PDF)
- Path: `src/app/admin/tanaman/[id]/cetak/page.tsx`
- Saran CSS cetak:
  - `@page { size: 25cm 15cm; margin: 0 }`
- Isi:
  - Logo kiri/kanan di header
  - Nama tanaman (besar) dan nama latin (lebih kecil, italic)
  - QR code 6cm × 6cm di sisi kanan
  - Teks "Scan untuk lihat detail tanaman" + URL kecil
- Tombol cetak: gunakan `window.print()` dari komponen.
- Saran pengaturan:
  - Scale 100%, margins "None", background graphics on (opsional)

## Logo
- Taruh file di `public/images/` dengan salah satu nama berikut agar otomatis terdeteksi:
  - Kiri: `logo_kementan.png` atau `logo-left.png`
  - Kanan: `logo_brmp.png` atau `logo_taman.png`
- Jika file tidak ditemukan, tampilkan placeholder "Logo".

## Dashboard Admin
- Path layout: `src/app/admin/layout.tsx`
- Menampilkan:
  - Total Tanaman
  - Total Kategori
- Sidebar memiliki menu: Dashboard, Kategori, Tanaman

## Troubleshooting
- Gambar/QR tidak tampil:
  - Pastikan file ada di `public/...` atau storage eksternal
  - Periksa URL yang digunakan benar dan dapat diakses
- QR tidak terbentuk:
  - Pastikan server memiliki akses internet
  - Cek parameter `data=<target-url>`
- Logo tidak muncul:
  - Tempatkan file logo di `public/images/` dengan nama yang didukung
  - Periksa huruf besar/kecil nama file
- CSS cetak tidak sesuai ukuran:
  - Gunakan Chrome/Edge dengan dukungan `@page`
  - Pastikan scale 100% dan margin None

## Catatan Keamanan
- Jangan commit file rahasia atau kredensial
- Hindari menaruh akses token di klien; QR hanya berisi URL publik

## Deploy ke Vercel
- Import project dengan root folder `kebun-next`
- Build command: `npm run build`
- Output: `.next`
- Variabel lingkungan opsional: `NEXT_PUBLIC_BASE_URL` untuk menyusun URL target QR.
