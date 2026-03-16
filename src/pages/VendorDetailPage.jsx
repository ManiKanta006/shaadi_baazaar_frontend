import { useState, useEffect } from 'react'
import { Link, useParams } from '@tanstack/react-router'
import {
  Star, MapPin, Phone, Mail, Heart, Share2,
  ChevronLeft, ChevronRight, CheckCircle,
  Clock, BadgeCheck, Award, Users, ArrowLeft,
} from 'lucide-react'
import { vendorAPI, dashboardAPI } from '../utils/api'
import { useAuth } from '../hooks/useAuth'
import InquiryForm from '../components/InquiryForm'
import INDIAN_PHOTOS from '../utils/indianPhotos'
import toast from 'react-hot-toast'

const FALLBACK_IMAGES = [
  INDIAN_PHOTOS.bridal_closeup,
  INDIAN_PHOTOS.couple_portrait,
  INDIAN_PHOTOS.mandap_floral,
  INDIAN_PHOTOS.bride_lehenga,
  INDIAN_PHOTOS.pheras_ceremony,
]

// Normalise vendor images from any format the DB or mock may return
function normaliseImages(vendor) {
  if (!vendor) return FALLBACK_IMAGES
  // PostgreSQL TEXT[] comes as JS array from pg driver
  if (Array.isArray(vendor.images) && vendor.images.length > 0) return vendor.images
  // Single image string (legacy)
  if (typeof vendor.image === 'string' && vendor.image) return [vendor.image]
  return FALLBACK_IMAGES
}

