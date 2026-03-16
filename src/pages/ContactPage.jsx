import { useState } from 'react'
import { MapPin, Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setSubmitted(true); setLoading(false)
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="bg-gradient-to-r from-shaadi-deepmaroon to-shaadi-maroon py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='3' fill='%23fec94b'/%3E%3C/svg%3E\")", backgroundSize: '40px 40px' }} />
        <div className="relative">
          <p className="font-hindi text-marigold-300 text-xl mb-2">हम यहाँ हैं आपके लिए</p>
          <h1 className="font-display text-ivory text-4xl lg:text-5xl mb-3">Get in Touch</h1>
          <p className="font-body text-ivory/60 max-w-xl mx-auto text-sm">Shaadi planning mein koi bhi sawaal ho, hum har waqt haazir hain. 😊</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
          {/* Info Sidebar */}
          <div className="space-y-8">
            <div>
              <span className="section-label">Sampark Karein</span>
              <h2 className="font-display text-3xl text-ink mt-1">Hum Sunne ke Liye Taiyaar Hain</h2>
              <div className="gold-divider w-16 mt-3" />
            </div>

            <div className="space-y-5">
              {[
                { icon: Phone, label: 'Helpline', lines: ['1800-123-4567 (Toll Free)', 'सोम–शनि, सुबह 9 – शाम 8'] },
                { icon: Mail, label: 'Email', lines: ['support@shaadibaazaar.in', 'vendors@shaadibaazaar.in'] },
                { icon: MapPin, label: 'Head Office', lines: ['Level 12, Connaught Place', 'New Delhi – 110001'] },
                { icon: Clock, label: 'Office Hours', lines: ['Monday – Saturday', '9:00 AM – 8:00 PM IST'] },
              ].map(({ icon: Icon, label, lines }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-11 h-11 bg-marigold-100 border border-marigold-200 flex items-center justify-center rounded-full shrink-0">
                    <Icon size={16} className="text-shaadi-maroon" />
                  </div>
                  <div>
                    <p className="font-body text-xs font-bold uppercase tracking-widest text-ink/50 mb-1">{label}</p>
                    {lines.map(l => <p key={l} className="font-body text-sm text-ink/80">{l}</p>)}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-marigold-50 border-2 border-marigold-200 p-5 rounded-sm">
              <p className="text-2xl mb-2">🏪</p>
              <h4 className="font-display text-lg text-ink mb-2">Vendor Registration</h4>
              <p className="font-body text-sm text-ink/60 mb-4">Apni wedding service list karein 50,000+ couples tak pahunchne ke liye. Bilkul free!</p>
              <a href="mailto:vendors@shaadibaazaar.in" className="btn-primary rounded-full text-sm">List Your Business</a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="text-6xl mb-5">🎊</div>
                <h3 className="font-display text-4xl text-ink mb-2">Shukriya!</h3>
                <p className="font-hindi text-shaadi-gold text-xl mb-3">संदेश मिल गया!</p>
                <p className="font-body text-ink/60 max-w-sm mb-8">Hamari team 24 ghante mein aapse contact karegi.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }} className="btn-outline rounded-full">
                  Aur Kuch Poochein
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 bg-white border border-marigold-100 rounded-sm p-8 shadow-sm">
                <h3 className="font-display text-2xl text-ink mb-2">Send Us a Message</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-xs font-semibold text-ink/60 block mb-2">Your Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Ramesh Gupta" className="input-field" />
                  </div>
                  <div>
                    <label className="font-body text-xs font-semibold text-ink/60 block mb-2">Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="ramesh@gmail.com" className="input-field" />
                  </div>
                  <div>
                    <label className="font-body text-xs font-semibold text-ink/60 block mb-2">Mobile Number</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className="input-field" />
                  </div>
                  <div>
                    <label className="font-body text-xs font-semibold text-ink/60 block mb-2">Subject *</label>
                    <select name="subject" value={form.subject} onChange={handleChange} required className="input-field">
                      <option value="">Kya poochna chahte hain?</option>
                      <option>Wedding Planning Help</option>
                      <option>Vendor Ko Report Karein</option>
                      <option>Vendor Registration</option>
                      <option>Technical Issue</option>
                      <option>Partnership / PR</option>
                      <option>Kuch Aur</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="font-body text-xs font-semibold text-ink/60 block mb-2">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                    placeholder="Aapka sawaal ya sujhaav likhen — Hindi ya English mein..."
                    className="input-field resize-none" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 rounded-full">
                  {loading ? <span className="w-4 h-4 border-2 border-ivory/40 border-t-ivory rounded-full animate-spin" /> : <><Send size={14} /> Message Bhejein</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
