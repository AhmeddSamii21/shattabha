import React, { useState, useEffect } from 'react';
import type { Designer } from '../data/designers';
import { DESIGNERS } from '../data/designers';
import { SvgIcon } from './SvgIcon';
import { designerTranslitOf, useI18n } from '../i18n';

interface DesignersListProps {
  onNavigate?: (route: string) => void;
}

export const DesignersList: React.FC<DesignersListProps> = ({ onNavigate }) => {
  const {
    isEn,
    t,
    num,
    perSqm,
    city,
    style,
    designer: designerLabel,
    designerBio,
    designerServices,
    area
  } = useI18n();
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
    if (q) {
      const translit = (designerTranslitOf(d.name) ?? '').toLowerCase();
      const matches =
        d.name.toLowerCase().includes(q) ||
        d.bio.toLowerCase().includes(q) ||
        translit.includes(q);
      if (!matches) return false;
    }
    if (selectedCity && d.city.trim() !== selectedCity.trim()) return false;
    if (selectedStyle && !d.styles.map((s) => s.trim()).includes(selectedStyle.trim())) return false;
    if (d.pricePerSqm >= maxBudget) return false;
    if (selectedMinRating) {
      const minR = Number(selectedMinRating.replace('+', ''));
      if (d.rating < minR) return false;
    }
    if (deliveryTimeFilter !== 'الكل') {
      if (deliveryTimeFilter === 'عادي') {
        // Standard execution: delivery within the normal window (30-60 days).
        if (d.deliveryTimeNormal > 60) return false;
      }
      if (deliveryTimeFilter === 'مستعجل') {
        // Urgent execution: faster delivery within the urgent window (15-30 days).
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

  const budgetLabel = (value: number) => (isEn ? `${num(value)} EGP` : `${num(value)} ج.م`);

  return (
    <div className="designers-page">
      <div className="container">
        <div className="page-header reveal">
          <h2>{t('المصممون المتاحون لخدمتك', 'Designers Available to Serve You')}</h2>
          <p>{t('تصفح أفضل مصممي الديكور والتشطيب في مصر وقارن بينهم حسب المدينة والستايل والسعر', 'Browse the best interior designers and finishing experts in Egypt and compare them by city, style, and price.')}</p>
        </div>

        <div className="designers-layout">
          <aside className="filters-sidebar reveal reveal-delay-1">
            <div className="filters-header">
              <h3><SvgIcon name="sliders" className="sm-icon" />{t('تصفية النتائج', 'Filter Results')}</h3>
              {hasActiveFilters && <button className="reset-filters-btn" onClick={resetFilters}>{t('مسح الكل', 'Clear All')}</button>}
            </div>

            <div className="filter-group">
              <label htmlFor="filter-search">{t('ابحث بالاسم أو الوصف', 'Search by Name or Description')}</label>
              <input id="filter-search" type="text" placeholder={t('اكتب اسم المصمم...', 'Type a designer name...')} value={searchName} onChange={(e) => setSearchName(e.target.value)} className="filter-input" />
            </div>

            <div className="filter-group">
              <label htmlFor="filter-city">{t('المدينة', 'City')}</label>
              <select id="filter-city" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="filter-select">
                <option value="">{t('كل المدن', 'All Cities')}</option>
                {cities.map((c) => <option key={c} value={c}>{city(c)}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-style">{t('الستايل المفضل', 'Preferred Style')}</label>
              <select id="filter-style" value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)} className="filter-select">
                <option value="">{t('كل الستايلات', 'All Styles')}</option>
                {stylesList.map((s) => <option key={s} value={s}>{style(s)}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-budget">{t('الحد الأقصى للسعر:', 'Max Price:')} <span className="budget-val">{budgetLabel(maxBudget)}</span></label>
              <input id="filter-budget" type="range" min="1000" max="3000" step="100" value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))} className="filter-range" />
              <div className="range-labels"><span>{budgetLabel(1000)}</span><span>{budgetLabel(3000)}</span></div>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-sort">{t('ترتيب حسب', 'Sort By')}</label>
              <select id="filter-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
                <option value="rating">{t('الأعلى تقييماً', 'Highest Rated')}</option>
                <option value="price-asc">{t('الأقل سعراً أولاً', 'Lowest Price First')}</option>
                <option value="price-desc">{t('الأعلى سعراً أولاً', 'Highest Price First')}</option>
                <option value="experience">{t('الأكثر خبرة', 'Most Experienced')}</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-rating">{t('أقل تقييم مطلوب', 'Minimum Rating')}</label>
              <select id="filter-rating" value={selectedMinRating} onChange={(e) => setSelectedMinRating(e.target.value)} className="filter-select">
                <option value="">{t('أي تقييم', 'Any Rating')}</option>
                <option value="4.0">4.0+</option>
                <option value="4.5">4.5+</option>
                <option value="4.7">4.7+</option>
                <option value="4.9">4.9+</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-delivery-time">{t('زمن التنفيذ', 'Delivery Time')}</label>
              <select
                id="filter-delivery-time"
                value={deliveryTimeFilter}
                onChange={(e) => setDeliveryTimeFilter(e.target.value as 'الكل' | 'عادي' | 'مستعجل')}
                className="filter-select"
              >
                <option value="الكل">{t('الكل', 'All')}</option>
                <option value="عادي">{t('عادي', 'Standard')}</option>
                <option value="مستعجل">{t('مستعجل', 'Urgent')}</option>
              </select>
            </div>
          </aside>

          <main className="designers-main reveal reveal-delay-2">
            <div className="results-count-bar">
              <span>{t('تم العثور على ', 'Found ')}<strong>{filteredDesigners.length}</strong>{t(' مصمم يطابق خياراتك', ' designers matching your criteria')}</span>
            </div>

            {filteredDesigners.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon-wrap"><SvgIcon name="search" className="empty-svg" /></div>
                <h3>{t('للأسف لم نجد نتائج تطابق بحثك', 'Sorry, we found no matching results')}</h3>
                <p>{t('جرّب تغيير خيارات التصفية أو قلّل عدد الفلاتر لعرض نتائج أكثر.', 'Try changing the filters or reducing their number to see more results.')}</p>
                <button className="btn btn-primary" onClick={resetFilters}>{t('مسح كل الفلاتر وإعادة البحث', 'Clear all filters and search again')}</button>
              </div>
            ) : (
              <div className="designers-grid">
                {filteredDesigners.map((designer, index) => (
                  <article key={designer.id} className={`designer-card reveal reveal-delay-${Math.min(index, 4)}`}>
                    <div className="designer-card-banner">
                      <img 
                        src={designer.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop`} 
                        alt={t(
                          `صالة تصميم ${designer.name} - ${designer.styles[0]}`,
                          `Interior design by ${designerTranslitOf(designer.name) ?? designer.name} - ${style(designer.styles[0])}`
                        )}
                        className="designer-banner-image"
                        loading="lazy"
                      />
                      <div className="designer-city-badge"><SvgIcon name="map-pin" className="sm-icon" /><span>{city(designer.city)}</span></div>
                    </div>
                    <div className="designer-card-content">
                      <div className="designer-header-row">
                        <h3>{designerLabel(designer.name)}</h3>
                        <div className="rating-badge"><SvgIcon name="star" className="star-icon" /><span>{designer.rating}</span><span className="reviews-count">({num(designer.reviewsCount)})</span></div>
                      </div>
                      <p className="designer-bio-snippet">{designerBio(designer)}</p>
                      <div className="designer-styles-tags">{designer.styles.map((st) => <span key={st} className="tag">{style(st)}</span>)}</div>
                      <div className="designer-price-row">
                        <div className="price-info">
                          <span className="price-label">{t('سعر المتر:', 'Price per m²:')}</span>
                          <span className="price-value">{perSqm(designer.pricePerSqm)}</span>
                        </div>
                        <button className="btn btn-primary btn-sm btn-block" onClick={() => onNavigate?.(`/designers/${designer.id}`)}>{t('التفاصيل والتواصل', 'Details & Contact')}</button>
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
            <button type="button" className="modal-close-btn" onClick={() => setSelectedDesignerModal(null)} aria-label={t('إغلاق النافذة', 'Close window')}><SvgIcon name="x" className="icon" /><span>{t('إغلاق', 'Close')}</span></button>
            <div className="modal-header">
              <h2>{designerLabel(selectedDesignerModal.name)}</h2>
              <div className="modal-meta-row">
                <span className="tag city-tag"><SvgIcon name="map-pin" className="sm-icon" />{city(selectedDesignerModal.city)}</span>
                <span className="rating-badge"><SvgIcon name="star" className="star-icon" />{selectedDesignerModal.rating} ({t(`${selectedDesignerModal.reviewsCount} تقييم`, `${num(selectedDesignerModal.reviewsCount)} reviews`)})</span>
                <span className="exp-tag">{t(`خبرة ${selectedDesignerModal.yearsExperience} سنوات`, `${num(selectedDesignerModal.yearsExperience)} years experience`)}</span>
              </div>
            </div>
            <div className="modal-body">
                <div className="modal-room-preview">
                  <img 
                    src={selectedDesignerModal.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop`} 
                    alt={t(
                      `صالة تصميم ${selectedDesignerModal.name} - ${selectedDesignerModal.styles[0]}`,
                      `Interior design by ${designerTranslitOf(selectedDesignerModal.name) ?? selectedDesignerModal.name} - ${style(selectedDesignerModal.styles[0])}`
                    )}
                    className="modal-image"
                    loading="lazy"
                  />
                </div>
              <div className="modal-section-block"><h4>{t('نبذة عن المصمم', 'About the Designer')}</h4><p>{designerBio(selectedDesignerModal)}</p></div>
              <div className="modal-section-block"><h4>{t('الأنماط المتقنة', 'Mastered Styles')}</h4><div className="designer-styles-tags">{selectedDesignerModal.styles.map((st) => <span key={st} className="tag">{style(st)}</span>)}</div></div>
              <div className="modal-section-block"><h4>{t('الخدمات المقدمة', 'Services Offered')}</h4><ul className="modal-services-list">{designerServices(selectedDesignerModal).map((srv, idx) => <li key={idx}><SvgIcon name="check" className="check-icon" />{srv}</li>)}</ul></div>
              <div className="modal-section-block"><h4>{t('نطاق العمل والمناطق', 'Work Scope & Areas')}</h4><div className="designer-styles-tags">{selectedDesignerModal.areas.map((ar) => <span key={ar} className="tag area-tag">{area(ar)}</span>)}</div></div>
              <div className="modal-pricing-box">
                <div><span className="label">{t('سعر المتر التقريبي:', 'Approx. price per m²:')}</span><span className="value">{t(`${num(selectedDesignerModal.pricePerSqm)} جنيه / متر مربع`, `${num(selectedDesignerModal.pricePerSqm)} EGP / m²`)}</span></div>
                <a href="tel:+201000000000" className="btn btn-primary" onClick={(e) => { e.preventDefault(); alert(t(
                  `تم تسجيل طلب تواصل مع ${selectedDesignerModal.name}\nالهاتف: 01000000000\nسيتواصل معك المصمم في أقرب وقت ممكن.`,
                  `A contact request has been recorded for ${designerTranslitOf(selectedDesignerModal.name) ?? selectedDesignerModal.name}.\nPhone: 01000000000\nThe designer will contact you as soon as possible.`
                )); }}>
                  <SvgIcon name="phone" className="btn-icon" />{t('تواصل للحجز الآن', 'Contact to Book Now')}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
