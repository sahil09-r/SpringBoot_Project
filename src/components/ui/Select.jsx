const Select = ({ label, error, className = '', children, ...props }) => (
  <div className={className}>
    {label && <label className="form-label">{label}</label>}
    <select
      className={`input-field appearance-none cursor-pointer ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
      {...props}
    >
      {children}
    </select>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
)

export default Select
