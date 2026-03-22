import { Mic, BookOpen, Clock } from 'lucide-react'

const formatLibrary = [
  { title: 'Standard Episodes', time: '45-90 min', desc: 'Dual-host horror storytelling with full atmospheric production' },
  { title: 'Longform Sleep Episodes', time: '2.5-3.5 hrs', desc: 'Sleep descent using the 10-engine system' },
  { title: 'After the Screams', time: '20-45 min', desc: 'Narrative ASMR spinoff led by Seraphina' },
  { title: 'YouTube Shorts / TikTok', time: '30-90 sec', desc: 'Clips: chilling moments, host chemistry, story hooks' },
]

export default function DashboardContent() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif text-foreground mb-2">Content</h1>
          <p className="text-muted-foreground">Manage episodes, stories, and media.</p>
        </div>
      </div>

      {/* Pipeline */}
      <div className="glass-card p-6 mb-10">
        <h3 className="font-serif text-foreground text-lg mb-6">Content Pipeline</h3>
        <div className="grid sm:grid-cols-4 gap-4">
          {['Idea', 'In Production', 'Review', 'Published'].map((stage, i) => (
            <div key={stage}>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-3">{stage}</div>
              {i === 1 ? (
                <div className="glass-card p-4 border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Mic className="w-4 h-4 text-primary" />
                    <span className="text-sm text-foreground font-medium">EP001</span>
                  </div>
                  <p className="text-xs text-foreground/80 mb-2">The Whispering Walls of Ashmore Estate</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] text-primary/70 border border-primary/15 rounded-full px-2 py-0.5">
                      <BookOpen className="w-3 h-3" /> The Ancient Echo
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="w-3 h-3" /> 55-65 min
                    </span>
                  </div>
                </div>
              ) : (
                <div className="border border-dashed border-primary/10 rounded-lg p-4 text-center">
                  <p className="text-xs text-muted-foreground/50">Empty</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Format Library */}
      <div className="glass-card p-6">
        <h3 className="font-serif text-foreground text-lg mb-6">Format Library</h3>
        <div className="space-y-4">
          {formatLibrary.map(f => (
            <div key={f.title} className="flex items-center justify-between py-3 border-b border-primary/5 last:border-0">
              <div>
                <h4 className="text-sm text-foreground">{f.title}</h4>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
              <span className="text-xs text-primary/60 border border-primary/20 rounded-full px-2 py-0.5 whitespace-nowrap">{f.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}