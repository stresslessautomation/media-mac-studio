import { Headphones, Users, DollarSign, TrendingUp, CheckCircle } from 'lucide-react'

const stats = [
  { label: 'Total Listeners', value: '0', note: 'Pre-launch', icon: Headphones },
  { label: 'Subscribers', value: '0', note: 'Pre-launch', icon: Users },
  { label: 'Revenue (MRR)', value: '$0', note: 'Pre-launch', icon: DollarSign },
  { label: 'Avg Listen Time', value: '—', note: 'Pre-launch', icon: TrendingUp },
]

const milestones = [
  { name: 'First Trend Scan', done: true },
  { name: 'First Research Pack', done: true },
  { name: 'First Production Bible', done: false },
  { name: 'First Episode Published', done: false },
  { name: 'YouTube Partner (4K watch hrs / 1K subs)', done: false },
  { name: 'First 100 email subscribers', done: false },
  { name: 'First membership sale', done: false },
  { name: 'Spotify distribution live', done: false },
  { name: 'Apple Podcasts live', done: false },
]

const activityFeed = [
  { event: 'EP001 production bible created', date: 'Mar 21, 2026' },
  { event: 'EP001 script written — The Whispering Walls of Ashmore Estate', date: 'Mar 21, 2026' },
  { event: 'EP001 research pack completed', date: 'Mar 21, 2026' },
  { event: 'Trend scan completed — Civil War hauntings trending', date: 'Mar 21, 2026' },
  { event: 'Character vault seeded', date: 'Mar 20, 2026' },
  { event: 'Monetization blueprint completed', date: 'Mar 20, 2026' },
  { event: 'Gate 1 passed', date: 'Mar 20, 2026' },
  { event: 'Creator DNA locked', date: 'Mar 20, 2026' },
]

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <span className="inline-block text-xs uppercase tracking-wider text-primary/60 border border-primary/20 rounded-full px-3 py-1 mb-3">Pre-Launch</span>
        <h1 className="text-3xl font-serif text-foreground mb-2">Welcome Back</h1>
        <p className="text-muted-foreground">EP001 is in production. The foundation is set.</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map(stat => (
          <div key={stat.label} className="glass-card p-6">
            <div className="flex items-center justify-between mb-3">
              <stat.icon className="w-5 h-5 text-primary" />
              <span className="text-xs text-muted-foreground">{stat.note}</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Milestones */}
        <div className="glass-card p-6">
          <h3 className="font-serif text-foreground text-lg mb-4">Launch Milestones</h3>
          <div className="space-y-3">
            {milestones.map(m => (
              <div key={m.name} className="flex items-center gap-3 py-2">
                <CheckCircle className={`w-4 h-4 shrink-0 ${m.done ? 'text-green-400' : 'text-muted-foreground/30'}`} />
                <span className={`text-sm ${m.done ? 'text-foreground' : 'text-muted-foreground'}`}>{m.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="glass-card p-6">
          <h3 className="font-serif text-foreground text-lg mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {activityFeed.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-primary/5 last:border-0">
                <span className="text-sm text-foreground">{item.event}</span>
                <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}