import React, { createContext, useContext, useEffect, useState } from 'react'
import { initialUsers } from '../data/mockData'

const AuthContext = createContext(null)

const USERS_KEY = 'rukunwarga_users'
const SESSION_KEY = 'rukunwarga_session'

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : initialUsers
  } catch {
    return initialUsers
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers)
  const [currentUser, setCurrentUser] = useState(loadSession)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
  }, [currentUser])

  function login(email, password) {
    setAuthError('')
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    )
    if (!found) {
      setAuthError('Email atau kata sandi salah. Silakan periksa kembali.')
      return { success: false }
    }
    setCurrentUser(found)
    return { success: true, user: found }
  }

  function register({ name, email, password, alamat }) {
    setAuthError('')
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (exists) {
      setAuthError('Email tersebut sudah terdaftar. Gunakan email lain atau masuk.')
      return { success: false }
    }
    const newUser = {
      id: `u-warga-${Date.now()}`,
      role: 'warga',
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      alamat: alamat.trim(),
    }
    setUsers((prev) => [...prev, newUser])
    setCurrentUser(newUser)
    return { success: true, user: newUser }
  }

  function logout() {
    setCurrentUser(null)
  }

  const value = {
    currentUser,
    isAuthenticated: Boolean(currentUser),
    isAdmin: currentUser?.role === 'admin',
    isWarga: currentUser?.role === 'warga',
    authError,
    clearAuthError: () => setAuthError(''),
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>')
  return ctx
}
