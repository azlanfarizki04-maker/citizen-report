const STATUS_CONFIG = {
  Pending: {
    label: 'Menunggu',
    dot: 'bg-status-pending',
    bg: 'bg-status-pendingBg',
    text: 'text-red-700',
    ring: 'ring-red-200',
  },
  'In Progress': {
    label: 'Diproses',
    dot: 'bg-status-progress',
    bg: 'bg-status-progressBg',
    text: 'text-amber-700',
    ring: 'ring-amber-200',
  },
  Resolved: {
    label: 'Selesai',
    dot: 'bg-status-resolved',
    bg: 'bg-status-resolvedBg',
    text: 'text-green-700',
    ring: 'ring-green-200',
  },
}

export default function StatusBadge({ status, size = 'md' }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Pending
  const sizeClasses = size === 'sm' ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ring-1 ${cfg.bg} ${cfg.text} ${cfg.ring} ${sizeClasses}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {cfg.label}
    </span>
  )
}

export { STATUS_CONFIG }