export default function VendorDetailPage() {
  // TanStack Router v1 — useParams needs { strict: false } when not using file-based routing
  const { vendorId } = useParams({ strict: false })

  const { isAuthenticated } = useAuth()
  const [vendor,  setVendor]  = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [imgIdx,  setImgIdx]  = useState(0)
  const [tab,     setTab]     = useState('about')
  const [fav,     setFav]     = useState(false)
  const [inquiry, setInquiry] = useState(false)

  useEffect(() => {
    if (!vendorId) return
    setLoading(true)
    setError(null)
    setImgIdx(0)
    setTab('about')

    vendorAPI.get(vendorId)
      .then(data => {
        // Guarantee images is always a plain array
        setVendor({ ...data, images: normaliseImages(data) })
      })
      .catch(err => {
        console.warn('Vendor API error:', err.message)
        setError(err.message)
        // Fallback: show a generic vendor page so the UI never breaks
        setVendor(null)
      })
      .finally(() => setLoading(false))
  }, [vendorId])

  const images = vendor ? normaliseImages(vendor) : FALLBACK_IMAGES
  const v = vendor

  const prev = () => setImgIdx(i => (i - 1 + images.length) % images.length)
  const next = () => setImgIdx(i => (i + 1) % images.length)

  const handleFav = async () => {
    if (!isAuthenticated) { toast.error('Please login to save vendors'); return }
    try {
      if (fav) { await dashboardAPI.removeFavorite(v.id); toast.success('Removed from saved') }
      else      { await dashboardAPI.addFavorite(v.id);   toast.success('Saved! ❤️') }
      setFav(f => !f)
    } catch { toast.error('Could not update saved vendors') }
  }

  if (loading) return (
    <div className="min-h-screen pt-24 flex items-center justify-center bg-shaadi-cream">
      <div className="text-center">
        <div className="w-14 h-14 border-4 border-marigold-200 border-t-shaadi-maroon rounded-full animate-spin mx-auto mb-4" />
        <p className="font-hindi text-shaadi-gold text-lg">लोड हो रहा है...</p>
        <p className="font-body text-ink/40 text-sm">Fetching vendor details</p>
      </div>
    </div>
  )

  // If vendor not found at all, show a helpful error
  if (!v) return (
    <div className="min-h-screen pt-24 flex items-center justify-center bg-shaadi-cream">
      <div className="text-center max-w-md px-6">
        <span className="text-6xl block mb-4">🙈</span>
        <h2 className="font-display text-3xl text-ink mb-3">Vendor Not Found</h2>
        <p className="font-body text-ink/60 mb-2 text-sm">{error || 'This vendor may have been removed or the link is incorrect.'}</p>
        <p className="font-body text-ink/40 text-xs mb-6">Make sure the backend server is running at <code>http://localhost:5000</code></p>
        <Link to="/vendors" className="btn-primary rounded-full">Browse All Vendors</Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen pt-16 bg-shaadi-cream">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-marigold-100 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 font-body text-xs text-ink/50 flex-wrap">
          <Link to="/" className="hover:text-shaadi-maroon transition-colors">Home</Link>
          <span>›</span>
          <Link to="/vendors" className="hover:text-shaadi-maroon transition-colors">Vendors</Link>
          <span>›</span>
          <Link to="/vendors" search={{ category: v.category?.toLowerCase() }} className="hover:text-shaadi-maroon transition-colors capitalize">
            {v.category}
          </Link>
          <span>›</span>
          <span className="text-ink truncate max-w-[180px]">{v.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── LEFT ── */}
          <div className="lg:col-span-2 space-y-5">

            {/* Gallery */}
            <div className="relative group rounded-sm overflow-hidden shadow-sm bg-marigold-100">
              <div className="aspect-[16/10]">
                <img
                  key={imgIdx}
                  src={images[imgIdx]}
                  alt={`${v.name} — photo ${imgIdx + 1}`}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              {images.length > 1 && (
                <>
                  <button onClick={prev} aria-label="Previous"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 shadow-md transition-all hover:shadow-gold">
                    <ChevronLeft size={18} />
                  </button>
                  <button onClick={next} aria-label="Next"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 shadow-md transition-all hover:shadow-gold">
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
              <div className="absolute bottom-3 right-3 bg-ink/60 text-ivory font-body text-xs px-3 py-1 rounded-full">
                {imgIdx + 1} / {images.length}
              </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setImgIdx(i)} aria-label={`Photo ${i+1}`}
                    className={`shrink-0 w-20 h-14 overflow-hidden rounded-sm border-2 transition-all ${
                      i === imgIdx ? 'border-shaadi-gold opacity-100' : 'border-transparent opacity-50 hover:opacity-80'
                    }`}>
                    <img src={img} className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}

            {/* Vendor info card */}
            <div className="bg-white border border-marigold-100 rounded-sm p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="bg-marigold-100 text-marigold-700 vendor-badge rounded-full">{v.category}</span>
                    {v.is_verified && (
                      <span className="bg-mehndi-light text-mehndi-deep vendor-badge rounded-full flex items-center gap-1">
                        <BadgeCheck size={10}/> Verified
                      </span>
                    )}
                    {(v.tags || []).map(t => (
                      <span key={t} className="bg-shaadi-maroon/10 text-shaadi-maroon vendor-badge rounded-full">{t}</span>
                    ))}
                  </div>
                  <h1 className="font-display text-3xl lg:text-4xl text-ink leading-tight">{v.name}</h1>
                  <div className="flex flex-wrap items-center gap-4 mt-2">
                    {v.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-ink/50 shrink-0"/>
                        <span className="font-body text-sm text-ink/60">{v.location}</span>
                      </div>
                    )}
                    {v.rating && (
                      <div className="flex items-center gap-1.5 bg-mehndi-light px-3 py-1 rounded-full">
                        <Star size={12} className="fill-marigold-500 text-marigold-500"/>
                        <span className="font-body font-bold text-sm text-mehndi-deep">{v.rating}</span>
                        <span className="font-body text-xs text-mehndi-deep/70">
                          ({Number(v.review_count || 0).toLocaleString('en-IN')} reviews)
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={handleFav} aria-label="Save"
                    className="w-10 h-10 border border-marigold-200 rounded-full flex items-center justify-center hover:border-sindoor hover:bg-sindoor/5 transition-colors">
                    <Heart size={15} className={fav ? 'fill-sindoor text-sindoor' : 'text-ink/50'} />
                  </button>
                  <button
                    onClick={() => navigator.share?.({ title: v.name, url: window.location.href }).catch(()=>{})}
                    className="w-10 h-10 border border-marigold-200 rounded-full flex items-center justify-center hover:border-shaadi-gold transition-colors">
                    <Share2 size={15} className="text-ink/50"/>
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white border border-marigold-100 rounded-sm shadow-sm overflow-hidden">
              <div className="flex border-b border-marigold-100">
                {[
                  { id: 'about',    label: '📋 About' },
                  { id: 'packages', label: '💰 Packages' },
                  { id: 'reviews',  label: `⭐ Reviews (${v.review_count || 0})` },
                ].map(t => (
                  <button key={t.id} onClick={() => setTab(t.id)}
                    className={`flex-1 font-body font-semibold text-sm py-4 transition-all duration-200 ${
                      tab === t.id
                        ? 'bg-shaadi-maroon text-ivory'
                        : 'text-ink/60 hover:text-shaadi-maroon hover:bg-marigold-50'
                    }`}>
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {/* ABOUT */}
                {tab === 'about' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-2xl text-ink mb-3">About {v.name}</h2>
                      <p className="font-body text-sm text-ink/70 leading-relaxed">{v.description}</p>
                      {v.long_description && (
                        <p className="font-body text-sm text-ink/60 leading-relaxed mt-4 whitespace-pre-line">{v.long_description}</p>
                      )}
                    </div>
                    {(v.highlights || []).length > 0 && (
                      <div>
                        <h3 className="font-body font-bold text-xs tracking-widest uppercase text-ink/40 mb-4">Services & Specialties</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {v.highlights.map(h => (
                            <div key={h} className="flex items-center gap-2">
                              <CheckCircle size={13} className="text-mehndi-deep shrink-0"/>
                              <span className="font-body text-sm text-ink/70">{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* PACKAGES */}
                {tab === 'packages' && (
                  <div className="space-y-4">
                    <h2 className="font-display text-2xl text-ink mb-5">Packages & Pricing</h2>
                    {(v.packages || []).length === 0 ? (
                      <div className="text-center py-10">
                        <p className="font-body text-ink/40 text-sm">No packages listed yet.</p>
                        <p className="font-body text-ink/40 text-xs mt-1">Contact vendor directly for custom quotes.</p>
                        <button onClick={() => setInquiry(true)} className="btn-outline rounded-full text-sm mt-4">
                          Get Custom Quote
                        </button>
                      </div>
                    ) : (
                      (v.packages || []).map((pkg, idx) => (
                        <div key={pkg.name || idx}
                          className={`border-2 rounded-sm p-5 transition-shadow hover:shadow-md ${
                            idx === 1 ? 'border-shaadi-gold bg-marigold-50/60' : 'border-marigold-100'
                          }`}>
                          {idx === 1 && (
                            <span className="bg-shaadi-gold text-ivory text-[9px] font-bold tracking-widest uppercase px-3 py-1 rounded-full inline-block mb-3">
                              ⭐ Most Popular
                            </span>
                          )}
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                              <h3 className="font-display text-2xl text-ink">{pkg.name}</h3>
                              <p className="font-hindi text-shaadi-gold text-sm">पैकेज</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-body text-[10px] text-ink/40 uppercase tracking-widest">Starting at</p>
                              <p className="font-display text-shaadi-maroon text-2xl font-bold">
                                ₹{Number(pkg.price).toLocaleString('en-IN')}
                              </p>
                            </div>
                          </div>
                          {(pkg.includes || []).length > 0 && (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                              {pkg.includes.map(item => (
                                <li key={item} className="flex items-center gap-2 font-body text-sm text-ink/70">
                                  <CheckCircle size={12} className="text-mehndi-deep shrink-0"/> {item}
                                </li>
                              ))}
                            </ul>
                          )}
                          <button onClick={() => setInquiry(true)}
                            className={idx === 1 ? 'btn-gold rounded-full text-sm' : 'btn-outline rounded-full text-sm'}>
                            Enquire About {pkg.name}
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* REVIEWS */}
                {tab === 'reviews' && (
                  <div>
                    <div className="flex items-center gap-4 mb-8 p-5 bg-marigold-50 rounded-sm border border-marigold-100">
                      <div>
                        <p className="font-display text-6xl text-shaadi-maroon font-bold leading-none">{v.rating || '—'}</p>
                        <div className="flex gap-0.5 mt-2">
                          {[1,2,3,4,5].map(i => (
                            <Star key={i} size={14} className={i <= Math.round(v.rating||0) ? 'fill-marigold-400 text-marigold-400' : 'text-marigold-200'}/>
                          ))}
                        </div>
                        <p className="font-body text-xs text-ink/50 mt-1">
                          {Number(v.review_count || 0).toLocaleString('en-IN')} verified reviews
                        </p>
                      </div>
                    </div>
                    {(v.reviews || []).length === 0 ? (
                      <div className="text-center py-10">
                        <p className="text-3xl mb-3">🌸</p>
                        <p className="font-body text-ink/40 text-sm">No reviews yet.</p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {(v.reviews || []).map((r, i) => (
                          <div key={r.id || i} className="pb-6 border-b border-marigold-100 last:border-0">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-shaadi-maroon flex items-center justify-center font-body text-ivory font-bold text-sm shrink-0">
                                  {(r.reviewer_name || r.name || '?')[0].toUpperCase()}
                                </div>
                                <div>
                                  <p className="font-body font-semibold text-sm text-ink">{r.reviewer_name || r.name}</p>
                                  <p className="font-body text-xs text-ink/40">
                                    {new Date(r.created_at || r.date || Date.now()).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                                  </p>
                                </div>
                              </div>
                              <div className="flex gap-0.5 shrink-0">
                                {Array.from({ length: r.rating || 5 }).map((_, j) => (
                                  <Star key={j} size={12} className="fill-marigold-400 text-marigold-400"/>
                                ))}
                              </div>
                            </div>
                            <p className="font-body text-sm text-ink/60 leading-relaxed mt-2 pl-13">
                              {r.content || r.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <Link to="/vendors" className="inline-flex items-center gap-2 font-body text-sm text-ink/60 hover:text-shaadi-maroon transition-colors">
              <ArrowLeft size={14}/> Back to all vendors
            </Link>
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Price & CTA */}
              <div className="bg-white border-2 border-marigold-200 rounded-sm p-6 shadow-gold">
                <p className="font-body text-xs text-ink/40 tracking-widest uppercase mb-1">Starting at</p>
                <p className="font-display text-shaadi-maroon text-4xl font-bold mb-0.5">
                  ₹{Number(v.starting_price || 0).toLocaleString('en-IN')}
                </p>
                <p className="font-body text-xs text-ink/40 mb-5">Final price depends on date & package</p>

                <button onClick={() => setInquiry(true)} className="btn-primary w-full text-center rounded-full text-sm mb-3">
                  📩 Send Free Inquiry
                </button>
                <button onClick={() => setInquiry(true)} className="btn-outline w-full text-center rounded-full text-sm">
                  📅 Check Availability
                </button>

                <div className="mt-5 space-y-3 pt-5 border-t border-marigold-100">
                  {[
                    { icon: Clock,     text: 'Usually responds within 24 hours' },
                    { icon: BadgeCheck,text: v.is_verified ? 'Verified & background-checked' : 'Verification pending' },
                    { icon: Award,     text: `Top rated in ${v.city || 'India'}` },
                    { icon: Users,     text: `${Number(v.review_count || 0).toLocaleString('en-IN')}+ couples served` },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-start gap-2.5">
                      <Icon size={13} className="text-mehndi-deep shrink-0 mt-0.5"/>
                      <span className="font-body text-xs text-ink/60">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="bg-marigold-50 border border-marigold-200 rounded-sm p-5">
                <h4 className="font-body font-bold text-xs tracking-widest uppercase text-ink/50 mb-4">Contact Directly</h4>
                <div className="space-y-3">
                  {v.email && (
                    <a href={`mailto:${v.email}`} className="flex items-center gap-2.5 group">
                      <Mail size={14} className="text-shaadi-gold shrink-0"/>
                      <span className="font-body text-sm text-ink/70 group-hover:text-shaadi-maroon transition-colors break-all">{v.email}</span>
                    </a>
                  )}
                  {v.phone && (
                    <a href={`tel:${v.phone}`} className="flex items-center gap-2.5 group">
                      <Phone size={14} className="text-shaadi-gold shrink-0"/>
                      <span className="font-body text-sm text-ink/70 group-hover:text-shaadi-maroon transition-colors">{v.phone}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Trust */}
              <div className="bg-mehndi-light border border-mehndi-DEFAULT/20 rounded-sm p-4 text-center">
                <p className="font-body text-xs text-mehndi-deep font-semibold mb-1">🛡️ 100% Safe & Verified</p>
                <p className="font-body text-xs text-mehndi-deep/70 leading-relaxed">
                  All inquiries are secure. We never share your details without permission.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      {inquiry && (
        <div
          className="fixed inset-0 bg-ink/60 backdrop-blur-sm z-50 flex items-center justify-center px-4"
          onClick={e => e.target === e.currentTarget && setInquiry(false)}>
          <div className="bg-ivory w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-sm shadow-gold-lg">
            <InquiryForm vendor={v} onClose={() => setInquiry(false)}/>
          </div>
        </div>
      )}
    </div>
  )
}
