import React from 'react';
import logo from '../../public/logo.webp';
import { getPointsBalance } from '../utils/points';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const isHome = currentRoute === '/' || currentRoute === '#/';
  const isDesigners = currentRoute.startsWith('/designers') || currentRoute.startsWith('#/designers');
  const isMaterials = currentRoute === '/materials' || currentRoute.startsWith('/materials?') || currentRoute.startsWith('#/materials');
  const isBookings = currentRoute.startsWith('/my-bookings') || currentRoute.startsWith('#/my-bookings');
  const [pointsBalance, setPointsBalance] = React.useState<number>(() => getPointsBalance());

  React.useEffect(() => {
    const syncPoints = () => setPointsBalance(getPointsBalance());
    window.addEventListener('shattabha-points-changed', syncPoints);
    window.addEventListener('storage', syncPoints);
    return () => {
      window.removeEventListener('shattabha-points-changed', syncPoints);
      window.removeEventListener('storage', syncPoints);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header-container">
        <button className="logo-area" onClick={() => onNavigate('/')} aria-label="شطّبها - الرئيسية">
          <span className="logo-icon-wrap">
            <img src={logo} alt="شطبها" className="logo-svg" />
          </span>
          <span className="logo-wordmark">شطّبها</span>
          <span className="demo-badge">DEMO</span>
        </button>

        <nav className="main-nav" aria-label="التنقل الرئيسي">
          <button
            className={`nav-pill ${isHome ? 'active' : ''}`}
            onClick={() => onNavigate('/')}
          >
            الرئيسية
          </button>
          <button
            className={`nav-pill ${isDesigners ? 'active' : ''}`}
            onClick={() => onNavigate('/designers')}
          >
            المصممون المعتمدون
          </button>
          <button
            className={`nav-pill ${isMaterials ? 'active' : ''}`}
            onClick={() => onNavigate('/materials')}
          >
            كتالوج الخامات
          </button>
          <button
            className={`nav-pill ${isBookings ? 'active' : ''}`}
            onClick={() => onNavigate('/my-bookings')}
          >
            حجوزاتي
          </button>
        </nav>

        <div className="points-pill-wrap">
          <span className="points-pill">
            <svg className="sm-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>نقاطي: {pointsBalance}</span>
          </span>
        </div>
      </div>
    </header>
  );
};