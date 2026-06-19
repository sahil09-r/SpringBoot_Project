const Input = ({ label, error, icon: Icon, className = '', ...props }) => (
  <div className={className}>
    {label && <label className="form-label">{label}</label>}
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <Icon size={15} />
        </div>
      )}
      <input
        className={`input-field ${Icon ? 'pl-9' : ''} ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
        {...props}
      />
    </div>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
)

export default Input
