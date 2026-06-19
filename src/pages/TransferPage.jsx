import { useState, useEffect } from 'react'
import { ArrowLeftRight, DollarSign, CheckCircle, ArrowRight } from 'lucide-react'
import { accountService }  from '../services/accountService'
import { transferService } from '../services/transferService'
import { formatCurrency, extractList } from '../utils/formatters'
import { getErrorMessage } from '../utils/errorHandler'
import Card, { CardHeader } from '../components/ui/Card'
import Button  from '../components/ui/Button'
import Input   from '../components/ui/Input'
import Select  from '../components/ui/Select'
import Modal   from '../components/ui/Modal'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import toast from 'react-hot-toast'

const TransferPage = () => {
  const [accounts, setAccounts]     = useState([])
  const [form, setForm]             = useState({ fromAccountId: '', toAccountId: '', amount: '', description: '' })
  const [loading, setLoading]       = useState(false)
  const [fetching, setFetching]     = useState(true)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [success, setSuccess]       = useState(null)

  useEffect(() => {
    accountService.getAll()
      .then((res) => setAccounts(extractList(res)))
      .finally(() => setFetching(false))
  }, [])

  const fromAcc = accounts.find((a) => String(a.id) === String(form.fromAccountId))
  const toAcc   = accounts.find((a) => String(a.id) === String(form.toAccountId))
  const amount  = parseFloat(form.amount) || 0

  const handlePreSubmit = (e) => {
    e.preventDefault()
    if (!form.fromAccountId) return toast.error('Select source account')
    if (!form.toAccountId)   return toast.error('Select destination account')
    if (form.fromAccountId === form.toAccountId) return toast.error('Source and destination must be different')
    if (amount <= 0)         return toast.error('Enter a valid amount')
    if (fromAcc && amount > (fromAcc.balance ?? 0)) return toast.error('Insufficient balance')
    setConfirmOpen(true)
  }

  const handleConfirm = async () => {
    setLoading(true)
    try {
      await transferService.create({
        fromAccountId: parseInt(form.fromAccountId),
        toAccountId:   parseInt(form.toAccountId),
        amount,
        description:   form.description,
      })
      toast.success(`Transferred ${formatCurrency(amount)} successfully!`)
      setSuccess({ amount, from: fromAcc, to: toAcc })
      setConfirmOpen(false)
      setForm({ fromAccountId: '', toAccountId: '', amount: '', description: '' })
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
            <p className="text-sm font-semibold text-emerald-800">Transfer Successful!</p>
            <p className="text-xs text-emerald-600 mt-0.5">
              {formatCurrency(success.amount)} transferred from ****{String(success.from?.accountNumber || '').slice(-4)} to ****{String(success.to?.accountNumber || '').slice(-4)}
            </p>
          </div>
          <button onClick={() => setSuccess(null)} className="ml-auto text-emerald-400 hover:text-emerald-600 text-lg leading-none">×</button>
        </div>
      )}

      <Card>
        <CardHeader title="Fund Transfer" subtitle="Move money between accounts" icon={ArrowLeftRight} />

        <form onSubmit={handlePreSubmit} className="space-y-5">
          <Select label="From Account" value={form.fromAccountId} onChange={(e) => setForm({ ...form, fromAccountId: e.target.value })}>
            <option value="">— Select source account —</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id} disabled={String(a.id) === form.toAccountId}>
                ****{String(a.accountNumber || '').slice(-4)} — {formatCurrency(a.balance)}
              </option>
            ))}
          </Select>

          {/* Visual flow */}
          {(fromAcc || toAcc) && (
            <div className="flex items-center gap-3">
              <div className={`flex-1 p-3 rounded-xl ${fromAcc ? 'bg-bank-blue/5 border border-bank-blue/20' : 'bg-slate-50 border border-slate-200'}`}>
                <p className="text-xs text-slate-400">From</p>
                <p className="text-sm font-semibold text-slate-700">{fromAcc ? formatCurrency(fromAcc.balance) : '—'}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <ArrowRight size={14} className="text-slate-400" />
              </div>
              <div className={`flex-1 p-3 rounded-xl ${toAcc ? 'bg-emerald-50 border border-emerald-200' : 'bg-slate-50 border border-slate-200'}`}>
                <p className="text-xs text-slate-400">To</p>
                <p className="text-sm font-semibold text-slate-700">{toAcc ? formatCurrency(toAcc.balance) : '—'}</p>
              </div>
            </div>
          )}

          <Select label="To Account" value={form.toAccountId} onChange={(e) => setForm({ ...form, toAccountId: e.target.value })}>
            <option value="">— Select destination account —</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id} disabled={String(a.id) === form.fromAccountId}>
                ****{String(a.accountNumber || '').slice(-4)} — {formatCurrency(a.balance)}
              </option>
            ))}
          </Select>

          <Input
            label="Amount"
            icon={DollarSign}
            type="number"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <Input
            label="Description (optional)"
            type="text"
            placeholder="e.g. Rent payment"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <Button type="submit" className="w-full" icon={ArrowLeftRight}>Review Transfer</Button>
        </form>
      </Card>

      <Modal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} title="Confirm Transfer">
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-xl space-y-2.5">
            {[
              ['From', `****${String(fromAcc?.accountNumber || '').slice(-4)} (${formatCurrency(fromAcc?.balance)})`],
              ['To',   `****${String(toAcc?.accountNumber   || '').slice(-4)} (${formatCurrency(toAcc?.balance)})`],
              ['Amount', <span className="font-bold text-bank-blue">{formatCurrency(amount)}</span>],
              form.description && ['Note', form.description],
            ].filter(Boolean).map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm">
                <span className="text-slate-500">{k}</span>
                <span className="font-medium text-slate-700">{v}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 text-center">This action cannot be undone.</p>
          <div className="flex gap-3">
            <Button variant="secondary" className="flex-1" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button loading={loading} className="flex-1" onClick={handleConfirm} icon={ArrowLeftRight}>
              {loading ? 'Transferring…' : 'Confirm Transfer'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default TransferPage
