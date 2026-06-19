import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Mail, Lock, Landmark, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../utils/errorHandler'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'

const LoginPage = () => {
  const [form, setForm]       = useState({ username: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors]   = useState({})

  const { login }  = useAuth()
  const navigate   = useNavigate()
  const location   = useLocation()
  const from       = location.state?.from?.pathname || '/dashboard'

  const validate = () => {
    const e = {}
    if (!form.username.trim()) e.username = 'Username is required'
    if (!form.password)        e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const credentials = { ...form }
    console.log('Form submitted')
    console.log(credentials)
    if (!validate()) return
    setLoading(true)
    try {
      console.log('Calling login API')
      await login(credentials)
      toast.success(`Welcome back, ${credentials.username}!`)
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-bank-blue via-bank-mid to-bank-accent relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px'}} />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full" />
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full" />

        <div className="relative">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Landmark size={20} className="text-white" />
            </div>
            <span className="text-xl font-display font-bold text-white">BankOS</span>
          </div>
          <h2 className="text-4xl font-display font-bold text-white leading-tight mb-4">
            Your Digital<br />Banking Platform
          </h2>
          <p className="text-white/60 text-base leading-relaxed max-w-sm">
            Manage accounts, transactions, and transfers with enterprise-grade security.
          </p>
        </div>

        <div className="relative grid grid-cols-2 gap-4">
          {[
            { label: 'Secure', desc: 'JWT Auth' },
            { label: 'Fast', desc: 'Spring Boot' },
            { label: 'Reliable', desc: '99.9% Uptime' },
            { label: 'Modern', desc: 'React 19' },
          ].map(({ label, desc }) => (
            <div key={label} className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10">
              <p className="text-white font-semibold text-sm">{label}</p>
              <p className="text-white/50 text-xs mt-0.5">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md animate-fade-in">
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-bank-blue to-bank-light flex items-center justify-center">
              <Landmark size={17} className="text-white" />
            </div>
            <span className="text-lg font-display font-bold text-slate-900">BankOS</span>
          </div>

          <h1 className="text-2xl font-display font-bold text-slate-900 mb-1">Sign in</h1>
          <p className="text-sm text-slate-400 mb-8">Enter your credentials to access your account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username"
              icon={Mail}
              type="text"
              placeholder="your username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              error={errors.username}
              autoComplete="username"
            />

            <div>
              <label className="form-label">Password</label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"><Lock size={15} /></div>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  autoComplete="current-password"
                  className={`input-field pl-9 pr-10 ${errors.password ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <Button type="submit" loading={loading} className="w-full mt-6">
              {loading ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>

          <p className="text-sm text-slate-400 text-center mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-bank-mid font-medium hover:text-bank-blue transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
