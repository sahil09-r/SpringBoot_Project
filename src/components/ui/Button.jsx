import LoadingSpinner from './LoadingSpinner'

const Button = ({
  children, variant = 'primary', loading = false,
  icon: Icon, className = '', ...props
}) => {
  const variants = {
    primary:   'btn-primary',
    secondary: 'btn-secondary',
    danger:    'btn-danger',
    ghost:     'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-all duration-200 disabled:opacity-50',
  }

  return (
    <button className={`${variants[variant]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading ? <LoadingSpinner size="sm" /> : Icon ? <Icon size={16} /> : null}
      {children}
    </button>
  )
}

export default Button
