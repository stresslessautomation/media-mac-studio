import { useState } from 'react'
import { Mail } from 'lucide-react'

export default function EmailCapture() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: integrate with email service
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="glass-card p-8 text-center max-w-lg mx-auto">
        <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: 'rgba(200,169,126,0.15)' }}>
          <Mail size={20} className="text-[#C8A97E]" />
        </div>
        <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
          Welcome to the Archive
        </h3>
        <p className="text-[#E8D5B7]/60 text-sm">
          The darkness has noted your presence. Check your inbox.
        </p>
      </div>
    )
  }

  return (
    <div className="glass-card p-8 max-w-lg mx-auto text-center">
      <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
        Join the Night Watch
      </h3>
      <p className="text-[#E8D5B7]/60 text-sm mb-6">
        New stories, exclusive content, and whispers from the void — delivered to your inbox.
      </p>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="flex-1 px-4 py-3 rounded-lg bg-[#0A0A0F]/80 border border-[#C8A97E]/20 text-[#E8D5B7] text-sm placeholder:text-[#E8D5B7]/30 focus:outline-none focus:border-[#C8A97E]/50 transition-colors"
        />
        <button type="submit" className="btn-primary text-sm whitespace-nowrap">
          Subscribe
        </button>
      </form>
    </div>
  )
}
