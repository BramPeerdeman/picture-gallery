import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      navigate('/')
    }
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#0d0c0b',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'DM Sans, sans-serif',
    }}>
      <div style={{ width: '100%', maxWidth: 380, padding: '0 24px' }}>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '2.4rem', fontWeight: 300, fontStyle: 'italic',
          color: '#f0e6d0', marginBottom: 8, textAlign: 'center',
        }}>
          Welcome back
        </h1>
        <p style={{
          color: 'rgba(240,230,208,0.45)', fontSize: '0.8rem',
          letterSpacing: '0.18em', textTransform: 'uppercase',
          textAlign: 'center', marginBottom: 40,
        }}>
          together.brampeerdeman.com
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={inputStyle}
          />

          {error && (
            <p style={{ color: '#e07070', fontSize: '0.82rem', textAlign: 'center' }}>
              {error}
            </p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            style={buttonStyle}
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </div>
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  background: 'rgba(255,220,160,0.05)',
  border: '1px solid rgba(255,220,160,0.15)',
  borderRadius: 4, padding: '12px 16px',
  color: '#f0e6d0', fontSize: '0.9rem',
  outline: 'none', width: '100%',
}

const buttonStyle: React.CSSProperties = {
  background: 'rgba(212,162,76,0.18)',
  border: '1px solid #d4a24c',
  borderRadius: 4, padding: '12px',
  color: '#d4a24c', fontSize: '0.8rem',
  letterSpacing: '0.18em', textTransform: 'uppercase',
  cursor: 'pointer', marginTop: 8,
  transition: 'all 0.2s',
}