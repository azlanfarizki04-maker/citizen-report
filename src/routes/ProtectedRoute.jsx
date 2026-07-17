import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Membungkus halaman yang membutuhkan autentikasi.
 * `role` opsional: 'warga' | 'admin'. Jika diisi, hanya role tersebut yang diizinkan.
 */
export default function ProtectedRoute({ role, children }) {
  const { isAuthenticated, currentUser } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (role && currentUser.role !== role) {
    // Redirect ke halaman yang sesuai dengan role pengguna
    const fallback = currentUser.role === 'admin' ? '/admin' : '/riwayat'
    return <Navigate to={fallback} replace />
  }

  return children
}
