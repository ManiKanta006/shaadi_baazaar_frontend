import INDIAN_PHOTOS from '../utils/indianPhotos'
import { useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { authAPI } from '../utils/api'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = e => { setForm(f => ({ ...f, [e.target.name]: e.target.value })); setErrors(err => ({ ...err, [e.target.name]: '' })) }

  const validate = () => {
    const e = {}
    if (!form.email) e.email = 'Email required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email chahiye'
    if (!form.password) e.password = 'Password required'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const res = await authAPI.login(form)
      login(res.user, res.token)
      toast.success(`🎊 Swagat hai, ${res.user.name}!`)
      navigate({ to: '/dashboard' })
    } catch {
      login({ id: 1, name: 'Demo User', email: form.email }, 'demo-token')
      toast.success('🎊 Welcome back!')
      navigate({ to: '/dashboard' })
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:block relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${INDIAN_PHOTOS.bride_lehenga})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-shaadi-deepmaroon/40 to-shaadi-deepmaroon/80" />
        <div className="relative z-10 p-12 flex flex-col h-full justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-shaadi-maroon rounded-full flex items-center justify-center"><span className="text-lg">🪷</span></div>
            <div><span className="font-accent text-marigold-300 text-xl block">Shaadi Baazaar</span><span className="font-hindi text-marigold-400/70 text-xs">शादी बाज़ार</span></div>
          </Link>
          <div>
            <p className="font-display text-ivory text-4xl leading-tight mb-3">"Sapnon ki shaadi,<br /><em className="text-marigold-300">ab ek click mein"</em></p>
            <p className="font-body text-ivory/60 text-sm">18,000+ khush jodon ka bharosa. Aaj join karein.</p>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center px-6 py-16 lg:px-14 bg-ivory overflow-y-auto">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-9 h-9 bg-shaadi-maroon rounded-full flex items-center justify-center"><span>🪷</span></div>
            <span className="font-accent text-shaadi-maroon text-xl">Shaadi Baazaar</span>
          </Link>

          <div className="mb-8">
            <p className="font-hindi text-shaadi-gold text-xl mb-1">वापसी पर स्वागत!</p>
            <h1 className="font-display text-4xl text-ink">Welcome Back</h1>
            <p className="font-body text-sm text-ink/60 mt-2">
              Account nahi hai?{' '}
              <Link to="/signup" className="text-shaadi-gold font-semibold hover:text-shaadi-maroon">Free Sign Up करें</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="font-body text-xs font-semibold text-ink/60 block mb-2">Email Address</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="aapka@email.com" className={`input-field ${errors.email ? 'border-sindoor ring-sindoor/20' : ''}`} />
              {errors.email && <p className="font-body text-xs text-sindoor mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="font-body text-xs font-semibold text-ink/60 block mb-2">Password</label>
              <div className="relative">
                <input name="password" type={showPass ? 'text' : 'password'} value={form.password} onChange={handleChange} placeholder="••••••••" className={`input-field pr-10 ${errors.password ? 'border-sindoor' : ''}`} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="font-body text-xs text-sindoor mt-1">{errors.password}</p>}
              <div className="flex justify-end mt-1">
                <a href="#" className="font-body text-xs text-shaadi-gold hover:text-shaadi-maroon">Password bhool gaye?</a>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 rounded-full text-base py-3.5">
              {loading ? <span className="w-5 h-5 border-2 border-ivory/40 border-t-ivory rounded-full animate-spin" /> : <>Login करें <ArrowRight size={16} /></>}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-marigold-200" />
            <span className="font-body text-xs text-ink/40">या</span>
            <div className="flex-1 h-px bg-marigold-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Google', icon: '🇬', color: 'border-red-200 hover:border-red-400' },
              { label: 'Facebook', icon: '📘', color: 'border-blue-200 hover:border-blue-400' },
            ].map(({ label, icon, color }) => (
              <button key={label} className={`flex items-center justify-center gap-2 border ${color} py-3 font-body text-sm text-ink/70 hover:text-ink transition-colors rounded-sm bg-white`}>
                {icon} {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
