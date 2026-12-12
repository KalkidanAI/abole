interface HomePageProps {
  onNavigate: (page: string) => void;
  location?: string;
}

const dailyTips = [
  'Check your EU DR compliance status in the Profile section to ensure export readiness.',
  'Early detection of Leaf Rust can save up to 30% of your harvest. Inspect leaves weekly.',
  'Shade trees reduce temperature stress on coffee plants during dry seasons.',
  'Prune dead branches after harvest to improve airflow and reduce fungal disease.',
  'Healthy soil pH for coffee is 6.0-6.5. Test your soil every season.',
];

const features = [
  { id: 'camera',      label: 'Camera',      emoji: '📷', color: '#e8f0fe', textColor: '#1a73e8' },
  { id: 'profile',     label: 'Profile',     emoji: '👤', color: '#e8f5e9', textColor: '#2e7d32' },
  { id: 'podcast',     label: 'Podcast',     emoji: '🎙️', color: '#f3e5f5', textColor: '#7b1fa2' },
  { id: 'sidehustle',  label: 'Side Hustle', emoji: '✨', color: '#fff3e0', textColor: '#e65100' },
  { id: 'marketplace', label: 'Marketplace', emoji: '🏪', color: '#e0f2f1', textColor: '#00695c' },
];

export function HomePage({ onNavigate, location = 'Jimma, Ethiopia' }: HomePageProps) {
  const tip = dailyTips[new Date().getDay() % dailyTips.length];
  return (
    <div className="home-page">
      <div className="home-greeting">
        <span>🌱</span>
        <span>Your farm in {location} is looking good today.</span>
      </div>
      <div className="feature-grid">
        {features.map(({ id, label, emoji, color, textColor }) => (
          <button key={id} className="feature-card" style={{ background: color }} onClick={() => onNavigate(id)}>
            <span style={{ fontSize: '2.2rem' }}>{emoji}</span>
            <span style={{ color: textColor }}>{label}</span>
          </button>
        ))}
      </div>
      <div className="daily-tip-card">
        <h3>💡 Daily Tip</h3>
        <p>{tip}</p>
      </div>
    </div>
  );
}