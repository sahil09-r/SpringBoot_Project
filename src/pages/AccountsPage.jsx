import { useState, useEffect } from 'react'
import { Plus, CreditCard, RefreshCw } from 'lucide-react'
import { accountService } from '../services/accountService'
import { transactionService } from '../services/transactionService'
import { extractList }    from '../utils/formatters'
import Card, { CardHeader } from '../components/ui/Card'
import AccountCard          from '../components/AccountCard'
import Button               from '../components/ui/Button'
import Input                from '../components/ui/Input'
import Select               from '../components/ui/Select'
import Modal                from '../components/ui/Modal'
import EmptyState           from '../components/ui/EmptyState'
import LoadingSpinner       from '../components/ui/LoadingSpinner'
import toast                from 'react-hot-toast'
import { getErrorMessage }  from '../utils/errorHandler'

const AccountsPage = () => {
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [creating, setCreating]   = useState(false)
  const [form, setForm] = useState({ accountHolderName: '', accountType: 'SAVINGS', initialBalance: '' })

  const load = async () => {
    setLoading(true)
    try {
      const res = await accountService.getAll()
      setAccounts(extractList(res))
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!form.accountHolderName.trim()) return toast.error('Account holder name is required')
    if (!form.accountType) return toast.error('Select account type')
    setCreating(true)
    try {
      const initialAmt = parseFloat(form.initialBalance) || 0;
      const res = await accountService.create({
        accountHolderName: form.accountHolderName.trim(),
        accountType: form.accountType,
        type: form.accountType,
        initialBalance: initialAmt,
        balance: initialAmt,
      })
      
      const newAccount = res.data?.data || res.data;
      if (newAccount?.id && initialAmt > 0) {
        if (!newAccount.balance || newAccount.balance < initialAmt) {
          await transactionService.deposit({
            accountId: newAccount.id,
            amount: initialAmt - (newAccount.balance || 0)
          });
        }
      }

      toast.success('Account created successfully!')
      setModalOpen(false)
      setForm({ accountHolderName: '', accountType: 'SAVINGS', initialBalance: '' })
      load()
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setCreating(false)
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="page-title">Accounts</h2>
          <p className="text-sm text-slate-400 mt-0.5">{accounts.length} account{accounts.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={RefreshCw} onClick={load} loading={loading}>Refresh</Button>
          <Button icon={Plus} onClick={() => setModalOpen(true)}>New Account</Button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-48"><LoadingSpinner size="lg" text="Loading accounts…" /></div>
      ) : accounts.length === 0 ? (
        <Card>
          <EmptyState
            icon={CreditCard}
            title="No accounts yet"
            description="Create your first bank account to get started."
            action={<Button icon={Plus} onClick={() => setModalOpen(true)}>Create Account</Button>}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {accounts.map((acc) => (
            <AccountCard key={acc.id} account={acc} />
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Open New Account">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Account Holder Name"
            type="text"
            placeholder="John Doe"
            value={form.accountHolderName}
            onChange={(e) => setForm({ ...form, accountHolderName: e.target.value })}
          />

          <Select
            label="Account Type"
            value={form.accountType}
            onChange={(e) => setForm({ ...form, accountType: e.target.value })}
          >
            <option value="SAVINGS">Savings Account</option>
            <option value="CHECKING">Checking Account</option>
            <option value="CURRENT">Current Account</option>
          </Select>

          <Input
            label="Initial Deposit (optional)"
            type="number"
            placeholder="0.00"
            min="0"
            step="0.01"
            value={form.initialBalance}
            onChange={(e) => setForm({ ...form, initialBalance: e.target.value })}
          />

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={creating} className="flex-1">{creating ? 'Creating…' : 'Create Account'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default AccountsPage
