import React from 'react';
import { useI18n } from '../i18n';

export const Footer: React.FC = () => {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-col">
          <p className="footer-desc">
            {t(
              'منصتك الأولى لاختيار أفضل مصممي الديكور وشركات التشطيب في مصر. شطب بيتك على ذوقك وبأفضل الأسعار.',
              'Your first destination for choosing the best interior designers and finishing companies in Egypt. Finish your home your way, at the best prices.'
            )}
          </p>
        </div>
        <div className="footer-col">
          <h4>{t('روابط سريعة', 'Quick Links')}</h4>
          <ul>
            <li><a href="#/">{t('الرئيسية', 'Home')}</a></li>
            <li><a href="#/designers">{t('استوديوهات التصميم', 'Design Studios')}</a></li>
            <li><a href="#/designers?style=مودرن">{t('ديكورات مودرن', 'Modern Decor')}</a></li>
            <li><a href="#/designers?style=كلاسيك">{t('ديكورات كلاسيك', 'Classic Decor')}</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t('المدن الرئيسية', 'Main Cities')}</h4>
          <ul>
            <li>{t('القاهرة الجديدة والتجمع', 'New Cairo & the Fifth Settlement')}</li>
            <li>{t('الشيخ زايد و6 أكتوبر', 'Sheikh Zayed & 6th of October')}</li>
            <li>{t('الإسكندرية', 'Alexandria')}</li>
            <li>{t('المعادي ومصر الجديدة', 'Maadi & Heliopolis')}</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>
            {t(
              '© 2026 شطبها (Shattabha). جميع الحقوق محفوظة - المرحلة التجريبية (Demo Foundation).',
              '© 2026 Shattabha. All rights reserved — Demo Foundation.'
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
