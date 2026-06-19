import axios from 'axios'
import toast from 'react-hot-toast'

// Use VITE_API_URL if explicitly set; otherwise use an empty string so that
// every request goes through the Vite dev-server proxy (/api → localhost:8080).
// An absolute http://localhost:8080 base URL bypasses the proxy and triggers CORS.
const BASE_URL = import.meta.env.VITE_API_URL?.trim() || ''

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// ─── Request interceptor: attach JWT ────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('bankos_token')
    // Do NOT attach a stored "undefined" string as a Bearer token
    if (token && token !== 'undefined') {
      config.headers.Authorization = `Bearer ${token}`
    }
    console.log('[axiosInstance] →', config.method?.toUpperCase(), config.url)
    return config
  },
  (error) => Promise.reject(error)
)

// ─── Response interceptor: handle errors globally ───────────────────────────
api.interceptors.response.use(
  (response) => {
    console.log('[axiosInstance] ←', response.status, response.config.url)
    return response
  },
  (error) => {
    const status  = error.response?.status
    const url     = error.config?.url || ''
    const message =
      error.response?.data?.message ||
      error.response?.data?.error   ||
      error.message                 ||
      'An unexpected error occurred'

    console.error('[axiosInstance] ✗', status, url, message)

    // Only do the session-expiry redirect for 401s that happen on
    // already-authenticated requests — NOT on the login endpoint itself.
    // If we intercept a 401 from /api/auth/login here the error never
    // reaches the LoginPage catch block and the user sees "nothing happen".
    const isAuthEndpoint = url.includes('/api/auth/')

    if (status === 401 && !isAuthEndpoint) {
      localStorage.removeItem('bankos_token')
      localStorage.removeItem('bankos_user')
      toast.error('Session expired. Please log in again.')
      window.location.href = '/login'
    } else if (status === 403) {
      toast.error('Access denied.')
    } else if (status === 500) {
      toast.error('Server error. Please try again later.')
    }

    // Preserve the original error but attach a user-readable message
    error.userMessage = message
    return Promise.reject(error)
  }
)

export default api
