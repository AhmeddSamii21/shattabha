import React from 'react';
import logo from '../../public/logo.webp';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const isHome = currentRoute === '/' || currentRoute === '#/';
  const isDesigners = currentRoute.startsWith('/designers') || currentRoute.startsWith('#/designers');
  const isBookings = currentRoute.startsWith('/my-bookings') || currentRoute.startsWith('#/my-bookings');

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
            className={`nav-pill ${isBookings ? 'active' : ''}`}
            onClick={() => onNavigate('/my-bookings')}
          >
            حجوزاتي
          </button>
        </nav>
      </div>
    </header>
  );
};