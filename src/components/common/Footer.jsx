import { Megaphone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-brand-900/10 bg-brand-900 text-brand-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-500 text-brand-900">
                <Megaphone size={16} strokeWidth={2.25} />
              </span>
              <span className="font-display text-lg font-semibold">RukunWarga</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-brand-100/80">
              Portal pengaduan fasilitas publik tingkat RT/RW/Desa. Menghubungkan suara warga
              dengan tindakan pengurus, satu laporan satu langkah lebih dekat ke solusi.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm sm:flex sm:gap-16">
            <div>
              <p className="mb-2 font-semibold text-gold-400">Kategori</p>
              <ul className="space-y-1.5 text-brand-100/80">
                <li>Fasilitas Umum</li>
                <li>Kebersihan</li>
                <li>Keamanan</li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-semibold text-gold-400">Status Laporan</p>
              <ul className="space-y-1.5 text-brand-100/80">
                <li>Menunggu</li>
                <li>Diproses</li>
                <li>Selesai</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-brand-50/10 pt-5 text-xs text-brand-100/60">
          <p>
            &copy; {new Date().getFullYear()} RukunWarga — Proyek Tugas Mata Kuliah Rekayasa
            Perangkat Lunak (RPL). Dibangun sebagai purwarupa (prototype) demonstrasi, bukan
            layanan resmi pemerintah.
          </p>
        </div>
      </div>
    </footer>
  )
}
