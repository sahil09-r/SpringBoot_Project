import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/ui/LoadingSpinner'

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  // Wait for localStorage rehydration before deciding to redirect.
  // Without this guard, a page refresh on /login briefly shows LoginPage
  // even when a valid token exists, or worse — causes a flicker-redirect.
  if (loading) return <LoadingSpinner fullScreen />

  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return children
}

export default PublicRoute
