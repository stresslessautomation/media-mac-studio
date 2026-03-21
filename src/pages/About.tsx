import SectionHeading from '../components/SectionHeading'
import EmailCapture from '../components/EmailCapture'

export default function About() {
  return (
    <div>
      <section className="py-20 px-4 fog-gradient noise-bg relative">
        <div className="relative z-10">
          <SectionHeading title="About the Show" subtitle="Not a jump-scare factory. A late-night ritual." />
        </div>
      </section>

      {/* The Show */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground leading-relaxed">
          <p>
            The Eerie Stories Podcast is not a jump-scare factory. It's a dual-host experience 
            where the scholarly and the intuitive meet — creating a late-night ritual that blends 
            the intellectual rigor of NPR with the intimate, unsettling nature of campfire horror.
          </p>
          <p>
            Every story follows our seven-layer architecture: from the mundane anchor that grounds 
            you in reality, through escalating uncanny events, to the lingering aftermath that stays 
            with you long after the episode ends. We never shortcut tension. We never rely on cheap scares.
          </p>
          <p>
            The show is produced by Stressless Automation LLC, combining cutting-edge AI voice technology 
            with meticulous sound design to create an atmospheric experience unlike anything in the horror 
            podcast space.
          </p>
        </div>
      </section>

      {/* The Hosts */}
      <section className="py-20 px-4 bg-card/30">
        <SectionHeading title="The Hosts" />
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 mt-12">
          {/* Elias */}
          <div>
            <div className="glass-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-esp-navy-light flex items-center justify-center text-4xl">
                  📚
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-foreground">Elias Thorne</h3>
                  <p className="text-primary text-sm">The Scholarly Investigator</p>
                </div>
              </div>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  Calm, measured, and devastatingly articulate. Elias is the master of the pause — 
                  he commands attention through stillness, not volume.
                </p>
                <p>
                  He provides the skeleton of every story: the research, the logic, the historical context. 
                  When something doesn't add up, Elias is the one who notices.
                </p>
              </div>
            </div>
            <blockquote className="mt-4 text-sm italic text-foreground/60 font-serif border-l-2 border-primary/30 pl-4">
              "Now, before you dismiss this as folklore, consider — three independent witnesses, 
              two centuries apart, described the exact same sound."
            </blockquote>
          </div>

          {/* Seraphina */}
          <div>
            <div className="glass-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-esp-plum/30 flex items-center justify-center text-4xl">
                  🔮
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-foreground">Seraphina Vale</h3>
                  <p className="text-secondary text-sm">The Enigmatic Oracle</p>
                </div>
              </div>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  Empathic, intuitive, and magnetically present. Seraphina understands that some things 
                  are meant to be felt, not dissected.
                </p>
                <p>
                  She provides the soul — the atmosphere, the feeling, the intuition that tells you 
                  something is wrong before the evidence arrives.
                </p>
              </div>
            </div>
            <blockquote className="mt-4 text-sm italic text-foreground/60 font-serif border-l-2 border-secondary/30 pl-4">
              "Close your eyes. Breathe with me. The story is over, but the feeling doesn't have to leave yet."
            </blockquote>
          </div>
        </div>

        <div className="max-w-3xl mx-auto mt-16 text-center">
          <h3 className="text-2xl font-serif text-foreground mb-4">The Dynamic</h3>
          <p className="text-muted-foreground leading-relaxed">
            Together, Elias and Seraphina create a stereo effect of horror — an intellectual and emotional 
            dance built on mutual respect, fascination, and a shared secret language. Their chemistry is 
            the heartbeat of the show.
          </p>
        </div>
      </section>

      {/* After the Screams */}
      <section className="py-20 px-4">
        <SectionHeading title="After the Screams" subtitle="Narrative ASMR — what happens after the horror fades" />
        <div className="max-w-3xl mx-auto">
          <p className="text-muted-foreground mb-8 text-center">
            After the Screams is ESP's narrative ASMR spinoff series, led by Seraphina. Each episode 
            picks up after the main horror has passed, recontextualizing the entity as a source of 
            intimate, unsettling connection.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {['The Echoing Observer', 'The Ancient Weaver', 'The Somatic Sculptor', 
              'The Keeper of Lost Things', 'The Chaotic Muse'].map(entity => (
              <span key={entity} className="px-4 py-2 rounded-full border border-secondary/30 text-sm text-secondary/80 hover:border-secondary/60 transition-colors">
                {entity}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Production */}
      <section className="py-20 px-4 bg-card/30">
        <SectionHeading title="Production Philosophy" />
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-6 mt-8">
          {[
            { title: 'Atmospheric Sound Design', desc: 'Dark ambient, neo-classical underscore. Music exists in the room with you — never on top, always beneath.' },
            { title: 'Seven-Layer Architecture', desc: 'Every story is built on seven essential layers — from the mundane anchor to the lingering aftermath.' },
            { title: 'Silence as a Tool', desc: 'The most powerful sound in our toolkit. We trust the audience to feel the weight of what\'s not said.' },
            { title: 'Sleep Descent Engine', desc: 'Our longform episodes use a 10-engine system to guide you from discovery through horror to peaceful rest.' },
          ].map(item => (
            <div key={item.title} className="glass-card p-6">
              <h4 className="font-serif text-foreground mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Email */}
      <section className="py-24 px-4">
        <EmailCapture />
      </section>
    </div>
  )
}