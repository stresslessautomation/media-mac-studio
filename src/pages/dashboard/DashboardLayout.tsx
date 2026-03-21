import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { BarChart3, FileText, Users, ShoppingBag, Settings, Home, ExternalLink, Menu, X } from 'lucide-react'

const sidebarLinks = [
  { to: '/dashboard', label: 'Overview', icon: <Home size={18} />, exact: true },
  { to: '/dashboard/analytics', label: 'Analytics', icon: <BarChart3 size={18} /> },
  { to: '/dashboard/content', label: 'Content', icon: <FileText size={18} /> },
  { to: '/dashboard/community', label: 'Community', icon: <Users size={18} /> },
  { to: '/dashboard/products', label: 'Products', icon: <ShoppingBag size={18} /> },
  { to: '/dashboard/settings', label: 'Settings', icon: <Settings size={18} /> },
]

export default function DashboardLayout() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navContent = (
    <>
      <div className="mb-8">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full flex items-center justify-center candle-flicker"
               style={{ background: 'linear-gradient(135deg, #C8A97E, #9A7D5A)' }}>
            <span className="font-bold text-[#0A0A0F] text-sm" style={{ fontFamily: 'Playfair Display' }}>E</span>
          </div>
          <span className="text-sm font-semibold" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
            ESP Dashboard
          </span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1">
        {sidebarLinks.map(link => {
          const isActive = link.exact 
            ? location.pathname === link.to 
            : location.pathname.startsWith(link.to)
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                isActive 
                  ? 'bg-[#C8A97E]/10 text-[#C8A97E]' 
                  : 'text-[#E8D5B7]/50 hover:text-[#E8D5B7] hover:bg-[#1A1A2E]'
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="pt-6 border-t border-[#C8A97E]/10">
        <Link to="/" className="flex items-center gap-2 text-xs text-[#E8D5B7]/30 hover:text-[#E8D5B7]/50 transition-colors">
          <ExternalLink size={14} /> View Public Site
        </Link>
      </div>
    </>
  )

  return (
    <div className="min-h-screen flex noise-bg" style={{ background: '#0A0A0F' }}>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-x-0 border-t-0 px-4 py-3 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #C8A97E, #9A7D5A)' }}>
            <span className="font-bold text-[#0A0A0F] text-xs" style={{ fontFamily: 'Playfair Display' }}>E</span>
          </div>
          <span className="text-sm font-semibold" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>Dashboard</span>
        </Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-[#E8D5B7]">
          {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setSidebarOpen(false)}>
          <aside className="w-64 h-full p-6 flex flex-col" style={{ background: '#0A0A0F' }} onClick={e => e.stopPropagation()}>
            {navContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r border-[#C8A97E]/10 p-6 flex-col shrink-0 sticky top-0 h-screen overflow-y-auto">
        {navContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-8 pt-16 md:pt-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
