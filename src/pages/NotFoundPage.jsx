import { Link } from 'react-router-dom'
import { MapPinOff } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md flex-col items-center justify-center px-4 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-400">
        <MapPinOff size={28} />
      </span>
      <h1 className="mt-5 font-display text-3xl font-semibold text-ink">404</h1>
      <p className="mt-2 text-sm text-ink/60">
        Halaman yang Anda cari tidak ditemukan di peta portal RukunWarga.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-paper hover:bg-brand-600"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}
