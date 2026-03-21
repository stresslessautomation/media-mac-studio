import { Headphones, Moon, Music, BookOpen, Palette, Flame } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const audioProducts = [
  {
    name: 'Midnight Sessions',
    subtitle: 'Sleep Descent Pack',
    price: '$12.99',
    icon: <Moon size={28} />,
    desc: 'Curated 2-hour sleep descent experiences featuring ESP\'s ambient sound design, Seraphina\'s voice, and original atmospheric compositions.',
    badge: 'Best Seller',
  },
  {
    name: 'The Veil Collection',
    subtitle: 'Seasonal Horror Album',
    price: '$14.99',
    icon: <Music size={28} />,
    desc: 'Quarterly ambient horror audio albums tied to seasonal themes. Dark ambient soundscapes with narrative fragments — the soundtrack to the ESP universe.',
    badge: 'Limited Edition',
  },
  {
    name: "Seraphina's Whispers",
    subtitle: 'Narrative ASMR Collection',
    price: '$12.99',
    icon: <Headphones size={28} />,
    desc: 'Curated collections of After the Screams episodes packaged as premium audio experiences. Different entity archetypes per collection.',
    badge: null,
  },
  {
    name: "The Scholar's Study",
    subtitle: 'Focus Audio Pack',
    price: '$9.99',
    icon: <BookOpen size={28} />,
    desc: 'Elias-narrated ambient focus packs with atmospheric study sounds. Dark academic ambiance for concentration — study with Elias.',
    badge: 'New',
  },
]

const otherProducts = [
  {
    name: 'ESP Universe Art Prints',
    type: 'Digital Art',
    price: 'From $4.99',
    icon: <Palette size={24} />,
    desc: 'Episode-inspired atmospheric digital art prints. Dark, cinematic, collectible.',
  },
  {
    name: 'The Archive',
    type: 'Illustrated Collection',
    price: '$19.99',
    icon: <BookOpen size={24} />,
    desc: 'Annual illustrated digital book — the year\'s best stories with original artwork and production notes.',
  },
  {
    name: 'ESP Signature Candles',
    type: 'Physical',
    price: 'From $24.99',
    icon: <Flame size={24} />,
    desc: 'Story-themed scented candles: The Library, The Fog, The Veil, The Aftermath. Limited edition.',
  },
]

export default function Shop() {
  return (
    <div className="pt-28 pb-16 px-6">
      <SectionHeading 
        title="The Vault" 
        subtitle="Immersive audio experiences you can't get anywhere else. Own a piece of the ESP universe."
      />

      {/* Annual Bundle Banner */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="glass-card p-8 text-center glow-gold">
          <p className="text-xs tracking-[0.2em] uppercase text-[#C8A97E] mb-2">Best Value</p>
          <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
            Annual Audio Mega-Bundle
          </h3>
          <p className="text-[#E8D5B7]/50 text-sm mb-4">
            All audio packs from the year at ~30% off. Every sleep descent, every whisper, every atmosphere.
          </p>
          <div className="flex items-baseline justify-center gap-2 mb-6">
            <span className="text-3xl font-bold text-[#C8A97E]">$59.99</span>
            <span className="text-sm text-[#E8D5B7]/30 line-through">$85+</span>
            <span className="text-xs text-[#C8A97E]/80">one-time</span>
          </div>
          <button className="btn-primary text-sm">Get the Bundle</button>
        </div>
      </div>

      {/* Audio Products */}
      <div className="max-w-6xl mx-auto mb-20">
        <h3 className="text-lg font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-8 text-center">
          Immersive Audio Packs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audioProducts.map(product => (
            <div key={product.name} className="glass-card p-8 group hover:border-[#C8A97E]/20 transition-all duration-500 relative">
              {product.badge && (
                <span className="absolute top-4 right-4 text-xs px-3 py-1 rounded-full font-semibold"
                      style={{ background: 'rgba(200, 169, 126, 0.15)', color: '#C8A97E' }}>
                  {product.badge}
                </span>
              )}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                     style={{ background: 'rgba(74, 25, 66, 0.3)', border: '1px solid rgba(74, 25, 66, 0.4)' }}>
                  <span className="text-[#C8A97E]">{product.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold mb-1" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                    {product.name}
                  </h4>
                  <p className="text-xs text-[#C8A97E]/60 mb-3">{product.subtitle}</p>
                  <p className="text-sm text-[#E8D5B7]/50 leading-relaxed mb-4">{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-[#C8A97E]">{product.price}</span>
                    <button className="btn-secondary text-xs py-2 px-5">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other Products */}
      <div className="max-w-6xl mx-auto">
        <h3 className="text-lg font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-8 text-center">
          More from the Universe
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherProducts.map(product => (
            <div key={product.name} className="glass-card p-6 text-center group hover:border-[#C8A97E]/20 transition-all">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4"
                   style={{ background: 'rgba(200, 169, 126, 0.1)' }}>
                <span className="text-[#C8A97E]">{product.icon}</span>
              </div>
              <p className="text-xs text-[#C8A97E]/50 mb-1">{product.type}</p>
              <h4 className="font-semibold mb-2" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                {product.name}
              </h4>
              <p className="text-sm text-[#E8D5B7]/40 mb-4 leading-relaxed">{product.desc}</p>
              <p className="text-sm font-semibold text-[#C8A97E] mb-3">{product.price}</p>
              <button className="btn-secondary text-xs py-2 px-5 w-full">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
