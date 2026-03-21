export default function DashboardSettings() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif text-foreground mb-2">Settings</h1>
      <p className="text-muted-foreground mb-8">Configure your podcast and dashboard.</p>

      <div className="max-w-2xl space-y-8">
        {/* Podcast Info */}
        <div className="glass-card p-6">
          <h3 className="font-serif text-foreground text-lg mb-4">Podcast Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Podcast Name</label>
              <input type="text" defaultValue="The Eerie Stories Podcast" className="w-full px-4 py-2.5 rounded-lg bg-background border border-primary/20 text-foreground text-sm focus:outline-none focus:border-primary/50 transition-colors" />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Tagline</label>
              <input type="text" defaultValue="Where the scholarly and the intuitive meet" className="w-full px-4 py-2.5 rounded-lg bg-background border border-primary/20 text-foreground text-sm focus:outline-none focus:border-primary/50 transition-colors" />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Description</label>
              <textarea rows={3} defaultValue="A dual-host horror podcast blending intellectual rigor with intimate, unsettling horror." className="w-full px-4 py-2.5 rounded-lg bg-background border border-primary/20 text-foreground text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none" />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="glass-card p-6">
          <h3 className="font-serif text-foreground text-lg mb-4">Social Links</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1">YouTube</label>
              <input type="url" defaultValue="https://www.youtube.com/@TheEerieStoriesPodcast" className="w-full px-4 py-2.5 rounded-lg bg-background border border-primary/20 text-foreground text-sm focus:outline-none focus:border-primary/50 transition-colors" />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Spotify</label>
              <input type="url" placeholder="https://open.spotify.com/show/..." className="w-full px-4 py-2.5 rounded-lg bg-background border border-primary/20 text-foreground text-sm placeholder:text-muted-foreground/30 focus:outline-none focus:border-primary/50 transition-colors" />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-card p-6">
          <h3 className="font-serif text-foreground text-lg mb-4">Notifications</h3>
          <div className="space-y-3">
            {['New subscriber alerts', 'Comment notifications', 'Sales reports (weekly)', 'Analytics digest (monthly)'].map(item => (
              <label key={item} className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">{item}</span>
                <div className="w-10 h-6 rounded-full bg-primary/20 relative cursor-pointer">
                  <div className="w-4 h-4 rounded-full bg-primary absolute top-1 left-5" />
                </div>
              </label>
            ))}
          </div>
        </div>

        <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-esp-gold-dim text-primary-foreground font-semibold text-sm hover:shadow-lg hover:shadow-primary/20 transition-all">
          Save Changes
        </button>
      </div>
    </div>
  )
}