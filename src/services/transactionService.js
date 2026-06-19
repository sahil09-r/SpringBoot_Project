import api from '../api/axiosInstance'

export const transactionService = {
  deposit:              (data)      => api.post('/api/transactions/deposit', data),
  withdraw:             (data)      => api.post('/api/transactions/withdraw', data),
  getAll:               ()          => api.get('/api/transactions'),
  getByAccount:         (accountId) => api.get(`/api/transactions/account/${accountId}`),
}
