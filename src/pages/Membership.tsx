import { Check, Star, Crown, Gem } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const tiers = [
  {
    name: 'The Inner Circle',
    price: '$5',
    period: '/month',
    icon: <Star className="w-8 h-8" />,
    desc: 'Be first. See behind the curtain. Your voice shapes the show.',
    features: [
      'Early access to episodes (24-48 hours)',
      'Behind-the-scenes production notes',
      'Monthly community polls',
      'Name in episode credits',
      'Member-only community channel',
    ],
    cta: 'Join the Circle',
    popular: false,
  },
  {
    name: 'The Veil Watchers',
    price: '$10',
    period: '/month',
    icon: <Crown className="w-8 h-8" />,
    desc: "Deeper into the universe. Content that doesn't exist on any public platform.",
    features: [
      'Everything in The Inner Circle',
      'Exclusive After the Screams ASMR episodes',
      'Extended longform sleep episodes (+30-60 min)',
      'Bonus segments & deleted scenes',
      'Monthly curated ambient playlists',
      'Host discussion outtakes',
    ],
    cta: 'Watch the Veil',
    popular: true,
  },
  {
    name: 'The Archive Keepers',
    price: '$25',
    period: '/month',
    icon: <Gem className="w-8 h-8" />,
    desc: "You're not just a listener — you're a keeper of the archive.",
    features: [
      'Everything in Veil Watchers',
      'Premium immersive audio packs (quarterly)',
      'Exclusive seasonal specials',
      'Producer credits on episodes',
      'Annual limited-edition digital art collection',
      'Direct input on story development',
      'Quarterly creative survey access',
    ],
    cta: 'Keep the Archive',
    popular: false,
  },
]

export default function Membership() {
  return (
    <div>
      <section className="py-20 px-4 fog-gradient noise-bg relative">
        <div className="relative z-10">
          <SectionHeading title="Membership" subtitle="Support the show. Unlock the darkness." />
          <p className="text-center text-primary/60 text-sm mt-2">Membership tiers launching after first episodes publish</p>
        </div>
      </section>

      {/* Free Tier */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto glass-card p-8 text-center">
          <h3 className="text-2xl font-serif text-foreground mb-4">The Public Archive — Always Free</h3>
          <p className="text-muted-foreground mb-6">
            All standard episodes on YouTube and podcast platforms. Short-form clips. Story compilations. 
            The full ESP experience — because free content should be genuinely excellent, never watered down.
          </p>
          <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg border border-primary text-primary font-semibold text-sm hover:bg-primary/10 transition-all">
            Subscribe Free on YouTube
          </a>
        </div>
      </section>

      {/* Paid Tiers */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {tiers.map(tier => (
            <div key={tier.name} className={`glass-card p-8 relative flex flex-col ${tier.popular ? 'border-primary/40 glow-gold' : ''}`}>
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <div className="text-center mb-6">
                <div className="text-primary mb-3">{tier.icon}</div>
                <h3 className="text-xl font-serif text-foreground mb-2">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{tier.desc}</p>
                <div className="text-3xl font-bold text-foreground">
                  {tier.price}<span className="text-sm font-normal text-muted-foreground">{tier.period}</span>
                </div>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {tier.features.map(feat => (
                  <li key={feat} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button disabled className="w-full py-3 rounded-lg bg-gradient-to-r from-primary/50 to-esp-gold-dim/50 text-primary-foreground font-semibold text-sm cursor-not-allowed opacity-70">
                Coming Soon
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-card/30">
        <SectionHeading title="Questions" />
        <div className="max-w-3xl mx-auto space-y-6 mt-8">
          {[
            { q: 'Can I cancel anytime?', a: 'Absolutely. No contracts, no penalties. Your membership stays active until the end of your billing period.' },
            { q: 'What happens to my exclusive content if I cancel?', a: "You keep access to anything you've downloaded. Streaming access ends when your membership does." },
            { q: 'Do higher tiers include everything from lower tiers?', a: 'Yes. Each tier includes everything from the tiers below it, plus additional exclusive content.' },
            { q: 'When do new exclusive episodes release?', a: 'After the Screams exclusives release within 48 hours of each main episode.' },
          ].map(faq => (
            <div key={faq.q} className="glass-card p-6">
              <h4 className="font-serif text-foreground mb-2">{faq.q}</h4>
              <p className="text-sm text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
