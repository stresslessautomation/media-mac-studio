import { Moon, BookOpen, Ghost, Users, Eye, Brain, Skull, Flame, Mail, Clock, Mic, Package, MessageCircle, BookMarked } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

const storyTypes = [
  { icon: <Ghost className="w-8 h-8" />, name: 'The Slow Unraveling', desc: 'Psychological erosion. Reality warping. The horror of losing your own mind, one detail at a time.' },
  { icon: <BookOpen className="w-8 h-8" />, name: 'The Ancient Echo', desc: 'Historical hauntings. Things that happened centuries ago, still reverberating through the present.' },
  { icon: <Moon className="w-8 h-8" />, name: 'The Folkloric Curse', desc: 'Rural horror. Ancient traditions. The things your grandmother warned you about.' },
  { icon: <Users className="w-8 h-8" />, name: "The Doppelgänger's Game", desc: 'Identity horror. The terror of meeting yourself — or something wearing your face.' },
  { icon: <Eye className="w-8 h-8" />, name: 'The Witnessed Anomaly', desc: 'Documented strangeness. Events with evidence that defies explanation.' },
  { icon: <Brain className="w-8 h-8" />, name: 'The Existential Spiral', desc: 'Cosmic horror. The realization that the universe is larger and stranger than you imagined.' },
  { icon: <Skull className="w-8 h-8" />, name: 'The Uncanny Valley', desc: 'Things that are almost right. Almost human. Almost normal. But not quite.' },
  { icon: <Flame className="w-8 h-8" />, name: 'The Inherited Darkness', desc: 'Generational curses. Family secrets. Horror that runs in the blood.' },
]

const recurringSegments = [
  { icon: <Package className="w-6 h-6" />, name: 'The Shadow Box', desc: 'A curated mystery object tied to the episode\'s theme. What\'s inside changes the story.' },
  { icon: <MessageCircle className="w-6 h-6" />, name: 'The Paranormal Advice Column', desc: 'Listener-submitted strange experiences. Elias investigates, Seraphina interprets.' },
  { icon: <BookMarked className="w-6 h-6" />, name: 'The Uncanny Unboxing', desc: 'Artifacts, documents, and objects with disturbing provenance. History you can hold.' },
]

export default function Stories() {
  return (
    <div>
      {/* Header */}
      <section className="py-20 px-4 fog-gradient noise-bg relative">
        <div className="relative z-10">
          <SectionHeading 
            title="The Story Archive" 
            subtitle="Eight distinct horror architectures. Each story is built layer by layer — from the mundane anchor to the lingering aftermath."
          />
        </div>
      </section>

      {/* In Production Banner */}
      <section className="py-6 px-4 bg-primary/5 border-b border-primary/10">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-3">
          <Mic className="w-5 h-5 text-primary candle-flicker" />
          <p className="text-sm text-foreground">
            First episode in production — <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">subscribe to be notified</a>
          </p>
        </div>
      </section>

      {/* Featured Episode */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-8 md:p-10 border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary/10 px-4 py-1.5 rounded-bl-lg">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">In Production</span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs text-primary/60 uppercase tracking-wider">EP001</span>
              <span className="text-primary/30">•</span>
              <span className="text-xs text-primary/60">Featured Story</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4 text-glow">
              The Whispering Walls of Ashmore Estate
            </h2>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="inline-flex items-center gap-1.5 text-xs text-primary border border-primary/20 rounded-full px-3 py-1">
                <BookOpen className="w-3.5 h-3.5" /> The Ancient Echo
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="w-3.5 h-3.5" /> ~60 minutes
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-8">
              A 180-year-old Virginia estate where the wallpaper shifts into anatomical diagrams, a baby monitor 
              captures a surgeon's voice from 1868, and three families have fled after exactly the same number of 
              months. The walls don't haunt — they recruit witnesses.
            </p>
            <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-esp-gold-dim text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all text-sm">
              Subscribe for Release Notification
            </a>
          </div>
        </div>
      </section>

      {/* Story Types Grid */}
      <section className="py-20 px-4 bg-card/30">
        <SectionHeading title="Eight Types of Terror" subtitle="Every story is built on a distinct horror architecture" />
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {storyTypes.map((type) => (
            <div key={type.name} className="glass-card p-6 group hover:border-primary/30 transition-all duration-300">
              <div className="text-primary mb-4 group-hover:text-foreground transition-colors">
                {type.icon}
              </div>
              <h3 className="font-serif text-foreground text-lg mb-2">{type.name}</h3>
              <p className="text-xs text-muted-foreground">{type.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recurring Segments */}
      <section className="py-20 px-4">
        <SectionHeading title="Recurring Segments" subtitle="Signature elements that appear across episodes" />
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          {recurringSegments.map((seg) => (
            <div key={seg.name} className="glass-card p-6 text-center group hover:border-primary/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary group-hover:bg-primary/20 transition-colors">
                {seg.icon}
              </div>
              <h3 className="font-serif text-foreground text-base mb-2">{seg.name}</h3>
              <p className="text-xs text-muted-foreground">{seg.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Seven Layer Architecture */}
      <section className="py-20 px-4 bg-card/30">
        <SectionHeading title="The Seven-Layer Architecture" subtitle="Every ESP story is built on this foundation" />
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { num: 1, name: 'The Mundane Anchor', desc: 'Ground the listener in recognizable, comfortable reality.' },
            { num: 2, name: 'The First Crack', desc: "Something small that doesn't quite fit. Easy to dismiss." },
            { num: 3, name: 'The Escalating Unease', desc: 'More anomalies. The cracks widen. Dismissal becomes harder.' },
            { num: 4, name: 'The Point of No Return', desc: "The moment where the protagonist (and listener) can't go back." },
            { num: 5, name: 'The Revelation', desc: 'The true nature of the horror becomes clear.' },
            { num: 6, name: 'The Climax', desc: 'Maximum tension. The confrontation with the unknown.' },
            { num: 7, name: 'The Lingering Aftermath', desc: "The story ends, but the feeling doesn't. This is where ESP lives." },
          ].map((layer) => (
            <div key={layer.num} className="flex gap-6 items-start group">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold shrink-0 group-hover:bg-primary/20 transition-colors">
                {layer.num}
              </div>
              <div>
                <h4 className="font-serif text-foreground mb-1">{layer.name}</h4>
                <p className="text-sm text-muted-foreground">{layer.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary candle-flicker" />
          </div>
          <h2 className="text-3xl font-serif text-foreground mb-4">More Stories Are Coming...</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            The archive grows with every episode. Subscribe on YouTube to be notified 
            the moment each new story drops. Every tale will be catalogued here as it's released.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.youtube.com/@TheEerieStoriesPodcast" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-esp-gold-dim text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all">
              Subscribe on YouTube
            </a>
            <Link to="/listen" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-all">
              See All Platforms
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}