import { Users, MessageSquare, Heart, Send, UserPlus, Trophy } from 'lucide-react'

const audienceAvatars = [
  { name: 'The Night Owl Listener', age: '22-38', desc: 'Horror podcasts, sleep content, intellectual entertainment', color: '#2C3E50' },
  { name: 'The Horror Connoisseur', age: '25-45', desc: 'Horror literature, elevated horror cinema, folklore', color: '#4A1942' },
  { name: 'The ASMR Crossover', age: '18-35', desc: 'ASMR, dark romance, intimate audio experiences', color: '#C8A97E' },
  { name: 'The Casual Creepy Consumer', age: '18-30', desc: 'Creepypasta, TikTok horror, short attention span', color: '#9A7D5A' },
]

const communityFeatures = [
  { name: 'The Shadow Box', icon: <MessageSquare size={20} />, desc: 'Listener-submitted unexplained moments for host debate', status: 'Ready to launch' },
  { name: 'Paranormal Advice Column', icon: <Send size={20} />, desc: 'Supernatural advice for everyday problems — listener questions', status: 'Ready to launch' },
  { name: 'Story Submissions', icon: <Heart size={20} />, desc: 'Listeners contribute personal experiences for episodes', status: 'Ready to launch' },
  { name: 'Member Discord', icon: <Users size={20} />, desc: 'Private community for Tier 1+ members', status: 'Setup needed' },
  { name: 'Listener Spotlight', icon: <Trophy size={20} />, desc: 'Bi-weekly showcases of best community submissions', status: 'Post-launch' },
]

export default function DashboardCommunity() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
          Community
        </h1>
        <p className="text-sm text-[#E8D5B7]/40">Audience insights, engagement, and community management</p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Email Subscribers', value: '0', icon: <Send size={16} /> },
          { label: 'Paid Members', value: '0', icon: <Users size={16} /> },
          { label: 'Submissions', value: '0', icon: <MessageSquare size={16} /> },
          { label: 'Community Score', value: '—', icon: <Heart size={16} /> },
        ].map(stat => (
          <div key={stat.label} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-[#E8D5B7]/40">{stat.label}</span>
              <span className="text-[#C8A97E]/30">{stat.icon}</span>
            </div>
            <div className="text-xl font-bold text-[#E8D5B7]">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Audience Avatars */}
      <div className="glass-card p-6 mb-8">
        <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Target Audiences</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {audienceAvatars.map(avatar => (
            <div key={avatar.name} className="p-4 rounded-lg flex items-start gap-4"
                 style={{ background: `${avatar.color}15`, border: `1px solid ${avatar.color}30` }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                   style={{ background: `${avatar.color}30` }}>
                <UserPlus size={16} style={{ color: avatar.color }} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#E8D5B7] mb-1">{avatar.name}</h4>
                <p className="text-xs text-[#C8A97E]/60 mb-1">Ages {avatar.age}</p>
                <p className="text-xs text-[#E8D5B7]/40">{avatar.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Community Features */}
      <div className="glass-card p-6 mb-8">
        <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Community Features</h3>
        <div className="space-y-4">
          {communityFeatures.map(feature => (
            <div key={feature.name} className="flex items-start gap-4 p-4 rounded-lg hover:bg-[#1A1A2E]/30 transition-colors">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                   style={{ background: 'rgba(200, 169, 126, 0.1)' }}>
                <span className="text-[#C8A97E]">{feature.icon}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-[#E8D5B7]">{feature.name}</h4>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#C8A97E]/10 text-[#C8A97E]/60">
                    {feature.status}
                  </span>
                </div>
                <p className="text-xs text-[#E8D5B7]/40 mt-1">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Funnels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">The Late-Night Funnel</h3>
          <div className="space-y-3">
            {['Short-form clip hooks them', 'Full episode on YouTube', 'Longform becomes nightly ritual', 
              'Join community, submit stories', 'Convert to membership', 'Exclusive content retains'].map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border border-[#C8A97E]/20 text-[#C8A97E]/50">
                  {i + 1}
                </div>
                <span className="text-xs text-[#E8D5B7]/50">{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">ASMR Crossover Funnel</h3>
          <div className="space-y-3">
            {['ASMR-tagged clips reach ASMR audience', 'Discover main horror show', 'Watch main episodes for context',
              'Subscribe Tier 2+ for After the Screams'].map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border border-[#C8A97E]/20 text-[#C8A97E]/50">
                  {i + 1}
                </div>
                <span className="text-xs text-[#E8D5B7]/50">{step}</span>
              </div>
            ))}
            <p className="text-xs text-[#C8A97E]/40 mt-2 italic">ASMR audiences: 3-8% Patreon conversion (above average)</p>
          </div>
        </div>
      </div>
    </div>
  )
}
