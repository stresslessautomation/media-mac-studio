import { ShoppingBag, DollarSign, Package, TrendingUp, Moon, Music, Headphones, BookOpen, Palette, Flame } from 'lucide-react'

const products = [
  {
    name: 'Midnight Sessions',
    type: 'Sleep Audio Pack',
    price: '$12.99',
    status: 'planned',
    fit: 'Excellent',
    icon: <Moon size={20} />,
    sales: 0,
    revenue: '$0',
  },
  {
    name: 'The Veil Collection',
    type: 'Seasonal Horror Album',
    price: '$14.99',
    status: 'planned',
    fit: 'Excellent',
    icon: <Music size={20} />,
    sales: 0,
    revenue: '$0',
  },
  {
    name: "Seraphina's Whispers",
    type: 'Narrative ASMR',
    price: '$12.99',
    status: 'planned',
    fit: 'Excellent',
    icon: <Headphones size={20} />,
    sales: 0,
    revenue: '$0',
  },
  {
    name: "The Scholar's Study",
    type: 'Focus Audio Pack',
    price: '$9.99',
    status: 'planned',
    fit: 'Good',
    icon: <BookOpen size={20} />,
    sales: 0,
    revenue: '$0',
  },
  {
    name: 'ESP Art Prints',
    type: 'Digital Art',
    price: 'From $4.99',
    status: 'planned',
    fit: 'Good',
    icon: <Palette size={20} />,
    sales: 0,
    revenue: '$0',
  },
  {
    name: 'Signature Candles',
    type: 'Physical Product',
    price: 'From $24.99',
    status: 'future',
    fit: 'Moderate',
    icon: <Flame size={20} />,
    sales: 0,
    revenue: '$0',
  },
]

const membershipTiers = [
  { name: 'The Inner Circle', price: '$5/mo', members: 0, mrr: '$0', target: 50 },
  { name: 'The Veil Watchers', price: '$10/mo', members: 0, mrr: '$0', target: 30 },
  { name: 'The Archive Keepers', price: '$25/mo', members: 0, mrr: '$0', target: 10 },
]

export default function DashboardProducts() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Playfair Display', color: '#E8D5B7' }}>
          Products & Revenue
        </h1>
        <p className="text-sm text-[#E8D5B7]/40">Product catalog, membership tiers, and revenue tracking</p>
      </div>

      {/* Revenue Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Revenue', value: '$0', icon: <DollarSign size={16} /> },
          { label: 'Products Sold', value: '0', icon: <Package size={16} /> },
          { label: 'Active Members', value: '0', icon: <ShoppingBag size={16} /> },
          { label: 'Monthly Recurring', value: '$0', icon: <TrendingUp size={16} /> },
        ].map(stat => (
          <div key={stat.label} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-[#E8D5B7]/40">{stat.label}</span>
              <span className="text-[#C8A97E]/30">{stat.icon}</span>
            </div>
            <div className="text-xl font-bold text-[#E8D5B7]">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Membership Tiers */}
      <div className="glass-card p-6 mb-8">
        <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Membership Tiers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {membershipTiers.map(tier => (
            <div key={tier.name} className="p-4 rounded-lg" style={{ background: 'rgba(26, 26, 46, 0.5)' }}>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-[#E8D5B7]">{tier.name}</h4>
                <span className="text-sm text-[#C8A97E]">{tier.price}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-[#E8D5B7]/40">Members</span>
                  <span className="text-[#E8D5B7]/60">{tier.members} / {tier.target}</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(10, 10, 15, 0.5)' }}>
                  <div className="h-full rounded-full" style={{ 
                    width: `${Math.max((tier.members / tier.target) * 100, 3)}%`,
                    background: 'rgba(200, 169, 126, 0.2)' 
                  }} />
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#E8D5B7]/40">MRR</span>
                  <span className="text-[#E8D5B7]/60">{tier.mrr}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Products Table */}
      <div className="glass-card overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-[#C8A97E]/10">
          <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60">Product Catalog</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#C8A97E]/10">
              <th className="text-left px-6 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Product</th>
              <th className="text-left px-6 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Type</th>
              <th className="text-left px-6 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Price</th>
              <th className="text-left px-6 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Fit Score</th>
              <th className="text-left px-6 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Status</th>
              <th className="text-right px-6 py-3 text-xs tracking-wide uppercase text-[#E8D5B7]/30">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.name} className="border-b border-[#E8D5B7]/5 hover:bg-[#1A1A2E]/30">
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[#C8A97E]/50">{product.icon}</span>
                    <span className="text-[#E8D5B7]">{product.name}</span>
                  </div>
                </td>
                <td className="px-6 py-3 text-[#E8D5B7]/50">{product.type}</td>
                <td className="px-6 py-3 text-[#C8A97E]">{product.price}</td>
                <td className="px-6 py-3">
                  <span className={`text-xs ${
                    product.fit === 'Excellent' ? 'text-green-400/70' :
                    product.fit === 'Good' ? 'text-[#C8A97E]/70' : 'text-[#E8D5B7]/40'
                  }`}>{product.fit}</span>
                </td>
                <td className="px-6 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    product.status === 'planned' ? 'bg-[#C8A97E]/10 text-[#C8A97E]/60' : 'bg-[#E8D5B7]/5 text-[#E8D5B7]/30'
                  }`}>
                    {product.status}
                  </span>
                </td>
                <td className="px-6 py-3 text-right text-[#E8D5B7]/40">{product.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pricing Hypotheses */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold tracking-[0.1em] uppercase text-[#C8A97E]/60 mb-4">Pricing Strategy Notes</h3>
        <div className="space-y-3 text-xs text-[#E8D5B7]/40">
          <p>• ASMR creators see strong conversion at $8-12/month — After the Screams exclusivity justifies Tier 2 pricing</p>
          <p>• Immersive audio packs priced at coffee-shop album levels ($9.99-14.99) — tests willingness to pay</p>
          <p>• Annual mega-bundle at ~30% discount encourages one-time annual commitment ($59.99)</p>
          <p>• All pricing hypotheses are UNTESTED — validate with first 100 members before optimizing</p>
        </div>
      </div>
    </div>
  )
}
