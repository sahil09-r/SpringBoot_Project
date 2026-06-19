import { Menu, Bell, RefreshCw } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES = {
  '/dashboard':    'Dashboard',
  '/accounts':     'Accounts',
  '/deposit':      'Deposit',
  '/withdraw':     'Withdraw',
  '/transfer':     'Transfer',
  '/transactions': 'Transactions',
  '/audit':        'Audit Logs',
}

const Navbar = ({ onMenuClick }) => {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const title = PAGE_TITLES[pathname] ?? 'BankOS'

  return (
    <header className="h-16 bg-white/80 backdrop-blur-sm border-b border-slate-100 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-display font-bold text-slate-900 tracking-tight">{title}</h1>
      </div>

      <div className="flex items-center gap-1.5">
        <button className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
          <Bell size={17} />
        </button>
        <div className="h-8 w-px bg-slate-100 mx-1" />
        <div className="flex items-center gap-2.5 pl-1">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-bank-blue to-bank-light flex items-center justify-center text-white text-xs font-bold">
            {user?.username?.[0]?.toUpperCase() ?? 'U'}
          </div>
          <span className="text-sm font-medium text-slate-700 hidden sm:block">{user?.username ?? 'User'}</span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
