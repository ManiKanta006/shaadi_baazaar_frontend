import { useState, useEffect, useCallback } from 'react'
import { useSearch, Link } from '@tanstack/react-router'
import { Search, X, ChevronDown, MapPin } from 'lucide-react'
import VendorCard from '../components/VendorCard'
import { vendorAPI } from '../utils/api'
import INDIAN_PHOTOS from '../utils/indianPhotos'

const CATEGORIES = [
  { slug: 'all',         label: 'All',           emoji: '🎊' },
  { slug: 'photography', label: 'Photography',   emoji: '📸' },
  { slug: 'venues',      label: 'Venues',        emoji: '🏛️' },
  { slug: 'catering',    label: 'Catering',      emoji: '🍛' },
  { slug: 'decor',       label: 'Decoration',    emoji: '🌸' },
  { slug: 'makeup',      label: 'Bridal Makeup', emoji: '💄' },
  { slug: 'mehendi',     label: 'Mehendi',       emoji: '🌿' },
  { slug: 'pandit',      label: 'Pandit Ji',     emoji: '🪔' },
  { slug: 'music',       label: 'DJ / Band',     emoji: '🎵' },
]

const CITIES = [
  'All Cities','Delhi / NCR','Mumbai','Bangalore',
  'Hyderabad','Chennai','Kolkata','Jaipur','Pune',
  'Ahmedabad','Surat','Lucknow','Chandigarh','Kochi',
]

const BUDGETS = [
  { label: 'Any Budget',       value: '' },
  { label: 'Under ₹25,000',    value: '0-25000' },
  { label: '₹25k – ₹50k',     value: '25000-50000' },
  { label: '₹50k – ₹1 Lakh',  value: '50000-100000' },
  { label: '₹1L – ₹3L',       value: '100000-300000' },
  { label: '₹3L+',             value: '300000-999999999' },
]

const SORT_OPTIONS = [
  { value: 'featured',   label: 'Best Match'          },
  { value: 'rating',     label: 'Highest Rated'       },
  { value: 'price_asc',  label: 'Price: Low to High'  },
  { value: 'price_desc', label: 'Price: High to Low'  },
  { value: 'reviews',    label: 'Most Reviewed'       },
]

// ── Fallback mock data (shown when backend is offline) ──────────────
const MOCK_VENDORS = [
  {
    id: 1, name: 'Ritu Clicks Studio', category: 'Photography',
    location: 'Karol Bagh, Delhi', city: 'Delhi',
    rating: 4.9, review_count: 312, starting_price: 45000,
    is_verified: true, is_featured: true,
    images: [INDIAN_PHOTOS.bridal_closeup],
    description: 'Award-winning candid wedding photography. 12+ years covering North Indian weddings.',
  },
  {
    id: 2, name: 'Royal Rajwada Palace', category: 'Venues',
    location: 'Civil Lines, Jaipur', city: 'Jaipur',
    rating: 4.8, review_count: 189, starting_price: 350000,
    is_verified: true, is_featured: true,
    images: [INDIAN_PHOTOS.mandap_floral],
    description: 'Heritage palace venue with royal Rajasthani architecture and majestic lawns.',
  },
  {
    id: 3, name: 'Rani Shringar Bridal Studio', category: 'Makeup',
    location: 'Bandra West, Mumbai', city: 'Mumbai',
    rating: 4.9, review_count: 456, starting_price: 18000,
    is_verified: true, is_featured: true,
    images: [INDIAN_PHOTOS.couple_portrait],
    description: 'Celebrity bridal makeup artist. Expert in all Indian bridal looks for every skin tone.',
  },
  {
    id: 4, name: 'Shahi Dawat Caterers', category: 'Catering',
    location: 'Connaught Place, Delhi', city: 'Delhi',
    rating: 4.7, review_count: 534, starting_price: 800,
    is_verified: true, is_featured: false,
    images: [INDIAN_PHOTOS.pheras_ceremony],
    description: 'Premium Mughlai, North Indian & multi-cuisine caterers. Serving 200–10,000 guests.',
  },
  {
    id: 5, name: 'Phool Bangla Decorators', category: 'Decor',
    location: 'Andheri West, Mumbai', city: 'Mumbai',
    rating: 4.8, review_count: 267, starting_price: 60000,
    is_verified: true, is_featured: false,
    images: [INDIAN_PHOTOS.bride_lehenga],
    description: 'Exotic floral mandap and stage decorations. Traditional + contemporary Indian styles.',
  },
  {
    id: 6, name: 'Heena Mehendi Artists', category: 'Mehendi',
    location: 'MI Road, Jaipur', city: 'Jaipur',
    rating: 4.9, review_count: 891, starting_price: 5000,
    is_verified: true, is_featured: false,
    images: [INDIAN_PHOTOS.mehendi_hands],
    description: 'Rajasthani mehndi specialists. Bridal, dulhe ki mehndi, full arm patterns.',
  },
  {
    id: 7, name: 'Pandit Ramesh Sharma', category: 'Pandit',
    location: 'Varanasi, UP', city: 'Varanasi',
    rating: 5.0, review_count: 1240, starting_price: 11000,
    is_verified: true, is_featured: false,
    images: [INDIAN_PHOTOS.wedding_guests],
    description: 'Experienced Vedic pandit for all Hindu wedding rituals. Hindi, Sanskrit, English.',
  },
  {
    id: 8, name: 'DJ Naksh & Band', category: 'Music',
    location: 'Banjara Hills, Hyderabad', city: 'Hyderabad',
    rating: 4.8, review_count: 398, starting_price: 25000,
    is_verified: true, is_featured: false,
    images: [INDIAN_PHOTOS.pheras_ceremony],
    description: 'Top wedding DJ. Bollywood, Telugu, Punjabi — perfect for baraat and reception.',
  },
  {
    id: 9, name: 'Lens & Love Photography', category: 'Photography',
    location: 'Koramangala, Bangalore', city: 'Bangalore',
    rating: 4.8, review_count: 203, starting_price: 55000,
    is_verified: false, is_featured: false,
    images: [INDIAN_PHOTOS.south_indian],
    description: 'South Indian wedding specialists. Tamil, Telugu, Kannada traditions captured beautifully.',
  },
]

