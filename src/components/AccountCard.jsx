import { CreditCard, TrendingUp, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { formatCurrency, maskAccountNumber } from '../utils/formatters'
import Badge from './ui/Badge'

const AccountCard = ({ account, onClick }) => {
  const [hidden, setHidden] = useState(true)

  return (
    <div
      onClick={onClick}
      className="relative overflow-hidden rounded-2xl cursor-pointer group
                 bg-gradient-to-br from-bank-blue via-bank-mid to-bank-accent
                 p-6 text-white shadow-card hover:shadow-card-lg transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Decorative circles */}
      <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute -right-4 top-12 w-20 h-20 rounded-full bg-white/5 pointer-events-none" />

      {/* Card shine */}
      <div className="absolute inset-0 bg-card-shine pointer-events-none rounded-2xl" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <CreditCard size={17} />
            </div>
            <span className="text-xs font-medium text-white/70 tracking-wider uppercase">
              {account?.type || account?.accountType}
            </span>
          </div>
          <Badge type={account?.status || 'ACTIVE'}>
            <span className="text-white/90">{account?.status || 'Active'}</span>
          </Badge>
        </div>

        <div className="mb-5">
          <p className="text-white/60 text-xs mb-1">Account Number</p>
          <div className="flex items-center gap-2">
            <p className="font-mono text-sm tracking-widest">
              {hidden ? maskAccountNumber(account?.accountNumber) : account?.accountNumber}
            </p>
            <button
              onClick={(e) => { e.stopPropagation(); setHidden(!hidden) }}
              className="text-white/50 hover:text-white transition-colors"
            >
              {hidden ? <Eye size={13} /> : <EyeOff size={13} />}
            </button>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-white/60 text-xs mb-0.5">Available Balance</p>
            <p className="text-2xl font-display font-bold tracking-tight">
              {formatCurrency(account?.balance)}
            </p>
          </div>
          <div className="flex items-center gap-1 text-emerald-300 text-xs font-medium">
            <TrendingUp size={13} />
            <span>Active</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountCard
