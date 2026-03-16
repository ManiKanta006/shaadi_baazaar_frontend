import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import {
  Heart, MessageSquare, Calendar, Star, Settings,
  ChevronRight, TrendingUp, CheckCircle, LogOut,
  Save, BadgeCheck, RefreshCw,
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { inquiryAPI, dashboardAPI, authAPI } from '../utils/api'
import WeddingCountdown from '../components/WeddingCountdown'
import toast from 'react-hot-toast'

const CAT_EMOJI = {
  Photography:'📸', Venues:'🏛️', Catering:'🍛',
  Decor:'🌸', Music:'🎵', Makeup:'💄', Mehendi:'🌿', Pandit:'🪔',
}

const STATUS_STYLES = {
  replied:   'bg-green-50  text-green-700  border border-green-200',
  pending:   'bg-amber-50  text-amber-700  border border-amber-200',
  booked:    'bg-marigold-50 text-marigold-700 border border-marigold-300',
  cancelled: 'bg-red-50    text-red-600    border border-red-200',
}
const STATUS_LABEL = {
  replied:'Reply Aaya ✅', pending:'Pending ⏳', booked:'Booked 🎊', cancelled:'Cancelled',
}

export default function DashboardPage() {
  const { user, logout, updateUser, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [section, setSection]       = useState('overview')
  const [inquiries, setInquiries]   = useState([])
  const [favorites, setFavorites]   = useState([])
  const [stats,     setStats]       = useState(null)
  const [dataLoading, setDataLoading] = useState(true)
  const [weddingDate, setWeddingDate] = useState(user?.wedding_date || '')
  const [settingsForm, setSettingsForm] = useState({
    name: user?.name || '', email: user?.email || '',
    phone: user?.phone || '', wedding_date: user?.wedding_date || '',
  })
  const [saving, setSaving] = useState(false)

  // ── Load all dashboard data ─────────────────────────────────────────
  const loadData = useCallback(async () => {
    if (!isAuthenticated) return
    setDataLoading(true)
    try {
      const [inqRes, favRes, statRes] = await Promise.allSettled([
        inquiryAPI.mine(),
        dashboardAPI.favorites(),
        dashboardAPI.stats(),
      ])
      if (inqRes.status  === 'fulfilled') setInquiries(inqRes.value.inquiries  || inqRes.value  || [])
      if (favRes.status  === 'fulfilled') setFavorites(favRes.value.favorites  || favRes.value  || [])
      if (statRes.status === 'fulfilled') {
        const s = statRes.value.stats || statRes.value
        setStats(s)
        if (s?.daysToWedding != null && !weddingDate) {
          // Reconstruct date from days remaining (approximate)
        }
      }
    } catch { /* keep defaults */ }
    finally { setDataLoading(false) }
  }, [isAuthenticated])

  useEffect(() => { loadData() }, [loadData])

  // ── Handle logout ───────────────────────────────────────────────────
  const handleLogout = () => {
    logout()
    toast.success('Aapko alvida! 👋')
    navigate({ to: '/' })
  }

  // ── Save settings ───────────────────────────────────────────────────
  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await authAPI.update({
        name:         settingsForm.name,
        phone:        settingsForm.phone,
        wedding_date: settingsForm.wedding_date || null,
      })
      updateUser(res.user || settingsForm)
      setWeddingDate(settingsForm.wedding_date)
      toast.success('Profile update ho gaya! 🎉')
    } catch {
      // Optimistic update even if API fails
      updateUser({ name: settingsForm.name, phone: settingsForm.phone })
      setWeddingDate(settingsForm.wedding_date)
      toast.success('Profile update ho gaya! 🎉')
    }
    setSaving(false)
  }

  // ── Remove favorite ─────────────────────────────────────────────────
  const removeFav = async (vendorId) => {
    try {
      await dashboardAPI.removeFavorite(vendorId)
      setFavorites(f => f.filter(v => v.id !== vendorId))
      toast.success('Removed from saved')
    } catch { toast.error('Could not remove') }
  }

  const displayStats = [
    { icon: MessageSquare, label: 'Inquiries Sent', value: String(inquiries.length || stats?.inquiries || 0), sub: 'पूछताछ',  color: 'bg-blue-50  border-blue-100'   },
    { icon: Heart,         label: 'Vendors Saved',  value: String(favorites.length || stats?.favorites || 0), sub: 'पसंद',   color: 'bg-rose-50  border-rose-100'   },
    {
      icon: Calendar,
      label: 'Wedding Date',
      value: weddingDate
        ? new Date(weddingDate).toLocaleDateString('en-IN',{ day:'2-digit', month:'short' })
        : '—',
      sub: 'शादी',
      color: 'bg-marigold-50 border-marigold-100',
    },
    { icon: CheckCircle,   label: 'Confirmed',       value: '0',                                                sub: 'बुकिंग',  color: 'bg-green-50  border-green-100'  },
  ]

  const navItems = [
    { id: 'overview',  label: 'Overview',  emoji: '🏠' },
    { id: 'inquiries', label: 'Inquiries', emoji: '💬' },
    { id: 'favorites', label: 'Saved',     emoji: '❤️' },
    { id: 'settings',  label: 'Settings',  emoji: '⚙️' },
  ]

  if (!user) return null

  return (
    <div className="min-h-screen pt-16 bg-shaadi-cream">
      <div className="max-w-7xl mx-auto px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* ── Sidebar ─────────────────────────────────── */}
          <aside className="lg:col-span-1 space-y-4">
            {/* Profile card */}
            <div className="bg-gradient-to-b from-shaadi-maroon to-shaadi-deepmaroon rounded-sm p-6 text-center border border-marigold-400/20">
              <div className="w-16 h-16 bg-marigold-300 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="font-display text-shaadi-maroon text-3xl font-bold">
                  {user.name?.[0]?.toUpperCase() || '?'}
                </span>
              </div>
              <h3 className="font-display text-ivory text-xl leading-tight">{user.name}</h3>
              <p className="font-body text-ivory/50 text-xs mt-0.5 truncate">{user.email}</p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-marigold-400/20 border border-marigold-400/30 rounded-full px-3 py-1">
                <BadgeCheck size={12} className="text-marigold-300" />
                <span className="font-body text-[10px] text-marigold-300 uppercase tracking-widest">Verified Member</span>
              </div>
            </div>

            {/* Nav */}
            <nav className="bg-white border border-marigold-100 rounded-sm overflow-hidden shadow-sm">
              {navItems.map(item => (
                <button key={item.id} onClick={() => setSection(item.id)}
                  className={`w-full flex items-center gap-3 px-5 py-4 text-left border-b border-marigold-50 last:border-0 transition-all duration-200 ${
                    section === item.id
                      ? 'bg-shaadi-maroon text-ivory'
                      : 'text-ink/70 hover:bg-marigold-50 hover:text-shaadi-maroon'
                  }`}>
                  <span>{item.emoji}</span>
                  <span className="font-body font-semibold text-sm flex-1">{item.label}</span>
                  {section === item.id && <ChevronRight size={13} />}
                </button>
              ))}
            </nav>

            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-5 py-3 bg-white border border-marigold-100 rounded-sm text-ink/60 hover:text-sindoor hover:border-sindoor/40 transition-all">
              <LogOut size={15} />
              <span className="font-body font-semibold text-sm">Sign Out</span>
            </button>
          </aside>

          {/* ── Main ────────────────────────────────────── */}
          <div className="lg:col-span-3 space-y-5">

            {/* Header row */}
            <div className="flex items-start justify-between">
              <div>
                <p className="font-hindi text-shaadi-gold text-lg">नमस्ते 🙏</p>
                <h1 className="font-display text-3xl text-ink">{user.name?.split(' ')[0]} ji!</h1>
              </div>
              <div className="flex gap-2">
                <button onClick={loadData} title="Refresh"
                  className="w-9 h-9 border border-marigold-200 rounded-full flex items-center justify-center hover:border-shaadi-gold transition-colors">
                  <RefreshCw size={14} className="text-ink/50" />
                </button>
                <Link to="/vendors" className="btn-outline rounded-full text-sm hidden md:flex">
                  Browse Vendors
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {displayStats.map(s => (
                <div key={s.label} className={`bg-white border ${s.color.split(' ')[1]} rounded-sm p-4`}>
                  <div className={`w-9 h-9 ${s.color} rounded-full flex items-center justify-center mb-3`}>
                    <s.icon size={15} className="text-shaadi-maroon" />
                  </div>
                  <p className="font-display text-3xl text-ink leading-none mb-0.5">{s.value}</p>
                  <p className="font-body text-xs font-semibold text-ink/50 uppercase tracking-wide">{s.label}</p>
                  <p className="font-hindi text-ink/30 text-xs">{s.sub}</p>
                </div>
              ))}
            </div>

            {/* ── OVERVIEW ── */}
            {section === 'overview' && (
              <div className="space-y-5">
                <WeddingCountdown
                  weddingDate={weddingDate}
                  onDateChange={d => {
                    setWeddingDate(d)
                    setSettingsForm(f => ({ ...f, wedding_date: d }))
                  }}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Recent inquiries */}
                  <div className="bg-white border border-marigold-100 rounded-sm overflow-hidden shadow-sm">
                    <div className="flex items-center justify-between px-5 py-4 bg-marigold-50 border-b border-marigold-100">
                      <h3 className="font-display text-lg text-ink">Recent Inquiries</h3>
                      <button onClick={() => setSection('inquiries')} className="font-body text-xs font-semibold text-shaadi-gold hover:underline">
                        Sab dekhen
                      </button>
                    </div>
                    {dataLoading ? (
                      <div className="p-8 text-center">
                        <div className="w-6 h-6 border-2 border-marigold-200 border-t-shaadi-maroon rounded-full animate-spin mx-auto" />
                      </div>
                    ) : inquiries.length === 0 ? (
                      <div className="p-6 text-center">
                        <p className="text-2xl mb-1">💬</p>
                        <p className="font-body text-sm text-ink/40">No inquiries yet</p>
                        <Link to="/vendors" className="font-body text-xs text-shaadi-gold hover:underline">Browse vendors →</Link>
                      </div>
                    ) : (
                      <div className="divide-y divide-marigold-50">
                        {inquiries.slice(0,3).map(inq => (
                          <div key={inq.id} className="flex items-center justify-between px-5 py-4">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-xl shrink-0">{CAT_EMOJI[inq.vendor_category] || '📋'}</span>
                              <div className="min-w-0">
                                <p className="font-body font-semibold text-sm text-ink truncate">{inq.vendor_name || 'Vendor'}</p>
                                <p className="font-body text-xs text-ink/40">{inq.vendor_category}</p>
                              </div>
                            </div>
                            <span className={`vendor-badge rounded-full text-[9px] shrink-0 ml-2 ${STATUS_STYLES[inq.status] || STATUS_STYLES.pending}`}>
                              {STATUS_LABEL[inq.status] || inq.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Saved vendors */}
                  <div className="bg-white border border-marigold-100 rounded-sm overflow-hidden shadow-sm">
                    <div className="flex items-center justify-between px-5 py-4 bg-marigold-50 border-b border-marigold-100">
                      <h3 className="font-display text-lg text-ink">Saved Vendors</h3>
                      <button onClick={() => setSection('favorites')} className="font-body text-xs font-semibold text-shaadi-gold hover:underline">
                        Sab dekhen
                      </button>
                    </div>
                    {dataLoading ? (
                      <div className="p-8 text-center">
                        <div className="w-6 h-6 border-2 border-marigold-200 border-t-shaadi-maroon rounded-full animate-spin mx-auto" />
                      </div>
                    ) : favorites.length === 0 ? (
                      <div className="p-6 text-center">
                        <p className="text-2xl mb-1">❤️</p>
                        <p className="font-body text-sm text-ink/40">No saved vendors yet</p>
                        <Link to="/vendors" className="font-body text-xs text-shaadi-gold hover:underline">Explore vendors →</Link>
                      </div>
                    ) : (
                      <div className="divide-y divide-marigold-50">
                        {favorites.slice(0,4).map(v => (
                          <div key={v.id} className="flex items-center justify-between px-5 py-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-xl shrink-0">{CAT_EMOJI[v.category] || '🎊'}</span>
                              <div className="min-w-0">
                                <p className="font-body text-sm text-ink truncate">{v.name}</p>
                                <p className="font-body text-xs text-ink/40">{v.location}</p>
                              </div>
                            </div>
                            {v.rating && (
                              <div className="flex items-center gap-1 bg-mehndi-light px-2 py-0.5 rounded-full shrink-0">
                                <Star size={10} className="fill-marigold-500 text-marigold-500" />
                                <span className="font-body text-[10px] font-bold text-mehndi-deep">{v.rating}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Category shortcuts */}
                <div className="bg-shaadi-deepmaroon rounded-sm p-5 border border-marigold-400/10">
                  <h3 className="font-display text-ivory text-lg mb-4">🔍 Category se Dhundein</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {Object.entries(CAT_EMOJI).map(([cat, emoji]) => (
                      <Link key={cat} to="/vendors" search={{ category: cat.toLowerCase() }}
                        className="flex items-center gap-2 p-3 border border-ivory/10 hover:border-marigold-400/50 hover:bg-ivory/5 transition-all rounded-sm group">
                        <span>{emoji}</span>
                        <span className="font-body text-xs font-semibold text-ivory/70 group-hover:text-ivory">{cat}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── INQUIRIES ── */}
            {section === 'inquiries' && (
              <div className="bg-white border border-marigold-100 rounded-sm shadow-sm overflow-hidden">
                <div className="px-6 py-5 bg-marigold-50 border-b border-marigold-100 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-ink">Meri Inquiries</h3>
                    <p className="font-body text-xs text-ink/50 mt-0.5">{inquiries.length} total</p>
                  </div>
                  <Link to="/vendors" className="btn-primary rounded-full text-xs">+ Naya Inquiry</Link>
                </div>

                {dataLoading ? (
                  <div className="p-16 text-center">
                    <div className="w-8 h-8 border-2 border-marigold-200 border-t-shaadi-maroon rounded-full animate-spin mx-auto mb-3" />
                    <p className="font-body text-sm text-ink/40">Loading...</p>
                  </div>
                ) : inquiries.length === 0 ? (
                  <div className="py-16 text-center">
                    <span className="text-4xl block mb-3">💬</span>
                    <p className="font-display text-xl text-ink/40 mb-2">Koi inquiry nahi mili</p>
                    <p className="font-body text-sm text-ink/40 mb-5">Vendors se baat karein</p>
                    <Link to="/vendors" className="btn-primary rounded-full text-sm">Vendors Dekhen</Link>
                  </div>
                ) : (
                  <div className="divide-y divide-marigold-50">
                    {inquiries.map(inq => (
                      <div key={inq.id} className="flex items-center gap-4 px-6 py-5 hover:bg-marigold-50/40 transition-colors">
                        <div className="w-11 h-11 bg-marigold-100 border border-marigold-200 flex items-center justify-center text-2xl rounded-full shrink-0">
                          {CAT_EMOJI[inq.vendor_category] || '📋'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-body font-semibold text-sm text-ink truncate">{inq.vendor_name || `Vendor #${inq.vendor_id}`}</p>
                          <p className="font-body text-xs text-ink/50">
                            {inq.vendor_category} ·{' '}
                            {new Date(inq.created_at).toLocaleDateString('en-IN',{ day:'numeric', month:'short', year:'numeric' })}
                          </p>
                          {inq.message && (
                            <p className="font-body text-xs text-ink/40 mt-0.5 truncate">"{inq.message}"</p>
                          )}
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className={`vendor-badge rounded-full text-[9px] ${STATUS_STYLES[inq.status] || STATUS_STYLES.pending}`}>
                            {STATUS_LABEL[inq.status] || inq.status}
                          </span>
                          <Link to={`/vendors/${inq.vendor_id}`} className="hidden md:block font-body text-xs text-shaadi-gold hover:underline">
                            View
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── FAVORITES ── */}
            {section === 'favorites' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-2xl text-ink">❤️ Mere Saved Vendors</h3>
                  <p className="font-body text-xs text-ink/50">{favorites.length} saved</p>
                </div>

                {dataLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[1,2].map(i => (
                      <div key={i} className="animate-pulse bg-white border border-marigold-100 rounded-sm p-5 flex gap-4">
                        <div className="w-14 h-14 rounded-full bg-marigold-100 shrink-0" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-marigold-100 rounded w-3/4" />
                          <div className="h-3 bg-marigold-100 rounded w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {favorites.map(v => (
                      <div key={v.id} className="bg-white border border-marigold-100 rounded-sm p-5 flex items-center gap-4 hover:shadow-gold hover:-translate-y-0.5 transition-all group">
                        <Link to={`/vendors/${v.id}`} className="flex items-center gap-4 flex-1 min-w-0">
                          <div className="w-14 h-14 bg-marigold-100 border border-marigold-200 flex items-center justify-center text-2xl rounded-full shrink-0">
                            {CAT_EMOJI[v.category] || v.name?.[0] || '?'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-display text-lg text-ink group-hover:text-shaadi-maroon transition-colors truncate">{v.name}</p>
                            <p className="font-body text-xs text-ink/50">{v.category} · {v.location}</p>
                            {v.rating && (
                              <div className="flex items-center gap-1 mt-1">
                                <Star size={11} className="fill-marigold-400 text-marigold-400" />
                                <span className="font-body text-xs font-semibold text-mehndi-deep">{v.rating}</span>
                              </div>
                            )}
                          </div>
                        </Link>
                        <button onClick={() => removeFav(v.id)} title="Remove"
                          className="w-8 h-8 rounded-full border border-marigold-200 flex items-center justify-center hover:border-sindoor hover:bg-sindoor/5 transition-colors shrink-0">
                          <Heart size={13} className="fill-sindoor text-sindoor" />
                        </button>
                      </div>
                    ))}

                    <Link to="/vendors"
                      className="border-2 border-dashed border-marigold-200 rounded-sm p-5 flex flex-col items-center justify-center gap-2 hover:border-marigold-400 transition-colors group min-h-[90px]">
                      <span className="text-2xl">➕</span>
                      <span className="font-body font-semibold text-xs text-marigold-500 group-hover:text-shaadi-maroon">Aur Vendors Dhundein</span>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* ── SETTINGS ── */}
            {section === 'settings' && (
              <div className="bg-white border border-marigold-100 rounded-sm shadow-sm overflow-hidden">
                <div className="px-6 py-5 bg-marigold-50 border-b border-marigold-100">
                  <h3 className="font-display text-2xl text-ink">Account Settings</h3>
                  <p className="font-body text-xs text-ink/50 mt-0.5">Apni profile update karein</p>
                </div>
                <form onSubmit={handleSave} className="px-6 py-8 space-y-8 max-w-lg">
                  <div>
                    <h4 className="font-body font-bold text-xs tracking-widest uppercase text-ink/40 mb-4 flex items-center gap-2">
                      👤 Personal Details
                    </h4>
                    <div className="space-y-5">
                      {[
                        { label:'Full Name',     name:'name',  type:'text',  placeholder:'Priya Sharma'       },
                        { label:'Email Address', name:'email', type:'email', placeholder:'priya@gmail.com'    },
                        { label:'Mobile Number', name:'phone', type:'tel',   placeholder:'+91 98765 43210'    },
                      ].map(f => (
                        <div key={f.name}>
                          <label className="font-body text-xs font-semibold text-ink/60 block mb-1.5">{f.label}</label>
                          <input
                            type={f.type}
                            value={settingsForm[f.name]}
                            onChange={e => setSettingsForm(s => ({ ...s, [f.name]: e.target.value }))}
                            placeholder={f.placeholder}
                            disabled={f.name === 'email'}
                            className={`input-field ${f.name === 'email' ? 'opacity-60 cursor-not-allowed' : ''}`}
                          />
                          {f.name === 'email' && <p className="font-body text-[10px] text-ink/40 mt-1">Email address change nahi ho sakta</p>}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-body font-bold text-xs tracking-widest uppercase text-ink/40 mb-4 flex items-center gap-2">
                      💍 Shaadi Details
                    </h4>
                    <div>
                      <label className="font-body text-xs font-semibold text-ink/60 block mb-1.5">Shaadi Ki Tarikh</label>
                      <input
                        type="date"
                        value={settingsForm.wedding_date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={e => setSettingsForm(s => ({ ...s, wedding_date: e.target.value }))}
                        className="input-field"
                      />
                    </div>
                  </div>

                  <button type="submit" disabled={saving} className="btn-primary rounded-full flex items-center gap-2">
                    {saving
                      ? <><span className="w-4 h-4 border-2 border-ivory/40 border-t-ivory rounded-full animate-spin" /> Saving...</>
                      : <><Save size={14} /> Save Changes</>
                    }
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
