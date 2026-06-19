import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider }  from './context/AuthContext'
import ProtectedRoute    from './routes/ProtectedRoute'
import PublicRoute       from './routes/PublicRoute'
import AppLayout         from './layouts/AppLayout'
import LoginPage         from './pages/LoginPage'
import RegisterPage      from './pages/RegisterPage'
import DashboardPage     from './pages/DashboardPage'
import AccountsPage      from './pages/AccountsPage'
import DepositPage       from './pages/DepositPage'
import WithdrawPage      from './pages/WithdrawPage'
import TransferPage      from './pages/TransferPage'
import TransactionsPage  from './pages/TransactionsPage'
import AuditPage         from './pages/AuditPage'

const App = () => (
  <AuthProvider>
    <Routes>
      {/* Public routes */}
      <Route path="/login"    element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

      {/* Protected routes */}
      <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index                element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard"     element={<DashboardPage />} />
        <Route path="accounts"      element={<AccountsPage />} />
        <Route path="deposit"       element={<DepositPage />} />
        <Route path="withdraw"      element={<WithdrawPage />} />
        <Route path="transfer"      element={<TransferPage />} />
        <Route path="transactions"  element={<TransactionsPage />} />
        <Route path="audit"         element={<AuditPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </AuthProvider>
)

export default App
