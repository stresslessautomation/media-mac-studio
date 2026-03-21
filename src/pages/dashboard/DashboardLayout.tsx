import { Outlet, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, BarChart3, FileText, Users, ShoppingBag, Settings, ArrowLeft } from 'lucide-react'

const sidebarLinks = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/dashboard/content', label: 'Content', icon: FileText },
  { to: '/dashboard/community', label: 'Community', icon: Users },
  { to: '/dashboard/products', label: 'Products', icon: ShoppingBag },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
]

export default function DashboardLayout() {
  const location = useLocation()

  const isActive = (to: string, end?: boolean) => {
    if (end) return location.pathname === to
    return location.pathname.startsWith(to)
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-primary/10 bg-card/50 flex flex-col">
        <div className="p-6 border-b border-primary/10">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4">
            <ArrowLeft size={14} /> Back to Site
          </Link>
          <h2 className="font-serif text-lg text-foreground">Creator Dashboard</h2>
          <p className="text-xs text-muted-foreground">Eerie Stories Podcast</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {sidebarLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${
                isActive(link.to, link.end)
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}