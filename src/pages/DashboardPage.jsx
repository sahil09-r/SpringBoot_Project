import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CreditCard, ArrowDownCircle, ArrowUpCircle, ArrowLeftRight,
  TrendingUp, Activity, Plus
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts'
import { accountService }     from '../services/accountService'
import { transactionService } from '../services/transactionService'
import { formatCurrency, formatDateShort } from '../utils/formatters'
import { extractList } from '../utils/formatters'
import Card, { CardHeader }    from '../components/ui/Card'
import LoadingSpinner           from '../components/ui/LoadingSpinner'
import TransactionTable         from '../components/TransactionTable'
import Button                   from '../components/ui/Button'
import { useAuth }              from '../context/AuthContext'

const StatCard = ({ icon: Icon, label, value, sub, color = 'blue', trend }) => {
  const colors = {
    blue:   { bg: 'bg-bank-blue/10', text: 'text-bank-blue', grad: 'from-bank-blue/5 to-transparent' },
    green:  { bg: 'bg-emerald-100',  text: 'text-emerald-600', grad: 'from-emerald-50 to-transparent' },
    orange: { bg: 'bg-amber-100',    text: 'text-amber-600',   grad: 'from-amber-50 to-transparent' },
    purple: { bg: 'bg-violet-100',   text: 'text-violet-600',  grad: 'from-violet-50 to-transparent' },
  }
  const c = colors[color] || colors.blue

  return (
    <div className={`stat-card bg-gradient-to-br ${c.grad}`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center`}>
          <Icon size={19} className={c.text} />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${trend >= 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-500'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-2xl font-display font-bold text-slate-900 mb-0.5">{value}</p>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  )
}

const QuickAction = ({ icon: Icon, label, to, color }) => {
  const navigate = useNavigate()
  return (
    <button
      onClick={() => navigate(to)}
      className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-card transition-all duration-200 group"
    >
      <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
        <Icon size={19} className="text-white" />
      </div>
      <span className="text-xs font-semibold text-slate-600">{label}</span>
    </button>
  )
}

const DashboardPage = () => {
  const { user }    = useAuth()
  const navigate    = useNavigate()
  const [accounts, setAccounts]       = useState([])
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading]         = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [accRes, txRes] = await Promise.allSettled([
          accountService.getAll(),
          transactionService.getAll(),
        ])
        if (accRes.status === 'fulfilled') setAccounts(extractList(accRes.value))
        if (txRes.status  === 'fulfilled') setTransactions(extractList(txRes.value))
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const totalBalance = accounts.reduce((s, a) => s + (a.balance ?? 0), 0)
  const recentTx     = [...transactions].sort((a, b) => new Date(b.createdAt || b.timestamp) - new Date(a.createdAt || a.timestamp)).slice(0, 5)

  // Build simple chart data from last 7 tx
  const chartData = (() => {
    const map = {}
    transactions.slice(0, 14).forEach((tx) => {
      const d = formatDateShort(tx.createdAt || tx.timestamp)
      if (!map[d]) map[d] = { date: d, deposits: 0, withdrawals: 0 }
      const t = tx.transactionType?.toUpperCase?.()
      if (t === 'DEPOSIT')  map[d].deposits    += tx.amount ?? 0
      if (t === 'WITHDRAW') map[d].withdrawals += tx.amount ?? 0
    })
    return Object.values(map).slice(0, 7)
  })()

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <LoadingSpinner size="lg" text="Loading dashboard…" />
    </div>
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Greeting */}
      <div>
        <h2 className="text-xl font-display font-bold text-slate-900">
          Good day, {user?.username ?? 'User'} 👋
        </h2>
        <p className="text-sm text-slate-400 mt-0.5">Here's your financial overview</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={TrendingUp}       label="Total Balance"  value={formatCurrency(totalBalance)} color="blue"   trend={2.4} />
        <StatCard icon={CreditCard}       label="Accounts"       value={accounts.length}               color="green"  />
        <StatCard icon={ArrowDownCircle}  label="Transactions"   value={transactions.length}            color="orange" />
        <StatCard icon={Activity}         label="Active Since"   value="Today"                          color="purple" sub="Account active" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2" padding={false}>
          <div className="p-5 pb-2">
            <CardHeader title="Transaction Activity" subtitle="Deposits vs Withdrawals" icon={Activity} />
          </div>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="gDeposit"  x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#10b981" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gWithdraw" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px', color: '#f8fafc', fontSize: 12 }}
                  formatter={(v) => formatCurrency(v)}
                />
                <Area type="monotone" dataKey="deposits"    stroke="#10b981" strokeWidth={2} fill="url(#gDeposit)"  name="Deposits" />
                <Area type="monotone" dataKey="withdrawals" stroke="#ef4444" strokeWidth={2} fill="url(#gWithdraw)" name="Withdrawals" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-sm text-slate-400">No chart data yet</div>
          )}
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader title="Quick Actions" />
          <div className="grid grid-cols-2 gap-3">
            <QuickAction icon={Plus}             label="New Account" to="/accounts"     color="bg-bank-blue" />
            <QuickAction icon={ArrowDownCircle}  label="Deposit"     to="/deposit"      color="bg-emerald-500" />
            <QuickAction icon={ArrowUpCircle}    label="Withdraw"    to="/withdraw"     color="bg-amber-500" />
            <QuickAction icon={ArrowLeftRight}   label="Transfer"    to="/transfer"     color="bg-violet-500" />
          </div>
        </Card>
      </div>

      {/* Recent transactions */}
      <Card padding={false}>
        <div className="p-5 pb-3 flex items-center justify-between">
          <CardHeader title="Recent Transactions" subtitle="Last 5 transactions" icon={Activity} />
          <Button variant="ghost" onClick={() => navigate('/transactions')}>View All</Button>
        </div>
        <TransactionTable transactions={recentTx} />
      </Card>
    </div>
  )
}

export default DashboardPage
