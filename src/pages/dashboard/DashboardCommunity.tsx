import { MessageSquare, Heart, Users, Target } from 'lucide-react'

const communityStats = [
  { label: 'Total Members', value: '0', note: 'Post-launch', icon: Users },
  { label: 'Active Discussions', value: '0', note: 'Setup needed', icon: MessageSquare },
  { label: 'Engagement Rate', value: '—', note: 'Post-launch', icon: Heart },
]

const audienceAvatars = [
  { name: 'The Devoted Listener', desc: 'Core horror podcast fan. Listens weekly. Engages with community. Likely to become a paying member.' },
  { name: 'The Sleep Seeker', desc: 'Uses longform episodes as sleep aids. High retention, low social engagement. Product buyer.' },
  { name: 'The Casual Browser', desc: 'Discovers through algorithm. Watches clips. May convert to full episodes with the right hook.' },
  { name: 'The ASMR Crossover', desc: 'Comes for After the Screams. Stays for the universe. High engagement with Seraphina content.' },
  { name: 'The Lore Collector', desc: 'Deep-dives into mythology and world-building. Archive Keeper tier candidate.' },
]

const funnelStages = [
  { stage: 'Discovery', status: 'Post-launch', desc: 'YouTube algorithm, shorts, social clips' },
  { stage: 'Engagement', status: 'Post-launch', desc: 'Full episode listens, comments, shares' },
  { stage: 'Community', status: 'Setup needed', desc: 'Discord/community channel membership' },
  { stage: 'Conversion', status: 'Post-launch', desc: 'Membership tiers, product purchases' },
  { stage: 'Advocacy', status: 'Post-launch', desc: 'Word of mouth, reviews, UGC' },
]

export default function DashboardCommunity() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif text-foreground mb-2">Community</h1>
      <p className="text-muted-foreground mb-8">Audience research and engagement strategy.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {communityStats.map(stat => (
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

      {/* Audience Avatars */}
      <div className="glass-card p-6 mb-10">
        <h3 className="font-serif text-foreground text-lg mb-6">Audience Avatars</h3>
        <div className="space-y-4">
          {audienceAvatars.map(a => (
            <div key={a.name} className="flex gap-4 py-3 border-b border-primary/5 last:border-0">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                {a.name[4]}
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground mb-1">{a.name}</h4>
                <p className="text-xs text-muted-foreground">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Funnel */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-6">
          <Target className="w-5 h-5 text-primary" />
          <h3 className="font-serif text-foreground text-lg">Growth Funnel</h3>
        </div>
        <div className="space-y-4">
          {funnelStages.map((f, i) => (
            <div key={f.stage} className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <h4 className="text-sm text-foreground">{f.stage}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    f.status === 'Setup needed' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                  }`}>{f.status}</span>
                </div>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
