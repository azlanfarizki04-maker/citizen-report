// =====================================================================
// mockData.js
// Data awal (seed data) untuk keperluan demo aplikasi RukunWarga.
// Pada implementasi produksi, data ini digantikan oleh panggilan
// ke REST API / database (mis. Node/Express + MySQL, atau Laravel).
// =====================================================================

export const CATEGORIES = ['Fasilitas Umum', 'Kebersihan', 'Keamanan']

export const STATUSES = ['Pending', 'In Progress', 'Resolved']

// Akun bawaan untuk demo. Password disimpan plain-text HANYA untuk
// simulasi front-end tanpa backend. Pada implementasi nyata, WAJIB
// di-hash (bcrypt/argon2) dan divalidasi di server.
export const initialUsers = [
  {
    id: 'u-admin-1',
    role: 'admin',
    name: 'Pak Budi Santoso',
    email: 'admin@rukunwarga.id',
    password: 'admin123',
    jabatan: 'Ketua RW 007',
  },
  {
    id: 'u-warga-1',
    role: 'warga',
    name: 'Siti Aminah',
    email: 'siti@warga.id',
    password: 'warga123',
    alamat: 'Jl. Kenanga No. 12, RT 004/RW 007',
  },
  {
    id: 'u-warga-2',
    role: 'warga',
    name: 'Ahmad Fauzi',
    email: 'ahmad@warga.id',
    password: 'warga123',
    alamat: 'Jl. Melati No. 5, RT 002/RW 007',
  },
]

export const initialReports = [
  {
    id: 'RW-20260701-001',
    title: 'Lampu jalan mati di depan Balai RW',
    description:
      'Lampu penerangan jalan umum di depan Balai RW sudah 3 hari mati total, membuat jalan gelap dan rawan kecelakaan pada malam hari.',
    category: 'Fasilitas Umum',
    location: 'Jl. Kenanga, depan Balai RW 007',
    photoName: 'lampu-jalan-mati.jpg',
    status: 'In Progress',
    reporterId: 'u-warga-1',
    reporterName: 'Siti Aminah',
    createdAt: '2026-07-01T08:15:00',
    updatedAt: '2026-07-03T10:00:00',
  },
  {
    id: 'RW-20260703-002',
    title: 'Tumpukan sampah liar di pinggir kali',
    description:
      'Warga masih membuang sampah rumah tangga di bantaran kali RT 002, menimbulkan bau tidak sedap dan berpotensi menyumbat aliran air saat hujan.',
    category: 'Kebersihan',
    location: 'Bantaran Kali, belakang RT 002',
    photoName: 'sampah-liar.jpg',
    status: 'Pending',
    reporterId: 'u-warga-2',
    reporterName: 'Ahmad Fauzi',
    createdAt: '2026-07-03T14:40:00',
    updatedAt: '2026-07-03T14:40:00',
  },
  {
    id: 'RW-20260628-003',
    title: 'Pos ronda tidak ada petugas jaga',
    description:
      'Pos ronda RT 004 kosong sejak dua minggu terakhir, jadwal ronda malam tidak berjalan sehingga keamanan lingkungan menurun.',
    category: 'Keamanan',
    location: 'Pos Ronda RT 004',
    photoName: null,
    status: 'Resolved',
    reporterId: 'u-warga-1',
    reporterName: 'Siti Aminah',
    createdAt: '2026-06-28T19:20:00',
    updatedAt: '2026-06-30T09:00:00',
  },
  {
    id: 'RW-20260705-004',
    title: 'Jalan berlubang dekat gapura masuk',
    description:
      'Lubang di aspal semakin melebar sekitar 30cm, sudah ada 2 pengendara motor yang jatuh karena tidak terlihat saat malam hari.',
    category: 'Fasilitas Umum',
    location: 'Gapura masuk perumahan, RT 001',
    photoName: 'jalan-berlubang.jpg',
    status: 'Pending',
    reporterId: 'u-warga-2',
    reporterName: 'Ahmad Fauzi',
    createdAt: '2026-07-05T07:05:00',
    updatedAt: '2026-07-05T07:05:00',
  },
  {
    id: 'RW-20260620-005',
    title: 'Selokan tersumbat menyebabkan genangan',
    description:
      'Selokan di sepanjang Jl. Melati tersumbat sampah plastik, air menggenang hingga masuk ke halaman rumah warga saat hujan deras.',
    category: 'Kebersihan',
    location: 'Jl. Melati, RT 002/RW 007',
    photoName: 'selokan-tersumbat.jpg',
    status: 'Resolved',
    reporterId: 'u-warga-1',
    reporterName: 'Siti Aminah',
    createdAt: '2026-06-20T11:30:00',
    updatedAt: '2026-06-24T16:10:00',
  },
  {
    id: 'RW-20260710-006',
    title: 'CCTV gerbang utama tidak berfungsi',
    description:
      'CCTV di gerbang utama perumahan mengalami blank sejak seminggu lalu, perlu pengecekan kabel dan DVR oleh petugas keamanan.',
    category: 'Keamanan',
    location: 'Gerbang Utama Perumahan',
    photoName: null,
    status: 'In Progress',
    reporterId: 'u-warga-2',
    reporterName: 'Ahmad Fauzi',
    createdAt: '2026-07-10T09:50:00',
    updatedAt: '2026-07-12T13:00:00',
  },
]
