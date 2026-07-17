import { MapPin } from 'lucide-react'
import StatusBadge from '../common/StatusBadge'
import { STATUSES } from '../../data/mockData'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

const NEXT_STATUS = {
  Pending: 'In Progress',
  'In Progress': 'Resolved',
  Resolved: null,
}
const NEXT_LABEL = {
  Pending: 'Mulai Proses',
  'In Progress': 'Tandai Selesai',
}

export default function ReportRow({ report, onUpdateStatus }) {
  const nextStatus = NEXT_STATUS[report.status]

  return (
    <>
      {/* Desktop: table row */}
      <tr className="hidden border-b border-brand-900/10 text-sm last:border-0 hover:bg-brand-50/50 md:table-row">
        <td className="px-4 py-3 align-top font-mono text-xs text-ink/50">{report.id}</td>
        <td className="max-w-xs px-4 py-3 align-top">
          <p className="font-medium text-ink">{report.title}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-ink/50">
            <MapPin size={11} /> {report.location}
          </p>
        </td>
        <td className="px-4 py-3 align-top text-ink/70">{report.category}</td>
        <td className="px-4 py-3 align-top text-ink/70">{report.reporterName}</td>
        <td className="px-4 py-3 align-top text-ink/60">{formatDate(report.createdAt)}</td>
        <td className="px-4 py-3 align-top">
          <StatusBadge status={report.status} />
        </td>
        <td className="px-4 py-3 align-top">
          <div className="flex items-center gap-2">
            <select
              value={report.status}
              onChange={(e) => onUpdateStatus(report.id, e.target.value)}
              className="rounded-lg border border-brand-900/15 bg-white px-2 py-1.5 text-xs font-medium text-ink focus:border-brand-400"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === 'Pending' ? 'Menunggu' : s === 'In Progress' ? 'Diproses' : 'Selesai'}
                </option>
              ))}
            </select>
            {nextStatus && (
              <button
                onClick={() => onUpdateStatus(report.id, nextStatus)}
                className="whitespace-nowrap rounded-lg bg-brand-500 px-2.5 py-1.5 text-xs font-semibold text-paper hover:bg-brand-600"
              >
                {NEXT_LABEL[report.status]}
              </button>
            )}
          </div>
        </td>
      </tr>

      {/* Mobile: card */}
      <div className="rounded-xl border border-brand-900/10 bg-white p-4 shadow-sm md:hidden">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display text-sm font-semibold text-ink">{report.title}</p>
          <StatusBadge status={report.status} size="sm" />
        </div>
        <p className="mt-1 flex items-center gap-1 text-xs text-ink/50">
          <MapPin size={11} /> {report.location}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/60">
          <span>{report.category}</span>
          <span>•</span>
          <span>{report.reporterName}</span>
          <span>•</span>
          <span>{formatDate(report.createdAt)}</span>
        </div>
        <p className="mt-1 font-mono text-[11px] text-ink/40">{report.id}</p>

        <div className="mt-3 flex items-center gap-2">
          <select
            value={report.status}
            onChange={(e) => onUpdateStatus(report.id, e.target.value)}
            className="flex-1 rounded-lg border border-brand-900/15 bg-white px-2 py-2 text-xs font-medium text-ink"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s === 'Pending' ? 'Menunggu' : s === 'In Progress' ? 'Diproses' : 'Selesai'}
              </option>
            ))}
          </select>
          {nextStatus && (
            <button
              onClick={() => onUpdateStatus(report.id, nextStatus)}
              className="whitespace-nowrap rounded-lg bg-brand-500 px-3 py-2 text-xs font-semibold text-paper"
            >
              {NEXT_LABEL[report.status]}
            </button>
          )}
        </div>
      </div>
    </>
  )
}
