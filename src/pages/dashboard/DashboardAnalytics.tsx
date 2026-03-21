import { BarChart3, Eye, Users, Clock, TrendingUp, ArrowUpRight } from 'lucide-react'

const platformMetrics = [
  { platform: 'YouTube', subs: '—', views: '—', watchTime: '—', status: 'Pre-launch' },
  { platform: 'Spotify', followers: '—', streams: '—', completion: '—', status: 'Pre-launch' },
  { platform: 'Apple Podcasts', followers: '—', downloads: '—', rating: '—', status: 'Pre-launch' },
]

const kpis = [
  { name: 'YouTube Watch Time (hrs)', current: '0', target: '4,000', progress: 0, note: 'Partner Program threshold' },
  { name: 'YouTube Subscribers', current: '0', target: '1,000', progress: 0, note: 'Partner Program threshold' },
  { name: 'Podcast Downloads / Episode', current: '0', target: '2,000', progress: 0, note: 'Direct sponsorship ready' },
  { name: 'Email List Size', current: '0', target: '500', progress: 0, note: 'Community foundation' },
  { name: 'Membership Subscribers', current: '0', target: '50', progress: 0, note: 'Initial membership goal' },
  { name: 'Monthly Revenue', current: '$0', target: '$500', progress: 0, note: 'First milestone' },
]

export default function DashboardAnalytics() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
          Analytics
        </h1>
        <p className="text-sm text-[#E8D5B7]/40">Performance tracking across all platforms</p>
      </div>

      {/* Platform Overview */}
      <div className="glass-card p-6 mb-8">
        <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Platform Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {platformMetrics.map(p => (
            <div key={p.platform} className="p-4 rounded-lg" style={{ background: 'rgba(26, 26, 46, 0.5)' }}>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-[#E8D5B7]">{p.platform}</h4>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#C8A97E]/10 text-[#C8A97E]/60">
                  {p.status}
                </span>
              </div>
              <div className="space-y-2 text-xs text-[#E8D5B7]/30">
                {Object.entries(p)
                  .filter(([k]) => !['platform', 'status'].includes(k))
                  .map(([key, val]) => (
                    <div key={key} className="flex justify-between">
                      <span className="capitalize">{key}</span>
                      <span className="text-[#E8D5B7]/50">{val}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Tracker */}
      <div className="glass-card p-6 mb-8">
        <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Key Performance Indicators</h3>
        <div className="space-y-6">
          {kpis.map(kpi => (
            <div key={kpi.name}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-sm text-[#E8D5B7]/70">{kpi.name}</span>
                  <span className="text-xs text-[#E8D5B7]/30 ml-3">{kpi.note}</span>
                </div>
                <span className="text-sm text-[#E8D5B7]/50">
                  {kpi.current} <span className="text-[#E8D5B7]/20">/ {kpi.target}</span>
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(26, 26, 46, 0.8)' }}>
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${Math.max(kpi.progress, 2)}%`,
                    background: kpi.progress > 0 
                      ? 'linear-gradient(90deg, #C8A97E, #9A7D5A)' 
                      : 'rgba(200, 169, 126, 0.15)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Breakdown (placeholder) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Revenue Streams</h3>
          <div className="space-y-3">
            {['YouTube Ads', 'Podcast Ads', 'Memberships', 'Audio Packs', 'Merch'].map(stream => (
              <div key={stream} className="flex items-center justify-between text-sm">
                <span className="text-[#E8D5B7]/50">{stream}</span>
                <span className="text-[#E8D5B7]/30">$0</span>
              </div>
            ))}
            <hr className="esp-divider my-3" />
            <div className="flex items-center justify-between text-sm font-semibold">
              <span className="text-[#C8A97E]">Total</span>
              <span className="text-[#C8A97E]">$0</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Audience Demographics</h3>
          <div className="text-center py-8">
            <BarChart3 size={40} className="text-[#E8D5B7]/10 mx-auto mb-3" />
            <p className="text-sm text-[#E8D5B7]/30">Demographics will populate after first episodes are published</p>
          </div>
        </div>
      </div>
    </div>
  )
}
