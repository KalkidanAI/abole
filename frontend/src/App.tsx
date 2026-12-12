import { useState } from 'react';
import { Header } from './components/Header';
import { ImageUpload } from './components/ImageUpload';
import { PredictionResult } from './components/PredictionResult';
import { DiseaseInfoCard } from './components/DiseaseInfoCard';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { PodcastPage } from './pages/PodcastPage';
import { SideHustlePage } from './pages/SideHustlePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { predictImage } from './services/api';
import type { PredictionResponse } from './types';
import { Home, Camera, Lightbulb, Sprout, Store, User } from 'lucide-react';

type Page = 'home' | 'camera' | 'podcast' | 'sidehustle' | 'marketplace' | 'profile';

const navItems: { id: Page; label: string; icon: typeof Home }[] = [
  { id: 'home',        label: 'Home',   icon: Home },
  { id: 'camera',      label: 'Cam',    icon: Camera },
  { id: 'podcast',     label: 'Tips',   icon: Lightbulb },
  { id: 'sidehustle',  label: 'Grow',   icon: Sprout },
  { id: 'marketplace', label: 'Market', icon: Store },
  { id: 'profile',     label: 'Profile',icon: User },
];

function CameraPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setIsLoading(true);
    setError(null);
    try {
      const response = await predictImage(selectedFile);
      setResult(response);
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const resp = err as { response?: { data?: { detail?: string }; status?: number } };
        if (resp.response?.status === 401) setError('Authentication failed. Check API key configuration.');
        else if (resp.response?.data?.detail) setError(resp.response.data.detail);
        else setError('Failed to analyze image. Please try again.');
      } else {
        setError('Could not connect to the server. Make sure the backend is running.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-container">
      <ImageUpload onImageSelected={handleImageSelected} onAnalyze={handleAnalyze} isLoading={isLoading} selectedImage={previewUrl} />
      {isLoading && (
        <div className="loading-indicator">
          <div className="spinner" />
          <p>Analyzing leaf image...</p>
        </div>
      )}
      {error && (
        <div className="error-container">
          <p className="error-text">{error}</p>
          <button className="btn btn-secondary" onClick={() => setError(null)}>Dismiss</button>
        </div>
      )}
      {result && (
        <div className="results-container">
          <PredictionResult result={result} />
          <DiseaseInfoCard info={result.disease_info} disclaimer={result.disclaimer} />
        </div>
      )}
    </div>
  );
}

function App() {
  const [page, setPage] = useState<Page>('home');

  const renderPage = () => {
    switch (page) {
      case 'home':        return <HomePage onNavigate={(p) => setPage(p as Page)} />;
      case 'camera':      return <CameraPage />;
      case 'podcast':     return <PodcastPage />;
      case 'sidehustle':  return <SideHustlePage />;
      case 'marketplace': return <MarketplacePage />;
      case 'profile':     return <ProfilePage />;
      default:            return <HomePage onNavigate={(p) => setPage(p as Page)} />;
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          {renderPage()}
        </div>
      </main>
      <nav className="bottom-nav">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={
av-item }
            onClick={() => setPage(id)}
          >
            <Icon size={22} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
