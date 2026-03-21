import { Youtube, Headphones, Podcast, Music, Smartphone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import EmailCapture from '../components/EmailCapture'

const platforms = [
  {
    name: 'YouTube',
    icon: <Youtube size={32} />,
    desc: 'Full visual atmosphere, chapters, community. The definitive ESP experience.',
    url: 'https://www.youtube.com/@TheEerieStoriesPodcast',
    primary: true,
    badge: 'Primary',
  },
  {
    name: 'Spotify',
    icon: <Music size={32} />,
    desc: 'Stream anywhere. Video podcasts supported. Perfect for late-night listening.',
    url: '#',
    primary: true,
    badge: 'Primary',
  },
  {
    name: 'Apple Podcasts',
    icon: <Podcast size={32} />,
    desc: 'Subscribe and auto-download. Optimized descriptions and timestamps.',
    url: '#',
    primary: true,
    badge: 'Primary',
  },
  {
    name: 'Amazon Music',
    icon: <Headphones size={32} />,
    desc: 'Available on Alexa devices. "Alexa, play The Eerie Stories Podcast."',
    url: '#',
    primary: false,
    badge: null,
  },
]

export default function Listen() {
  return (
    <div className="pt-28 pb-16 px-6">
      <SectionHeading 
        title="Listen Now" 
        subtitle="Choose your platform. Dim the lights. The stories are waiting."
      />

      {/* Platforms */}
      <div className="max-w-4xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {platforms.map(platform => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass-card p-8 group hover:border-[#C8A97E]/30 transition-all duration-500 block ${
                platform.primary ? 'glow-plum' : ''
              }`}
            >
              <div className="flex items-start gap-5">
                <div className="text-[#C8A97E]/60 group-hover:text-[#C8A97E] transition-colors shrink-0 mt-1">
                  {platform.icon}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                      {platform.name}
                    </h3>
                    {platform.badge && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(200, 169, 126, 0.15)', color: '#C8A97E' }}>
                        {platform.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#E8D5B7]/50 leading-relaxed">{platform.desc}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* How to Listen */}
      <div className="max-w-4xl mx-auto mb-20">
        <SectionHeading title="The Listening Ritual" subtitle="For the best experience" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: '1', title: 'Set the Scene', desc: 'Dim the lights. Light a candle if you have one. The atmosphere matters.' },
            { step: '2', title: 'Choose Your Format', desc: 'Standard episodes for active listening. Longform for sleep. After the Screams for intimate ASMR.' },
            { step: '3', title: 'Surrender', desc: 'Headphones recommended. Let the story unfold at its own pace. Trust the silence between the words.' },
          ].map(item => (
            <div key={item.step} className="glass-card p-6 text-center">
              <div className="w-10 h-10 rounded-full mx-auto mb-4 flex items-center justify-center text-lg font-bold"
                   style={{ background: 'rgba(200, 169, 126, 0.1)', color: '#C8A97E', fontFamily: 'Playfair Display' }}>
                {item.step}
              </div>
              <h4 className="font-semibold mb-2" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
                {item.title}
              </h4>
              <p className="text-sm text-[#E8D5B7]/50">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Shorts / Clips */}
      <div className="max-w-4xl mx-auto mb-20">
        <div className="glass-card p-8 text-center">
          <Smartphone size={32} className="text-[#C8A97E] mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
            Short on Time?
          </h3>
          <p className="text-[#E8D5B7]/50 text-sm max-w-lg mx-auto mb-4">
            Catch our short-form clips on YouTube Shorts and TikTok — 30 to 90 seconds of chilling moments, 
            host chemistry, and story hooks. The perfect taste before the full descent.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
               className="btn-secondary text-sm">
              YouTube Shorts
            </a>
          </div>
        </div>
      </div>

      {/* Email */}
      <EmailCapture />
    </div>
  )
}
