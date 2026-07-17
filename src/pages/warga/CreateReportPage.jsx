import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, Send, CheckCircle2 } from 'lucide-react'
import { useReports } from '../../context/ReportContext'
import { useAuth } from '../../context/AuthContext'
import { CATEGORIES } from '../../data/mockData'

export default function CreateReportPage() {
  const { addReport } = useReports()
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    category: CATEGORIES[0],
    location: '',
    description: '',
  })
  const [photoName, setPhotoName] = useState(null)
  const [submitted, setSubmitted] = useState(null)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    setPhotoName(file ? file.name : null)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newReport = addReport({ ...form, photoName }, currentUser)
    setSubmitted(newReport)
  }

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-lg flex-col items-center justify-center px-4 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-status-resolvedBg text-status-resolved">
          <CheckCircle2 size={32} />
        </span>
        <h1 className="mt-5 font-display text-2xl font-semibold text-ink">Laporan Berhasil Dikirim</h1>
        <p className="mt-2 text-sm text-ink/65">
          Terima kasih, laporan Anda dengan nomor{' '}
          <span className="font-mono font-semibold text-brand-700">{submitted.id}</span> telah
          diterima dan berstatus <span className="font-semibold">Menunggu</span> tindak lanjut dari
          pengurus.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => navigate('/riwayat')}
            className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-paper hover:bg-brand-600"
          >
            Lihat Riwayat Laporan
          </button>
          <button
            onClick={() => {
              setSubmitted(null)
              setForm({ title: '', category: CATEGORIES[0], location: '', description: '' })
              setPhotoName(null)
            }}
            className="rounded-lg border border-brand-900/15 px-5 py-2.5 text-sm font-semibold text-ink/70 hover:bg-brand-50"
          >
            Buat Laporan Lain
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Buat Laporan Baru</h1>
      <p className="mt-1 text-sm text-ink/60">
        Lengkapi informasi berikut sedetail mungkin agar pengurus dapat menindaklanjuti dengan
        cepat dan tepat.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-xl border border-brand-900/10 bg-white p-6 shadow-sm">
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Judul Masalah</label>
          <input
            required
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="Contoh: Lampu jalan mati di depan Balai RW"
            className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Kategori</label>
            <select
              value={form.category}
              onChange={(e) => update('category', e.target.value)}
              className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Lokasi Spesifik</label>
            <input
              required
              value={form.location}
              onChange={(e) => update('location', e.target.value)}
              placeholder="Contoh: RT 004/RW 007"
              className="w-full rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Deskripsi Masalah</label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="Jelaskan kondisi masalah, sejak kapan terjadi, dan dampaknya bagi warga."
            className="w-full resize-none rounded-lg border border-brand-900/15 px-3 py-2.5 text-sm focus:border-brand-400"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Foto Kondisi (opsional)</label>
          <label
            htmlFor="photo"
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-brand-900/20 bg-brand-50/40 px-4 py-8 text-center transition-colors hover:bg-brand-50"
          >
            <UploadCloud size={24} className="text-brand-500" />
            <span className="text-sm text-ink/70">
              {photoName ? (
                <span className="font-medium text-brand-700">{photoName}</span>
              ) : (
                'Klik untuk unggah foto, atau seret file ke sini'
              )}
            </span>
            <span className="text-xs text-ink/40">PNG, JPG hingga 5MB (simulasi — file tidak diunggah)</span>
            <input id="photo" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-3 text-sm font-semibold text-paper transition-colors hover:bg-brand-600"
        >
          <Send size={16} /> Kirim Laporan
        </button>
      </form>
    </div>
  )
}
