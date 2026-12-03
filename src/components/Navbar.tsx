import React from 'react';
import { SvgIcon } from './SvgIcon';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  return (
    <header className="site-header">
      <div className="container header-container">
        <div className="logo-area" onClick={() => onNavigate('/')} style={{ cursor: 'pointer' }}>
          <div className="logo-icon-wrap">
            <SvgIcon name="home" className="logo-svg" />
          </div>
          <div className="logo-text-group">
            <div className="site-title">شطبها</div>
            <span className="demo-badge">DEMO</span>
          </div>
        </div>
        <nav className="main-nav">
          <button 
            className={`nav-link ${currentRoute === '/' ? 'active' : ''}`}
            onClick={() => onNavigate('/')}
          >
            الرئيسية
          </button>
          <button 
            className={`nav-link ${currentRoute === '/designers' ? 'active' : ''}`}
            onClick={() => onNavigate('/designers')}
          >
            استوديوهات التصميم
          </button>
        </nav>
      </div>
    </header>
  );
};
