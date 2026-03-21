import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/stories', label: 'Stories' },
  { to: '/listen', label: 'Listen' },
  { to: '/membership', label: 'Membership' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-t-0 rounded-none border-l-0 border-r-0">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full flex items-center justify-center candle-flicker"
               style={{ background: 'linear-gradient(135deg, #C8A97E 0%, #9A7D5A 100%)' }}>
            <span className="font-bold text-[#0A0A0F] text-lg" style={{ fontFamily: 'Playfair Display' }}>E</span>
          </div>
          <div>
            <span className="text-lg font-semibold tracking-wide" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
              The Eerie Stories
            </span>
            <span className="block text-xs tracking-[0.2em] uppercase" style={{ color: '#9A7D5A' }}>Podcast</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm tracking-wide transition-colors duration-300 hover:text-[#C8A97E] ${
                location.pathname === link.to ? 'text-[#C8A97E]' : 'text-[#E8D5B7]/70'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#E8D5B7]" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden px-6 pb-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={`block text-sm tracking-wide transition-colors duration-300 hover:text-[#C8A97E] ${
                location.pathname === link.to ? 'text-[#C8A97E]' : 'text-[#E8D5B7]/70'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
