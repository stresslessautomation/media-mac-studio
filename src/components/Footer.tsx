import { Link } from 'react-router-dom'
import { Youtube, Headphones, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl text-foreground">The Eerie Stories Podcast</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A living nighttime podcast universe that blends intellectual rigor with intimate, 
              unsettling horror — creating a late-night ritual, not just content.
            </p>
            <div className="flex gap-3">
              <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary/60 hover:text-primary hover:border-primary/40 transition-all">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary/60 hover:text-primary hover:border-primary/40 transition-all">
                <Headphones size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary/60 hover:text-primary hover:border-primary/40 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-sm text-primary uppercase tracking-wider mb-4">Explore</h4>
            <div className="space-y-2">
              <Link to="/stories" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Stories</Link>
              <Link to="/listen" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Listen</Link>
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">About the Hosts</Link>
              <Link to="/membership" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Membership</Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-serif text-sm text-primary uppercase tracking-wider mb-4">Legal</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Content Disclaimer</a>
            </div>
          </div>
        </div>

        <div className="esp-divider my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} The Eerie Stories Podcast. All rights reserved.
          </p>
          <p className="text-xs text-primary/40 italic font-serif">
            "The lights are low, the hour is late..."
          </p>
        </div>
      </div>
    </footer>
  )
}