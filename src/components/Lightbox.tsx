import { useEffect } from 'react'
import type { Photo } from '../types/index'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

interface LightboxProps {
  photo: Photo
  onClose: () => void
}

export default function Lightbox({ photo, onClose }: LightboxProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(10,9,8,0.94)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: '88vw', position: 'relative' }}>
        <button
          onClick={onClose}
          style={{
            position: 'fixed', top: 24, right: 32,
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '1.6rem', color: 'rgba(240,230,208,0.45)',
          }}
        >✕</button>

        <img
          src={photo.signed_url ?? ''}
          alt={photo.caption ?? ''}
          style={{
            maxWidth: '100%', maxHeight: '80vh',
            borderRadius: 4, display: 'block',
            boxShadow: '0 40px 120px rgba(0,0,0,0.8)',
          }}
        />

        <div style={{
          padding: '16px 4px 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        }}>
          <span style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1.3rem', fontWeight: 300, fontStyle: 'italic', color: '#f0e6d0',
          }}>
            {photo.caption}
          </span>
          <span style={{
            fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem',
            letterSpacing: '0.2em', textTransform: 'uppercase', color: '#d4a24c',
          }}>
            {MONTHS[photo.month]} {photo.day}, {photo.year}
          </span>
        </div>
      </div>
    </div>
  )
}