import { BarChart3 } from 'lucide-react'

const targets = [
  { label: 'Watch Hours', current: '0', target: '4,000', unit: 'hrs', desc: 'YouTube Partner requirement' },
  { label: 'Subscribers', current: '0', target: '1,000', unit: 'subs', desc: 'YouTube Partner requirement' },
  { label: 'Total Downloads', current: '0', target: '—', unit: '', desc: 'All platforms combined' },
  { label: 'Avg Completion Rate', current: '—', target: '70%+', unit: '', desc: 'Target for retention' },
]

export default function DashboardAnalytics() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif text-foreground mb-2">Analytics</h1>
      <p className="text-muted-foreground mb-8">Track the spread of the darkness.</p>

      {/* KPI Targets */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {targets.map(t => (
          <div key={t.label} className="glass-card p-6">
            <div className="text-2xl font-bold text-foreground mb-1">{t.current}</div>
            <div className="text-sm text-muted-foreground">{t.label}</div>
            <div className="text-xs text-primary/50 mt-1">Target: {t.target} {t.unit}</div>
            <div className="text-xs text-muted-foreground/50 mt-0.5">{t.desc}</div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      <div className="glass-card p-12 text-center">
        <BarChart3 className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
        <h3 className="font-serif text-foreground text-lg mb-2">Data Available After First Publish</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Once your first episode is published, analytics will populate here — views, listen time, 
          retention curves, subscriber growth, and audience demographics.
        </p>
      </div>
    </div>
  )
}
