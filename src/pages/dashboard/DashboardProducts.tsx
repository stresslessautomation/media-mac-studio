import { Package, DollarSign, TrendingUp } from 'lucide-react'

const products = [
  { name: 'Midnight Sessions Pack', type: 'Audio', price: '$12.99', sales: 342, revenue: '$4,443' },
  { name: 'The Veil Collection', type: 'Audio', price: '$14.99', sales: 198, revenue: '$2,968' },
  { name: "Seraphina's Whispers", type: 'Audio', price: '$12.99', sales: 156, revenue: '$2,026' },
  { name: "The Scholar's Study", type: 'Audio', price: '$9.99', sales: 89, revenue: '$889' },
  { name: 'ESP Art Prints Bundle', type: 'Digital', price: '$14.99', sales: 67, revenue: '$1,004' },
  { name: 'Annual Mega-Bundle', type: 'Bundle', price: '$79.99', sales: 45, revenue: '$3,600' },
]

export default function DashboardProducts() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif text-foreground mb-2">Products</h1>
      <p className="text-muted-foreground mb-8">Manage your shop and track sales.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        <div className="glass-card p-6">
          <Package className="w-5 h-5 text-primary mb-3" />
          <div className="text-2xl font-bold text-foreground mb-1">6</div>
          <div className="text-xs text-muted-foreground">Active Products</div>
        </div>
        <div className="glass-card p-6">
          <DollarSign className="w-5 h-5 text-primary mb-3" />
          <div className="text-2xl font-bold text-foreground mb-1">$14,930</div>
          <div className="text-xs text-muted-foreground">Total Revenue</div>
        </div>
        <div className="glass-card p-6">
          <TrendingUp className="w-5 h-5 text-primary mb-3" />
          <div className="text-2xl font-bold text-foreground mb-1">897</div>
          <div className="text-xs text-muted-foreground">Total Sales</div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-primary/10">
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Product</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Type</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Price</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Sales</th>
              <th className="text-left text-xs text-muted-foreground font-medium px-6 py-4">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.name} className="border-b border-primary/5 last:border-0 hover:bg-muted/20 transition-colors">
                <td className="px-6 py-4 text-sm text-foreground">{p.name}</td>
                <td className="px-6 py-4"><span className="text-xs px-2 py-1 rounded-full border border-primary/20 text-primary/80">{p.type}</span></td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{p.price}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{p.sales}</td>
                <td className="px-6 py-4 text-sm text-foreground font-medium">{p.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}