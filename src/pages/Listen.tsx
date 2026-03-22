import { Youtube, Headphones, Podcast, Music, Smartphone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import EmailCapture from '../components/EmailCapture'

const platforms = [
  {
    name: 'YouTube',
    icon: <Youtube className="w-8 h-8" />,
    desc: 'Full visual atmosphere, chapters, community. The definitive ESP experience.',
    url: 'https://www.youtube.com/@TheEerieStoriesPodcast',
    badge: 'Live',
    live: true,
  },
  {
    name: 'Spotify',
    icon: <Headphones className="w-8 h-8" />,
    desc: 'Stream anywhere. Video podcasts supported. Perfect for late-night listening.',
    url: null,
    badge: 'Coming Soon',
    live: false,
  },
  {
    name: 'Apple Podcasts',
    icon: <Podcast className="w-8 h-8" />,
    desc: 'Subscribe and auto-download. Optimized descriptions and timestamps.',
    url: null,
    badge: 'Coming Soon',
    live: false,
  },
  {
    name: 'Amazon Music',
    icon: <Music className="w-8 h-8" />,
    desc: 'Available on Alexa devices. "Alexa, play The Eerie Stories Podcast."',
    url: null,
    badge: 'Coming Soon',
    live: false,
  },
]

export default function Listen() {
  return (
    <div>
      <section className="py-20 px-4 fog-gradient noise-bg relative">
        <div className="relative z-10">
          <SectionHeading title="Listen Now" subtitle="Find us wherever you consume your darkness" />
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-6">
          {platforms.map(platform => {
            const Tag = platform.live ? 'a' : 'div'
            const linkProps = platform.live ? { href: platform.url!, target: '_blank', rel: 'noopener noreferrer' } : {}
            return (
              <Tag key={platform.name} {...linkProps}
                className={`glass-card p-8 flex items-start gap-4 transition-all duration-300 group ${
                  platform.live ? 'hover:border-primary/30 cursor-pointer' : 'opacity-70'
                }`}>
                <div className="text-primary group-hover:text-foreground transition-colors shrink-0">
                  {platform.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-serif text-foreground text-lg">{platform.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      platform.live 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {platform.badge}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{platform.desc}</p>
                </div>
              </Tag>
            )
          })}
        </div>
      </section>

      {/* How to Listen */}
      <section className="py-20 px-4 bg-card/30">
        <SectionHeading title="How to Listen" subtitle="For the optimal experience" />
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { step: '1', title: 'Set the Scene', desc: 'Dim the lights. Light a candle if you have one. The atmosphere matters.' },
            { step: '2', title: 'Choose Your Format', desc: 'Standard episodes for active listening. Longform for sleep. After the Screams for intimate ASMR.' },
            { step: '3', title: 'Surrender', desc: 'Headphones recommended. Let the story unfold at its own pace. Trust the silence between the words.' },
          ].map(item => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-xl mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="font-serif text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shorts */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Smartphone className="w-10 h-10 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-serif text-foreground mb-4">Short on Time?</h3>
          <p className="text-muted-foreground mb-6">
            Catch our short-form clips on YouTube Shorts and TikTok — 30 to 90 seconds of chilling moments, 
            host chemistry, and story hooks.
          </p>
          <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg border border-primary text-primary text-sm font-semibold hover:bg-primary/10 transition-all">
            YouTube Shorts
          </a>
        </div>
      </section>

      {/* Email */}
      <section className="py-24 px-4">
        <EmailCapture />
      </section>
    </div>
  )
}
