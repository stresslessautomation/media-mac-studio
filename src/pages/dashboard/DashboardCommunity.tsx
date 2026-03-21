import { MessageSquare, Heart, Users } from 'lucide-react'

const communityStats = [
  { label: 'Total Members', value: '3,842', icon: Users },
  { label: 'Active Discussions', value: '47', icon: MessageSquare },
  { label: 'Engagement Rate', value: '34%', icon: Heart },
]

const recentComments = [
  { user: 'NightOwl_42', message: 'The Bellhurst episode literally kept me up until 3am. Best one yet.', time: '2 hours ago', episode: 'The Bellhurst Recordings' },
  { user: 'DarkReader', message: 'Seraphina\'s voice in After the Screams is pure magic. More please!', time: '5 hours ago', episode: 'After the Screams: The Observer' },
  { user: 'HistoryBuff_M', message: 'Elias, the research on the Three Knocks episode was incredible. Where did you find those records?', time: '1 day ago', episode: 'Three Knocks at Midnight' },
  { user: 'SleepWithESP', message: 'I\'ve been using the longform episodes to fall asleep for 3 months now. Nothing else works.', time: '1 day ago', episode: 'Midnight Sessions Vol. 3' },
  { user: 'CosmicDread', message: 'The Last Frequency destroyed me. I still think about it every night.', time: '2 days ago', episode: 'The Last Frequency' },
]

export default function DashboardCommunity() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif text-foreground mb-2">Community</h1>
      <p className="text-muted-foreground mb-8">Engage with your listeners.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {communityStats.map(stat => (
          <div key={stat.label} className="glass-card p-6">
            <stat.icon className="w-5 h-5 text-primary mb-3" />
            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h3 className="font-serif text-foreground text-lg mb-4">Recent Comments</h3>
        <div className="space-y-4">
          {recentComments.map((comment, i) => (
            <div key={i} className="flex gap-4 py-4 border-b border-primary/5 last:border-0">
              <div className="w-10 h-10 rounded-full bg-esp-navy-light flex items-center justify-center text-primary font-bold text-sm shrink-0">
                {comment.user[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-foreground">{comment.user}</span>
                  <span className="text-xs text-muted-foreground">• {comment.time}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{comment.message}</p>
                <span className="text-xs text-primary/50">on: {comment.episode}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}