export default function VendorsPage() {
  const search = useSearch({ strict: false })

  const [vendors,     setVendors]     = useState([])
  const [loading,     setLoading]     = useState(true)
  const [total,       setTotal]       = useState(0)
  const [usingMock,   setUsingMock]   = useState(false)

  const [category,    setCategory]    = useState(search?.category || 'all')
  const [city,        setCity]        = useState(search?.city     || 'All Cities')
  const [budget,      setBudget]      = useState('')
  const [sort,        setSort]        = useState('featured')
  const [q,           setQ]           = useState(search?.q        || '')
  const [page,        setPage]        = useState(1)
  const LIMIT = 9

  // ── Fetch from real API ─────────────────────────────────────────────
  const fetchVendors = useCallback(() => {
    setLoading(true)
    setUsingMock(false)

    vendorAPI.list({
      category: category !== 'all'        ? category : undefined,
      city:     city     !== 'All Cities' ? city     : undefined,
      sort,
      q:        q || undefined,
      page,
      limit: LIMIT,
    })
      .then(res => {
        const rows = res.vendors || res || []
        setVendors(rows)
        setTotal(res.total || rows.length)
      })
      .catch(() => {
        // Backend offline → show filtered mock data
        const filtered = MOCK_VENDORS.filter(v => {
          const matchCat = category === 'all' || v.category.toLowerCase() === category.toLowerCase()
          const matchQ   = !q || v.name.toLowerCase().includes(q.toLowerCase()) ||
                                 v.category.toLowerCase().includes(q.toLowerCase())
          const matchCity = city === 'All Cities' || (v.city || '').toLowerCase().includes(city.toLowerCase())
          return matchCat && matchQ && matchCity
        })
        setVendors(filtered)
        setTotal(filtered.length)
        setUsingMock(true)
      })
      .finally(() => setLoading(false))
  }, [category, city, sort, q, page])

  useEffect(() => { fetchVendors() }, [fetchVendors])

  // Reset page when filters change
  useEffect(() => { setPage(1) }, [category, city, sort, q, budget])

  const activeCat    = CATEGORIES.find(c => c.slug === category) || CATEGORIES[0]
  const totalPages   = Math.ceil(total / LIMIT) || 1
  const showPaginate = !usingMock && totalPages > 1

  return (
    <div className="min-h-screen pt-16 bg-shaadi-cream">

      {/* ── Page Header ── */}
      <div className="bg-gradient-to-r from-shaadi-deepmaroon to-shaadi-maroon py-14 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 5 L23 14 L32 14 L25 20 L28 29 L20 23 L12 29 L15 20 L8 14 L17 14 Z' fill='%23fec94b'/%3E%3C/svg%3E\")",
            backgroundSize: '50px 50px' }} />
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <p className="font-hindi text-marigold-300 text-lg block mb-2">सभी वेंडर एक जगह</p>
          <h1 className="font-display text-ivory text-4xl lg:text-5xl mb-3">
            {activeCat.emoji} {activeCat.slug === 'all' ? 'All Wedding Services' : activeCat.label}
          </h1>
          <p className="font-body text-ivory/60 text-sm">
            Verified vendors across 50+ Indian cities · Free to contact
          </p>
          {usingMock && (
            <p className="font-body text-marigold-300/80 text-xs mt-2">
              ⚠️ Showing demo data — start the backend server to see real vendors
            </p>
          )}
        </div>
      </div>

      {/* ── Sticky Filter Bar ── */}
      <div className="sticky top-0 z-40 bg-ivory/97 backdrop-blur-sm border-b-2 border-marigold-200 shadow-sm">
        {/* Search + dropdowns */}
        <div className="max-w-7xl mx-auto px-4 lg:px-10 py-3 flex flex-col sm:flex-row gap-2 items-stretch">
          {/* Search input */}
          <div className="relative flex-1 min-w-0">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-shaadi-gold pointer-events-none" />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search vendors, services..."
              className="w-full pl-9 pr-8 py-2.5 bg-white border border-marigold-200 rounded-sm font-body text-sm text-ink placeholder-ink/40 focus:outline-none focus:border-shaadi-gold focus:ring-1 focus:ring-shaadi-gold/20"
            />
            {q && (
              <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2">
                <X size={13} className="text-ink/40 hover:text-ink" />
              </button>
            )}
          </div>

          <div className="flex gap-2 flex-wrap sm:flex-nowrap">
            {/* City */}
            <div className="relative">
              <MapPin size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-shaadi-gold pointer-events-none" />
              <select value={city} onChange={e => setCity(e.target.value)}
                className="appearance-none pl-7 pr-7 py-2.5 bg-white border border-marigold-200 rounded-sm font-body text-sm text-ink focus:outline-none focus:border-shaadi-gold cursor-pointer">
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </select>
              <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-ink/40 pointer-events-none" />
            </div>

            {/* Budget */}
            <div className="relative">
              <select value={budget} onChange={e => setBudget(e.target.value)}
                className="appearance-none pl-3 pr-7 py-2.5 bg-white border border-marigold-200 rounded-sm font-body text-sm text-ink focus:outline-none focus:border-shaadi-gold cursor-pointer">
                {BUDGETS.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
              </select>
              <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-ink/40 pointer-events-none" />
            </div>

            {/* Sort */}
            <div className="relative">
              <select value={sort} onChange={e => setSort(e.target.value)}
                className="appearance-none pl-3 pr-7 py-2.5 bg-white border border-marigold-200 rounded-sm font-body text-sm text-ink focus:outline-none focus:border-shaadi-gold cursor-pointer">
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-ink/40 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Category pill tabs */}
        <div className="max-w-7xl mx-auto px-4 lg:px-10 pb-2.5 flex gap-2 overflow-x-auto">
          {CATEGORIES.map(cat => (
            <button key={cat.slug}
              onClick={() => setCategory(cat.slug)}
              className={`shrink-0 flex items-center gap-1.5 font-body font-semibold text-xs px-4 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                category === cat.slug
                  ? 'bg-shaadi-maroon text-ivory shadow-maroon'
                  : 'bg-white border border-marigold-200 text-ink/70 hover:border-marigold-400 hover:text-shaadi-maroon'
              }`}>
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Vendor Grid ── */}
      <div className="max-w-7xl mx-auto px-4 lg:px-10 py-10">

        {loading ? (
          /* Skeleton cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-white border border-marigold-100 rounded-sm overflow-hidden">
                <div className="aspect-[4/3] bg-marigold-100" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-marigold-100 rounded w-3/4" />
                  <div className="h-3 bg-marigold-100 rounded w-1/2" />
                  <div className="h-3 bg-marigold-100 rounded w-full" />
                  <div className="h-3 bg-marigold-100 rounded w-4/5" />
                </div>
              </div>
            ))}
          </div>

        ) : vendors.length === 0 ? (
          <div className="text-center py-24">
            <span className="text-6xl block mb-4">🙈</span>
            <p className="font-display text-3xl text-ink/40 mb-3">No vendors found</p>
            <p className="font-body text-ink/50 mb-6">
              Try changing the filters or search in another city.
            </p>
            <button
              onClick={() => { setCategory('all'); setQ(''); setCity('All Cities'); setBudget('') }}
              className="btn-outline rounded-full">
              Clear All Filters
            </button>
          </div>

        ) : (
          <>
            {/* Result count */}
            <div className="flex items-center justify-between mb-6">
              <p className="font-body text-sm text-ink/60">
                <span className="font-bold text-ink">{total}</span> vendors found
                {category !== 'all' && <span className="text-shaadi-maroon"> in {activeCat.label}</span>}
                {city !== 'All Cities' && <span className="text-ink/60"> · {city}</span>}
              </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendors.map(v => (
                <VendorCard key={v.id} vendor={v} />
              ))}
            </div>

            {/* Pagination */}
            {showPaginate && (
              <div className="flex justify-center gap-2 mt-12">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-marigold-200 font-body text-sm text-ink/60 hover:border-shaadi-gold disabled:opacity-40 rounded-sm">
                  ← Prev
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
                  const pg = i + 1
                  return (
                    <button key={pg} onClick={() => setPage(pg)}
                      className={`w-10 h-10 font-body font-semibold text-sm rounded-full transition-all ${
                        page === pg
                          ? 'bg-shaadi-maroon text-ivory shadow-maroon'
                          : 'border border-marigold-200 text-ink/60 hover:border-shaadi-gold'
                      }`}>
                      {pg}
                    </button>
                  )
                })}
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-marigold-200 font-body text-sm text-ink/60 hover:border-shaadi-gold disabled:opacity-40 rounded-sm">
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
