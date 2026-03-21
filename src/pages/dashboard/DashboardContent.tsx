import { Plus, Edit, Trash2, Eye } from 'lucide-react'

const episodes = [
  { id: 1, title: 'The Bellhurst Recordings', type: 'Standard', status: 'Published', date: 'Mar 15, 2026' },
  { id: 2, title: 'Three Knocks at Midnight', type: 'Standard', status: 'Published', date: 'Mar 10, 2026' },
  { id: 3, title: 'Midnight Sessions Vol. 4', type: 'Sleep', status: 'Published', date: 'Mar 8, 2026' },
  { id: 4, title: 'The Mirror That Remembered', type: 'Standard', status: 'Scheduled', date: 'Mar 22, 2026' },
  { id: 5, title: 'After the Screams: The Weaver', type: 'ASMR', status: 'Draft', date: '—' },
  { id: 6, title: "The Lighthouse Keeper's Journal", type: 'Standard', status: 'Draft', date: '—' },
]

export default function DashboardContent() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif text-foreground mb-2">Content</h1>
          <p className="text-muted-foreground">Manage episodes, stories, and media.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary to-esp-gold-dim text-primary-foreground font-semibold text-sm hover:shadow-lg hover:shadow-primary/20 transition-all">
          <Plus size={16} /> New Episode
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-primary/10">
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Title</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Type</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Status</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Date</th>
              <th className="text-right text-xs text-muted-foreground font-medium px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {episodes.map(ep => (
              <tr key={ep.id} className="border-b border-primary/5 last:border-0 hover:bg-muted/20 transition-colors">
                <td className="px-6 py-4 text-sm text-foreground">{ep.title}</td>
                <td className="px-6 py-4">
                  <span className="text-xs px-2 py-1 rounded-full border border-primary/20 text-primary/80">{ep.type}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    ep.status === 'Published' ? 'bg-green-500/10 text-green-400' :
                    ep.status === 'Scheduled' ? 'bg-primary/10 text-primary' :
                    'bg-muted text-muted-foreground'
                  }`}>{ep.status}</span>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{ep.date}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 rounded hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"><Eye size={14} /></button>
                    <button className="p-1.5 rounded hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"><Edit size={14} /></button>
                    <button className="p-1.5 rounded hover:bg-muted/50 text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}