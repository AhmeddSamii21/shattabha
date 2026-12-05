import React, { useState, useEffect } from 'react';
import type { Designer } from '../data/designers';
import { DESIGNERS } from '../data/designers';
import { SvgIcon } from './SvgIcon';

interface DesignersListProps {
  onNavigate?: (route: string) => void;
}

export const DesignersList: React.FC<DesignersListProps> = ({ onNavigate }) => {
  const [searchName, setSearchName] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [maxBudget, setMaxBudget] = useState(3000);
  const [sortBy, setSortBy] = useState('rating');
  const [selectedMinRating, setSelectedMinRating] = useState('');
  const [deliveryTimeFilter, setDeliveryTimeFilter] = useState<'الكل' | 'عادي' | 'مستعجل'>('الكل');
  const [selectedDesignerModal, setSelectedDesignerModal] = useState<Designer | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    const cityParam = params.get('city');
    const styleParam = params.get('style');
    const budgetParam = params.get('maxBudget');
    const qParam = params.get('q');
    if (cityParam) setSelectedCity(cityParam);
    if (styleParam) setSelectedStyle(styleParam);
    if (budgetParam) setMaxBudget(Number(budgetParam));
    if (qParam) setSearchName(qParam);
  }, []);

  React.useEffect(() => {
    if (!selectedDesignerModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDesignerModal(null);
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedDesignerModal]);

  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];
  const stylesList = ['مودرن', 'كلاسيك', 'نيوكلاسيك', 'بوهو', 'مينيمال', 'سكاندينافي'];

  const filteredDesigners = DESIGNERS.filter((d) => {
    const q = searchName.trim().toLowerCase();
    if (q && !d.name.toLowerCase().includes(q) && !d.bio.toLowerCase().includes(q)) return false;
    if (selectedCity && d.city.trim() !== selectedCity.trim()) return false;
    if (selectedStyle && !d.styles.map((s) => s.trim()).includes(selectedStyle.trim())) return false;
    if (d.pricePerSqm >= maxBudget) return false;
    if (selectedMinRating) {
      const minR = Number(selectedMinRating.replace('+', ''));
      if (d.rating < minR) return false;
    }
    if (deliveryTimeFilter !== 'الكل') {
      if (deliveryTimeFilter === 'عادي') {
        // التنفيذ العادي: التسليم خلال نافزة التنفيذ الطبيعية (30-60 يوم)
        if (d.deliveryTimeNormal > 60) return false;
      }
      if (deliveryTimeFilter === 'مستعجل') {
        // التنفيذ المستعجل: تقديم التسليم الأسرع خلال نافزة التنفيذ (15-30 يوم)
        if (d.deliveryTimeUrgent > 30) return false;
      }
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price-asc') return a.pricePerSqm - b.pricePerSqm;
    if (sortBy === 'price-desc') return b.pricePerSqm - a.pricePerSqm;
    if (sortBy === 'experience') return b.yearsExperience - a.yearsExperience;
    return 0;
  });

  const resetFilters = () => {
    setSearchName(''); setSelectedCity(''); setSelectedStyle('');
    setMaxBudget(3000); setSortBy('rating'); setSelectedMinRating('');
    setDeliveryTimeFilter('الكل');
  };

  const hasActiveFilters = !!(
    selectedCity ||
    selectedStyle ||
    searchName ||
    maxBudget < 3000 ||
    selectedMinRating ||
    deliveryTimeFilter !== 'الكل'
  );

  return (
    <div className="designers-page">
      <div className="container">
        <div className="page-header reveal">
          <h2>المصممون المتاحون لخدمتك</h2>
          <p>تصفح أفضل مصممي الديكور والتشطيب في مصر وقارن بينهم حسب المدينة والستايل والسعر</p>
        </div>

        <div className="designers-layout">
          <aside className="filters-sidebar reveal reveal-delay-1">
            <div className="filters-header">
              <h3><SvgIcon name="sliders" className="sm-icon" />تصفية النتائج</h3>
              {hasActiveFilters && <button className="reset-filters-btn" onClick={resetFilters}>مسح الكل</button>}
            </div>

            <div className="filter-group">
              <label htmlFor="filter-search">ابحث بالاسم أو الوصف</label>
              <input id="filter-search" type="text" placeholder="اكتب اسم المصمم..." value={searchName} onChange={(e) => setSearchName(e.target.value)} className="filter-input" />
            </div>

            <div className="filter-group">
              <label htmlFor="filter-city">المدينة</label>
              <select id="filter-city" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="filter-select">
                <option value="">كل المدن</option>
                {cities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-style">الستايل المفضل</label>
              <select id="filter-style" value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)} className="filter-select">
                <option value="">كل الستايلات</option>
                {stylesList.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-budget">الحد الأقصى للسعر: <span className="budget-val">{maxBudget.toLocaleString()} ج.م</span></label>
              <input id="filter-budget" type="range" min="1000" max="3000" step="100" value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))} className="filter-range" />
              <div className="range-labels"><span>1,000 ج.م</span><span>3,000 ج.م</span></div>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-sort">ترتيب حسب</label>
              <select id="filter-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
                <option value="rating">الأعلى تقييماً</option>
                <option value="price-asc">الأقل سعراً أولاً</option>
                <option value="price-desc">الأعلى سعراً أولاً</option>
                <option value="experience">الأكثر خبرة</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-rating">أقل تقييم مطلوب</label>
              <select id="filter-rating" value={selectedMinRating} onChange={(e) => setSelectedMinRating(e.target.value)} className="filter-select">
                <option value="">أي تقييم</option>
                <option value="4.0">4.0+</option>
                <option value="4.5">4.5+</option>
                <option value="4.7">4.7+</option>
                <option value="4.9">4.9+</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-delivery-time">زمن التنفيذ</label>
              <select
                id="filter-delivery-time"
                value={deliveryTimeFilter}
                onChange={(e) => setDeliveryTimeFilter(e.target.value as any)}
                className="filter-select"
              >
                <option value="الكل">الكل</option>
                <option value="عادي">عادي</option>
                <option value="مستعجل">مستعجل</option>
              </select>
            </div>
          </aside>

          <main className="designers-main reveal reveal-delay-2">
            <div className="results-count-bar">
              <span>تم العثور على <strong>{filteredDesigners.length}</strong> مصمم يطابق خياراتك</span>
            </div>

            {filteredDesigners.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon-wrap"><SvgIcon name="search" className="empty-svg" /></div>
                <h3>للأسف لم نجد نتائج تطابق بحثك</h3>
                <p>جرّب تغيير خيارات التصفية أو قلّل عدد الفلاتر لعرض نتائج أكثر.</p>
                <button className="btn btn-primary" onClick={resetFilters}>مسح كل الفلاتر وإعادة البحث</button>
              </div>
            ) : (
              <div className="designers-grid">
                {filteredDesigners.map((designer, index) => (
                  <article key={designer.id} className={`designer-card reveal reveal-delay-${Math.min(index, 4)}`}>
                    <div className="designer-card-banner">
                      <img 
                        src={designer.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop`} 
                        alt={`صالة تصميم ${designer.name} - ${designer.styles[0]}`}
                        className="designer-banner-image"
                        loading="lazy"
                      />
                      <div className="designer-city-badge"><SvgIcon name="map-pin" className="sm-icon" /><span>{designer.city}</span></div>
                    </div>
                    <div className="designer-card-content">
                      <div className="designer-header-row">
                        <h3>{designer.name}</h3>
                        <div className="rating-badge"><SvgIcon name="star" className="star-icon" /><span>{designer.rating}</span><span className="reviews-count">({designer.reviewsCount})</span></div>
                      </div>
                      <p className="designer-bio-snippet">{designer.bio}</p>
                      <div className="designer-styles-tags">{designer.styles.map((st) => <span key={st} className="tag">{st}</span>)}</div>
                      <div className="designer-price-row">
                        <div className="price-info">
                          <span className="price-label">سعر المتر:</span>
                          <span className="price-value">{designer.pricePerSqm.toLocaleString()} ج.م / م²</span>
                        </div>
                        <button className="btn btn-primary btn-sm btn-block" onClick={() => onNavigate?.(`/designers/${designer.id}`)}>التفاصيل والتواصل</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {selectedDesignerModal && (
        <div className="modal-backdrop" onClick={() => setSelectedDesignerModal(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close-btn" onClick={() => setSelectedDesignerModal(null)} aria-label="إغلاق النافذة"><SvgIcon name="x" className="icon" /><span>إغلاق</span></button>
            <div className="modal-header">
              <h2>{selectedDesignerModal.name}</h2>
              <div className="modal-meta-row">
                <span className="tag city-tag"><SvgIcon name="map-pin" className="sm-icon" />{selectedDesignerModal.city}</span>
                <span className="rating-badge"><SvgIcon name="star" className="star-icon" />{selectedDesignerModal.rating} ({selectedDesignerModal.reviewsCount} تقييم)</span>
                <span className="exp-tag">خبرة {selectedDesignerModal.yearsExperience} سنوات</span>
              </div>
            </div>
            <div className="modal-body">
                <div className="modal-room-preview">
                  <img 
                    src={selectedDesignerModal.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop`} 
                    alt={`صالة تصميم ${selectedDesignerModal.name} - ${selectedDesignerModal.styles[0]}`}
                    className="modal-image"
                    loading="lazy"
                  />
                </div>
              <div className="modal-section-block"><h4>نبذة عن المصمم</h4><p>{selectedDesignerModal.bio}</p></div>
              <div className="modal-section-block"><h4>الأنماط المتقنة</h4><div className="designer-styles-tags">{selectedDesignerModal.styles.map((st) => <span key={st} className="tag">{st}</span>)}</div></div>
              <div className="modal-section-block"><h4>الخدمات المقدمة</h4><ul className="modal-services-list">{selectedDesignerModal.services.map((srv, idx) => <li key={idx}><SvgIcon name="check" className="check-icon" />{srv.replace(/الإسكندنافي/g, 'سكاندينافي')}</li>)}</ul></div>
              <div className="modal-section-block"><h4>نطاق العمل والمناطق</h4><div className="designer-styles-tags">{selectedDesignerModal.areas.map((ar) => <span key={ar} className="tag area-tag">{ar}</span>)}</div></div>
              <div className="modal-pricing-box">
                <div><span className="label">سعر المتر التقريبي:</span><span className="value">{selectedDesignerModal.pricePerSqm.toLocaleString()} جنيه / متر مربع</span></div>
                <a href="tel:+201000000000" className="btn btn-primary" onClick={(e) => { e.preventDefault(); alert(`تم تسجيل طلب تواصل مع ${selectedDesignerModal.name}\nالهاتف: 01000000000\nسيتواصل معك المصمم في أقرب وقت ممكن.`); }}>
                  <SvgIcon name="phone" className="btn-icon" />تواصل للحجز الآن
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
