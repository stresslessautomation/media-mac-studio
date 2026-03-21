import { Check, Star, Crown, Gem } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const tiers = [
  {
    name: 'The Inner Circle',
    price: '$5',
    period: '/month',
    icon: <Star size={24} />,
    color: '#C8A97E',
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
    icon: <Crown size={24} />,
    color: '#C8A97E',
    desc: 'Deeper into the universe. Content that doesn\'t exist on any public platform.',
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
    icon: <Gem size={24} />,
    color: '#C8A97E',
    desc: 'You\'re not just a listener — you\'re a keeper of the archive.',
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
    <div className="pt-28 pb-16 px-6">
      <SectionHeading 
        title="Enter the Inner Sanctum" 
        subtitle="The free archive is just the beginning. Go deeper into the ESP universe."
      />

      {/* Free Tier */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="glass-card p-8 text-center">
          <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
            The Public Archive — Always Free
          </h3>
          <p className="text-[#E8D5B7]/50 text-sm max-w-2xl mx-auto mb-4">
            All standard episodes on YouTube and podcast platforms. Short-form clips. Story compilations. 
            The full ESP experience — because free content should be genuinely excellent, never watered down.
          </p>
          <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
             className="btn-secondary text-sm inline-block">
            Start Listening Free
          </a>
        </div>
      </div>

      {/* Paid Tiers */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {tiers.map(tier => (
          <div key={tier.name} className={`glass-card p-8 relative ${tier.popular ? 'border-[#C8A97E]/40 glow-gold' : ''}`}>
            {tier.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold"
                   style={{ background: 'linear-gradient(135deg, #C8A97E, #9A7D5A)', color: '#0A0A0F' }}>
                Most Popular
              </div>
            )}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4"
                   style={{ background: 'rgba(200, 169, 126, 0.1)' }}>
                <span className="text-[#C8A97E]">{tier.icon}</span>
              </div>
              <h3 className="text-xl font-semibold mb-1" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                {tier.name}
              </h3>
              <p className="text-sm text-[#E8D5B7]/50 mb-4">{tier.desc}</p>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-3xl font-bold text-[#C8A97E]">{tier.price}</span>
                <span className="text-sm text-[#E8D5B7]/40">{tier.period}</span>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {tier.features.map(feat => (
                <div key={feat} className="flex items-start gap-3">
                  <Check size={16} className="text-[#C8A97E] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#E8D5B7]/60">{feat}</span>
                </div>
              ))}
            </div>

            <button className={`w-full text-sm py-3 rounded-lg font-semibold transition-all ${
              tier.popular ? 'btn-primary' : 'btn-secondary'
            }`}>
              {tier.cta}
            </button>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto">
        <SectionHeading title="Questions from the Dark" />
        <div className="space-y-4">
          {[
            { q: 'Can I cancel anytime?', a: 'Absolutely. No contracts, no penalties. Your membership stays active until the end of your billing period.' },
            { q: 'What happens to my exclusive content if I cancel?', a: 'You keep access to anything you\'ve downloaded. Streaming access ends when your membership does.' },
            { q: 'Do higher tiers include everything from lower tiers?', a: 'Yes. Each tier includes everything from the tiers below it, plus additional exclusive content.' },
            { q: 'When do new exclusive episodes release?', a: 'After the Screams exclusives release within 48 hours of each main episode. Extended content and seasonal specials follow their own schedule.' },
          ].map(faq => (
            <div key={faq.q} className="glass-card p-6">
              <h4 className="font-semibold text-sm mb-2" style={{ color: '#C8A97E' }}>{faq.q}</h4>
              <p className="text-sm text-[#E8D5B7]/50">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
