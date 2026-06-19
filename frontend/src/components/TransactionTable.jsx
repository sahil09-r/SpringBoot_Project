import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight, ChevronUp, ChevronDown } from 'lucide-react'
import { formatCurrency, formatDate } from '../utils/formatters'
import Badge from './ui/Badge'
import EmptyState from './ui/EmptyState'

const TxIcon = ({ type }) => {
  const t = type?.toUpperCase?.()
  if (t === 'DEPOSIT')  return <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center"><ArrowDownLeft size={15} className="text-emerald-600" /></div>
  if (t === 'WITHDRAW') return <div className="w-8 h-8 rounded-xl bg-red-100 flex items-center justify-center"><ArrowUpRight size={15} className="text-red-500" /></div>
  return <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center"><ArrowLeftRight size={15} className="text-blue-600" /></div>
}

const TransactionTable = ({ transactions = [], loading = false }) => {
  if (!loading && transactions.length === 0) {
    return <EmptyState icon={ArrowLeftRight} title="No transactions yet" description="Your transaction history will appear here once you start banking." />
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Account</th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Amount</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">Date</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Description</th>
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-slate-50">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <td key={j} className="py-3 px-4"><div className="h-4 bg-slate-100 rounded animate-pulse" /></td>
                  ))}
                </tr>
              ))
            : transactions.map((tx) => {
                const isCredit = tx.transactionType?.toUpperCase?.() === 'DEPOSIT'
                return (
                  <tr key={tx.id} className="table-row">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <TxIcon type={tx.transactionType} />
                        <Badge type={tx.transactionType}>{tx.transactionType}</Badge>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-500">
                      ****{String(tx.accountId || tx.accountNumber || '').slice(-4) || '—'}
                    </td>
                    <td className={`py-3 px-4 text-right font-semibold font-mono ${isCredit ? 'text-emerald-600' : 'text-red-500'}`}>
                      {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
                    </td>
                    <td className="py-3 px-4 text-slate-400 text-xs hidden md:table-cell">{formatDate(tx.createdAt || tx.timestamp)}</td>
                    <td className="py-3 px-4 text-slate-500 text-xs hidden lg:table-cell truncate max-w-[200px]">{tx.description || '—'}</td>
                  </tr>
                )
              })}
        </tbody>
      </table>
    </div>
  )
}

export default TransactionTable
