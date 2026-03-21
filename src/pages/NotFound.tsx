import { Link } from 'react-router-dom'
import { Ghost } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 noise-bg fog-gradient">
      <div className="text-center max-w-md">
        <Ghost size={64} className="text-[#C8A97E]/30 mx-auto mb-6" />
        <h1 className="text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
          404
        </h1>
        <p className="text-xl mb-2" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
          This page has vanished
        </p>
        <p className="text-sm text-[#E8D5B7]/40 mb-8">
          Like a whisper in an empty hallway — it was here a moment ago, or perhaps it never was.
        </p>
        <Link to="/" className="btn-primary">
          Return to the Light
        </Link>
      </div>
    </div>
  )
}
