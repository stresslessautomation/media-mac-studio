import { useState } from 'react'
import { FileText, Play, Clock, CheckCircle, Circle, AlertCircle, Plus, Filter } from 'lucide-react'

type ContentStatus = 'idea' | 'researching' | 'scripting' | 'production' | 'qa' | 'scheduled' | 'published'

interface ContentItem {
  id: number
  title: string
  type: string
  status: ContentStatus
  format: string
  storyType: string
  estimatedLength: string
  notes: string
}

const statusColors: Record<ContentStatus, string> = {
  idea: '#E8D5B7',
  researching: '#2C3E50',
  scripting: '#4A1942',
  production: '#C8A97E',
  qa: '#9A7D5A',
  scheduled: '#6B2D62',
  published: '#4CAF50',
}

const statusLabels: Record<ContentStatus, string> = {
  idea: 'Idea',
  researching: 'Researching',
  scripting: 'Scripting',
  production: 'In Production',
  qa: 'QA Review',
  scheduled: 'Scheduled',
  published: 'Published',
}

const pipeline: ContentItem[] = [
  {
    id: 1,
    title: 'First Episode — Awaiting Trend Scan',
    type: 'standard',
    status: 'idea',
    format: 'Standard Episode',
    storyType: 'TBD — Pending Trend Scan',
    estimatedLength: '45-90 min',
    notes: 'Requires: trend scan → research pack → script → production bible → release',
  },
]

const pipelineStages: ContentStatus[] = ['idea', 'researching', 'scripting', 'production', 'qa', 'scheduled', 'published']

export default function DashboardContent() {
  const [view, setView] = useState<'pipeline' | 'list'>('pipeline')

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
            Content Pipeline
          </h1>
          <p className="text-sm text-[#E8D5B7]/40">Track content from idea to publish</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg overflow-hidden border border-[#C8A97E]/20">
            <button
              onClick={() => setView('pipeline')}
              className={`px-4 py-2 text-xs ${view === 'pipeline' ? 'bg-[#C8A97E]/10 text-[#C8A97E]' : 'text-[#E8D5B7]/40'}`}
            >
              Pipeline
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-4 py-2 text-xs ${view === 'list' ? 'bg-[#C8A97E]/10 text-[#C8A97E]' : 'text-[#E8D5B7]/40'}`}
            >
              List
            </button>
          </div>
          <button className="btn-primary text-xs py-2 px-4 flex items-center gap-2">
            <Plus size={14} /> New Content
          </button>
        </div>
      </div>

      {/* Pipeline / Kanban View */}
      {view === 'pipeline' && (
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {pipelineStages.map(stage => {
              const items = pipeline.filter(i => i.status === stage)
              return (
                <div key={stage} className="w-64 shrink-0">
                  <div className="flex items-center gap-2 mb-3 px-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: statusColors[stage] }} />
                    <span className="text-xs font-semibold tracking-wide uppercase text-[#E8D5B7]/40">
                      {statusLabels[stage]}
                    </span>
                    <span className="text-xs text-[#E8D5B7]/20 ml-auto">{items.length}</span>
                  </div>
                  <div className="space-y-3 min-h-[200px]">
                    {items.map(item => (
                      <div key={item.id} className="glass-card p-4 hover:border-[#C8A97E]/20 transition-all cursor-pointer">
                        <h4 className="text-sm font-medium text-[#E8D5B7] mb-2">{item.title}</h4>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs text-[#E8D5B7]/30">
                            <FileText size={12} /> {item.format}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[#E8D5B7]/30">
                            <Clock size={12} /> {item.estimatedLength}
                          </div>
                        </div>
                        <p className="text-xs text-[#E8D5B7]/20 mt-3 leading-relaxed">{item.notes}</p>
                      </div>
                    ))}
                    {items.length === 0 && (
                      <div className="border border-dashed border-[#E8D5B7]/10 rounded-lg p-4 text-center">
                        <p className="text-xs text-[#E8D5B7]/20">No items</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="glass-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#C8A97E]/10">
                <th className="text-left px-4 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Title</th>
                <th className="text-left px-4 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Format</th>
                <th className="text-left px-4 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Story Type</th>
                <th className="text-left px-4 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Status</th>
                <th className="text-left px-4 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Length</th>
              </tr>
            </thead>
            <tbody>
              {pipeline.map(item => (
                <tr key={item.id} className="border-b border-[#E8D5B7]/5 hover:bg-[#1A1A2E]/50 cursor-pointer">
                  <td className="px-4 py-3 text-[#E8D5B7]">{item.title}</td>
                  <td className="px-4 py-3 text-[#E8D5B7]/50">{item.format}</td>
                  <td className="px-4 py-3 text-[#E8D5B7]/50">{item.storyType}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-full"
                          style={{ background: `${statusColors[item.status]}20`, color: statusColors[item.status] }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: statusColors[item.status] }} />
                      {statusLabels[item.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#E8D5B7]/40">{item.estimatedLength}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Content Types Guide */}
      <div className="mt-12">
        <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Format Library</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Standard Episode', time: '45-90 min', desc: 'Core dual-host horror' },
            { name: 'Longform Sleep', time: '2.5-3.5 hrs', desc: '10-engine sleep descent' },
            { name: 'After the Screams', time: '20-45 min', desc: 'ASMR spinoff (Seraphina)' },
            { name: 'Short-Form Clip', time: '30-90 sec', desc: 'Discovery content' },
            { name: 'Story Compilation', time: '1-2 hrs', desc: 'Thematic collections' },
            { name: 'Listener Spotlight', time: '15-30 min', desc: 'Community submissions' },
          ].map(format => (
            <div key={format.name} className="glass-card p-4">
              <h4 className="text-sm font-medium text-[#E8D5B7] mb-1">{format.name}</h4>
              <p className="text-xs text-[#C8A97E]/60 mb-1">{format.time}</p>
              <p className="text-xs text-[#E8D5B7]/30">{format.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
