import { Home } from './components/Home';
import { DesignersList } from './components/DesignersList';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BubblesBackground } from './components/BubblesBackground';
import React from 'react';

interface AppProps {
  initialRoute?: string;
}

export const App: React.FC<AppProps> = ({ initialRoute = '/' }) => {
  const [currentRoute, setCurrentRoute] = React.useState<string>(initialRoute);

  React.useEffect(() => {
    const checkRoute = () => {
      const hash = window.location.hash;
      let route = hash.startsWith('#/') ? hash : hash.startsWith('#') ? hash : '/';
      // Normalize #/ to / so Home page renders correctly
      if (route === '#/') route = '/';
      setCurrentRoute(route);
    };
    checkRoute();
    window.addEventListener('hashchange', checkRoute);
    return () => window.removeEventListener('hashchange', checkRoute);
  }, []);

  const navigate = (route: string) => {
    window.location.hash = route;
  };

  return (
    <div className="app-root">
      <BubblesBackground />
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="page-content">
        {currentRoute === '/' ? (
          <Home onNavigate={navigate} />
        ) : (
          <DesignersList />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
