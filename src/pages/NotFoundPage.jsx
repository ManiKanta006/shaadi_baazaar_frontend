import { Link } from '@tanstack/react-router'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 text-center bg-shaadi-cream">
      <div>
        <div className="text-8xl mb-4">🙈</div>
        <p className="font-hindi text-shaadi-gold text-2xl mb-2">यह पेज नहीं मिला!</p>
        <h1 className="font-display text-7xl text-shaadi-maroon font-bold mb-3">404</h1>
        <p className="font-body text-ink/60 mb-8 max-w-sm mx-auto">
          Lagta hai yeh page baraat ke saath kahi chal gaya. Ghabrayein nahi, hum aapki madad karenge!
        </p>
        <Link to="/" className="btn-primary rounded-full px-8">🏠 Ghar Wapas Jaayein</Link>
      </div>
    </div>
  )
}
