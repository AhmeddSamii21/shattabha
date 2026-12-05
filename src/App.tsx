import { Home } from './components/Home';
import { DesignersList } from './components/DesignersList';
import { DesignerDetail } from './pages/DesignerDetail';
import { MyBookings } from './pages/MyBookings';
import { Materials } from './pages/Materials';
import { QuoteRequest } from './components/QuoteRequest';
import { DesignersMap } from './components/DesignersMap';
import { FurnitureTracking } from './components/FurnitureTracking';
import { Notifications } from './components/Notifications';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BubblesBackground } from './components/BubblesBackground';
import type { MaterialTier } from './data/materials';
import { useI18n } from './i18n';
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
  const { isEn } = useI18n();
  const [currentRoute, setCurrentRoute] = React.useState<string>(normalizeRoute(initialRoute));
  const [materialTier, setMaterialTier] = React.useState<MaterialTier>('عادي');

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
  const isMyBookings = currentRoute === '/my-bookings' || currentRoute.startsWith('/my-bookings?');
  const isMaterials = currentRoute === '/materials' || currentRoute.startsWith('/materials?');
  const isQuoteRequest = currentRoute === '/quote-request';
  const isDesignersMap = currentRoute === '/map';
  const isFurnitureTracking = currentRoute === '/tracking';
  const isNotifications = currentRoute === '/notifications';

  return (
    <div className="app-root" dir={isEn ? 'ltr' : 'rtl'}>
      <BubblesBackground />
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="page-content">
        {isQuoteRequest ? (
          <QuoteRequest onNavigate={navigate} />
        ) : isDesignersMap ? (
          <DesignersMap onNavigate={navigate} />
        ) : isFurnitureTracking ? (
          <FurnitureTracking onNavigate={navigate} />
        ) : isNotifications ? (
          <Notifications onNavigate={navigate} />
        ) : isMaterials ? (
          <Materials onAddToCalculator={setMaterialTier} materialTier={materialTier} />
        ) : detailMatch ? (
          <DesignerDetail
            designerId={decodeURIComponent(detailMatch[1])}
            onNavigate={navigate}
            materialTier={materialTier}
            onMaterialTierChange={setMaterialTier}
          />
        ) : isMyBookings ? (
          <MyBookings onNavigate={navigate} />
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
