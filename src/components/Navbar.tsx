import React from 'react';
import logo from '../../public/logo.webp';
import { getPointsBalance } from '../utils/points';
import { useI18n } from '../i18n';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const { lang, setLang, t, num } = useI18n();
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
        <button
          className="logo-area"
          onClick={() => onNavigate('/')}
          aria-label={t('شطّبها - الرئيسية', 'Shattabha - Home')}
        >
          <span className="logo-icon-wrap">
            <img src={logo} alt={t('شطبها', 'Shattabha')} className="logo-svg" />
          </span>
          <span className="logo-wordmark">{t('شطّبها', 'Shattabha')}</span>
          <span className="demo-badge">DEMO</span>
        </button>

        <nav className="main-nav" aria-label={t('التنقل الرئيسي', 'Main navigation')}>
          <button
            className={`nav-pill ${isHome ? 'active' : ''}`}
            onClick={() => onNavigate('/')}
          >
            {t('الرئيسية', 'Home')}
          </button>
          <button
            className={`nav-pill ${isDesigners ? 'active' : ''}`}
            onClick={() => onNavigate('/designers')}
          >
            {t('المصممون المعتمدون', 'Certified Designers')}
          </button>
          <button
            className={`nav-pill ${isMaterials ? 'active' : ''}`}
            onClick={() => onNavigate('/materials')}
          >
            {t('كتالوج الخامات', 'Materials Catalog')}
          </button>
          <button
            className={`nav-pill ${isBookings ? 'active' : ''}`}
            onClick={() => onNavigate('/my-bookings')}
          >
            {t('حجوزاتي', 'My Bookings')}
          </button>
        </nav>

        <div className="header-actions">
          <div className="points-pill-wrap">
            <span className="points-pill">
              <svg className="sm-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <span>{t('نقاطي:', 'My Points:')} {num(pointsBalance)}</span>
            </span>
          </div>

          <div className="lang-toggle" role="group" aria-label={t('اختيار اللغة', 'Language selection')}>
            <button
              type="button"
              className={`lang-btn ${lang === 'ar' ? 'active' : ''}`}
              onClick={() => setLang('ar')}
              aria-pressed={lang === 'ar'}
            >
              عربي
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
