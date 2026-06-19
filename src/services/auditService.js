import api from '../api/axiosInstance'

export const auditService = {
  getAll:      ()         => api.get('/api/audit'),
  getByUser:   (username) => api.get(`/api/audit/user/${username}`),
}
