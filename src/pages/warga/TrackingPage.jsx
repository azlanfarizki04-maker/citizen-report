import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, Inbox } from 'lucide-react'
import { useReports } from '../../context/ReportContext'
import { useAuth } from '../../context/AuthContext'
import ReportCard from '../../components/warga/ReportCard'

const TABS = [
  { key: 'all', label: 'Semua' },
  { key: 'Pending', label: 'Menunggu' },
  { key: 'In Progress', label: 'Diproses' },
  { key: 'Resolved', label: 'Selesai' },
]

export default function TrackingPage() {
  const { getReportsByUser } = useReports()
  const { currentUser } = useAuth()
  const [tab, setTab] = useState('all')

  const myReports = getReportsByUser(currentUser.id)
  const filtered = useMemo(
    () => (tab === 'all' ? myReports : myReports.filter((r) => r.status === tab)),
    [myReports, tab]
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Riwayat Laporan Saya</h1>
          <p className="mt-1 text-sm text-ink/60">
            {myReports.length} laporan telah Anda ajukan sejauh ini.
          </p>
        </div>
        <Link
          to="/lapor"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-paper hover:bg-brand-600"
        >
          <PlusCircle size={16} /> Buat Laporan
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-b border-brand-900/10 pb-3">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === t.key
                ? 'bg-brand-500 text-paper'
                : 'bg-brand-50 text-ink/60 hover:bg-brand-100'
            }`}
          >
            {t.label}
            {t.key !== 'all' && (
              <span className="ml-1.5 text-xs opacity-75">
                ({myReports.filter((r) => r.status === t.key).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-400">
            <Inbox size={26} />
          </span>
          <p className="mt-4 font-medium text-ink">Belum ada laporan pada kategori ini</p>
          <p className="mt-1 max-w-xs text-sm text-ink/55">
            Laporkan masalah fasilitas publik di lingkungan Anda agar cepat ditindaklanjuti.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <ReportCard key={r.id} report={r} />
          ))}
        </div>
      )}
    </div>
  )
}
