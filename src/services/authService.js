import api from '../api/axiosInstance'

export const authService = {
  register: (data) => api.post('/api/auth/register', data),
  login:    (data) => {
    console.log('authService.login()', data)
    return api.post('/api/auth/login', data)
  },
  health:   ()     => api.get('/api/health'),
}
