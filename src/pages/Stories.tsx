import { Moon, BookOpen, Ghost, Users, Eye, Brain, Skull, Flame, Mail } from 'lucide-react'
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

export default function Stories() {
  return (
    <div>
      <section className="py-20 px-4 fog-gradient noise-bg relative">
        <div className="relative z-10">
          <SectionHeading 
            title="The Story Archive" 
            subtitle="Eight distinct horror architectures. Each story is built layer by layer — from the mundane anchor to the lingering aftermath."
          />
        </div>
      </section>

      {/* Story Types Grid */}
      <section className="py-20 px-4">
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

      {/* Archive Being Prepared */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary candle-flicker" />
          </div>
          <h2 className="text-3xl font-serif text-foreground mb-4">The Archive Is Being Prepared...</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Our first episode is currently in production. Subscribe on YouTube to be notified 
            the moment the darkness arrives. Every story will be catalogued here as it's released.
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

      {/* Seven Layer */}
      <section className="py-20 px-4">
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
    </div>
  )
}
