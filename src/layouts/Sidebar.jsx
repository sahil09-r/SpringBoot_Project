import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, CreditCard, ArrowDownCircle, ArrowUpCircle,
  ArrowLeftRight, List, Shield, LogOut, X, Landmark
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV = [
  { to: '/dashboard',    icon: LayoutDashboard,  label: 'Dashboard'     },
  { to: '/accounts',     icon: CreditCard,        label: 'Accounts'      },
  { to: '/deposit',      icon: ArrowDownCircle,   label: 'Deposit'       },
  { to: '/withdraw',     icon: ArrowUpCircle,     label: 'Withdraw'      },
  { to: '/transfer',     icon: ArrowLeftRight,    label: 'Transfer'      },
  { to: '/transactions', icon: List,              label: 'Transactions'  },
  { to: '/audit',        icon: Shield,            label: 'Audit Logs'    },
]

const Sidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 lg:hidden" onClick={onClose} />}

      <aside className={`
        fixed top-0 left-0 h-screen w-64 bg-white border-r border-slate-100 z-40
        flex flex-col transition-transform duration-300 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:h-screen
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-bank-blue to-bank-light flex items-center justify-center shadow-sm">
              <Landmark size={17} className="text-white" />
            </div>
            <div>
              <span className="text-base font-display font-bold text-slate-900 tracking-tight">BankOS</span>
              <p className="text-[10px] text-slate-400 font-medium -mt-0.5 tracking-widest uppercase">Mini API</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-slate-600 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* User info */}
        <div className="px-4 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3 px-2 py-2.5 rounded-xl bg-gradient-to-r from-bank-blue/5 to-bank-light/5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-bank-blue to-bank-light flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user?.username?.[0]?.toUpperCase() ?? 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">{user?.username ?? 'User'}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email || user?.role || 'Customer'}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">Main Menu</p>
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={17} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-slate-100">
          <button onClick={handleLogout} className="sidebar-link w-full text-red-400 hover:text-red-500 hover:bg-red-50">
            <LogOut size={17} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
