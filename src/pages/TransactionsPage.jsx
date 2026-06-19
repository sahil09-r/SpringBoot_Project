import { useState, useEffect, useMemo } from 'react'
import { Search, RefreshCw, List, Filter } from 'lucide-react'
import { transactionService } from '../services/transactionService'
import { extractList }        from '../utils/formatters'
import { getErrorMessage }    from '../utils/errorHandler'
import Card, { CardHeader }   from '../components/ui/Card'
import TransactionTable        from '../components/TransactionTable'
import Input                   from '../components/ui/Input'
import Button                  from '../components/ui/Button'
import toast from 'react-hot-toast'

const TYPES = ['ALL', 'DEPOSIT', 'WITHDRAW', 'TRANSFER']

const TransactionsPage = () => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')
  const [filter, setFilter]     = useState('ALL')

  const load = async () => {
    setLoading(true)
    try {
      const res = await transactionService.getAll()
      const list = extractList(res)
      setTransactions([...list].sort((a, b) =>
        new Date(b.createdAt || b.timestamp) - new Date(a.createdAt || a.timestamp)
      ))
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const filtered = useMemo(() => {
    let list = transactions
    if (filter !== 'ALL') list = list.filter((t) => t.transactionType?.toUpperCase?.() === filter)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter((t) =>
        String(t.accountId  || '').includes(q) ||
        String(t.amount     || '').includes(q) ||
        (t.transactionType  || '').toLowerCase().includes(q) ||
        (t.description      || '').toLowerCase().includes(q)
      )
    }
    return list
  }, [transactions, filter, search])

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="page-title">Transactions</h2>
          <p className="text-sm text-slate-400 mt-0.5">{filtered.length} of {transactions.length} records</p>
        </div>
        <Button variant="secondary" icon={RefreshCw} onClick={load} loading={loading}>Refresh</Button>
      </div>

      <Card padding={false}>
        {/* Filters */}
        <div className="p-4 border-b border-slate-100 flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-48">
            <Input
              icon={Search}
              type="text"
              placeholder="Search transactions…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Filter size={14} className="text-slate-400" />
            {TYPES.map((t) => (
              <button key={t}
                onClick={() => setFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150
                  ${filter === t ? 'bg-bank-blue text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                {t === 'ALL' ? 'All' : t.charAt(0) + t.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        <TransactionTable transactions={filtered} loading={loading} />

        {!loading && filtered.length === 0 && search && (
          <div className="py-8 text-center text-sm text-slate-400">No results for "{search}"</div>
        )}
      </Card>
    </div>
  )
}

export default TransactionsPage
