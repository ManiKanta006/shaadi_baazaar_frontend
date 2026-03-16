import { Link } from '@tanstack/react-router'
import { Heart, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-shaadi-deepmaroon text-ivory/80">
      {/* Gold border top */}
      <div className="gold-divider" />

      {/* Newsletter Banner */}
      <div className="bg-shaadi-maroon py-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
          <div>
            <p className="font-accent text-marigold-300 text-xl">शादी का प्लान बना रहे हैं?</p>
            <p className="font-body text-ivory/70 text-sm">Best wedding tips & exclusive vendor deals in your inbox.</p>
          </div>
          <div className="flex gap-0 w-full md:w-auto">
            <input type="email" placeholder="yourname@email.com"
              className="flex-1 md:w-64 bg-white/10 border border-marigold-400/40 px-4 py-3 font-body text-sm text-ivory placeholder-ivory/40 focus:outline-none focus:border-marigold-300" />
            <button className="btn-gold px-6 py-3 text-sm rounded-none">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-shaadi-maroon border border-marigold-400/30 flex items-center justify-center rounded-full">
                <span className="text-marigold-300 text-lg">🪷</span>
              </div>
              <div>
                <p className="font-accent text-marigold-300 text-lg leading-tight">Shaadi Baazaar</p>
                <p className="font-hindi text-marigold-500/70 text-xs">शादी बाज़ार</p>
              </div>
            </div>
            <p className="font-body text-sm text-ivory/50 leading-relaxed mb-5">
              भारत का सबसे भरोसेमंद वेडिंग प्लैटफॉर्म। 50+ शहरों में 1200+ verified vendors।
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 border border-ivory/20 flex items-center justify-center rounded-full hover:border-marigold-400 hover:text-marigold-300 transition-colors duration-300">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body font-bold text-xs tracking-[0.2em] uppercase text-marigold-400 mb-5">Wedding Services</h4>
            <ul className="space-y-3">
              {[
                ['Photography', 'photography'],
                ['Venues & Halls', 'venues'],
                ['Catering', 'catering'],
                ['Decoration', 'decor'],
                ['Bridal Makeup', 'makeup'],
                ['Mehendi', 'mehendi'],
                ['Pandit Ji', 'pandit'],
                ['Wedding DJ', 'music'],
              ].map(([label, cat]) => (
                <li key={label}>
                  <Link to="/vendors" search={{ category: cat }}
                    className="font-body text-sm text-ivory/50 hover:text-marigold-300 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="font-body font-bold text-xs tracking-[0.2em] uppercase text-marigold-400 mb-5">Top Cities</h4>
            <ul className="space-y-3">
              {['Delhi / NCR', 'Mumbai', 'Hyderabad', 'Bangalore', 'Chennai', 'Kolkata', 'Jaipur', 'Pune'].map((city) => (
                <li key={city}>
                  <Link to="/vendors" search={{ city }}
                    className="font-body text-sm text-ivory/50 hover:text-marigold-300 transition-colors">
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-bold text-xs tracking-[0.2em] uppercase text-marigold-400 mb-5">Help & Support</h4>
            <div className="space-y-4 mb-6">
              {[
                { icon: Phone, text: '1800-123-4567 (Toll Free)' },
                { icon: Mail, text: 'support@shaadibaazaar.in' },
                { icon: MapPin, text: 'New Delhi, India' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon size={14} className="text-marigold-400 mt-0.5 shrink-0" />
                  <span className="font-body text-sm text-ivory/50">{text}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {['About Us', 'Contact', 'Privacy Policy', 'Terms of Service', 'List Your Business'].map((t) => (
                <div key={t}>
                  <a href="#" className="font-body text-sm text-ivory/50 hover:text-marigold-300 transition-colors block">{t}</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-ivory/10 max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="font-body text-xs text-ivory/30">
          © {new Date().getFullYear()} Shaadi Baazaar. All rights reserved. | CIN: U74900DL2019PTC12345
        </p>
        <p className="font-body text-xs text-ivory/30 flex items-center gap-1">
          Made with <Heart size={10} className="text-sindoor fill-sindoor mx-1" /> in India 🇮🇳
        </p>
      </div>
    </footer>
  )
}
