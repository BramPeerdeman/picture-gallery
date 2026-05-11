import { useState } from 'react'
import type { Photo } from '../types/index'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

interface PhotoCardProps {
  photo: Photo
  onClick: (photo: Photo) => void
  animationDelay: number
}

export default function PhotoCard({ photo, onClick, animationDelay }: PhotoCardProps) {
  const [hovered, setHovered] = useState(false)
  const [liked, setLiked] = useState(false)

  return (
    <div
      onClick={() => onClick(photo)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        breakInside: 'avoid', marginBottom: 16,
        position: 'relative', borderRadius: 4, overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.6)' : 'none',
        transition: 'box-shadow 0.3s',
        animationDelay: `${animationDelay}ms`,
      }}
    >
      <img
        src={photo.signed_url ?? ''}
        alt={photo.caption ?? ''}
        loading="lazy"
        style={{
          width: '100%', display: 'block',
          transform: hovered ? 'scale(1.04)' : 'scale(1)',
          transition: 'transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}
      />

      {/* Hover overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(13,12,11,0.85) 0%, transparent 55%)',
        opacity: hovered ? 1 : 0, transition: 'opacity 0.35s',
        display: 'flex', alignItems: 'flex-end', padding: 18,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{
            fontFamily: 'DM Sans, sans-serif', fontSize: '0.68rem',
            letterSpacing: '0.18em', textTransform: 'uppercase', color: '#d4a24c',
          }}>
            {MONTHS[photo.month]} {photo.day}, {photo.year}
          </span>
          <span style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1rem', fontWeight: 300, fontStyle: 'italic', color: '#f0e6d0',
          }}>
            {photo.caption}
          </span>
        </div>
      </div>

      {/* Heart button */}
      <button
        onClick={e => { e.stopPropagation(); setLiked(prev => !prev) }}
        style={{
          position: 'absolute', top: 12, right: 12,
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: '1rem', color: liked ? '#d4a24c' : '#f0e6d0',
          opacity: hovered || liked ? 1 : 0,
          transition: 'opacity 0.3s, color 0.2s',
          padding: 4,
        }}
      >
        {liked ? '♥' : '♡'}
      </button>
    </div>
  )
}