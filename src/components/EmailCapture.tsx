import { useState } from 'react'
import { Mail } from 'lucide-react'

export default function EmailCapture() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="glass-card p-8 text-center max-w-md mx-auto">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
          <Mail className="text-primary" size={24} />
        </div>
        <h3 className="text-xl font-serif text-foreground mb-2">Welcome to the Archive</h3>
        <p className="text-sm text-muted-foreground">The darkness has noted your presence. You'll be among the first to know when we launch.</p>
      </div>
    )
  }

  return (
    <div className="glass-card p-8 max-w-lg mx-auto text-center">
      <h3 className="text-2xl font-serif text-foreground mb-3">Join the Night Watch</h3>
      <p className="text-sm text-muted-foreground mb-2">
        New stories, exclusive content, and whispers from the void — delivered to your inbox.
      </p>
      <p className="text-xs text-primary/50 mb-6">Newsletter launching soon — sign up to be first in line</p>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="flex-1 px-4 py-3 rounded-lg bg-background/80 border border-primary/20 text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
        />
        <button type="submit" className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-esp-gold-dim text-primary-foreground font-semibold text-sm hover:shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-0.5">
          Subscribe
        </button>
      </form>
    </div>
  )
}
