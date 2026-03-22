import { Headphones, Moon, Music, BookOpen, Palette, Flame } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const audioProducts = [
  {
    name: 'Midnight Sessions',
    subtitle: 'Sleep Descent Pack',
    price: '$12.99',
    icon: <Headphones className="w-8 h-8" />,
    desc: "Curated 2-hour sleep descent experiences featuring ESP's ambient sound design, Seraphina's voice, and original atmospheric compositions.",
    badge: 'Planned',
  },
  {
    name: 'The Veil Collection',
    subtitle: 'Seasonal Horror Album',
    price: '$14.99',
    icon: <Moon className="w-8 h-8" />,
    desc: 'Quarterly ambient horror audio albums tied to seasonal themes. Dark ambient soundscapes with narrative fragments.',
    badge: 'Planned',
  },
  {
    name: "Seraphina's Whispers",
    subtitle: 'Narrative ASMR Collection',
    price: '$12.99',
    icon: <Music className="w-8 h-8" />,
    desc: 'Curated collections of After the Screams episodes packaged as premium audio experiences.',
    badge: 'Planned',
  },
  {
    name: "The Scholar's Study",
    subtitle: 'Focus Audio Pack',
    price: '$9.99',
    icon: <BookOpen className="w-8 h-8" />,
    desc: 'Elias-narrated ambient focus packs with atmospheric study sounds. Dark academic ambiance for concentration.',
    badge: 'Planned',
  },
]

const otherProducts = [
  {
    name: 'ESP Universe Art Prints',
    type: 'Digital Art',
    price: 'From $4.99',
    icon: <Palette className="w-8 h-8" />,
    desc: 'Episode-inspired atmospheric digital art prints. Dark, cinematic, collectible.',
  },
  {
    name: 'The Archive',
    type: 'Illustrated Collection',
    price: '$19.99',
    icon: <BookOpen className="w-8 h-8" />,
    desc: "Annual illustrated digital book — the year's best stories with original artwork and production notes.",
  },
  {
    name: 'ESP Signature Candles',
    type: 'Physical',
    price: 'From $24.99',
    icon: <Flame className="w-8 h-8" />,
    desc: 'Story-themed scented candles: The Library, The Fog, The Veil, The Aftermath. Limited edition.',
  },
]

export default function Shop() {
  return (
    <div>
      <section className="py-20 px-4 fog-gradient noise-bg relative">
        <div className="relative z-10">
          <SectionHeading title="The ESP Shop" subtitle="Premium audio experiences, digital art, and ritual essentials" />
          <p className="text-center text-primary/60 text-sm mt-2">All products below are planned for post-launch release</p>
        </div>
      </section>

      {/* Annual Bundle */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto glass-card p-8 text-center border-primary/30 glow-gold">
          <span className="text-xs text-primary uppercase tracking-wider">Best Value</span>
          <h3 className="text-2xl font-serif text-foreground mt-2 mb-3">Annual Audio Mega-Bundle</h3>
          <p className="text-muted-foreground mb-4">
            All audio packs for the year at 40% off. Every sleep descent, every ambient album, every ASMR collection.
          </p>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-3xl font-bold text-foreground">$79.99</span>
            <span className="text-sm text-muted-foreground line-through">$134.96</span>
          </div>
          <button disabled className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary/50 to-esp-gold-dim/50 text-primary-foreground font-semibold cursor-not-allowed opacity-70">
            Coming Soon
          </button>
        </div>
      </section>

      {/* Audio Products */}
      <section className="py-16 px-4">
        <SectionHeading title="Premium Audio" subtitle="Immersive listening experiences crafted for the darkness" />
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-6">
          {audioProducts.map(product => (
            <div key={product.name} className="glass-card p-8 group hover:border-primary/30 transition-all duration-300 relative">
              <span className="absolute top-4 right-4 text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">
                {product.badge}
              </span>
              <div className="text-primary mb-4">{product.icon}</div>
              <h3 className="font-serif text-lg text-foreground">{product.name}</h3>
              <p className="text-xs text-primary mb-3">{product.subtitle}</p>
              <p className="text-sm text-muted-foreground mb-6">{product.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-foreground">{product.price}</span>
                <button disabled className="px-5 py-2 rounded-lg border border-primary/30 text-primary/50 text-sm font-medium cursor-not-allowed">
                  Coming Soon
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Other Products */}
      <section className="py-16 px-4 bg-card/30">
        <SectionHeading title="Digital & Physical" subtitle="Extend the ESP universe beyond audio" />
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-6">
          {otherProducts.map(product => (
            <div key={product.name} className="glass-card p-6 text-center group hover:border-primary/30 transition-all duration-300">
              <div className="text-primary mb-4 flex justify-center">{product.icon}</div>
              <h3 className="font-serif text-foreground mb-1">{product.name}</h3>
              <p className="text-xs text-primary mb-3">{product.type}</p>
              <p className="text-sm text-muted-foreground mb-4">{product.desc}</p>
              <span className="text-lg font-bold text-foreground block mb-2">{product.price}</span>
              <span className="text-xs text-muted-foreground">Coming Soon</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
