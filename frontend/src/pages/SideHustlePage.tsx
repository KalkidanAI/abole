import { Sparkles, TrendingUp, Package, Users, ChevronRight } from 'lucide-react';

const opportunities = [
  { icon: Package, title: 'Coffee By-Product Sales', desc: 'Sell coffee husks and pulp as compost or tea (Cascara). Earn 500-800 ETB/month extra.', color: '#fff3e0', iconColor: '#e65100', tag: 'Low effort' },
  { icon: TrendingUp, title: 'Direct Export to Roasters', desc: 'Register on the ECX platform and reach international buyers directly. Premium of 20-40% over local price.', color: '#e8f5e9', iconColor: '#2e7d32', tag: 'High reward' },
  { icon: Users, title: 'Farmer Training & Consulting', desc: 'Share your expertise with new farmers in your area. Training sessions earn 300-500 ETB each.', color: '#e8f0fe', iconColor: '#1a73e8', tag: 'Community' },
  { icon: Package, title: 'Seedling Nursery', desc: 'Grow and sell disease-resistant coffee seedlings. Market price: 15-25 ETB per seedling.', color: '#f3e5f5', iconColor: '#7b1fa2', tag: 'Seasonal' },
  { icon: TrendingUp, title: 'Ecotourism & Farm Visits', desc: 'Open your farm to tourists interested in coffee origin. Earn 500-1000 ETB per group visit.', color: '#e0f2f1', iconColor: '#00695c', tag: 'Growing market' },
];

export function SideHustlePage() {
  return (
    <div className="page-container">
      <div className="page-hero sidehustle-hero">
        <Sparkles size={40} color="#e65100" />
        <h2>Side Hustle Ideas</h2>
        <p>Grow your income beyond coffee cherry sales</p>
      </div>

      <div className="opportunity-list">
        {opportunities.map((op, i) => (
          <div key={i} className="opportunity-card" style={{ borderLeft: 4px solid  }}>
            <div className="op-icon" style={{ background: op.color }}>
              <op.icon size={28} color={op.iconColor} />
            </div>
            <div className="op-content">
              <div className="op-header">
                <h4>{op.title}</h4>
                <span className="op-tag" style={{ color: op.iconColor, background: op.color }}>{op.tag}</span>
              </div>
              <p>{op.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
