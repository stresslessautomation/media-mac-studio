import { Link } from 'react-router-dom'
import { Play, Headphones, Moon, BookOpen, Users, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import EmailCapture from '../components/EmailCapture'

const storyTypes = [
  { icon: <Moon size={24} />, name: 'The Slow Unraveling', desc: 'Psychological erosion and reality warping' },
  { icon: <BookOpen size={24} />, name: 'The Ancient Echo', desc: 'Historical hauntings and the weight of the past' },
  { icon: <Sparkles size={24} />, name: 'The Folkloric Curse', desc: 'Rural horror and ancient traditions' },
  { icon: <Users size={24} />, name: "The Doppelgänger's Game", desc: 'Identity horror and the fear of replacement' },
]

const formats = [
  { title: 'Standard Episodes', time: '45-90 min', desc: 'Dual-host horror storytelling with full atmospheric production', color: '#C8A97E' },
  { title: 'Longform Sleep Episodes', time: '2.5-3.5 hrs', desc: 'Three-hour bedtime descents into darkness — your nightly ritual', color: '#4A1942' },
  { title: 'After the Screams', time: '20-45 min', desc: 'Intimate ASMR spinoffs led by Seraphina — what happens after the horror fades', color: '#2C3E50' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20"
               style={{ background: 'radial-gradient(circle, #4A1942 0%, transparent 70%)' }} />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-10 candle-flicker"
               style={{ background: 'radial-gradient(circle, #C8A97E 0%, transparent 70%)' }} />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-sm tracking-[0.3em] uppercase text-[#9A7D5A] mb-6 animate-fade-in animate-delay-1">
            A Dual-Host Horror Podcast
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in animate-delay-2"
              style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
            The Eerie Stories<br />
            <span className="text-glow" style={{ color: '#C8A97E' }}>Podcast</span>
          </h1>
          <p className="text-lg md:text-xl text-[#E8D5B7]/60 max-w-2xl mx-auto mb-10 animate-fade-in animate-delay-3">
            Where the scholarly and the intuitive meet. Elias provides the skeleton, 
            Seraphina provides the soul — together they create a late-night ritual, not just content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animate-delay-4">
            <Link to="/listen" className="btn-primary flex items-center gap-2 justify-center">
              <Play size={18} /> Start Listening
            </Link>
            <Link to="/stories" className="btn-secondary flex items-center gap-2 justify-center">
              <BookOpen size={18} /> Browse Stories
            </Link>
          </div>
        </div>
      </section>

      {/* Hosts Preview */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Elias */}
          <div className="glass-card p-8 glow-plum">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl"
                   style={{ background: 'linear-gradient(135deg, #2C3E50, #1A1A2E)', border: '2px solid #2C3E50' }}>
                📚
              </div>
              <div>
                <h3 className="text-xl font-semibold" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                  Elias Thorne
                </h3>
                <p className="text-xs tracking-[0.15em] uppercase text-[#2C3E50]">The Scholarly Investigator</p>
              </div>
            </div>
            <p className="text-[#E8D5B7]/60 text-sm leading-relaxed italic">
              "The historical record stops in 1847. But the scratching in the walls... that never stopped."
            </p>
            <p className="text-[#E8D5B7]/40 text-xs mt-4">
              Calm, measured, articulate. Master of the pause. Provides the skeleton — research, logic, history.
            </p>
          </div>

          {/* Seraphina */}
          <div className="glass-card p-8 glow-gold">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl"
                   style={{ background: 'linear-gradient(135deg, #4A1942, #1A1A2E)', border: '2px solid #4A1942' }}>
                🔮
              </div>
              <div>
                <h3 className="text-xl font-semibold" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                  Seraphina Vale
                </h3>
                <p className="text-xs tracking-[0.15em] uppercase text-[#4A1942]">The Enigmatic Oracle</p>
              </div>
            </div>
            <p className="text-[#E8D5B7]/60 text-sm leading-relaxed italic">
              "I don't think it wanted to hurt her. I think it wanted to be understood. And that's so much worse."
            </p>
            <p className="text-[#E8D5B7]/40 text-xs mt-4">
              Empathic, intuitive, magnetic. Understands that some things are meant to be felt, not dissected. Provides the soul.
            </p>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="py-24 px-6">
        <SectionHeading 
          title="Three Ways to Enter the Dark" 
          subtitle="Choose your descent"
        />
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {formats.map((format) => (
            <div key={format.title} className="glass-card p-8 text-center group hover:border-[#C8A97E]/30 transition-all duration-500">
              <div className="text-sm font-semibold tracking-[0.15em] uppercase mb-2" style={{ color: format.color }}>
                {format.time}
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                {format.title}
              </h3>
              <p className="text-[#E8D5B7]/50 text-sm leading-relaxed">
                {format.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Story Types */}
      <section className="py-24 px-6">
        <SectionHeading 
          title="Eight Types of Darkness"
          subtitle="Every story follows our seven-layer architecture — no shortcuts, no cheap scares"
        />
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
          {storyTypes.map((type) => (
            <div key={type.name} className="flex items-start gap-4 p-6 glass-card group hover:border-[#C8A97E]/20 transition-all">
              <div className="text-[#C8A97E]/60 group-hover:text-[#C8A97E] transition-colors mt-1">
                {type.icon}
              </div>
              <div>
                <h4 className="font-semibold text-[#E8D5B7] mb-1" style={{ fontFamily: 'Playfair Display' }}>
                  {type.name}
                </h4>
                <p className="text-sm text-[#E8D5B7]/50">{type.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/stories" className="text-[#C8A97E] text-sm hover:underline">
            Explore all eight story types →
          </Link>
        </div>
      </section>

      {/* Testimonial / Quote */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-2xl md:text-3xl italic leading-relaxed" 
                      style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
            "The lights are low, the hour is late... and it's time for The Eerie Stories Podcast."
          </blockquote>
          <p className="mt-6 text-sm text-[#C8A97E]">— Seraphina & Elias, every episode</p>
        </div>
      </section>

      {/* Listen CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto glass-card p-12 text-center glow-gold">
          <Headphones size={40} className="text-[#C8A97E] mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
            Begin Your Late-Night Ritual
          </h2>
          <p className="text-[#E8D5B7]/60 mb-8 max-w-xl mx-auto">
            Available on YouTube, Spotify, Apple Podcasts, and everywhere you listen. 
            Start with any episode — the darkness will find you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer" 
               className="btn-primary flex items-center gap-2 justify-center">
              <Play size={18} /> Watch on YouTube
            </a>
            <Link to="/listen" className="btn-secondary flex items-center gap-2 justify-center">
              All Platforms
            </Link>
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="py-24 px-6">
        <EmailCapture />
      </section>
    </div>
  )
}
