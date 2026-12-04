import React from 'react';
import { SvgIcon } from './SvgIcon';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const isHome = currentRoute === '/' || currentRoute === '#/';
  const isDesigners = currentRoute.startsWith('/designers') || currentRoute.startsWith('#/designers');

  return (
    <header className="site-header">
      <div className="container header-container">
        <button className="logo-area" onClick={() => onNavigate('/')} aria-label="????? - ????????">
          <span className="logo-icon-wrap">
            <SvgIcon name="home" className="logo-svg" />
          </span>
          <span className="logo-wordmark">?????</span>
          <span className="demo-badge">DEMO</span>
        </button>

        <nav className="main-nav" aria-label="?????? ???????">
          <button
            className={`nav-pill ${isHome ? 'active' : ''}`}
            onClick={() => onNavigate('/')}
          >
            ????????
          </button>
          <button
            className={`nav-pill ${isDesigners ? 'active' : ''}`}
            onClick={() => onNavigate('/designers')}
          >
            ?????????? ???????
          </button>
        </nav>
      </div>
    </header>
  );
};
