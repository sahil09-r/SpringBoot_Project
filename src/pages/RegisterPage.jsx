import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Landmark, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../utils/errorHandler'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'

const RegisterPage = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [errors, setErrors]     = useState({})

  const { register } = useAuth()
  const navigate      = useNavigate()

  const validate = () => {
    const e = {}
    if (!form.username.trim())  e.username = 'Username is required'
    if (!form.email.trim())     e.email    = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.password)         e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await register({ username: form.username, email: form.email, password: form.password })
      toast.success('Account created! Please log in.')
      navigate('/login')
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-md animate-fade-in">
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-bank-blue to-bank-light flex items-center justify-center">
            <Landmark size={17} className="text-white" />
          </div>
          <span className="text-lg font-display font-bold text-slate-900">BankOS</span>
        </div>

        <h1 className="text-2xl font-display font-bold text-slate-900 mb-1">Create account</h1>
        <p className="text-sm text-slate-400 mb-8">Join BankOS and start managing your finances</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Username"         icon={User}  type="text"     placeholder="johndoe"        value={form.username}        onChange={set('username')}        error={errors.username} />
          <Input label="Email Address"    icon={Mail}  type="email"    placeholder="john@bank.com"  value={form.email}           onChange={set('email')}           error={errors.email} />

          <div>
            <label className="form-label">Password</label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"><Lock size={15} /></div>
              <input
                type={showPass ? 'text' : 'password'} placeholder="Min. 6 characters"
                value={form.password} onChange={set('password')} autoComplete="new-password"
                className={`input-field pl-9 pr-10 ${errors.password ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>

          <Input label="Confirm Password" icon={Lock}  type="password" placeholder="Re-enter password" value={form.confirmPassword} onChange={set('confirmPassword')} error={errors.confirmPassword} />

          <Button type="submit" loading={loading} className="w-full mt-6">
            {loading ? 'Creating account…' : 'Create Account'}
          </Button>
        </form>

        <p className="text-sm text-slate-400 text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-bank-mid font-medium hover:text-bank-blue transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage
