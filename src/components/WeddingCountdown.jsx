import { useState, useEffect } from 'react'
import { Calendar, Heart } from 'lucide-react'

export default function WeddingCountdown({ weddingDate, onDateChange }) {
  const [timeLeft, setTimeLeft] = useState(null)
  const [editing, setEditing] = useState(false)
  const [inputDate, setInputDate] = useState(weddingDate || '')

  useEffect(() => {
    if (!weddingDate) return
    const calc = () => {
      const diff = new Date(weddingDate) - new Date()
      if (diff <= 0) return setTimeLeft({ passed: true })
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      })
    }
    calc()
    const t = setInterval(calc, 1000)
    return () => clearInterval(t)
  }, [weddingDate])

  if (!weddingDate || editing) return (
    <div className="bg-marigold-50 border-2 border-marigold-200 p-6 rounded-sm text-center">
      <span className="text-3xl block mb-2">🗓️</span>
      <h4 className="font-display text-xl text-ink mb-1">Apni Shaadi Ki Tarikh Set Karein</h4>
      <p className="font-hindi text-shaadi-gold text-sm mb-4">अपनी शादी की उलटी गिनती शुरू करें</p>
      <div className="flex gap-2 max-w-xs mx-auto">
        <input type="date" value={inputDate} min={new Date().toISOString().split('T')[0]}
          onChange={e => setInputDate(e.target.value)}
          className="flex-1 input-field" />
        <button onClick={() => { onDateChange?.(inputDate); setEditing(false) }} disabled={!inputDate}
          className="btn-primary rounded-sm px-4 disabled:opacity-50 text-sm">Set</button>
      </div>
    </div>
  )

  if (timeLeft?.passed) return (
    <div className="bg-marigold-50 border-2 border-marigold-300 p-6 rounded-sm text-center">
      <p className="text-4xl mb-2">🎊</p>
      <p className="font-display text-2xl text-ink">Shaadi ka din aa gaya!</p>
      <p className="font-hindi text-shaadi-gold">मुबारक हो! 🌸</p>
    </div>
  )

  return (
    <div className="bg-gradient-to-r from-shaadi-deepmaroon to-shaadi-maroon rounded-sm p-6 border border-marigold-400/20">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="font-hindi text-marigold-300 text-sm">शादी की उलटी गिनती</p>
          <p className="font-body text-ivory/60 text-xs">{new Date(weddingDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>
        <button onClick={() => setEditing(true)} className="font-body text-xs text-marigold-400 hover:underline">Change</button>
      </div>
      {timeLeft && (
        <div className="grid grid-cols-4 gap-2">
          {[{ v: timeLeft.days, l: 'Days', h: 'दिन' }, { v: timeLeft.hours, l: 'Hours', h: 'घंटे' }, { v: timeLeft.minutes, l: 'Mins', h: 'मिनट' }, { v: timeLeft.seconds, l: 'Secs', h: 'सेकंड' }].map(({ v, l, h }) => (
            <div key={l} className="text-center bg-ivory/10 py-3 rounded-sm">
              <p className="font-display text-ivory text-3xl leading-none">{String(v).padStart(2, '0')}</p>
              <p className="font-body text-ivory/50 text-[9px] uppercase tracking-wide mt-1">{l}</p>
              <p className="font-hindi text-ivory/30 text-[9px]">{h}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
