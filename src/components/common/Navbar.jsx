import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Megaphone, Menu, X, LogOut, User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const linkBase =
  'px-3 py-2 rounded-lg text-sm font-medium transition-colors'
const linkActive = 'bg-brand-50 text-brand-700'
const linkInactive = 'text-ink/70 hover:text-brand-700 hover:bg-brand-50'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, isAdmin, isWarga, currentUser, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    setOpen(false)
    navigate('/')
  }

  const wargaLinks = [
    { to: '/lapor', label: 'Buat Laporan' },
    { to: '/riwayat', label: 'Riwayat Saya' },
  ]
  const adminLinks = [{ to: '/admin', label: 'Dashboard Admin' }]

  return (
    <header className="sticky top-0 z-40 border-b border-brand-900/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-paper shadow-sm">
            <Megaphone size={18} strokeWidth={2.25} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-brand-800">
            RukunWarga
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
            Beranda
          </NavLink>
          {isWarga &&
            wargaLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
                {l.label}
              </NavLink>
            ))}
          {isAdmin &&
            adminLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
                {l.label}
              </NavLink>
            ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <span className="flex items-center gap-1.5 text-sm text-ink/70">
                <User size={15} />
                {currentUser.name.split(' ')[0]}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg border border-brand-200 px-3 py-2 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50"
              >
                <LogOut size={15} />
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 text-sm font-medium text-brand-700 hover:text-brand-800">
                Masuk
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-brand-600"
              >
                Daftar Warga
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-2 text-brand-800 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Buka menu navigasi"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-brand-900/10 bg-paper px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            <NavLink to="/" end onClick={() => setOpen(false)} className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
              Beranda
            </NavLink>
            {isWarga &&
              wargaLinks.map((l) => (
                <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
                  {l.label}
                </NavLink>
              ))}
            {isAdmin &&
              adminLinks.map((l) => (
                <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
                  {l.label}
                </NavLink>
              ))}

            <div className="mt-2 border-t border-brand-900/10 pt-3">
              {isAuthenticated ? (
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-sm text-ink/70">
                    <User size={15} />
                    {currentUser.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 rounded-lg border border-brand-200 px-3 py-1.5 text-sm font-medium text-brand-700"
                  >
                    <LogOut size={15} />
                    Keluar
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-lg border border-brand-200 px-3 py-2 text-center text-sm font-medium text-brand-700"
                  >
                    Masuk
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-lg bg-brand-500 px-3 py-2 text-center text-sm font-semibold text-paper"
                  >
                    Daftar
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
