import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialReports } from '../data/mockData'

const ReportContext = createContext(null)

const REPORTS_KEY = 'rukunwarga_reports'

function loadReports() {
  try {
    const raw = localStorage.getItem(REPORTS_KEY)
    return raw ? JSON.parse(raw) : initialReports
  } catch {
    return initialReports
  }
}

function makeReportId() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const rand = String(Math.floor(Math.random() * 900) + 100)
  return `RW-${y}${m}${d}-${rand}`
}

export function ReportProvider({ children }) {
  const [reports, setReports] = useState(loadReports)

  useEffect(() => {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports))
  }, [reports])

  function addReport({ title, description, category, location, photoName }, user) {
    const now = new Date().toISOString()
    const newReport = {
      id: makeReportId(),
      title: title.trim(),
      description: description.trim(),
      category,
      location: location.trim(),
      photoName: photoName || null,
      status: 'Pending',
      reporterId: user.id,
      reporterName: user.name,
      createdAt: now,
      updatedAt: now,
    }
    setReports((prev) => [newReport, ...prev])
    return newReport
  }

  function updateStatus(reportId, newStatus) {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId ? { ...r, status: newStatus, updatedAt: new Date().toISOString() } : r
      )
    )
  }

  function getReportsByUser(userId) {
    return reports
      .filter((r) => r.reporterId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  const stats = useMemo(() => {
    return {
      total: reports.length,
      pending: reports.filter((r) => r.status === 'Pending').length,
      inProgress: reports.filter((r) => r.status === 'In Progress').length,
      resolved: reports.filter((r) => r.status === 'Resolved').length,
    }
  }, [reports])

  const value = {
    reports,
    stats,
    addReport,
    updateStatus,
    getReportsByUser,
  }

  return <ReportContext.Provider value={value}>{children}</ReportContext.Provider>
}

export function useReports() {
  const ctx = useContext(ReportContext)
  if (!ctx) throw new Error('useReports harus dipakai di dalam <ReportProvider>')
  return ctx
}
