export default function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-ivory">
      <div className="text-center">
        <div className="relative w-14 h-14 mx-auto mb-6">
          <div className="absolute inset-0 border-2 border-champagne-200 rounded-full" />
          <div className="absolute inset-0 border-2 border-champagne-500 border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="font-accent text-champagne-500 text-lg">Forever & Co.</p>
        <p className="font-body text-xs text-charcoal/40 tracking-[0.3em] uppercase mt-1">Loading</p>
      </div>
    </div>
  )
}
