# 🏘️ RukunWarga

**Portal Pengaduan Fasilitas Publik Tingkat Desa / RT / RW**

RukunWarga adalah purwarupa (prototype) aplikasi web yang menjembatani warga dan pengurus
lingkungan (RT/RW/Desa) dalam proses pelaporan dan penanganan masalah fasilitas publik —
mulai dari jalan rusak, sampah menumpuk, hingga keamanan lingkungan. Proyek ini dibuat sebagai
**tugas mata kuliah Rekayasa Perangkat Lunak (RPL)**.

> 🧪 Status: **Prototype/Demo** — seluruh data (pengguna & laporan) adalah _mock data_ yang
> disimpan di `localStorage` browser. Belum terhubung ke backend/database sungguhan.

---

## 📌 Daftar Isi

1. [Ringkasan Fitur](#-ringkasan-fitur)
2. [Aktor & Kebutuhan Fungsional](#-aktor--kebutuhan-fungsional-rpl)
3. [Alur Status Laporan](#-alur-status-laporan)
4. [Tech Stack](#-tech-stack)
5. [Struktur Folder Proyek](#-struktur-folder-proyek)
6. [Cara Menjalankan Proyek](#-cara-menjalankan-proyek)
7. [Akun Demo](#-akun-demo)
8. [Manajemen State & Data](#-manajemen-state--data)
9. [Rencana Pengembangan Lanjutan](#-rencana-pengembangan-lanjutan-menuju-full-stack)
10. [Lisensi](#-lisensi)

---

## ✨ Ringkasan Fitur

### Untuk Warga (Pelapor)

- Registrasi & login akun warga
- Membuat laporan baru (judul, deskripsi, lokasi spesifik, kategori, unggah foto)
- Melihat riwayat laporan pribadi dalam tampilan **card**, dengan filter tab per status
- Melacak status laporan secara real-time: `Menunggu` → `Diproses` → `Selesai`

### Untuk Admin (Pengurus RT/RW/Desa)

- Login sebagai admin
- Dashboard ringkasan (total laporan, menunggu, diproses, selesai)
- Melihat **seluruh** laporan warga dalam tabel (desktop) / kartu (mobile)
- Filter berdasarkan status & kategori, serta pencarian bebas (judul, lokasi, pelapor, ID)
- Mengubah status laporan langsung dari dashboard (dropdown atau tombol aksi cepat)

### Umum

- Landing page dengan statistik ringkas & alur kerja portal
- Desain **responsif** (mobile-first — mayoritas warga melapor dari HP)
- Indikator warna status yang kontras: 🔴 Merah (Pending) · 🟡 Kuning (In Progress) · 🟢 Hijau (Resolved)
- Navigasi adaptif sesuai peran pengguna (warga/admin) yang sedang login

---

## 🎭 Aktor & Kebutuhan Fungsional (RPL)

| Aktor                | Deskripsi                                                                    |
| -------------------- | ---------------------------------------------------------------------------- |
| **Warga**            | Anggota masyarakat yang melaporkan masalah fasilitas publik di lingkungannya |
| **Admin (Pengurus)** | Ketua/pengurus RT-RW-Desa yang memverifikasi dan menindaklanjuti laporan     |

**Ringkasan Use Case:**

```
Warga                                Admin
  │                                     │
  ├─ Register / Login                   ├─ Login
  ├─ Buat Laporan ──────────────────────► Lihat Semua Laporan
  ├─ Lihat Riwayat Laporan Sendiri      ├─ Filter & Cari Laporan
  └─ Lacak Status Laporan  ◄──────────── └─ Ubah Status Laporan
```

## 🔄 Alur Status Laporan

```
[ Pending / Menunggu ]  --(admin mulai tindak lanjut)-->  [ In Progress / Diproses ]  --(admin selesaikan)-->  [ Resolved / Selesai ]
        🔴                                                         🟡                                                  🟢
```

---

## 🛠️ Tech Stack

| Layer                       | Teknologi                                          | Alasan Pemilihan                                                     |
| --------------------------- | -------------------------------------------------- | -------------------------------------------------------------------- |
| **Build Tool**              | [Vite](https://vitejs.dev/)                        | Dev server cepat, konfigurasi minim, cocok untuk proyek tugas kuliah |
| **UI Library**              | [React 18](https://react.dev/)                     | Component-based, mudah dipetakan ke diagram komponen RPL             |
| **Routing**                 | [React Router v6](https://reactrouter.com/)        | Multi-halaman + route guard berbasis role (warga/admin)              |
| **Styling**                 | [Tailwind CSS](https://tailwindcss.com/)           | Utility-first, cepat membangun UI responsif & konsisten              |
| **Ikon**                    | [Lucide React](https://lucide.dev/)                | Set ikon ringan & konsisten                                          |
| **State Management**        | React Context API (`AuthContext`, `ReportContext`) | Cukup untuk skala aplikasi demo, tanpa dependensi tambahan           |
| **Persistensi Data (demo)** | `localStorage`                                     | Mensimulasikan penyimpanan data tanpa backend nyata                  |

> 💡 Front-end ini didesain **modular** sehingga context (`AuthContext`, `ReportContext`) dapat
> dengan mudah diganti agar memanggil REST API sungguhan tanpa mengubah banyak komponen UI.

---

## 📁 Struktur Folder Proyek

```
rukunwarga/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                    # Aset statis (gambar, dsb.)
│   ├── components/
│   │   ├── common/                # Komponen lintas-halaman
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── warga/
│   │   │   └── ReportCard.jsx     # Kartu laporan untuk halaman tracking warga
│   │   └── admin/
│   │       └── ReportRow.jsx      # Baris tabel / kartu laporan untuk dashboard admin
│   ├── context/
│   │   ├── AuthContext.jsx        # Autentikasi: login, register, logout, session
│   │   └── ReportContext.jsx      # CRUD laporan, update status, statistik
│   ├── data/
│   │   └── mockData.js            # Seed data: akun & laporan awal (untuk demo)
│   ├── layouts/
│   │   └── MainLayout.jsx         # Navbar + Outlet + Footer
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── warga/
│   │   │   ├── CreateReportPage.jsx
│   │   │   └── TrackingPage.jsx
│   │   └── admin/
│   │       └── DashboardPage.jsx
│   ├── routes/
│   │   └── ProtectedRoute.jsx     # Route guard berbasis status login & role
│   ├── App.jsx                    # Definisi seluruh routing
│   ├── main.jsx                   # Entry point React
│   └── index.css                  # Tailwind directives + style global
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## 🚀 Cara Menjalankan Proyek

### Prasyarat

- [Node.js](https://nodejs.org/) versi 18 atau lebih baru
- npm (sudah termasuk dalam instalasi Node.js)

### Langkah-langkah

```bash
# 1. Buka folder proyek rukunwarga
cd "c:\Users\komar\OneDrive\Dokumen\rukunwarga"

# 2. Install dependency satu kali
npm install

# 3. Jalankan development server
npm run dev
```

Setelah `npm run dev` berjalan, buka browser dan akses alamat yang muncul di terminal, misalnya:

- `http://localhost:5173`

> Biarkan terminal tetap terbuka selama aplikasi berjalan.

### Alternatif jika menggunakan VS Code

1. Buka folder `rukunwarga` di VS Code.
2. Buka terminal baru (`Terminal > New Terminal`).
3. Jalankan `npm install` lalu `npm run dev`.
4. Buka browser ke `http://localhost:5173`.

**Build untuk produksi:**

```bash
npm run build     # menghasilkan folder dist/ siap deploy
npm run preview   # menjalankan hasil build secara lokal untuk pengecekan akhir
```

---

## 🔑 Akun Demo

Karena proyek ini belum terhubung ke backend, gunakan akun berikut untuk mendemonstrasikan
kedua peran (role) pengguna. Tombol isi-otomatis juga tersedia di halaman login.

| Peran    | Email                 | Kata Sandi |
| -------- | --------------------- | ---------- |
| 👤 Warga | `siti@warga.id`       | `warga123` |
| 👤 Warga | `ahmad@warga.id`      | `warga123` |
| 🛡️ Admin | `admin@rukunwarga.id` | `admin123` |

Anda juga bisa mendaftar akun warga baru secara bebas melalui halaman **Daftar**.

---

## 💾 Manajemen State & Data

- **`AuthContext`** menyimpan daftar pengguna dan sesi pengguna yang sedang login, disinkronkan
  ke `localStorage` (`rukunwarga_users`, `rukunwarga_session`).
- **`ReportContext`** menyimpan seluruh laporan beserta operasi `addReport`, `updateStatus`,
  `getReportsByUser`, dan kalkulasi `stats` (total/pending/in progress/resolved), disinkronkan
  ke `localStorage` (`rukunwarga_reports`).
- Data awal (`src/data/mockData.js`) otomatis dimuat saat pertama kali aplikasi dijalankan atau
  ketika `localStorage` dikosongkan (mis. mode penyamaran/incognito).
- Unggah foto pada form laporan bersifat **simulasi** — nama file ditampilkan, namun file
  tidak benar-benar diunggah ke server manapun (belum ada backend penyimpanan berkas).

Untuk mereset seluruh data demo ke kondisi awal, jalankan perintah berikut di console
browser (F12 → Console) lalu muat ulang halaman:

```js
localStorage.clear();
```

---

## 🔮 Rencana Pengembangan Lanjutan (Menuju Full-Stack)

Bagian ini relevan untuk laporan RPL sebagai gambaran roadmap pengembangan lanjutan:

- [ ] Backend REST API (Node.js/Express atau Laravel) dengan database relasional (MySQL/PostgreSQL)
- [ ] Autentikasi JWT dan hashing password (bcrypt) sungguhan
- [ ] Upload foto nyata ke storage (mis. Cloudinary/S3) dengan preview
- [ ] Notifikasi email/WhatsApp saat status laporan berubah
- [ ] Peta lokasi laporan (integrasi Leaflet/Google Maps)
- [ ] Role tambahan: Super Admin (multi-RW/multi-desa)
- [ ] Statistik & laporan periodik (grafik tren laporan per bulan/kategori)
- [ ] Uji otomatis (unit test & integration test) untuk komponen dan context

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan **edukasi/tugas kuliah** dan bebas digunakan, dimodifikasi,
serta dikembangkan lebih lanjut untuk pembelajaran.

---

<p align="center">Dibangun dengan 💚 untuk lingkungan yang lebih responsif terhadap suara warganya.</p>
