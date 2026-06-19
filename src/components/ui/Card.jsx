const Card = ({ children, className = '', padding = true, hover = false, ...props }) => (
  <div
    className={`glass-card ${padding ? 'p-6' : ''} ${hover ? 'hover:shadow-card-lg hover:-translate-y-0.5 transition-all duration-200' : ''} ${className}`}
    {...props}
  >
    {children}
  </div>
)

export const CardHeader = ({ title, subtitle, action, icon: Icon }) => (
  <div className="flex items-start justify-between mb-5">
    <div className="flex items-center gap-3">
      {Icon && (
        <div className="w-9 h-9 rounded-xl bg-bank-blue/10 flex items-center justify-center">
          <Icon size={18} className="text-bank-blue" />
        </div>
      )}
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
    {action && <div>{action}</div>}
  </div>
)

export default Card
