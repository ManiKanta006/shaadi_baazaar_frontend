import { Link } from '@tanstack/react-router'
import { Star, Heart, MapPin, BadgeCheck } from 'lucide-react'
import { useState } from 'react'

const CATEGORY_STYLES = {
  photography: { bg: 'bg-blue-50 text-blue-700',          emoji: '📸' },
  venues:      { bg: 'bg-amber-50 text-amber-700',         emoji: '🏛️' },
  catering:    { bg: 'bg-green-50 text-green-700',         emoji: '🍛' },
  decor:       { bg: 'bg-pink-50 text-pink-700',           emoji: '🌸' },
  music:       { bg: 'bg-purple-50 text-purple-700',       emoji: '🎵' },
  makeup:      { bg: 'bg-rose-50 text-rose-700',           emoji: '💄' },
  mehendi:     { bg: 'bg-emerald-50 text-emerald-800',     emoji: '🌿' },
  pandit:      { bg: 'bg-yellow-50 text-yellow-700',       emoji: '🪔' },
}

export default function VendorCard({ vendor, onFavorite, isFavorited = false }) {
  const [fav, setFav] = useState(isFavorited)

  const catKey = vendor.category?.toLowerCase() || ''
  const style  = CATEGORY_STYLES[catKey] || { bg: 'bg-marigold-50 text-marigold-700', emoji: '🎊' }

  // Normalise image: DB returns images[] array; fallback to image string
  const heroImage = Array.isArray(vendor.images) && vendor.images.length > 0
    ? vendor.images[0]
    : vendor.image || null

  // vendorId must always be a non-empty string for the route param
  const vendorId = String(vendor.id ?? vendor.slug ?? '')

  const handleFav = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setFav(f => !f)
    onFavorite?.(vendor.id, !fav)
  }

  if (!vendorId) return null   // guard — never render a broken link

  return (
    <Link
      to="/vendors/$vendorId"
      params={{ vendorId }}
      className="group block h-full"
    >
      <div className="bg-white border border-marigold-100 hover:border-marigold-300 hover:shadow-gold transition-all duration-300 hover:-translate-y-1 rounded-sm overflow-hidden h-full flex flex-col">

        {/* ── Image ── */}
        <div className="relative aspect-[4/3] overflow-hidden bg-marigold-50 shrink-0">
          {heroImage ? (
            <img
              src={heroImage}
              alt={vendor.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-marigold-100 via-haldi-light to-sindoor-light/20">
              <span className="text-6xl mb-2">{style.emoji}</span>
              <span className="font-body text-xs text-ink/40 tracking-widest uppercase">{vendor.category}</span>
            </div>
          )}

          {/* Heart */}
          <button
            onClick={handleFav}
            aria-label={fav ? 'Remove from saved' : 'Save vendor'}
            className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-white shadow-sm transition-colors"
          >
            <Heart size={15} className={fav ? 'fill-sindoor text-sindoor' : 'text-ink/40'} />
          </button>

          {/* Category badge */}
          <div className="absolute bottom-3 left-3">
            <span className={`vendor-badge rounded-full ${style.bg}`}>
              {style.emoji} {vendor.category}
            </span>
          </div>

          {/* Verified */}
          {vendor.is_verified && (
            <div className="absolute top-3 left-3">
              <span className="bg-mehndi-deep text-ivory text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-full flex items-center gap-1">
                <BadgeCheck size={10} /> Verified
              </span>
            </div>
          )}
        </div>

        {/* ── Content ── */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-display text-lg text-ink leading-snug group-hover:text-shaadi-maroon transition-colors">
              {vendor.name}
            </h3>
            {vendor.rating != null && (
              <div className="flex items-center gap-1 bg-mehndi-deep/10 px-2 py-0.5 rounded-full shrink-0 mt-0.5">
                <Star size={11} className="fill-marigold-500 text-marigold-500" />
                <span className="font-body text-xs font-bold text-mehndi-deep">{vendor.rating}</span>
              </div>
            )}
          </div>

          {vendor.location && (
            <div className="flex items-center gap-1 mb-3">
              <MapPin size={11} className="text-ink/40 shrink-0" />
              <span className="font-body text-xs text-ink/50">{vendor.location}</span>
              {vendor.review_count > 0 && (
                <span className="text-ink/30 ml-1 text-xs">· {Number(vendor.review_count).toLocaleString('en-IN')} reviews</span>
              )}
            </div>
          )}

          <p className="font-body text-sm text-ink/60 leading-relaxed line-clamp-2 mb-4 flex-1">
            {vendor.description}
          </p>

          <div className="flex items-center justify-between pt-3 border-t border-marigold-100 mt-auto">
            {vendor.starting_price ? (
              <div>
                <span className="font-body text-[10px] text-ink/40 uppercase tracking-widest">Starting at</span>
                <p className="font-display text-shaadi-maroon font-bold text-lg leading-tight">
                  ₹{Number(vendor.starting_price).toLocaleString('en-IN')}
                </p>
              </div>
            ) : (
              <span className="font-body text-xs text-ink/40">Price on request</span>
            )}
            <span className="font-body text-xs font-semibold text-shaadi-gold group-hover:text-shaadi-maroon transition-colors">
              View Details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
