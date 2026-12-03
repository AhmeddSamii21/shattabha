import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-col">
          <div className="footer-logo">
            <h3>شطبها</h3>
            <span className="demo-badge">DEMO</span>
          </div>
          <p className="footer-desc">
            منصتك الأولى لاختيار أفضل مصممي الديكور وشركات التشطيب في مصر. شطب بيتك على ذوقك وبأفضل الأسعار.
          </p>
        </div>
        <div className="footer-col">
          <h4>روابط سريعة</h4>
          <ul>
            <li><a href="#/">الرئيسية</a></li>
            <li><a href="#/designers">استوديوهات التصميم</a></li>
            <li><a href="#/designers?style=مودرن">ديكورات مودرن</a></li>
            <li><a href="#/designers?style=كلاسيك">ديكورات كلاسيك</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>المدن الرئيسية</h4>
          <ul>
            <li>القاهرة الجديدة والتجمع</li>
            <li>الشيخ زايد و6 أكتوبر</li>
            <li>الإسكندرية</li>
            <li>مدينة نصر ومصر الجديدة</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 شطبها (Shattabha). جميع الحقوق محفوظة - المرحلة التجريبية (Demo Foundation).</p>
        </div>
      </div>
    </footer>
  );
};
