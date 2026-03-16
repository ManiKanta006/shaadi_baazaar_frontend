import { useState, useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Star, Search, MapPin, CheckCircle, Shield, Zap } from 'lucide-react'
import VendorCard from '../components/VendorCard'
import { vendorAPI } from '../utils/api'
import INDIAN_PHOTOS from '../utils/indianPhotos'

const HERO_IMAGES = [
  INDIAN_PHOTOS.bride_lehenga,
  INDIAN_PHOTOS.pheras_ceremony,
  INDIAN_PHOTOS.mandap_floral,
]

const CATEGORIES = [
  { emoji: '📸', label: 'Photography', slug: 'photography', hindi: 'फोटोग्राफी', count: '4,200+' },
  { emoji: '🏛️', label: 'Venues', slug: 'venues', hindi: 'वेन्यू', count: '2,800+' },
  { emoji: '🍛', label: 'Catering', slug: 'catering', hindi: 'कैटरिंग', count: '3,100+' },
  { emoji: '🌸', label: 'Decoration', slug: 'decor', hindi: 'सजावट', count: '1,900+' },
  { emoji: '💄', label: 'Bridal Makeup', slug: 'makeup', hindi: 'मेकअप', count: '2,500+' },
  { emoji: '🌿', label: 'Mehendi', slug: 'mehendi', hindi: 'मेहंदी', count: '1,200+' },
  { emoji: '🪔', label: 'Pandit Ji', slug: 'pandit', hindi: 'पंडित', count: '800+' },
  { emoji: '🎵', label: 'DJ / Band', slug: 'music', hindi: 'DJ / बैंड', count: '1,600+' },
]

const TESTIMONIALS = [
  {
    name: 'Priya & Rahul Sharma',
    city: 'Delhi',
    weddingType: 'North Indian Wedding',
    text: 'Shaadi Baazaar ne hamari shaadi ko sapno ki shaadi bana diya! Photographer se lekar caterer tak — sab kuch perfect tha. 100% recommend!',
    rating: 5,
    img: INDIAN_PHOTOS.bridal_closeup,
  },
  {
    name: 'Meera & Karthik Iyer',
    city: 'Chennai',
    weddingType: 'South Indian Wedding',
    text: 'We found the perfect Brahmin caterer and the most beautiful venue for our Tambram wedding. The vendors were professional and the food was exceptional.',
    rating: 5,
    img: INDIAN_PHOTOS.couple_portrait,
  },
  {
    name: 'Anjali & Vikram Malhotra',
    city: 'Mumbai',
    weddingType: 'Punjabi Wedding',
    text: 'Shaadi ke liye 50+ vendors compare kar sakti thi ek hi jagah pe. Best deal mili aur service bhi top class thi. Dil se shukriya!',
    rating: 5,
    img: INDIAN_PHOTOS.wedding_guests,
  },
]

const STATS = [
  { value: '50+', label: 'Cities', labelHindi: 'शहर' },
  { value: '18,000+', label: 'Weddings', labelHindi: 'शादियाँ' },
  { value: '1,200+', label: 'Vendors', labelHindi: 'वेंडर' },
  { value: '4.8★', label: 'Avg Rating', labelHindi: 'रेटिंग' },
]

