import { MapPin, Calendar, Tag, ImageOff } from 'lucide-react'
import StatusBadge from '../common/StatusBadge'

const CATEGORY_STYLE = {
  'Fasilitas Umum': 'bg-brand-50 text-brand-700',
  Kebersihan: 'bg-lime-50 text-lime-700',
  Keamanan: 'bg-indigo-50 text-indigo-700',
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function ReportCard({ report }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-brand-900/10 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="flex h-28 items-center justify-center bg-brand-50 bg-dot-grid bg-dot-grid text-brand-300">
        {report.photoName ? (
          <span className="px-3 text-center text-xs font-medium text-brand-500">
            📷 {report.photoName}
          </span>
        ) : (
          <ImageOff size={26} strokeWidth={1.5} />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${CATEGORY_STYLE[report.category] || 'bg-gray-100 text-gray-700'}`}>
            <Tag size={11} />
            {report.category}
          </span>
          <StatusBadge status={report.status} size="sm" />
        </div>

        <h3 className="font-display text-base font-semibold leading-snug text-ink">
          {report.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink/65">{report.description}</p>

        <div className="mt-auto space-y-1.5 border-t border-brand-900/10 pt-3 text-xs text-ink/55">
          <p className="flex items-center gap-1.5">
            <MapPin size={13} className="shrink-0" />
            {report.location}
          </p>
          <p className="flex items-center gap-1.5">
            <Calendar size={13} className="shrink-0" />
            Dilaporkan {formatDate(report.createdAt)}
          </p>
        </div>
        <p className="font-mono text-[11px] text-ink/40">{report.id}</p>
      </div>
    </article>
  )
}
