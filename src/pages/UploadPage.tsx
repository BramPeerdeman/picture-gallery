import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

export default function UploadPage() {
  const navigate = useNavigate()
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [day, setDay] = useState<number>(1)
  const [month, setMonth] = useState<number>(0)
  const [year, setYear] = useState<number>(new Date().getFullYear())
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null
    setFile(selected)
    setSuccess(false)
    setError(null)

    if (selected) {
      const reader = new FileReader()
      reader.onload = () => setPreview(reader.result as string)
      reader.readAsDataURL(selected)
    } else {
      setPreview(null)
    }
  }

  async function handleUpload() {
    if (!file) { setError('Please select a photo first.'); return }
    setUploading(true)
    setError(null)
    setSuccess(false)

    // 1. Build a unique file path
    const ext = file.name.split('.').pop()
    const filePath = `${year}/${month + 1}/${crypto.randomUUID()}.${ext}`

    // 2. Upload file to Supabase Storage
    const { error: storageError } = await supabase
      .storage
      .from('photos')
      .upload(filePath, file)

    if (storageError) {
      setError(storageError.message)
      setUploading(false)
      return
    }

    // 3. Insert metadata row into photos table
    const { error: dbError } = await supabase
      .from('photos')
      .insert({
        year,
        month,
        day,
        caption: caption.trim() || null,
        image_url: filePath, // store path, not full URL
      })

    if (dbError) {
      setError(dbError.message)
      setUploading(false)
      return
    }

    // 4. Reset form
    setFile(null)
    setPreview(null)
    setCaption('')
    setSuccess(true)
    setUploading(false)
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#0d0c0b', color: '#f0e6d0',
      fontFamily: 'DM Sans, sans-serif',
      display: 'flex', flexDirection: 'column',
    }}>

      {/* Header */}
      <header style={{
        padding: '40px 48px 28px',
        borderBottom: '1px solid rgba(255,220,160,0.10)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '2rem', fontWeight: 300, fontStyle: 'italic',
            color: '#f0e6d0', lineHeight: 1,
          }}>
            Upload a memory
          </h1>
          <span style={{
            display: 'block', marginTop: 6, fontSize: '0.75rem',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'rgba(240,230,208,0.45)',
          }}>
            Admin only
          </span>
        </div>
        <button
          onClick={() => navigate('/')}
          style={ghostButtonStyle}
        >
          ← Back to gallery
        </button>
      </header>

      {/* Body */}
      <div style={{
        flex: 1, display: 'flex', gap: 48,
        padding: '48px', flexWrap: 'wrap',
      }}>

        {/* Left — file picker & preview */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <label style={labelStyle}>Photo</label>

          {/* Drop zone */}
          <label style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            border: '1px dashed rgba(255,220,160,0.25)',
            borderRadius: 6, padding: '32px 24px',
            cursor: 'pointer', gap: 10,
            background: preview ? 'transparent' : 'rgba(255,220,160,0.02)',
            transition: 'border-color 0.2s',
          }}>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                style={{
                  width: '100%', maxHeight: 420,
                  objectFit: 'contain', borderRadius: 4,
                }}
              />
            ) : (
              <>
                <span style={{ fontSize: '2rem', opacity: 0.4 }}>＋</span>
                <span style={{
                  fontSize: '0.78rem', letterSpacing: '0.15em',
                  textTransform: 'uppercase', color: 'rgba(240,230,208,0.4)',
                }}>
                  Click to choose a photo
                </span>
              </>
            )}
          </label>

          {preview && (
            <button
              onClick={() => { setFile(null); setPreview(null) }}
              style={ghostButtonStyle}
            >
              Remove photo
            </button>
          )}
        </div>

        {/* Right — metadata form */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Caption */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={labelStyle}>Caption</label>
            <input
              type="text"
              placeholder="A short description of this moment…"
              value={caption}
              onChange={e => setCaption(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Year */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={labelStyle}>Year</label>
            <select
              value={year}
              onChange={e => setYear(Number(e.target.value))}
              style={inputStyle}
            >
              {[2023, 2024, 2025, 2026].map(y => (
                <option key={y} value={y} style={{ background: '#161412' }}>{y}</option>
              ))}
            </select>
          </div>

          {/* Month */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={labelStyle}>Month</label>
            <select
              value={month}
              onChange={e => setMonth(Number(e.target.value))}
              style={inputStyle}
            >
              {MONTHS.map((m, i) => (
                <option key={m} value={i} style={{ background: '#161412' }}>{m}</option>
              ))}
            </select>
          </div>

          {/* Day */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={labelStyle}>Day</label>
            <input
              type="number"
              min={1} max={31}
              value={day}
              onChange={e => setDay(Number(e.target.value))}
              style={inputStyle}
            />
          </div>

          {/* Feedback */}
          {error && (
            <p style={{ color: '#e07070', fontSize: '0.82rem' }}>
              ✕ {error}
            </p>
          )}
          {success && (
            <p style={{ color: '#7ec98a', fontSize: '0.82rem' }}>
              ✓ Memory uploaded successfully!
            </p>
          )}

          {/* Submit */}
          <button
            onClick={handleUpload}
            disabled={uploading || !file}
            style={{
              ...primaryButtonStyle,
              opacity: uploading || !file ? 0.5 : 1,
              cursor: uploading || !file ? 'not-allowed' : 'pointer',
            }}
          >
            {uploading ? 'Uploading…' : 'Upload memory'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Shared styles ─────────────────────────────────────────────────────────────
const labelStyle: React.CSSProperties = {
  fontSize: '0.72rem', letterSpacing: '0.18em',
  textTransform: 'uppercase', color: 'rgba(240,230,208,0.55)',
}

const inputStyle: React.CSSProperties = {
  background: 'rgba(255,220,160,0.05)',
  border: '1px solid rgba(255,220,160,0.15)',
  borderRadius: 4, padding: '11px 14px',
  color: '#f0e6d0', fontSize: '0.9rem',
  fontFamily: 'DM Sans, sans-serif',
  outline: 'none', width: '100%',
}

const ghostButtonStyle: React.CSSProperties = {
  background: 'none',
  border: '1px solid rgba(255,220,160,0.15)',
  borderRadius: 4, padding: '8px 20px', cursor: 'pointer',
  color: 'rgba(240,230,208,0.45)', fontSize: '0.72rem',
  letterSpacing: '0.18em', textTransform: 'uppercase',
  fontFamily: 'DM Sans, sans-serif',
}

const primaryButtonStyle: React.CSSProperties = {
  background: 'rgba(212,162,76,0.18)',
  border: '1px solid #d4a24c',
  borderRadius: 4, padding: '12px',
  color: '#d4a24c', fontSize: '0.78rem',
  letterSpacing: '0.18em', textTransform: 'uppercase',
  fontFamily: 'DM Sans, sans-serif',
  marginTop: 8,
}