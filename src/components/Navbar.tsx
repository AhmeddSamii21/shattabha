import React from 'react';
import logo from '../../public/logo.webp';
import { getPointsBalance } from '../utils/points';
import { NOTIFICATIONS_EVENT_NAME, getUnreadCount } from '../utils/notifications';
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
  const isQuoteRequest = currentRoute === '/quote-request' || currentRoute.startsWith('#/quote-request');
  const isDesignersMap = currentRoute === '/map' || currentRoute.startsWith('#/map');
  const isFurnitureTracking = currentRoute === '/tracking' || currentRoute.startsWith('#/tracking');
  const isNotifications = currentRoute === '/notifications' || currentRoute.startsWith('#/notifications');
  const [pointsBalance, setPointsBalance] = React.useState<number>(() => getPointsBalance());
  const [unreadCount, setUnreadCount] = React.useState<number>(() => getUnreadCount());

  React.useEffect(() => {
    const syncPoints = () => setPointsBalance(getPointsBalance());
    const syncUnread = () => setUnreadCount(getUnreadCount());
    window.addEventListener('shattabha-points-changed', syncPoints);
    window.addEventListener(NOTIFICATIONS_EVENT_NAME, syncUnread);
    window.addEventListener('storage', syncPoints);
    window.addEventListener('storage', syncUnread);
    return () => {
      window.removeEventListener('shattabha-points-changed', syncPoints);
      window.removeEventListener(NOTIFICATIONS_EVENT_NAME, syncUnread);
      window.removeEventListener('storage', syncPoints);
      window.removeEventListener('storage', syncUnread);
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
          <button
            className={`nav-pill ${isQuoteRequest ? 'active' : ''}`}
            onClick={() => onNavigate('/quote-request')}
          >
            {t('طلب عرض سعر', 'Request Quote')}
          </button>
          <button
            className={`nav-pill ${isDesignersMap ? 'active' : ''}`}
            onClick={() => onNavigate('/map')}
          >
            {t('خريطة المصممين', 'Designers Map')}
          </button>
          <button
            className={`nav-pill ${isFurnitureTracking ? 'active' : ''}`}
            onClick={() => onNavigate('/tracking')}
          >
            {t('تتبع الشحن', 'Track Shipment')}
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

          <div className="notifications-wrap">
            <button
              type="button"
              className={`bell-btn ${isNotifications ? 'active' : ''}`}
              onClick={() => onNavigate('/notifications')}
              aria-label={t('الإشعارات', 'Notifications')}
              aria-describedby="notifications-badge"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              {unreadCount > 0 && (
                <span className="notifications-badge" id="notifications-badge">
                  {unreadCount}
                </span>
              )}
            </button>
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
