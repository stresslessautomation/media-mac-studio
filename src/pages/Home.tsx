import { Link } from 'react-router-dom'
import { Play, Headphones, Moon, BookOpen, Users, Ghost } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import EmailCapture from '../components/EmailCapture'

const storyTypes = [
  { icon: <Ghost className="w-6 h-6" />, name: 'The Slow Unraveling', desc: 'Psychological erosion and reality warping' },
  { icon: <BookOpen className="w-6 h-6" />, name: 'The Ancient Echo', desc: 'Historical hauntings and the weight of the past' },
  { icon: <Moon className="w-6 h-6" />, name: 'The Folkloric Curse', desc: 'Rural horror and ancient traditions' },
  { icon: <Users className="w-6 h-6" />, name: "The Doppelgänger's Game", desc: 'Identity horror and the fear of replacement' },
]

const formats = [
  { title: 'Standard Episodes', time: '45-90 min', desc: 'Dual-host horror storytelling with full atmospheric production' },
  { title: 'Longform Sleep Episodes', time: '2.5-3.5 hrs', desc: 'Three-hour bedtime descents into darkness — your nightly ritual' },
  { title: 'After the Screams', time: '20-45 min', desc: 'Intimate ASMR spinoffs led by Seraphina — what happens after the horror fades' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center fog-gradient noise-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary/60 border border-primary/20 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            Pre-Launch — First Episode Coming Soon
          </span>
          <p className="text-primary/80 text-sm uppercase tracking-[0.3em] mb-4 animate-fade-in">
            A Dual-Host Horror Podcast
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-foreground mb-6 text-glow animate-fade-in animate-delay-1">
            The Eerie Stories
            <span className="block text-primary mt-2">Podcast</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in animate-delay-2">
            Where the scholarly and the intuitive meet. Elias provides the skeleton, 
            Seraphina provides the soul — together they create a late-night ritual, not just content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animate-delay-3">
            <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-esp-gold-dim text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-0.5">
              <Play size={20} /> Subscribe on YouTube
            </a>
            <Link to="/about" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-all hover:-translate-y-0.5">
              <BookOpen size={20} /> Meet the Hosts
            </Link>
          </div>
        </div>
      </section>

      {/* Hosts Preview */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Elias */}
          <div className="glass-card p-8 hover:glow-gold transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-esp-navy-light flex items-center justify-center text-3xl">
                📚
              </div>
              <div>
                <h3 className="text-xl font-serif text-foreground">Elias Thorne</h3>
                <p className="text-sm text-primary">The Scholarly Investigator</p>
              </div>
            </div>
            <blockquote className="text-foreground/80 italic font-serif border-l-2 border-primary/30 pl-4 mb-4">
              "The historical record stops in 1847. But the scratching in the walls... that never stopped."
            </blockquote>
            <p className="text-sm text-muted-foreground">
              Calm, measured, articulate. Master of the pause. Provides the skeleton — research, logic, history.
            </p>
          </div>

          {/* Seraphina */}
          <div className="glass-card p-8 hover:glow-plum transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-esp-plum/30 flex items-center justify-center text-3xl">
                🔮
              </div>
              <div>
                <h3 className="text-xl font-serif text-foreground">Seraphina Vale</h3>
                <p className="text-sm text-secondary">The Enigmatic Oracle</p>
              </div>
            </div>
            <blockquote className="text-foreground/80 italic font-serif border-l-2 border-secondary/30 pl-4 mb-4">
              "I don't think it wanted to hurt her. I think it wanted to be understood. And that's so much worse."
            </blockquote>
            <p className="text-sm text-muted-foreground">
              Empathic, intuitive, magnetic. Understands that some things are meant to be felt, not dissected. Provides the soul.
            </p>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="py-24 px-4 bg-card/30">
        <SectionHeading title="Choose Your Format" subtitle="Multiple ways to experience the darkness" />
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {formats.map((format) => (
            <div key={format.title} className="glass-card p-8 text-center hover:-translate-y-1 transition-transform duration-300">
              <span className="inline-block text-xs text-primary border border-primary/30 rounded-full px-3 py-1 mb-4">
                {format.time}
              </span>
              <h3 className="text-lg font-serif text-foreground mb-3">{format.title}</h3>
              <p className="text-sm text-muted-foreground">{format.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story Types */}
      <section className="py-24 px-4">
        <SectionHeading title="Eight Types of Terror" subtitle="Every story is built on a distinct horror architecture" />
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {storyTypes.map((type) => (
            <div key={type.name} className="glass-card p-6 text-center group hover:border-primary/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary group-hover:bg-primary/20 transition-colors">
                {type.icon}
              </div>
              <h3 className="text-sm font-serif text-foreground mb-2">{type.name}</h3>
              <p className="text-xs text-muted-foreground">{type.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/stories" className="text-primary hover:text-foreground transition-colors text-sm font-medium">
            Explore all eight story types →
          </Link>
        </div>
      </section>

      {/* First Episode Banner */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-8 md:p-10 border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary/10 px-4 py-1.5 rounded-bl-lg">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">In Production</span>
            </div>
            <span className="text-xs text-primary/60 uppercase tracking-wider">EP001 — Our First Story</span>
            <h2 className="text-2xl md:text-3xl font-serif text-foreground mt-3 mb-4 text-glow">
              The Whispering Walls of Ashmore Estate
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              A 180-year-old house where the walls remember what happened inside them. Wallpaper shifts into 
              anatomical diagrams, a baby monitor captures a surgeon's voice from 1868, and three families have 
              fled after exactly the same number of months.
            </p>
            <Link to="/stories" className="text-primary hover:text-foreground transition-colors text-sm font-medium">
              Read more about this story →
            </Link>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-2xl md:text-3xl font-serif text-foreground italic text-glow leading-relaxed">
            "The lights are low, the hour is late... and it's time for The Eerie Stories Podcast."
          </blockquote>
          <p className="text-primary/60 mt-6 text-sm">— Seraphina & Elias, every episode</p>
        </div>
      </section>

      {/* Listen CTA */}
      <section className="py-24 px-4 bg-card/30">
        <div className="max-w-2xl mx-auto text-center">
          <Headphones className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-serif text-foreground mb-4">Be There From the Beginning</h2>
          <p className="text-muted-foreground mb-8">
            Subscribe on YouTube now and be the first to know when our debut episode drops.
            The darkness is coming — make sure it finds you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-esp-gold-dim text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all">
              Subscribe on YouTube
            </a>
            <Link to="/listen" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-all">
              All Platforms
            </Link>
          </div>
        </div>
      </section>

      {/* Email */}
      <section className="py-24 px-4">
        <EmailCapture />
      </section>
    </div>
  )
}
