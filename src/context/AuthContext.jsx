import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authService } from '../services/authService'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null)
  const [token,   setToken]   = useState(null)
  const [loading, setLoading] = useState(true)

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('bankos_token')
    const storedUser  = localStorage.getItem('bankos_user')

    // Guard: "undefined" string was written by a previous broken login attempt
    if (storedToken && storedToken !== 'undefined' && storedUser) {
      try {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
      } catch {
        logout()
      }
    } else if (storedToken === 'undefined' || storedUser === 'undefined') {
      // Clean up corrupted state
      localStorage.removeItem('bankos_token')
      localStorage.removeItem('bankos_user')
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (credentials) => {
    console.log('[AuthContext] login() called with', credentials)
    const res = await authService.login(credentials)
    console.log('[AuthContext] raw response:', res)
    console.log('[AuthContext] res.data:', res.data)

    // Backend may return token at top level or nested under .data
    const data = res.data?.data ?? res.data
    console.log('[AuthContext] resolved data object:', data)

    // Try every common field name used by Spring Boot JWT starters
    const jwt =
      data?.token       ||
      data?.accessToken ||
      data?.jwt         ||
      data?.jwtToken    ||
      data?.bearerToken ||
      res.data?.token   // fallback: top-level token even if data was nested

    console.log('[AuthContext] extracted JWT:', jwt ? `${jwt.substring(0, 20)}…` : 'UNDEFINED — check backend response field name!')

    if (!jwt) {
      console.error('[AuthContext] Could not extract JWT from response. Full response data:', res.data)
      throw new Error('Login succeeded but no token was returned. Check backend response shape.')
    }

    const userInfo = {
      username: data?.username || credentials.username,
      email:    data?.email    || '',
      role:     data?.role     || data?.roles?.[0] || 'USER',
    }

    localStorage.setItem('bankos_token', jwt)
    localStorage.setItem('bankos_user',  JSON.stringify(userInfo))
    setToken(jwt)
    setUser(userInfo)
    console.log('[AuthContext] login complete — isAuthenticated will be true')
    return data
  }, [])

  const register = useCallback(async (payload) => {
    const res = await authService.register(payload)
    return res.data
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('bankos_token')
    localStorage.removeItem('bankos_user')
    setToken(null)
    setUser(null)
    toast.success('Logged out successfully')
  }, [])

  const isAuthenticated = Boolean(token && token !== 'undefined' && user)

  return (
    <AuthContext.Provider value={{ user, token, loading, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
