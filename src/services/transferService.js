import api from '../api/axiosInstance'

export const transferService = {
  create: (data) => api.post('/api/transfers', data),
}
