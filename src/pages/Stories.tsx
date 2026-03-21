import { useState } from 'react'
import { Play, Clock, Filter } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const storyTypes = [
  'All', 'The Slow Unraveling', 'The Ancient Echo', 'The Uninvited Guest', 
  'The Cosmic Glitch', 'The Folkloric Curse', 'The Symbiotic Entity', 
  "The Doppelgänger's Game", 'The Moral Bargain'
]

const segments = [
  { name: 'The Shadow Box', desc: 'Listeners submit short, unexplained moments for host debate', icon: '📦' },
  { name: 'The Paranormal Advice Column', desc: 'Supernatural advice for everyday problems', icon: '✉️' },
  { name: 'The Uncanny Unboxing', desc: 'Forensic analysis of strange objects', icon: '🔍' },
]

// Placeholder episodes — will be replaced by real data
const episodes = [
  { id: 1, title: 'The Whispering Walls of Ashmore Estate', type: 'The Ancient Echo', duration: '62 min', date: 'Coming Soon', featured: true,
    desc: 'A 19th-century manor where the wallpaper patterns shift when no one is watching. Three families lived there. None stayed more than a year.' },
  { id: 2, title: 'Signal Decay', type: 'The Cosmic Glitch', duration: '54 min', date: 'Coming Soon', featured: false,
    desc: 'A radio astronomer picks up a repeating signal that shouldn\'t exist. The frequency matches human brain waves during REM sleep.' },
  { id: 3, title: 'The Binding of Hollow Creek', type: 'The Folkloric Curse', duration: '71 min', date: 'Coming Soon', featured: false,
    desc: 'Every harvest moon, the creek runs backward for exactly thirteen minutes. The locals know what it means. They just won\'t say it.' },
  { id: 4, title: 'The Other You', type: "The Doppelgänger's Game", duration: '48 min', date: 'Coming Soon', featured: false,
    desc: 'She found the journal in the attic. Her handwriting. Her memories. But the last entry was dated three weeks from now.' },
  { id: 5, title: 'Beneath the Skin', type: 'The Symbiotic Entity', duration: '59 min', date: 'Coming Soon', featured: false,
    desc: 'The tattoo artist said the ink was special. He wasn\'t lying. It moved on its own by the third night.' },
  { id: 6, title: 'The Price of Silence', type: 'The Moral Bargain', duration: '67 min', date: 'Coming Soon', featured: false,
    desc: 'A deal was struck in 1923. The town prospered. But every ten years, someone must volunteer to forget everything.' },
]

export default function Stories() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? episodes : episodes.filter(ep => ep.type === activeFilter)

  return (
    <div className="pt-28 pb-16 px-6">
      <SectionHeading 
        title="The Archive" 
        subtitle="Every story built on seven layers of dread. No shortcuts. No cheap scares."
      />

      {/* 7-Layer Architecture Explainer */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="glass-card p-8">
          <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
            The Seven-Layer Architecture
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {['The Mundane Anchor', 'The Subtle Discord', 'The Escalating Uncanny', 'The Personal Violation',
              'The Point of No Return', 'The Revelation', 'The Lingering Aftermath'].map((layer, i) => (
              <div key={layer} className="flex items-start gap-2">
                <span className="text-[#C8A97E] font-bold text-xs mt-0.5">{i + 1}</span>
                <span className="text-[#E8D5B7]/60">{layer}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="flex items-center gap-2 mb-4 text-[#C8A97E]/60">
          <Filter size={16} />
          <span className="text-sm tracking-wide">Filter by story type</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {storyTypes.map(type => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`px-4 py-2 rounded-full text-xs tracking-wide transition-all ${
                activeFilter === type
                  ? 'bg-[#C8A97E] text-[#0A0A0F] font-semibold'
                  : 'border border-[#C8A97E]/20 text-[#E8D5B7]/50 hover:border-[#C8A97E]/40 hover:text-[#E8D5B7]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Episode */}
      {filtered.find(ep => ep.featured) && (
        <div className="max-w-6xl mx-auto mb-12">
          {filtered.filter(ep => ep.featured).map(ep => (
            <div key={ep.id} className="glass-card p-10 glow-plum">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs tracking-[0.15em] uppercase text-[#4A1942] font-semibold">Featured Story</span>
                <span className="text-xs text-[#E8D5B7]/30">|</span>
                <span className="text-xs text-[#C8A97E]/60">{ep.type}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                {ep.title}
              </h3>
              <p className="text-[#E8D5B7]/50 max-w-2xl mb-6 leading-relaxed">{ep.desc}</p>
              <div className="flex items-center gap-6">
                <button className="btn-primary flex items-center gap-2 text-sm">
                  <Play size={16} /> Listen Now
                </button>
                <div className="flex items-center gap-2 text-[#E8D5B7]/40 text-sm">
                  <Clock size={14} /> {ep.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Episode Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.filter(ep => !ep.featured).map(ep => (
          <div key={ep.id} className="glass-card p-6 group hover:border-[#C8A97E]/20 transition-all duration-500">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[#C8A97E]/60">{ep.type}</span>
              <span className="text-xs text-[#E8D5B7]/30">{ep.date}</span>
            </div>
            <h4 className="text-lg font-semibold mb-3 group-hover:text-[#C8A97E] transition-colors" 
                style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
              {ep.title}
            </h4>
            <p className="text-sm text-[#E8D5B7]/40 mb-4 leading-relaxed line-clamp-3">{ep.desc}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#E8D5B7]/30 text-xs">
                <Clock size={12} /> {ep.duration}
              </div>
              <button className="text-[#C8A97E]/60 hover:text-[#C8A97E] transition-colors">
                <Play size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Segments */}
      <div className="max-w-6xl mx-auto mt-24">
        <SectionHeading title="Recurring Segments" subtitle="Between the main stories, the universe expands" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {segments.map(seg => (
            <div key={seg.name} className="glass-card p-6 text-center">
              <div className="text-3xl mb-4">{seg.icon}</div>
              <h4 className="font-semibold mb-2" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
                {seg.name}
              </h4>
              <p className="text-sm text-[#E8D5B7]/50">{seg.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
