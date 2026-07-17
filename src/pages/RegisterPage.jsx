import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Megaphone, UserPlus, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const { register, authError, clearAuthError } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', alamat: '', password: '', confirm: '' })
  const [localError, setLocalError] = useState('')

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    clearAuthError()
    setLocalError('')

    if (form.password.length < 6) {
      setLocalError('Kata sandi minimal 6 karakter.')
      return
    }
    if (form.password !== form.confirm) {
      setLocalError('Konfirmasi kata sandi tidak cocok.')
      return
    }

    const result = register(form)
    if (result.success) {
      navigate('/riwayat')
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-paper">
          <Megaphone size={22} />
        </span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">Daftar Sebagai Warga</h1>
        <p className="mt-1 text-sm text-ink/60">Buat akun untuk mulai melaporkan masalah lingkungan.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-xl border border-brand-900/10 bg-white p-6 shadow-sm">
        {(authError || localError) && (
          <div className="flex items-start gap-2 rounded-lg bg-status-pendingBg px-3 py-2.5 text-sm text-red-700">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{localError || authError}</span>
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Nama Lengkap</label>
          <input
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Nama sesuai KTP"
            className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="nama@email.com"
            className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Alamat</label>
          <input
            required
            value={form.alamat}
            onChange={(e) => update('alamat', e.target.value)}
            placeholder="Jl. Contoh No. 1, RT/RW"
            className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Kata Sandi</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
              placeholder="Min. 6 karakter"
              className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Ulangi Sandi</label>
            <input
              type="password"
              required
              value={form.confirm}
              onChange={(e) => update('confirm', e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-brand-600"
        >
          <UserPlus size={16} /> Daftar & Masuk
        </button>

        <p className="text-center text-sm text-ink/60">
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:underline">
            Masuk di sini
          </Link>
        </p>
      </form>
    </div>
  )
}
