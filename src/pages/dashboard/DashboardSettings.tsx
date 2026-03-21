import { Settings, Palette, Bell, Shield, Link, Globe, Key } from 'lucide-react'

export default function DashboardSettings() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
          Settings
        </h1>
        <p className="text-sm text-[#E8D5B7]/40">Site configuration, integrations, and preferences</p>
      </div>

      {/* Brand Settings */}
      <div className="glass-card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Palette size={18} className="text-[#C8A97E]" />
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60">Brand & Theme</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs text-[#E8D5B7]/40 mb-2">Color Palette</label>
            <div className="flex gap-3">
              {[
                { color: '#0A0A0F', label: 'Void' },
                { color: '#1A1A2E', label: 'Navy' },
                { color: '#C8A97E', label: 'Gold' },
                { color: '#4A1942', label: 'Plum' },
                { color: '#E8D5B7', label: 'Parchment' },
                { color: '#2C3E50', label: 'Slate' },
              ].map(c => (
                <div key={c.color} className="text-center">
                  <div className="w-10 h-10 rounded-lg border border-[#E8D5B7]/10 mb-1" style={{ background: c.color }} />
                  <span className="text-[10px] text-[#E8D5B7]/30">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs text-[#E8D5B7]/40 mb-2">Typography</label>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#E8D5B7]/60">Headings</span>
                <span className="text-sm" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>Playfair Display</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#E8D5B7]/60">Body</span>
                <span className="text-sm text-[#C8A97E]">Inter</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Integrations */}
      <div className="glass-card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Link size={18} className="text-[#C8A97E]" />
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60">Integrations</h3>
        </div>
        <div className="space-y-4">
          {[
            { name: 'YouTube', status: 'connected', desc: '@TheEerieStoriesPodcast', priority: 'Required' },
            { name: 'Email Service', status: 'not_connected', desc: 'ConvertKit / Mailchimp', priority: 'Required' },
            { name: 'Analytics', status: 'not_connected', desc: 'Google Analytics / Plausible', priority: 'Required' },
            { name: 'Stripe', status: 'not_connected', desc: 'Payment processing for products', priority: 'Required' },
            { name: 'Patreon', status: 'not_connected', desc: 'Membership management', priority: 'Required' },
            { name: 'Gumroad', status: 'not_connected', desc: 'Digital product sales', priority: 'Nice to have' },
            { name: 'Spotify for Podcasters', status: 'not_connected', desc: 'Podcast analytics', priority: 'Nice to have' },
            { name: 'Discord', status: 'not_connected', desc: 'Community platform', priority: 'Future' },
          ].map(integration => (
            <div key={integration.name} className="flex items-center justify-between p-3 rounded-lg hover:bg-[#1A1A2E]/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${
                  integration.status === 'connected' ? 'bg-green-400' : 'bg-[#E8D5B7]/15'
                }`} />
                <div>
                  <h4 className="text-sm text-[#E8D5B7]">{integration.name}</h4>
                  <p className="text-xs text-[#E8D5B7]/30">{integration.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  integration.priority === 'Required' ? 'bg-[#C8A97E]/10 text-[#C8A97E]/60' :
                  integration.priority === 'Nice to have' ? 'bg-[#E8D5B7]/5 text-[#E8D5B7]/30' :
                  'bg-[#E8D5B7]/5 text-[#E8D5B7]/20'
                }`}>{integration.priority}</span>
                <button className={`text-xs px-3 py-1.5 rounded-lg transition-all ${
                  integration.status === 'connected' 
                    ? 'text-green-400/60 border border-green-400/20' 
                    : 'btn-secondary py-1.5 px-3'
                }`}>
                  {integration.status === 'connected' ? 'Connected' : 'Connect'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell size={18} className="text-[#C8A97E]" />
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60">Notifications</h3>
        </div>
        <div className="space-y-4">
          {[
            { name: 'New subscriber milestone', enabled: true },
            { name: 'Content reaches QA stage', enabled: true },
            { name: 'Revenue milestone hit', enabled: true },
            { name: 'Community submission received', enabled: false },
            { name: 'Weekly analytics digest', enabled: true },
          ].map(notif => (
            <div key={notif.name} className="flex items-center justify-between">
              <span className="text-sm text-[#E8D5B7]/60">{notif.name}</span>
              <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                notif.enabled ? 'bg-[#C8A97E]/30' : 'bg-[#E8D5B7]/10'
              }`}>
                <div className={`w-4 h-4 rounded-full absolute top-0.5 transition-all ${
                  notif.enabled ? 'right-0.5 bg-[#C8A97E]' : 'left-0.5 bg-[#E8D5B7]/30'
                }`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Site Settings */}
      <div className="glass-card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Globe size={18} className="text-[#C8A97E]" />
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60">Site Configuration</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-[#E8D5B7]/40 mb-1">Site Title</label>
            <input type="text" defaultValue="The Eerie Stories Podcast" 
                   className="w-full px-4 py-2.5 rounded-lg bg-[#0A0A0F]/80 border border-[#C8A97E]/20 text-[#E8D5B7] text-sm focus:outline-none focus:border-[#C8A97E]/50" />
          </div>
          <div>
            <label className="block text-xs text-[#E8D5B7]/40 mb-1">Meta Description</label>
            <textarea defaultValue="A dual-host horror podcast where the scholarly and the intuitive meet. Immersive, atmospheric, intelligent dark storytelling." rows={2}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0A0A0F]/80 border border-[#C8A97E]/20 text-[#E8D5B7] text-sm focus:outline-none focus:border-[#C8A97E]/50 resize-none" />
          </div>
          <div>
            <label className="block text-xs text-[#E8D5B7]/40 mb-1">Custom Domain</label>
            <input type="text" placeholder="eeriestorespodcast.com" 
                   className="w-full px-4 py-2.5 rounded-lg bg-[#0A0A0F]/80 border border-[#C8A97E]/20 text-[#E8D5B7] text-sm placeholder:text-[#E8D5B7]/20 focus:outline-none focus:border-[#C8A97E]/50" />
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield size={18} className="text-[#C8A97E]" />
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60">Security & Access</h3>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-[#E8D5B7]/60">Dashboard Access</span>
            <span className="text-xs text-[#C8A97E]/60">Owner only</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#E8D5B7]/60">API Keys</span>
            <button className="text-xs btn-secondary py-1 px-3">Manage</button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#E8D5B7]/60">Content Approval Gate</span>
            <span className="text-xs text-green-400/60">Active (5-gate system)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
