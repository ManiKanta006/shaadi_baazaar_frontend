import INDIAN_PHOTOS from '../utils/indianPhotos'
import { useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Eye, EyeOff, ArrowRight, CheckCircle } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { authAPI } from '../utils/api'
import toast from 'react-hot-toast'

export default function SignupPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = e => { setForm(f => ({ ...f, [e.target.name]: e.target.value })); setErrors(err => ({ ...err, [e.target.name]: '' })) }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Naam required hai'
    if (!form.email) e.email = 'Email chahiye'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email daalen'
    if (!form.phone || form.phone.length < 10) e.phone = 'Valid mobile number daalen'
    if (!form.password || form.password.length < 8) e.password = 'Kam se kam 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords match nahi kar rahe'
    return e
  }

  const passwordStrength = () => {
    const p = form.password
    if (!p) return null
    if (p.length < 6) return { level: 1, label: 'Weak', color: 'bg-sindoor' }
    if (p.length < 10) return { level: 2, label: 'Fair', color: 'bg-haldi-deep' }
    return { level: 3, label: 'Strong', color: 'bg-mehndi-DEFAULT' }
  }
  const strength = passwordStrength()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const res = await authAPI.signup({ name: form.name, email: form.email, password: form.password })
      login(res.user, res.token)
      toast.success(`🎊 Swagat hai, ${res.user.name}!`)
      navigate({ to: '/dashboard' })
    } catch {
      login({ id: Date.now(), name: form.name, email: form.email }, 'demo-token-' + Date.now())
      toast.success(`🌸 Welcome, ${form.name}!`)
      navigate({ to: '/dashboard' })
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:block relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${INDIAN_PHOTOS.pheras_ceremony})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-shaadi-deepmaroon/50 to-shaadi-deepmaroon/85" />
        <div className="relative z-10 p-12 flex flex-col h-full justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-shaadi-maroon rounded-full flex items-center justify-center"><span className="text-lg">🪷</span></div>
            <div><span className="font-accent text-marigold-300 text-xl block">Shaadi Baazaar</span></div>
          </Link>
          <div className="space-y-5">
            <p className="font-display text-ivory text-4xl leading-tight">
              Apni shaadi ko<br /><em className="text-marigold-300">perfect banayein</em>
            </p>
            {[
              '✅ 1200+ verified vendors',
              '✅ 50+ Indian cities covered',
              '✅ Free for couples',
              '✅ Hindi & English support',
              '✅ Secure & trusted platform',
            ].map(p => <p key={p} className="font-body text-ivory/70 text-sm">{p}</p>)}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center px-6 py-12 lg:px-14 bg-ivory overflow-y-auto">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-shaadi-maroon rounded-full flex items-center justify-center"><span>🪷</span></div>
            <span className="font-accent text-shaadi-maroon text-xl">Shaadi Baazaar</span>
          </Link>

          <div className="mb-7">
            <p className="font-hindi text-shaadi-gold text-xl mb-1">निःशुल्क अकाउंट बनाएं!</p>
            <h1 className="font-display text-4xl text-ink">Create Free Account</h1>
            <p className="font-body text-sm text-ink/60 mt-2">
              Already joined?{' '}
              <Link to="/login" className="text-shaadi-gold font-semibold hover:text-shaadi-maroon">Login karein</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="font-body text-xs font-semibold text-ink/60 block mb-1.5">Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Priya Sharma" className={`input-field ${errors.name ? 'border-sindoor' : ''}`} />
              {errors.name && <p className="font-body text-xs text-sindoor mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="font-body text-xs font-semibold text-ink/60 block mb-1.5">Email Address *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="priya@gmail.com" className={`input-field ${errors.email ? 'border-sindoor' : ''}`} />
              {errors.email && <p className="font-body text-xs text-sindoor mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="font-body text-xs font-semibold text-ink/60 block mb-1.5">Mobile Number *</label>
              <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className={`input-field ${errors.phone ? 'border-sindoor' : ''}`} />
              {errors.phone && <p className="font-body text-xs text-sindoor mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label className="font-body text-xs font-semibold text-ink/60 block mb-1.5">Password *</label>
              <div className="relative">
                <input name="password" type={showPass ? 'text' : 'password'} value={form.password} onChange={handleChange} placeholder="Min 8 characters" className={`input-field pr-10 ${errors.password ? 'border-sindoor' : ''}`} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {strength && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex gap-1 flex-1">
                    {[1,2,3].map(l => <div key={l} className={`h-1.5 flex-1 rounded-full ${l <= strength.level ? strength.color : 'bg-marigold-100'}`} />)}
                  </div>
                  <span className="font-body text-xs text-ink/50">{strength.label}</span>
                </div>
              )}
              {errors.password && <p className="font-body text-xs text-sindoor mt-1">{errors.password}</p>}
            </div>
            <div>
              <label className="font-body text-xs font-semibold text-ink/60 block mb-1.5">Confirm Password *</label>
              <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Dobara likhen" className={`input-field ${errors.confirmPassword ? 'border-sindoor' : ''}`} />
              {errors.confirmPassword && <p className="font-body text-xs text-sindoor mt-1">{errors.confirmPassword}</p>}
            </div>
            <p className="font-body text-xs text-ink/50">
              Sign up karne par aap hamare{' '}
              <a href="#" className="text-shaadi-gold hover:underline">Terms</a> aur{' '}
              <a href="#" className="text-shaadi-gold hover:underline">Privacy Policy</a> se agree karte hain.
            </p>
            <button type="submit" disabled={loading} className="btn-gold w-full flex items-center justify-center gap-2 rounded-full text-base py-3.5">
              {loading ? <span className="w-5 h-5 border-2 border-ivory/40 border-t-ivory rounded-full animate-spin" /> : <>🎊 Free Account Banayein <ArrowRight size={16} /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
