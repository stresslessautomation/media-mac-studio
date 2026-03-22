import { Package, DollarSign, TrendingUp } from 'lucide-react'

const products = [
  { name: 'Midnight Sessions Pack', type: 'Audio', price: '$12.99', sales: 0, revenue: '$0', status: 'Planned', fit: 92 },
  { name: 'The Veil Collection', type: 'Audio', price: '$14.99', sales: 0, revenue: '$0', status: 'Planned', fit: 88 },
  { name: "Seraphina's Whispers", type: 'Audio', price: '$12.99', sales: 0, revenue: '$0', status: 'Planned', fit: 85 },
  { name: "The Scholar's Study", type: 'Audio', price: '$9.99', sales: 0, revenue: '$0', status: 'Planned', fit: 78 },
  { name: 'ESP Art Prints Bundle', type: 'Digital', price: '$14.99', sales: 0, revenue: '$0', status: 'Future', fit: 72 },
  { name: 'Annual Mega-Bundle', type: 'Bundle', price: '$79.99', sales: 0, revenue: '$0', status: 'Planned', fit: 95 },
]

const membershipTiers = [
  { name: 'The Inner Circle', price: '$5/mo', members: 0, status: 'Planned' },
  { name: 'The Veil Watchers', price: '$10/mo', members: 0, status: 'Planned' },
  { name: 'The Archive Keepers', price: '$25/mo', members: 0, status: 'Planned' },
]

export default function DashboardProducts() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif text-foreground mb-2">Products</h1>
      <p className="text-muted-foreground mb-8">Monetization blueprint — all planned products and tiers.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        <div className="glass-card p-6">
          <Package className="w-5 h-5 text-primary mb-3" />
          <div className="text-2xl font-bold text-foreground mb-1">6</div>
          <div className="text-xs text-muted-foreground">Planned Products</div>
        </div>
        <div className="glass-card p-6">
          <DollarSign className="w-5 h-5 text-primary mb-3" />
          <div className="text-2xl font-bold text-foreground mb-1">$0</div>
          <div className="text-xs text-muted-foreground">Total Revenue</div>
        </div>
        <div className="glass-card p-6">
          <TrendingUp className="w-5 h-5 text-primary mb-3" />
          <div className="text-2xl font-bold text-foreground mb-1">0</div>
          <div className="text-xs text-muted-foreground">Total Sales</div>
        </div>
      </div>

      {/* Products Table */}
      <div className="glass-card overflow-hidden mb-10">
        <table className="w-full">
          <thead>
            <tr className="border-b border-primary/10">
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Product</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Type</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Price</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Fit Score</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Status</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.name} className="border-b border-primary/5 last:border-0 hover:bg-muted/20 transition-colors">
                <td className="px-6 py-4 text-sm text-foreground">{p.name}</td>
                <td className="px-6 py-4"><span className="text-xs px-2 py-1 rounded-full border border-primary/20 text-primary/80">{p.type}</span></td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{p.price}</td>
                <td className="px-6 py-4 text-sm text-primary">{p.fit}%</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    p.status === 'Planned' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                  }`}>{p.status}</span>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{p.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Membership Tiers */}
      <div className="glass-card p-6">
        <h3 className="font-serif text-foreground text-lg mb-6">Membership Tiers</h3>
        <div className="space-y-4">
          {membershipTiers.map(t => (
            <div key={t.name} className="flex items-center justify-between py-3 border-b border-primary/5 last:border-0">
              <div>
                <h4 className="text-sm text-foreground">{t.name}</h4>
                <span className="text-xs text-muted-foreground">{t.price}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">{t.members} members</span>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
