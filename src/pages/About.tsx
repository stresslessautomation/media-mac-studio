import SectionHeading from '../components/SectionHeading'
import EmailCapture from '../components/EmailCapture'

export default function About() {
  return (
    <div className="pt-28 pb-16 px-6">
      <SectionHeading 
        title="About the Show" 
        subtitle="A stereo effect of horror — the intellectual and the emotional in perfect dark harmony"
      />

      {/* The Show */}
      <section className="max-w-4xl mx-auto mb-20">
        <div className="glass-card p-10">
          <p className="text-lg text-[#E8D5B7]/70 leading-relaxed mb-6">
            The Eerie Stories Podcast is not a jump-scare factory. It's a dual-host experience 
            where the scholarly and the intuitive meet — creating a late-night ritual that blends 
            the intellectual rigor of NPR with the intimate, unsettling nature of campfire horror.
          </p>
          <p className="text-[#E8D5B7]/50 leading-relaxed mb-6">
            Every story follows our seven-layer architecture: from the mundane anchor that grounds 
            you in reality, through escalating uncanny events, to the lingering aftermath that stays 
            with you long after the episode ends. We never shortcut tension. We never rely on cheap scares.
          </p>
          <p className="text-[#E8D5B7]/50 leading-relaxed">
            The show is produced by Stressless Automation LLC, combining cutting-edge AI voice technology 
            with meticulous sound design to create an atmospheric experience unlike anything in the horror 
            podcast space.
          </p>
        </div>
      </section>

      {/* The Hosts */}
      <section className="max-w-6xl mx-auto mb-20">
        <SectionHeading title="Your Hosts" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          {/* Elias */}
          <div>
            <div className="glass-card p-8 mb-6 glow-plum">
              <div className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl"
                   style={{ background: 'linear-gradient(135deg, #2C3E50 0%, #1A1A2E 100%)', border: '3px solid #2C3E50' }}>
                📚
              </div>
              <h3 className="text-2xl font-bold text-center mb-2" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                Elias Thorne
              </h3>
              <p className="text-center text-sm tracking-[0.15em] uppercase text-[#2C3E50] mb-6">
                The Scholarly Investigator
              </p>
              <div className="space-y-4 text-sm text-[#E8D5B7]/60 leading-relaxed">
                <p>
                  Calm, measured, and devastatingly articulate. Elias is the master of the pause — 
                  he commands attention through stillness, not volume. His deep, resonant voice carries 
                  the weight of every historical record, every footnote, every buried truth.
                </p>
                <p>
                  He provides the skeleton of every story: the research, the logic, the historical context. 
                  When something doesn't add up, Elias is the one who notices. When the evidence points 
                  somewhere terrifying, he's the one who follows it.
                </p>
              </div>
            </div>
            <blockquote className="text-center italic text-[#E8D5B7]/40 text-sm px-6">
              "Now, before you dismiss this as folklore, consider — three independent witnesses, 
              two centuries apart, described the exact same sound."
            </blockquote>
          </div>

          {/* Seraphina */}
          <div>
            <div className="glass-card p-8 mb-6 glow-gold">
              <div className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl"
                   style={{ background: 'linear-gradient(135deg, #4A1942 0%, #1A1A2E 100%)', border: '3px solid #4A1942' }}>
                🔮
              </div>
              <h3 className="text-2xl font-bold text-center mb-2" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
                Seraphina Vale
              </h3>
              <p className="text-center text-sm tracking-[0.15em] uppercase text-[#4A1942] mb-6">
                The Enigmatic Oracle
              </p>
              <div className="space-y-4 text-sm text-[#E8D5B7]/60 leading-relaxed">
                <p>
                  Empathic, intuitive, and magnetically present. Seraphina understands that some things 
                  are meant to be felt, not dissected. Her warm, clear voice with its natural low husk 
                  paints the emotional landscape of every story.
                </p>
                <p>
                  She provides the soul — the atmosphere, the feeling, the intuition that tells you 
                  something is wrong before the evidence arrives. In the After the Screams ASMR spinoff, 
                  Seraphina leads listeners through intimate, unsettling descents into comfort.
                </p>
              </div>
            </div>
            <blockquote className="text-center italic text-[#E8D5B7]/40 text-sm px-6">
              "Close your eyes. Breathe with me. The story is over, but the feeling doesn't have to leave yet."
            </blockquote>
          </div>
        </div>

        <div className="glass-card p-8 mt-12 text-center max-w-3xl mx-auto">
          <h4 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
            The Dynamic
          </h4>
          <p className="text-[#E8D5B7]/50 text-sm leading-relaxed">
            Together, Elias and Seraphina create a stereo effect of horror — an intellectual and emotional 
            dance built on mutual respect, fascination, and a shared secret language. Their chemistry is 
            the heartbeat of the show: a dark kinship that grows deeper with every story they unravel together.
          </p>
        </div>
      </section>

      {/* After the Screams */}
      <section className="max-w-4xl mx-auto mb-20">
        <SectionHeading 
          title="After the Screams" 
          subtitle="What happens when the horror fades and something else takes its place"
        />
        <div className="glass-card p-10">
          <p className="text-[#E8D5B7]/60 leading-relaxed mb-6">
            After the Screams is ESP's narrative ASMR spinoff series, led by Seraphina. Each episode 
            picks up after the main horror has passed, recontextualizing the entity as a source of 
            intimate, unsettling connection. It's sensory, close-mic, and unlike anything else in the 
            ASMR or horror space.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
            {['The Echoing Observer', 'The Ancient Weaver', 'The Somatic Sculptor', 
              'The Keeper of Lost Things', 'The Chaotic Muse'].map(entity => (
              <div key={entity} className="p-4 rounded-lg text-center" style={{ background: 'rgba(74, 25, 66, 0.2)', border: '1px solid rgba(74, 25, 66, 0.3)' }}>
                <span className="text-sm text-[#E8D5B7]/50">{entity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production */}
      <section className="max-w-4xl mx-auto mb-20">
        <SectionHeading title="Production Philosophy" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Atmospheric Sound Design', desc: 'Dark ambient, neo-classical underscore. Music exists in the room with you — never on top, always beneath.' },
            { title: 'Seven-Layer Architecture', desc: 'Every story is built on seven essential layers — from the mundane anchor to the lingering aftermath.' },
            { title: 'Silence as a Tool', desc: 'The most powerful sound in our toolkit. We trust the audience to feel the weight of what\'s not said.' },
            { title: 'Sleep Descent Engine', desc: 'Our longform episodes use a 10-engine system to guide you from discovery through horror to peaceful rest.' },
          ].map(item => (
            <div key={item.title} className="glass-card p-6">
              <h4 className="font-semibold mb-2" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
                {item.title}
              </h4>
              <p className="text-sm text-[#E8D5B7]/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Email */}
      <section className="py-12">
        <EmailCapture />
      </section>
    </div>
  )
}