const CITIES = [
  { name: 'Delhi / NCR', img: INDIAN_PHOTOS.delhi, vendors: '2,400+' },
  { name: 'Mumbai', img: INDIAN_PHOTOS.mumbai, vendors: '1,900+' },
  { name: 'Jaipur', img: INDIAN_PHOTOS.jaipur, vendors: '890+' },
  { name: 'Hyderabad', img: INDIAN_PHOTOS.hyderabad, vendors: '1,100+' },
  { name: 'Bangalore', img: INDIAN_PHOTOS.bangalore, vendors: '980+' },
  { name: 'Kolkata', img: INDIAN_PHOTOS.kolkata, vendors: '760+' },
]

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0)
  const [featured, setFeatured] = useState([])
  const [searchQ, setSearchQ] = useState('')
  const [searchCity, setSearchCity] = useState('')

  useEffect(() => {
    const t = setInterval(() => setHeroIndex(i => (i + 1) % HERO_IMAGES.length), 5000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    vendorAPI.list({ featured: true, limit: 3 })
      .then(r => setFeatured(r.vendors || r || []))
      .catch(() => setFeatured([]))
  }, [])

  const PLACEHOLDER_FEATURED = [
    { id: 1, name: 'Ritu Clicks Studio', category: 'Photography', location: 'Delhi', rating: 4.9, review_count: 312, starting_price: 45000, description: 'Award-winning candid wedding photography. Specialising in North Indian and destination weddings.', is_verified: true },
    { id: 2, name: 'Royal Rajwada Palace', category: 'Venues', location: 'Jaipur', rating: 4.8, review_count: 189, starting_price: 350000, description: 'Heritage palace venue with royal Rajasthani architecture, lush lawns and impeccable hospitality.', is_verified: true },
    { id: 3, name: 'Rani Shringar Bridal', category: 'Makeup', location: 'Mumbai', rating: 4.9, review_count: 456, starting_price: 18000, description: 'Celebrity bridal makeup artist. Specialises in bridal looks for all Indian skin tones.', is_verified: true },
  ]

  const displayFeatured = featured.length > 0 ? featured : PLACEHOLDER_FEATURED

  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {HERO_IMAGES.map((img, i) => (
          <div key={i} className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${img})`, opacity: i === heroIndex ? 1 : 0, transition: 'opacity 1.5s ease' }} />
        ))}
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-shaadi-deepmaroon/85 via-shaadi-maroon/60 to-transparent" />
        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fec94b' fill-opacity='1'%3E%3Cpath d='M30 5 L35 20 L50 20 L38 30 L43 45 L30 35 L17 45 L22 30 L10 20 L25 20 Z'/%3E%3C/g%3E%3C/svg%3E\")", backgroundSize: '80px 80px' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-28">
          <div className="max-w-2xl">
            {/* Hindi tagline */}
            <div className="inline-flex items-center gap-2 bg-marigold-400/20 border border-marigold-400/40 px-4 py-2 rounded-full mb-5">
              <span className="text-marigold-300 text-sm">🪷</span>
              <span className="font-hindi text-marigold-200 text-sm italic">सपनों की शादी, अब आसान</span>
            </div>

            <h1 className="font-display text-ivory text-5xl lg:text-7xl leading-[1.05] mb-4 animate-fade-up">
              India's Most<br />
              <span className="text-marigold-300">Trusted</span> Wedding<br />
              <em>Planning Platform</em>
            </h1>

            <p className="font-body text-ivory/75 text-lg leading-relaxed mb-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              From <strong className="text-marigold-300">Mehndi to Vidaai</strong> — find verified photographers, venues, caterers, makeup artists & more across 50+ Indian cities.
            </p>

            {/* Search bar */}
            <div className="bg-white rounded-sm shadow-gold-lg overflow-hidden animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <div className="flex flex-col md:flex-row">
                <div className="flex-1 flex items-center gap-3 px-5 py-4 border-b md:border-b-0 md:border-r border-marigold-100">
                  <Search size={18} className="text-shaadi-gold shrink-0" />
                  <input value={searchQ} onChange={e => setSearchQ(e.target.value)}
                    placeholder="Search vendors, services..." className="flex-1 font-body text-sm text-ink focus:outline-none placeholder-ink/40" />
                </div>
                <div className="flex items-center gap-3 px-5 py-4 border-b md:border-b-0 md:border-r border-marigold-100">
                  <MapPin size={18} className="text-shaadi-gold shrink-0" />
                  <select value={searchCity} onChange={e => setSearchCity(e.target.value)}
                    className="font-body text-sm text-ink focus:outline-none bg-transparent cursor-pointer">
                    <option value="">All Cities</option>
                    {['Delhi / NCR', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Jaipur', 'Pune'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <Link to="/vendors" search={{ q: searchQ, city: searchCity }}
                  className="btn-primary rounded-none text-center px-8 py-4">
                  Search Now
                </Link>
              </div>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap gap-2 mt-5 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              {['📸 Photographer', '🏛️ Venue', '🍛 Caterer', '💄 Makeup', '🌿 Mehendi'].map(tag => (
                <Link key={tag} to="/vendors"
                  className="bg-white/15 border border-ivory/30 text-ivory font-body text-xs px-3 py-1.5 rounded-full hover:bg-marigold-400/30 hover:border-marigold-300 transition-colors">
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_IMAGES.map((_, i) => (
            <button key={i} onClick={() => setHeroIndex(i)}
              className={`transition-all duration-300 rounded-full ${i === heroIndex ? 'w-7 h-2.5 bg-marigold-400' : 'w-2.5 h-2.5 bg-ivory/40'}`} />
          ))}
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="bg-shaadi-maroon py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map(s => (
            <div key={s.label}>
              <p className="font-display text-marigold-300 text-4xl font-bold">{s.value}</p>
              <p className="font-body text-ivory/60 text-xs mt-0.5">{s.label}</p>
              <p className="font-hindi text-ivory/40 text-xs">{s.labelHindi}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="section-label">सभी सेवाएँ</span>
          <h2 className="display-heading text-4xl lg:text-5xl mt-1">Everything for Your <em>Dream Shaadi</em></h2>
          <div className="gold-divider w-24 mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORIES.map(cat => (
            <Link key={cat.slug} to="/vendors" search={{ category: cat.slug }}
              className="group flex flex-col items-center p-5 bg-white border border-marigold-100 hover:border-marigold-400 hover:shadow-gold transition-all duration-300 hover:-translate-y-1 rounded-sm">
              <span className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{cat.emoji}</span>
              <span className="font-body font-semibold text-xs text-center text-ink/80 group-hover:text-shaadi-maroon">{cat.label}</span>
              <span className="font-hindi text-[10px] text-ink/40 mt-0.5">{cat.hindi}</span>
              <span className="font-body text-[10px] text-shaadi-gold mt-1 font-semibold">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED VENDORS ── */}
      <section className="py-16 bg-haldi-light/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="section-label">Top Picks</span>
              <h2 className="display-heading text-4xl lg:text-5xl mt-1">Featured <em>Vendors</em></h2>
            </div>
            <Link to="/vendors" className="hidden md:flex items-center gap-2 font-body text-sm font-semibold text-shaadi-maroon hover:text-shaadi-gold transition-colors">
              View All <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayFeatured.map(v => <VendorCard key={v.id} vendor={v} />)}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link to="/vendors" className="btn-outline">View All Vendors</Link>
          </div>
        </div>
      </section>

      {/* ── CITIES ── */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <span className="section-label">हर शहर में</span>
          <h2 className="display-heading text-4xl lg:text-5xl mt-1">Find Vendors in<br /><em>Your City</em></h2>
          <div className="gold-divider w-24 mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CITIES.map(city => (
            <Link key={city.name} to="/vendors" search={{ city: city.name }}
              className="group relative aspect-square overflow-hidden rounded-sm">
              <img src={city.img} alt={city.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-shaadi-deepmaroon/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="font-display text-ivory text-base leading-tight">{city.name}</p>
                <p className="font-body text-marigold-300 text-xs">{city.vendors} vendors</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 bg-shaadi-cream border-y border-marigold-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <span className="section-label">यह कैसे काम करता है</span>
            <h2 className="display-heading text-4xl mt-1">Plan Your Wedding in<br /><em>3 Simple Steps</em></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-marigold-300 to-marigold-300" />
            {[
              { num: '01', icon: '🔍', title: 'Search & Discover', titleHindi: 'खोजें', desc: '50+ cities, 18 service categories. Filter by budget, ratings, availability.' },
              { num: '02', icon: '💬', title: 'Connect & Inquire', titleHindi: 'बात करें', desc: 'Send free inquiries to shortlisted vendors. Compare quotes easily.' },
              { num: '03', icon: '✅', title: 'Book with Confidence', titleHindi: 'बुक करें', desc: 'All vendors are verified. Book and pay securely through our platform.' },
            ].map(step => (
              <div key={step.num} className="text-center relative">
                <div className="w-20 h-20 bg-white border-2 border-marigold-300 flex flex-col items-center justify-center mx-auto mb-6 rounded-full shadow-gold relative">
                  <span className="text-2xl">{step.icon}</span>
                  <span className="absolute -top-2 -right-2 w-7 h-7 bg-shaadi-maroon text-ivory text-xs font-bold rounded-full flex items-center justify-center">{step.num}</span>
                </div>
                <h3 className="font-display text-2xl text-ink mb-0.5">{step.title}</h3>
                <p className="font-hindi text-shaadi-gold text-sm mb-3">{step.titleHindi}</p>
                <p className="font-body text-sm text-ink/60 leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="section-label">क्यों चुनें हमें?</span>
            <h2 className="display-heading text-4xl lg:text-5xl mt-1 mb-8">Why Couples Trust<br /><em>Shaadi Baazaar</em></h2>
            <div className="space-y-5">
              {[
                { icon: Shield, title: 'Verified Vendors Only', desc: 'Every vendor is personally background-checked, reviewed, and verified before listing.' },
                { icon: CheckCircle, title: 'Free for Couples', desc: 'Browse, shortlist and send unlimited inquiries at zero cost. No hidden charges.' },
                { icon: Zap, title: '24-Hour Response', desc: 'Vendors respond within 24 hours. We follow up so you never get ignored.' },
                { icon: Star, title: 'Real Reviews', desc: 'Verified reviews from real couples who booked through our platform.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-12 h-12 bg-marigold-100 border border-marigold-200 flex items-center justify-center rounded-full shrink-0">
                    <Icon size={18} className="text-shaadi-maroon" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-ink mb-0.5">{title}</h4>
                    <p className="font-body text-sm text-ink/60">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={INDIAN_PHOTOS.bride_lehenga.replace('w=1600','w=500')} className="w-full aspect-[3/4] object-cover rounded-sm" alt="Indian bride" />
            <img src={INDIAN_PHOTOS.pheras_ceremony.replace('w=1600','w=500')} className="w-full aspect-[3/4] object-cover rounded-sm mt-8" alt="Indian wedding ceremony" />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-shaadi-deepmaroon py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <span className="font-accent text-marigold-300 text-xl">Real Stories</span>
            <h2 className="font-display text-ivory text-4xl lg:text-5xl mt-1">
              Happy Couples,<br /><em className="text-marigold-200">Happy Memories</em>
            </h2>
            <div className="gold-divider w-24 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-shaadi-maroon/50 border border-marigold-400/20 p-7 hover:border-marigold-400/50 transition-colors rounded-sm">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} className="fill-marigold-400 text-marigold-400" />)}
                </div>
                <p className="font-body text-ivory/70 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-marigold-600">
                    <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-display text-ivory text-base leading-tight">{t.name}</p>
                    <p className="font-body text-marigold-400/70 text-xs">{t.weddingType} · {t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${INDIAN_PHOTOS.mandap_floral})` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-shaadi-deepmaroon/90 to-shaadi-maroon/70" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fec94b'%3E%3Ccircle cx='20' cy='20' r='3'/%3E%3C/g%3E%3C/svg%3E\")", backgroundSize: '40px 40px' }} />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <span className="font-hindi text-marigold-300 text-xl block mb-3">अभी शुरू करें</span>
          <h2 className="font-display text-ivory text-4xl lg:text-6xl mb-4">
            Your Dream Wedding<br />Starts <em className="text-marigold-300">Right Here</em>
          </h2>
          <p className="font-body text-ivory/70 text-lg mb-8">
            Join 18,000+ couples who planned their perfect Indian wedding with Shaadi Baazaar. <strong className="text-marigold-300">100% Free for couples.</strong>
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/signup" className="btn-gold rounded-full px-10 py-4 text-base shadow-gold-lg hover:scale-105 transition-transform">
              🎊 Start Planning Free
            </Link>
            <Link to="/vendors" className="btn-outline-gold rounded-full px-10 py-4 text-base hover:scale-105 transition-transform">
              Browse Vendors
            </Link>
          </div>
          <p className="font-body text-ivory/40 text-xs mt-5">No credit card required · Completely free for couples</p>
        </div>
      </section>
    </div>
  )
}
