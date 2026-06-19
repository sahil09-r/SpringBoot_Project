import { useState, useEffect } from 'react'
import { ArrowUpCircle, DollarSign, AlertTriangle, CheckCircle } from 'lucide-react'
import { accountService }     from '../services/accountService'
import { transactionService } from '../services/transactionService'
import { formatCurrency, extractList } from '../utils/formatters'
import { getErrorMessage } from '../utils/errorHandler'
import Card, { CardHeader } from '../components/ui/Card'
import Button  from '../components/ui/Button'
import Input   from '../components/ui/Input'
import Select  from '../components/ui/Select'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import toast from 'react-hot-toast'

const QUICK_AMOUNTS = [50, 100, 200, 500, 1000, 2000]

const WithdrawPage = () => {
  const [accounts, setAccounts] = useState([])
  const [form, setForm]         = useState({ accountId: '', amount: '' })
  const [loading, setLoading]   = useState(false)
  const [fetching, setFetching] = useState(true)
  const [success, setSuccess]   = useState(null)

  useEffect(() => {
    accountService.getAll()
      .then((res) => setAccounts(extractList(res)))
      .finally(() => setFetching(false))
  }, [])

  const selected = accounts.find((a) => String(a.id) === String(form.accountId))
  const amount   = parseFloat(form.amount) || 0
  const insufficient = selected && amount > (selected.balance ?? 0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.accountId) return toast.error('Please select an account')
    if (amount <= 0)      return toast.error('Enter a valid amount')
    if (insufficient)     return toast.error('Insufficient balance')
    setLoading(true)
    try {
      await transactionService.withdraw({ accountId: parseInt(form.accountId), amount })
      toast.success(`Withdrew ${formatCurrency(amount)} successfully!`)
      setSuccess({ amount, account: selected })
      setForm({ accountId: '', amount: '' })
      const res = await accountService.getAll()
      setAccounts(extractList(res))
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return <div className="flex items-center justify-center h-48"><LoadingSpinner size="lg" /></div>

  return (
    <div className="max-w-xl mx-auto space-y-5 animate-fade-in">
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
          <CheckCircle size={18} className="text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-emerald-800">Withdrawal Successful!</p>
            <p className="text-xs text-emerald-600 mt-0.5">
              {formatCurrency(success.amount)} withdrawn from ****{String(success.account?.accountNumber || '').slice(-4)}
            </p>
          </div>
          <button onClick={() => setSuccess(null)} className="ml-auto text-emerald-400 hover:text-emerald-600 text-lg leading-none">×</button>
        </div>
      )}

      <Card>
        <CardHeader title="Withdraw Funds" subtitle="Withdraw cash from your account" icon={ArrowUpCircle} />

        <form onSubmit={handleSubmit} className="space-y-5">
          <Select label="Select Account" value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })}>
            <option value="">— Choose an account —</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                ****{String(a.accountNumber || '').slice(-4)} — {formatCurrency(a.balance)} ({a.accountType})
              </option>
            ))}
          </Select>

          {selected && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500 mb-1">Available Balance</p>
              <p className="text-xl font-display font-bold text-slate-800">{formatCurrency(selected.balance)}</p>
            </div>
          )}

          <div>
            <p className="form-label">Quick Amount</p>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_AMOUNTS.map((amt) => (
                <button key={amt} type="button"
                  onClick={() => setForm({ ...form, amount: String(amt) })}
                  className={`py-2 rounded-xl text-sm font-semibold border transition-all duration-150
                    ${form.amount === String(amt) ? 'bg-bank-blue text-white border-bank-blue' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-bank-blue hover:text-bank-blue'}`}>
                  {formatCurrency(amt)}
                </button>
              ))}
            </div>
          </div>

          <Input
            label="Custom Amount"
            icon={DollarSign}
            type="number"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            error={insufficient ? 'Amount exceeds available balance' : ''}
          />

          {amount > 0 && selected && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Withdrawal Amount</span>
                <span className="font-semibold text-red-500">–{formatCurrency(amount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Current Balance</span>
                <span className="font-semibold">{formatCurrency(selected.balance)}</span>
              </div>
              <div className="border-t border-slate-200 pt-1.5 flex justify-between text-sm">
                <span className="text-slate-600 font-medium">Remaining Balance</span>
                <span className={`font-bold ${insufficient ? 'text-red-500' : 'text-slate-800'}`}>
                  {formatCurrency((selected.balance ?? 0) - amount)}
                </span>
              </div>
            </div>
          )}

          {insufficient && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
              <AlertTriangle size={15} />
              Insufficient funds for this withdrawal.
            </div>
          )}

          <Button type="submit" loading={loading} className="w-full" icon={ArrowUpCircle} disabled={insufficient}>
            {loading ? 'Processing…' : 'Confirm Withdrawal'}
          </Button>
        </form>
      </Card>
    </div>
  )
}

export default WithdrawPage
