import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Megaphone, LogIn, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login, authError, clearAuthError } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const result = login(email, password)
    if (result.success) {
      navigate(result.user.role === 'admin' ? '/admin' : '/riwayat')
    }
  }

  function fillDemo(role) {
    clearAuthError()
    if (role === 'admin') {
      setEmail('admin@rukunwarga.id')
      setPassword('admin123')
    } else {
      setEmail('siti@warga.id')
      setPassword('warga123')
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-paper">
          <Megaphone size={22} />
        </span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">Masuk ke RukunWarga</h1>
        <p className="mt-1 text-sm text-ink/60">Pantau dan kelola laporan lingkungan Anda.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-xl border border-brand-900/10 bg-white p-6 shadow-sm">
        {authError && (
          <div className="flex items-start gap-2 rounded-lg bg-status-pendingBg px-3 py-2.5 text-sm text-red-700">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-ink">Kata Sandi</label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-brand-600"
        >
          <LogIn size={16} /> Masuk
        </button>

        <p className="text-center text-sm text-ink/60">
          Belum punya akun?{' '}
          <Link to="/register" className="font-semibold text-brand-600 hover:underline">
            Daftar sebagai warga
          </Link>
        </p>
      </form>

      <div className="mt-6 rounded-xl border border-dashed border-brand-900/20 bg-brand-50/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Akun Demo</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            onClick={() => fillDemo('warga')}
            type="button"
            className="rounded-lg border border-brand-200 bg-white px-3 py-2 text-left text-xs hover:bg-brand-50"
          >
            <span className="block font-semibold text-ink">Warga</span>
            <span className="text-ink/50">siti@warga.id</span>
          </button>
          <button
            onClick={() => fillDemo('admin')}
            type="button"
            className="rounded-lg border border-brand-200 bg-white px-3 py-2 text-left text-xs hover:bg-brand-50"
          >
            <span className="block font-semibold text-ink">Admin</span>
            <span className="text-ink/50">admin@rukunwarga.id</span>
          </button>
        </div>
      </div>
    </div>
  )
}
