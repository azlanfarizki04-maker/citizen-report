import { useMemo, useState } from 'react'
import { ClipboardList, Loader2, CheckCircle2, ListChecks, Search } from 'lucide-react'
import { useReports } from '../../context/ReportContext'
import { CATEGORIES, STATUSES } from '../../data/mockData'
import StatCard from '../../components/common/StatCard'
import ReportRow from '../../components/admin/ReportRow'

const STATUS_TABS = [{ key: 'all', label: 'Semua Status' }, ...STATUSES.map((s) => ({ key: s, label: s === 'Pending' ? 'Menunggu' : s === 'In Progress' ? 'Diproses' : 'Selesai' }))]

export default function DashboardPage() {
  const { reports, stats, updateStatus } = useReports()
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return reports
      .filter((r) => (statusFilter === 'all' ? true : r.status === statusFilter))
      .filter((r) => (categoryFilter === 'all' ? true : r.category === categoryFilter))
      .filter((r) => {
        if (!query.trim()) return true
        const q = query.toLowerCase()
        return (
          r.title.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q) ||
          r.reporterName.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [reports, statusFilter, categoryFilter, query])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Dashboard Admin</h1>
        <p className="mt-1 text-sm text-ink/60">Kelola dan tindaklanjuti seluruh laporan warga di sini.</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard icon={ListChecks} label="Total Laporan" value={stats.total} tone="brand" />
        <StatCard icon={ClipboardList} label="Menunggu" value={stats.pending} tone="pending" />
        <StatCard icon={Loader2} label="Diproses" value={stats.inProgress} tone="progress" />
        <StatCard icon={CheckCircle2} label="Selesai" value={stats.resolved} tone="resolved" />
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setStatusFilter(t.key)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                statusFilter === t.key ? 'bg-brand-500 text-paper' : 'bg-brand-50 text-ink/60 hover:bg-brand-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-brand-900/15 bg-white px-3 py-2 text-sm"
          >
            <option value="all">Semua Kategori</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari laporan..."
              className="w-40 rounded-lg border border-brand-900/15 bg-white py-2 pl-9 pr-3 text-sm sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-5">
        <p className="mb-3 text-sm text-ink/50">
          Menampilkan {filtered.length} dari {reports.length} laporan
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-brand-900/20 bg-white py-14 text-center text-sm text-ink/50">
            Tidak ada laporan yang cocok dengan filter saat ini.
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-xl border border-brand-900/10 bg-white shadow-sm md:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-900/10 bg-brand-50/60 text-left text-xs font-semibold uppercase tracking-wide text-ink/50">
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Laporan</th>
                    <th className="px-4 py-3">Kategori</th>
                    <th className="px-4 py-3">Pelapor</th>
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <ReportRow key={r.id} report={r} onUpdateStatus={updateStatus} />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="grid grid-cols-1 gap-3 md:hidden">
              {filtered.map((r) => (
                <ReportRow key={r.id} report={r} onUpdateStatus={updateStatus} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
