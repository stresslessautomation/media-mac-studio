import { Link } from 'react-router-dom'
import { Youtube, Headphones, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#C8A97E]/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
              The Eerie Stories Podcast
            </h3>
            <p className="text-[#E8D5B7]/60 text-sm max-w-md leading-relaxed">
              A living nighttime podcast universe that blends intellectual rigor with intimate, 
              unsettling horror — creating a late-night ritual, not just content.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
                 className="w-10 h-10 rounded-full border border-[#C8A97E]/20 flex items-center justify-center text-[#C8A97E]/60 hover:text-[#C8A97E] hover:border-[#C8A97E]/40 transition-all">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#C8A97E]/20 flex items-center justify-center text-[#C8A97E]/60 hover:text-[#C8A97E] hover:border-[#C8A97E]/40 transition-all">
                <Headphones size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#C8A97E]/20 flex items-center justify-center text-[#C8A97E]/60 hover:text-[#C8A97E] hover:border-[#C8A97E]/40 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold tracking-[0.15em] uppercase text-[#C8A97E] mb-4">Explore</h4>
            <div className="space-y-3">
              <Link to="/stories" className="block text-sm text-[#E8D5B7]/50 hover:text-[#E8D5B7] transition-colors">Stories</Link>
              <Link to="/listen" className="block text-sm text-[#E8D5B7]/50 hover:text-[#E8D5B7] transition-colors">Listen</Link>
              <Link to="/about" className="block text-sm text-[#E8D5B7]/50 hover:text-[#E8D5B7] transition-colors">About the Hosts</Link>
              <Link to="/membership" className="block text-sm text-[#E8D5B7]/50 hover:text-[#E8D5B7] transition-colors">Membership</Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold tracking-[0.15em] uppercase text-[#C8A97E] mb-4">Legal</h4>
            <div className="space-y-3">
              <a href="#" className="block text-sm text-[#E8D5B7]/50 hover:text-[#E8D5B7] transition-colors">Privacy Policy</a>
              <a href="#" className="block text-sm text-[#E8D5B7]/50 hover:text-[#E8D5B7] transition-colors">Terms of Service</a>
              <a href="#" className="block text-sm text-[#E8D5B7]/50 hover:text-[#E8D5B7] transition-colors">Content Disclaimer</a>
            </div>
          </div>
        </div>

        <hr className="esp-divider my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#E8D5B7]/30">
            © {new Date().getFullYear()} The Eerie Stories Podcast. All rights reserved.
          </p>
          <p className="text-xs text-[#E8D5B7]/20 italic">
            "The lights are low, the hour is late..."
          </p>
        </div>
      </div>
    </footer>
  )
}
