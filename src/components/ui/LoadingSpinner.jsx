const LoadingSpinner = ({ fullScreen = false, size = 'md', text = '' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className={`${sizes[size]} border-2 border-slate-200 border-t-bank-mid rounded-full animate-spin`} />
      {text && <p className="text-sm text-slate-400 font-medium">{text}</p>}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-50 z-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-slate-200 border-t-bank-mid rounded-full animate-spin" />
          <p className="text-sm text-slate-400 font-medium font-display tracking-wide">Loading BankOS…</p>
        </div>
      </div>
    )
  }

  return spinner
}

export default LoadingSpinner
