import { Link } from 'react-router-dom'
import { Ghost } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background fog-gradient noise-bg relative">
      <div className="relative z-10 text-center px-4">
        <Ghost className="w-16 h-16 text-primary/40 mx-auto mb-6" />
        <h1 className="text-7xl font-serif font-bold text-foreground mb-4 text-glow">404</h1>
        <h2 className="text-2xl font-serif text-foreground/80 mb-4">This page has vanished</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Like a whisper in an empty hallway — it was here a moment ago, or perhaps it never was.
        </p>
        <Link to="/" className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-esp-gold-dim text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all">
          Return to the Light
        </Link>
      </div>
    </div>
  )
}