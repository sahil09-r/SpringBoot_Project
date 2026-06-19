import api from '../api/axiosInstance'

export const accountService = {
  create:           (data)          => api.post('/api/accounts', data),
  getAll:           ()              => api.get('/api/accounts'),
  getById:          (id)            => api.get(`/api/accounts/${id}`),
  getByAccountNumber:(accountNumber) => api.get(`/api/accounts/account-number/${accountNumber}`),
}
