import { Camera, User, Mic, Sparkles, Store, Home, Sprout } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
  farmerName?: string;
  location?: string;
}

const dailyTips = [
  'Check your EU DR compliance status in the Profile section to ensure export readiness.',
  'Early detection of Leaf Rust can save up to 30% of your harvest. Inspect leaves weekly.',
  'Shade trees reduce temperature stress on coffee plants during dry seasons.',
  'Prune dead branches after harvest to improve airflow and reduce fungal disease.',
  'Healthy soil pH for coffee is 6.0-6.5. Test your soil every season.',
];

export function HomePage({ onNavigate, farmerName = 'Farmer', location = 'Jimma, Ethiopia' }: HomePageProps) {
  const tip = dailyTips[new Date().getDay() % dailyTips.length];

  const features = [
    { id: 'camera', label: 'Camera', icon: Camera, color: '#e8f0fe', iconColor: '#1a73e8' },
    { id: 'profile', label: 'Profile', icon: User, color: '#e8f5e9', iconColor: '#2e7d32' },
    { id: 'podcast', label: 'Podcast', icon: Mic, color: '#f3e5f5', iconColor: '#7b1fa2' },
    { id: 'sidehustle', label: 'Side Hustle', icon: Sparkles, color: '#fff3e0', iconColor: '#e65100' },
    { id: 'marketplace', label: 'Marketplace', icon: Store, color: '#e0f2f1', iconColor: '#00695c' },
  ];

  return (
    <div className="home-page">
      <div className="home-greeting">
        <Sprout size={18} />
        <span>Your farm in {location} is looking good today.</span>
      </div>

      <div className="feature-grid">
        {features.map(({ id, label, icon: Icon, color, iconColor }) => (
          <button
            key={id}
            className="feature-card"
            style={{ background: color }}
            onClick={() => onNavigate(id)}
          >
            <Icon size={40} color={iconColor} strokeWidth={1.5} />
            <span style={{ color: iconColor }}>{label}</span>
          </button>
        ))}
      </div>

      <div className="daily-tip-card">
        <h3>Daily Tip</h3>
        <p>{tip}</p>
      </div>
    </div>
  );
}
