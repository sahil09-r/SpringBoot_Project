const Badge = ({ type, children }) => {
  const variants = {
    DEPOSIT:  'badge-deposit',
    WITHDRAW: 'badge-withdraw',
    TRANSFER: 'badge-transfer',
    ACTIVE:   'badge-active',
    INACTIVE: 'badge-inactive',
    SUCCESS:  'badge bg-emerald-100 text-emerald-700',
    WARNING:  'badge bg-amber-100 text-amber-700',
    ERROR:    'badge bg-red-100 text-red-700',
    INFO:     'badge bg-blue-100 text-blue-700',
  }
  const cls = variants[type?.toUpperCase?.()] ?? 'badge bg-slate-100 text-slate-500'
  return <span className={cls}>{children}</span>
}

export default Badge
