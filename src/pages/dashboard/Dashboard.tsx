import { TrendingUp, Users, Headphones, DollarSign } from 'lucide-react'

const stats = [
  { label: 'Total Listeners', value: '24.7K', change: '+12.3%', icon: Headphones },
  { label: 'Subscribers', value: '3,842', change: '+8.1%', icon: Users },
  { label: 'Revenue (MRR)', value: '$4,280', change: '+15.7%', icon: DollarSign },
  { label: 'Avg Listen Time', value: '47 min', change: '+3.2%', icon: TrendingUp },
]

const recentEpisodes = [
  { title: 'The Bellhurst Recordings', plays: '3,241', date: '2 days ago', status: 'Published' },
  { title: 'Three Knocks at Midnight', plays: '2,876', date: '5 days ago', status: 'Published' },
  { title: 'The Mirror That Remembered', plays: '—', date: 'Tomorrow', status: 'Scheduled' },
  { title: 'The Lighthouse Keeper\'s Journal', plays: '—', date: 'Draft', status: 'Draft' },
]

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-foreground mb-2">Welcome Back</h1>
        <p className="text-muted-foreground">Here's how the darkness is spreading.</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map(stat => (
          <div key={stat.label} className="glass-card p-6">
            <div className="flex items-center justify-between mb-3">
              <stat.icon className="w-5 h-5 text-primary" />
              <span className="text-xs text-green-400">{stat.change}</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Episodes */}
      <div className="glass-card p-6">
        <h3 className="font-serif text-foreground text-lg mb-4">Recent Episodes</h3>
        <div className="space-y-3">
          {recentEpisodes.map(ep => (
            <div key={ep.title} className="flex items-center justify-between py-3 border-b border-primary/5 last:border-0">
              <div>
                <h4 className="text-sm text-foreground">{ep.title}</h4>
                <span className="text-xs text-muted-foreground">{ep.date}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">{ep.plays} plays</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  ep.status === 'Published' ? 'bg-green-500/10 text-green-400' :
                  ep.status === 'Scheduled' ? 'bg-primary/10 text-primary' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {ep.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}