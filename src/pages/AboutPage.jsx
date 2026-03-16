import { Link } from '@tanstack/react-router'
import { Heart, Award, Users, Globe } from 'lucide-react'
import INDIAN_PHOTOS from '../utils/indianPhotos'

const TEAM = [
  { name: 'Ananya Sharma',  role: 'Founder & CEO',              city: 'New Delhi',  img: "https://thumbs.dreamstime.com/b/confident-indian-business-woman-21143444.jpg?w=992"},
  { name: 'Vikram Mehta',   role: 'Head of Vendor Partnerships', city: 'Mumbai',     img: INDIAN_PHOTOS.man_professional   },
  { name: 'Meera Iyer',     role: 'Creative Director',           city: 'Bangalore',  img: "https://media.istockphoto.com/id/1702492633/photo/beautiful-and-happy-smiling-asian-young-girl-from-nepal-giving-several-gestures-in-a-formal.jpg?s=612x612&w=0&k=20&c=pP-SAJAR6BIzV2RwmPj_pke86r654DhQwsG0k1ygdd0="    },
  { name: 'Arjun Kapoor',   role: 'CTO',                        city: 'Hyderabad',  img: "https://thumbs.dreamstime.com/b/happy-indian-businessman-beard-his-office-desk-concept-software-development-experienced-programmer-business-306766652.jpg?w=992"          },
]

const VALUES = [
  { icon: Heart,  title: 'Bharosa (Trust)',         titleHindi: 'भरोसा',    desc: 'Har vendor personally verified hai. Couples ki safety aur satisfaction hamare liye sabse pehle aati hai.' },
  { icon: Award,  title: 'Shreshthata (Excellence)', titleHindi: 'श्रेष्ठता', desc: 'Sirf best vendors ko humara platform milta hai. Har listing quality check ke baad live hoti hai.' },
  { icon: Users,  title: 'Parivar (Family)',         titleHindi: 'परिवार',   desc: 'Hum couples ko parivar ki tarah dekhte hain. Unka sapna, hamara sapna.' },
  { icon: Globe,  title: 'Bharat (India First)',     titleHindi: 'भारत',     desc: 'Delhi se Kochi, Mumbai se Kolkata — poore Bharat mein aapki shaadi ke liye best vendors.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-[url('')]"
          style={{ backgroundImage: `url(${INDIAN_PHOTOS.mandap_floral})` }} />
        <div className="absolute inset-0 bg-shaadi-deepmaroon/75" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="font-hindi text-marigold-300 text-2xl mb-3">हमारी कहानी</p>
          <h1 className="font-display text-ivory text-5xl lg:text-6xl mb-5">
            Har Shaadi Mein<br /><em className="text-marigold-300">Ek Kahani Hai</em>
          </h1>
          <p className="font-body text-ivory/70 max-w-2xl mx-auto leading-relaxed">
            Shaadi Baazaar ki shuruaat ek sapne se hui — ki koi bhi couple apni dream wedding plan karne mein akela na rahe.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="section-label">Hamara Lakshya</span>
            <h2 className="font-display text-4xl text-ink mt-1 mb-5">
              India Ki Sabse Trusted<br /><em>Wedding Platform</em>
            </h2>
            <p className="font-body text-ink/70 leading-relaxed mb-4">
              2019 mein New Delhi mein shuru hue Shaadi Baazaar ka ek hi maqsad tha — shaadi ki planning ko aasaan, transparent aur enjoyable banana.
            </p>
            <p className="font-body text-ink/70 leading-relaxed mb-4">
              Aaj hum 50+ Indian cities mein 1,200+ verified vendors ke saath 18,000+ couples ki shaadi ko sapno jaisa bana chuke hain.
            </p>
            <p className="font-body text-ink/70 leading-relaxed mb-8">
              Chahe North Indian shaadi ho, South Indian, Gujarati, Bengali, Punjabi ya koi bhi — hum saare traditions ko samajhte hain aur respect karte hain.
            </p>
            <Link to="/vendors" className="btn-primary rounded-full">Vendors Dekhen</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={INDIAN_PHOTOS.bridal_closeup} className="w-full aspect-[3/4] object-cover rounded-sm" alt="Indian bride" />
            <img src={INDIAN_PHOTOS.couple_portrait} className="w-full aspect-[3/4] object-cover rounded-sm mt-8" alt="Indian wedding couple" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-haldi-light/40 py-20 border-y border-marigold-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <span className="section-label">Hamare Mool Mulya</span>
            <h2 className="font-display text-4xl text-ink mt-1">Our Core Values</h2>
            <div className="gold-divider w-20 mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, titleHindi, desc }) => (
              <div key={title} className="bg-white border border-marigold-100 p-7 hover:shadow-gold hover:-translate-y-1 transition-all duration-300 rounded-sm text-center">
                <div className="w-14 h-14 bg-marigold-100 border border-marigold-200 flex items-center justify-center rounded-full mx-auto mb-4">
                  <Icon size={20} className="text-shaadi-maroon" />
                </div>
                <h3 className="font-display text-xl text-ink mb-0.5">{title}</h3>
                <p className="font-hindi text-shaadi-gold text-sm mb-3">{titleHindi}</p>
                <p className="font-body text-sm text-ink/60 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <span className="section-label">Hamari Team</span>
          <h2 className="font-display text-4xl text-ink mt-1">The People Behind Shaadi Baazaar</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {TEAM.map(member => (
            <div key={member.name} className="text-center group">
              <div className="aspect-square overflow-hidden mb-4 bg-marigold-100 rounded-sm border-2 border-marigold-200 group-hover:border-marigold-400 transition-colors">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
              </div>
              <h4 className="font-display text-xl text-ink">{member.name}</h4>
              <p className="font-body text-xs font-semibold text-ink/50 uppercase tracking-widest mt-1">{member.role}</p>
              <p className="font-body text-xs text-shaadi-gold mt-1">📍 {member.city}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-shaadi-deepmaroon py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: '2019',    l: 'Founded in',        h: 'स्थापित' },
            { v: '18,000+', l: 'Weddings Covered',  h: 'शादियाँ' },
            { v: '1,200+',  l: 'Verified Vendors',  h: 'वेंडर'   },
            { v: '50+',     l: 'Cities Pan India',  h: 'शहर'     },
          ].map(s => (
            <div key={s.l}>
              <p className="font-display text-marigold-400 text-4xl font-bold mb-1">{s.v}</p>
              <p className="font-body text-ivory/50 text-xs uppercase tracking-widest">{s.l}</p>
              <p className="font-hindi text-ivory/30 text-xs mt-0.5">{s.h}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
