import { Moon, BookOpen, Ghost, Users, Eye, Brain, Skull, Flame } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const storyTypes = [
  { icon: <Ghost className="w-8 h-8" />, name: 'The Slow Unraveling', desc: 'Psychological erosion. Reality warping. The horror of losing your own mind, one detail at a time.', count: 12 },
  { icon: <BookOpen className="w-8 h-8" />, name: 'The Ancient Echo', desc: 'Historical hauntings. Things that happened centuries ago, still reverberating through the present.', count: 8 },
  { icon: <Moon className="w-8 h-8" />, name: 'The Folkloric Curse', desc: 'Rural horror. Ancient traditions. The things your grandmother warned you about.', count: 10 },
  { icon: <Users className="w-8 h-8" />, name: "The Doppelgänger's Game", desc: 'Identity horror. The terror of meeting yourself — or something wearing your face.', count: 6 },
  { icon: <Eye className="w-8 h-8" />, name: 'The Witnessed Anomaly', desc: 'Documented strangeness. Events with evidence that defies explanation.', count: 9 },
  { icon: <Brain className="w-8 h-8" />, name: 'The Existential Spiral', desc: 'Cosmic horror. The realization that the universe is larger and stranger than you imagined.', count: 7 },
  { icon: <Skull className="w-8 h-8" />, name: 'The Uncanny Valley', desc: 'Things that are almost right. Almost human. Almost normal. But not quite.', count: 11 },
  { icon: <Flame className="w-8 h-8" />, name: 'The Inherited Darkness', desc: 'Generational curses. Family secrets. Horror that runs in the blood.', count: 5 },
]

const featuredStories = [
  { title: 'The Bellhurst Recordings', type: 'The Witnessed Anomaly', duration: '67 min', desc: 'A set of audio recordings from 1973 that were never supposed to be found.' },
  { title: 'Three Knocks at Midnight', type: 'The Folkloric Curse', duration: '54 min', desc: 'In a small Appalachian town, everyone knows the rule: never answer the door after midnight.' },
  { title: 'The Mirror That Remembered', type: 'The Slow Unraveling', duration: '72 min', desc: 'She bought the antique mirror at an estate sale. It showed her things she hadn\'t done yet.' },
  { title: 'The Lighthouse Keeper\'s Journal', type: 'The Ancient Echo', duration: '81 min', desc: 'Discovered in 2019, the journal describes events that match no known historical record.' },
  { title: 'Identical', type: "The Doppelgänger's Game", duration: '59 min', desc: 'When Marcus saw himself walking down the opposite sidewalk, he made the mistake of following.' },
  { title: 'The Last Frequency', type: 'The Existential Spiral', duration: '88 min', desc: 'A radio astronomer picks up a signal. It\'s coming from inside the solar system. From everywhere at once.' },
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
            <div key={type.name} className="glass-card p-6 group hover:border-primary/30 transition-all duration-300 cursor-pointer">
              <div className="text-primary mb-4 group-hover:text-foreground transition-colors">
                {type.icon}
              </div>
              <h3 className="font-serif text-foreground text-lg mb-2">{type.name}</h3>
              <p className="text-xs text-muted-foreground mb-4">{type.desc}</p>
              <span className="text-xs text-primary/60">{type.count} episodes</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-20 px-4 bg-card/30">
        <SectionHeading title="Featured Stories" subtitle="Start here. These episodes define the ESP experience." />
        <div className="max-w-5xl mx-auto space-y-4">
          {featuredStories.map((story) => (
            <div key={story.title} className="glass-card p-6 flex flex-col md:flex-row md:items-center gap-4 hover:border-primary/30 transition-all duration-300 cursor-pointer group">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-serif text-foreground text-lg group-hover:text-primary transition-colors">{story.title}</h3>
                  <span className="text-xs text-primary/60 border border-primary/20 rounded-full px-2 py-0.5">{story.type}</span>
                </div>
                <p className="text-sm text-muted-foreground">{story.desc}</p>
              </div>
              <span className="text-sm text-primary/60 whitespace-nowrap">{story.duration}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Seven Layer */}
      <section className="py-20 px-4">
        <SectionHeading title="The Seven-Layer Architecture" subtitle="Every ESP story is built on this foundation" />
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { num: 1, name: 'The Mundane Anchor', desc: 'Ground the listener in recognizable, comfortable reality.' },
            { num: 2, name: 'The First Crack', desc: 'Something small that doesn\'t quite fit. Easy to dismiss.' },
            { num: 3, name: 'The Escalating Unease', desc: 'More anomalies. The cracks widen. Dismissal becomes harder.' },
            { num: 4, name: 'The Point of No Return', desc: 'The moment where the protagonist (and listener) can\'t go back.' },
            { num: 5, name: 'The Revelation', desc: 'The true nature of the horror becomes clear.' },
            { num: 6, name: 'The Climax', desc: 'Maximum tension. The confrontation with the unknown.' },
            { num: 7, name: 'The Lingering Aftermath', desc: 'The story ends, but the feeling doesn\'t. This is where ESP lives.' },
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