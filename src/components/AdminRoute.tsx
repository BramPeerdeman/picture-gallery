import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminRoute({ children }: { children: React.ReactNode }) {
  const { session, role, loading } = useAuth()

  if (loading) return null

  if (!session) return <Navigate to="/login" replace />

  if (role !== 'admin') {
    return (
      <div style={{
        minHeight: '100vh', background: '#0d0c0b',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: '1.4rem', fontStyle: 'italic', color: 'rgba(240,230,208,0.45)',
      }}>
        You don't have permission to view this page.
      </div>
    )
  }

  return <>{children}</>
}