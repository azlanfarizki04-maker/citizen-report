const TONE = {
  brand: { border: 'border-l-brand-500', icon: 'bg-brand-50 text-brand-600' },
  pending: { border: 'border-l-status-pending', icon: 'bg-status-pendingBg text-red-600' },
  progress: { border: 'border-l-status-progress', icon: 'bg-status-progressBg text-amber-600' },
  resolved: { border: 'border-l-status-resolved', icon: 'bg-status-resolvedBg text-green-600' },
}

export default function StatCard({ icon: Icon, label, value, tone = 'brand' }) {
  const cfg = TONE[tone] || TONE.brand
  return (
    <div className={`rounded-xl border border-brand-900/10 border-l-4 ${cfg.border} bg-white p-5 shadow-sm`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-ink/60">{label}</p>
          <p className="mt-1 font-display text-3xl font-semibold text-ink">{value}</p>
        </div>
        {Icon && (
          <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${cfg.icon}`}>
            <Icon size={20} strokeWidth={2} />
          </span>
        )}
      </div>
    </div>
  )
}
