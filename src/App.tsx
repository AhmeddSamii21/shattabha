import { Home } from './components/Home';
import { DesignersList } from './components/DesignersList';
import { DesignerDetail } from './pages/DesignerDetail';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BubblesBackground } from './components/BubblesBackground';
import React from 'react';

interface AppProps {
  initialRoute?: string;
}

const normalizeRoute = (hash: string): string => {
  if (!hash) return '/';
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!raw || raw === '/') return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
};

export const App: React.FC<AppProps> = ({ initialRoute = '/' }) => {
  const [currentRoute, setCurrentRoute] = React.useState<string>(normalizeRoute(initialRoute));

  React.useEffect(() => {
    const checkRoute = () => {
      setCurrentRoute(normalizeRoute(window.location.hash));
    };
    checkRoute();
    window.addEventListener('hashchange', checkRoute);
    return () => window.removeEventListener('hashchange', checkRoute);
  }, []);

  const navigate = (route: string) => {
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const detailMatch = currentRoute.match(/^\/designers\/([^/?]+)/);
  const isDesignersList = currentRoute === '/designers' || currentRoute.startsWith('/designers?');

  return (
    <div className="app-root">
      <BubblesBackground />
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="page-content">
        {detailMatch ? (
          <DesignerDetail designerId={decodeURIComponent(detailMatch[1])} onNavigate={navigate} />
        ) : isDesignersList ? (
          <DesignersList onNavigate={navigate} />
        ) : (
          <Home onNavigate={navigate} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
