import { useState, useEffect } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Menu, X, Heart, User, LogOut, ChevronDown } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false)
  const [menuOpen,     setMenuOpen]     = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on outside click
  useEffect(() => {
    if (!userMenuOpen) return
    const handler = () => setUserMenuOpen(false)
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [userMenuOpen])

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    setUserMenuOpen(false)
    navigate({ to: '/' })
  }

  const navLinks = [
    { label: 'Vendors', to: '/vendors' },
    { label: 'About',   to: '/about'   },
    { label: 'Contact', to: '/contact' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-shaadi-cream backdrop-blur-sm shadow-md border-b border-marigold-200'
        : 'bg-shaadi-cream'
    }`}>
      {/* Top strip */}
      <div className={`bg-shaadi-maroon text-ivory text-center py-1.5 text-xs font-body tracking-wide transition-all duration-300 ${
        scrolled ? 'h-0 overflow-hidden py-0 opacity-0' : 'opacity-100'
      }`}>
        🌸 भारत का नंबर 1 वेडिंग प्लैटफॉर्म &nbsp;|&nbsp; ✆ 1800-123-4567 (Free) &nbsp;|&nbsp; 18,000+ खुशहाल जोड़े
      </div>

      <nav className="max-w-7xl mx-auto px-4 lg:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 bg-shaadi-maroon flex items-center justify-center rounded-full shadow-maroon group-hover:shadow-gold transition-shadow">
            <span className="text-base">🪷</span>
          </div>
          <div className="leading-none">
            <span className="font-accent text-shaadi-maroon text-lg block leading-tight">Shaadi Baazaar</span>
            <span className="font-hindi text-shaadi-gold text-[10px] block">शादी बाज़ार</span>
          </div>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to}
              className="font-body font-medium text-sm text-ink/70 hover:text-shaadi-maroon transition-colors duration-200 relative group">
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-shaadi-gold group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Desktop right actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="relative" onClick={e => e.stopPropagation()}>
              <button
                onClick={() => setUserMenuOpen(v => !v)}
                className="flex items-center gap-2 font-body text-sm bg-marigold-50 border border-marigold-200 hover:border-marigold-400 px-4 py-2 rounded-full transition-colors">
                <div className="w-6 h-6 rounded-full bg-shaadi-maroon flex items-center justify-center">
                  <span className="font-body text-ivory text-xs font-bold">
                    {user?.name?.[0]?.toUpperCase() || '?'}
                  </span>
                </div>
                <span className="font-semibold text-ink">{user?.name?.split(' ')[0]}</span>
                <ChevronDown size={13} className="text-ink/50" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-ivory border border-marigold-200 shadow-gold rounded-sm py-2 z-50">
                  <Link to="/dashboard" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 font-body text-sm text-ink/70 hover:text-shaadi-maroon hover:bg-marigold-50 transition-colors">
                    <User size={14} /> My Dashboard
                  </Link>
                  <Link to="/dashboard" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 font-body text-sm text-ink/70 hover:text-shaadi-maroon hover:bg-marigold-50 transition-colors">
                    <Heart size={14} /> Saved Vendors
                  </Link>
                  <hr className="my-1 border-marigold-100" />
                  <button onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-5 py-3 font-body text-sm text-ink/70 hover:text-sindoor hover:bg-sindoor/5 transition-colors">
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login"  className="btn-outline text-sm py-2 px-5 rounded-full">Login</Link>
              <Link to="/signup" className="btn-primary text-sm py-2 px-5 rounded-full">Free Sign Up</Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-shaadi-maroon p-2 -mr-2"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-ivory border-t-2 border-marigold-300 px-6 py-6 flex flex-col gap-4 shadow-gold">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to}
              onClick={() => setMenuOpen(false)}
              className="font-body font-semibold text-sm text-ink/80 py-2 border-b border-marigold-100">
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 pt-2">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setMenuOpen(false)}
                  className="btn-outline text-sm py-2 px-5 rounded-full flex-1 text-center">
                  Dashboard
                </Link>
                <button onClick={handleLogout}
                  className="btn-primary text-sm py-2 px-5 rounded-full flex-1">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login"  onClick={() => setMenuOpen(false)} className="btn-outline text-sm py-2 px-5 rounded-full flex-1 text-center">Login</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="btn-primary text-sm py-2 px-5 rounded-full flex-1 text-center">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
