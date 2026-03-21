import { Outlet, Link, useLocation } from 'react-router-dom'
import { BarChart3, FileText, Users, ShoppingBag, Settings, Home, ExternalLink } from 'lucide-react'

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

  return (
    <div className="min-h-screen flex noise-bg" style={{ background: '#0A0A0F' }}>
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#C8A97E]/10 p-6 flex flex-col shrink-0">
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
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
