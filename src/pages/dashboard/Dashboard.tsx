import { TrendingUp, Users, Eye, Clock, ArrowUpRight, ArrowDownRight, Play, Calendar, AlertCircle } from 'lucide-react'

const stats = [
  { label: 'Total Views', value: '—', change: null, icon: <Eye size={18} />, note: 'Awaiting first publish' },
  { label: 'Subscribers', value: '—', change: null, icon: <Users size={18} />, note: 'Awaiting first publish' },
  { label: 'Avg Watch Time', value: '—', change: null, icon: <Clock size={18} />, note: 'Awaiting first publish' },
  { label: 'Revenue', value: '$0', change: null, icon: <TrendingUp size={18} />, note: 'Pre-monetization' },
]

const recentActivity = [
  { type: 'system', text: 'CreatorOS Phase 5 — ESP pilot onboarded', time: 'Mar 20' },
  { type: 'system', text: 'Gate 1: Creator DNA LOCKED', time: 'Mar 20' },
  { type: 'system', text: 'Monetization blueprint completed', time: 'Mar 20' },
  { type: 'system', text: 'Character vault seeded (Elias + Seraphina)', time: 'Mar 20' },
  { type: 'system', text: 'Format matrix defined (6 content types)', time: 'Mar 20' },
  { type: 'pending', text: 'First trend scan — awaiting execution', time: 'Pending' },
  { type: 'pending', text: 'First production bible — awaiting content', time: 'Pending' },
]

const upcomingMilestones = [
  { name: 'First Trend Scan', status: 'next', desc: 'Discover initial content opportunities' },
  { name: 'First Research Pack', status: 'pending', desc: 'Deep research on top trend' },
  { name: 'First Production Bible', status: 'pending', desc: 'Script + production plan' },
  { name: 'First Episode Release', status: 'pending', desc: 'Publish to YouTube + podcasts' },
  { name: 'Membership Launch', status: 'future', desc: 'Open Patreon/membership tiers' },
  { name: 'First Audio Pack', status: 'future', desc: 'Midnight Sessions on Gumroad' },
]

export default function Dashboard() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
          The Eerie Stories Podcast
        </h1>
        <p className="text-sm text-[#E8D5B7]/40">Creator Dashboard — Pre-Launch</p>
      </div>

      {/* Pre-Launch Banner */}
      <div className="glass-card p-6 mb-8 border-l-4" style={{ borderLeftColor: '#C8A97E' }}>
        <div className="flex items-start gap-4">
          <AlertCircle size={20} className="text-[#C8A97E] mt-0.5 shrink-0" />
          <div>
            <h3 className="text-sm font-semibold text-[#C8A97E] mb-1">Pre-Launch Phase</h3>
            <p className="text-xs text-[#E8D5B7]/50">
              ESP is in the build phase. Creator DNA is locked, monetization is planned, and the content 
              pipeline is ready. Next step: execute the first trend scan to identify your inaugural story.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(stat => (
          <div key={stat.label} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[#E8D5B7]/40 tracking-wide">{stat.label}</span>
              <span className="text-[#C8A97E]/40">{stat.icon}</span>
            </div>
            <div className="text-2xl font-bold text-[#E8D5B7] mb-1">{stat.value}</div>
            <span className="text-xs text-[#E8D5B7]/30">{stat.note}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  item.type === 'system' ? 'bg-green-500/60' : 'bg-[#C8A97E]/40'
                }`} />
                <div className="flex-1 flex items-center justify-between">
                  <span className="text-sm text-[#E8D5B7]/60">{item.text}</span>
                  <span className="text-xs text-[#E8D5B7]/30 shrink-0 ml-4">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Milestones</h3>
          <div className="space-y-4">
            {upcomingMilestones.map((m, i) => (
              <div key={m.name} className="flex items-start gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  m.status === 'next' ? 'bg-[#C8A97E] text-[#0A0A0F]' :
                  m.status === 'pending' ? 'border border-[#C8A97E]/30 text-[#C8A97E]/50' :
                  'border border-[#E8D5B7]/10 text-[#E8D5B7]/20'
                }`}>
                  {i + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${
                      m.status === 'next' ? 'text-[#C8A97E]' : 'text-[#E8D5B7]/50'
                    }`}>{m.name}</span>
                    {m.status === 'next' && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#C8A97E]/10 text-[#C8A97E]">Next</span>
                    )}
                  </div>
                  <p className="text-xs text-[#E8D5B7]/30">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Run Trend Scan', desc: 'Find your first story', icon: <TrendingUp size={18} /> },
            { label: 'View Content Pipeline', desc: 'See production status', icon: <Play size={18} /> },
            { label: 'Schedule Release', desc: 'Plan your launch', icon: <Calendar size={18} /> },
          ].map(action => (
            <button key={action.label} className="glass-card p-5 text-left hover:border-[#C8A97E]/30 transition-all group">
              <span className="text-[#C8A97E]/50 group-hover:text-[#C8A97E] transition-colors">{action.icon}</span>
              <h4 className="text-sm font-medium text-[#E8D5B7] mt-3 mb-1">{action.label}</h4>
              <p className="text-xs text-[#E8D5B7]/30">{action.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
