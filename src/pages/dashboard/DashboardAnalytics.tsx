export default function DashboardAnalytics() {
  const metrics = [
    { label: 'Total Downloads', value: '142,380', period: 'All time' },
    { label: 'YouTube Views', value: '89,420', period: 'Last 30 days' },
    { label: 'Avg Completion Rate', value: '73%', period: 'Last 30 days' },
    { label: 'New Subscribers', value: '+284', period: 'This month' },
  ]

  const topEpisodes = [
    { title: 'The Bellhurst Recordings', plays: 12400, pct: 100 },
    { title: 'Three Knocks at Midnight', plays: 9800, pct: 79 },
    { title: 'Identical', plays: 8200, pct: 66 },
    { title: 'The Last Frequency', plays: 7100, pct: 57 },
    { title: 'The Mirror That Remembered', plays: 6800, pct: 55 },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif text-foreground mb-2">Analytics</h1>
      <p className="text-muted-foreground mb-8">Track the spread of the darkness.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {metrics.map(m => (
          <div key={m.label} className="glass-card p-6">
            <div className="text-2xl font-bold text-foreground mb-1">{m.value}</div>
            <div className="text-sm text-muted-foreground">{m.label}</div>
            <div className="text-xs text-primary/50 mt-1">{m.period}</div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h3 className="font-serif text-foreground text-lg mb-6">Top Episodes</h3>
        <div className="space-y-4">
          {topEpisodes.map((ep, i) => (
            <div key={ep.title}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-foreground">{i + 1}. {ep.title}</span>
                <span className="text-sm text-muted-foreground">{ep.plays.toLocaleString()}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-primary to-esp-gold-dim" style={{ width: `${ep.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}