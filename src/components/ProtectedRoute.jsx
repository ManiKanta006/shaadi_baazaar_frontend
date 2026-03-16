import { useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate({ to: '/login' })
    }
  }, [isAuthenticated, loading, navigate])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-shaadi-cream">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-marigold-200 border-t-shaadi-maroon rounded-full animate-spin mx-auto mb-4" />
          <p className="font-hindi text-shaadi-gold text-lg">लोड हो रहा है...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) return null

  return children
}
