import { Link } from 'react-router-dom'
import { ClipboardList, Loader2, CheckCircle2, Wrench, Trash2, ShieldAlert, ArrowRight } from 'lucide-react'
import { useReports } from '../context/ReportContext'
import { useAuth } from '../context/AuthContext'
import StatCard from '../components/common/StatCard'

const STEPS = [
  {
    n: '01',
    title: 'Warga Melapor',
    desc: 'Isi form pengaduan lengkap dengan kategori, lokasi spesifik, deskripsi, dan foto kondisi di lapangan.',
    icon: ClipboardList,
  },
  {
    n: '02',
    title: 'Pengurus Menindaklanjuti',
    desc: 'Admin RT/RW meninjau laporan masuk, menetapkan prioritas, dan memperbarui status menjadi "Diproses".',
    icon: Loader2,
  },
  {
    n: '03',
    title: 'Masalah Selesai',
    desc: 'Setelah perbaikan dilakukan, status diubah menjadi "Selesai" dan warga dapat memantau riwayatnya kapan saja.',
    icon: CheckCircle2,
  },
]

const CATEGORY_CARDS = [
  {
    icon: Wrench,
    title: 'Fasilitas Umum',
    desc: 'Jalan rusak, lampu jalan mati, saluran air, hingga fasilitas balai warga.',
    tone: 'text-brand-600 bg-brand-50',
  },
  {
    icon: Trash2,
    title: 'Kebersihan',
    desc: 'Tumpukan sampah, selokan tersumbat, dan kebersihan lingkungan sekitar.',
    tone: 'text-lime-700 bg-lime-50',
  },
  {
    icon: ShieldAlert,
    title: 'Keamanan',
    desc: 'Pos ronda, penerangan minim, CCTV rusak, dan gangguan keamanan lain.',
    tone: 'text-indigo-700 bg-indigo-50',
  },
]

export default function LandingPage() {
  const { stats } = useReports()
  const { isAuthenticated, isWarga } = useAuth()

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-brand-900/10">
        <div className="absolute inset-0 bg-dot-grid opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold-600">
              Papan Pengumuman Digital Warga
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
              Satu laporan, satu langkah lebih dekat ke lingkungan yang{' '}
              <span className="text-brand-600">lebih baik.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              RukunWarga menghubungkan warga dan pengurus RT/RW dalam satu portal pengaduan
              fasilitas publik. Lapor kerusakan, pantau statusnya, dan lihat langsung bagaimana
              laporan Anda ditindaklanjuti.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {isAuthenticated && isWarga ? (
                <Link
                  to="/lapor"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-3 text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-brand-600"
                >
                  Buat Laporan Sekarang <ArrowRight size={16} />
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-3 text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-brand-600"
                >
                  Mulai Melapor <ArrowRight size={16} />
                </Link>
              )}
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-brand-900/15 bg-white px-5 py-3 text-sm font-semibold text-ink/80 transition-colors hover:bg-brand-50"
              >
                Masuk sebagai Pengurus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Ringkasan Laporan</h2>
            <p className="text-sm text-ink/60">Data laporan warga secara real-time di lingkungan Anda.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard icon={ClipboardList} label="Laporan Masuk" value={stats.pending} tone="pending" />
          <StatCard icon={Loader2} label="Sedang Diproses" value={stats.inProgress} tone="progress" />
          <StatCard icon={CheckCircle2} label="Telah Selesai" value={stats.resolved} tone="resolved" />
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-brand-900/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-ink">Alur Pengaduan</h2>
          <p className="mt-1 max-w-xl text-sm text-ink/60">
            Tiga tahap sederhana dari laporan masuk hingga masalah tuntas ditangani.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.n} className="relative rounded-xl border border-brand-900/10 p-6">
                <span className="font-display text-4xl font-semibold text-brand-100">{step.n}</span>
                <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <step.icon size={19} />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-ink">Kategori Laporan</h2>
        <p className="mt-1 max-w-xl text-sm text-ink/60">
          Setiap laporan dikelompokkan agar pengurus dapat menindaklanjuti sesuai bidangnya.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CATEGORY_CARDS.map((c) => (
            <div key={c.title} className="rounded-xl border border-brand-900/10 bg-white p-6 shadow-sm">
              <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${c.tone}`}>
                <c.icon size={20} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
