export const formatCurrency = (amount, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount ?? 0)

export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'short', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(dateStr))
}

export const formatDateShort = (dateStr) => {
  if (!dateStr) return '—'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: '2-digit', year: 'numeric',
  }).format(new Date(dateStr))
}

export const maskAccountNumber = (num) => {
  if (!num) return '—'
  const s = String(num)
  return `****${s.slice(-4)}`
}

export const txTypeLabel = (type) => {
  const map = {
    DEPOSIT:  'Deposit',
    WITHDRAW: 'Withdrawal',
    TRANSFER: 'Transfer',
    CREDIT:   'Credit',
    DEBIT:    'Debit',
  }
  return map[type?.toUpperCase?.()] ?? type ?? '—'
}

export const extractData = (res) => res?.data?.data ?? res?.data ?? {}

export const extractList = (res) => {
  const raw = res?.data?.data ?? res?.data ?? []
  return Array.isArray(raw) ? raw : (raw?.content ?? raw?.items ?? [])
}
