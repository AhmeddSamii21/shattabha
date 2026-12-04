import React, { useState, useEffect } from 'react';
import type { Designer } from '../data/designers';
import { DESIGNERS } from '../data/designers';
import { RoomIllustration } from './RoomIllustration';
import { SvgIcon } from './SvgIcon';

interface DesignersProps {
  initialCity?: string;
  initialStyle?: string;
  initialMaxBudget?: string;
}

export const DesignersList: React.FC<DesignersProps> = () => {
  const [searchName, setSearchName] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [maxBudget, setMaxBudget] = useState(3000);
  const [sortBy, setSortBy] = useState('rating');
  const [selectedMinRating, setSelectedMinRating] = useState('');
  const [selectedDesignerModal, setSelectedDesignerModal] = useState<Designer | null>(null);

  // Parse URL search params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    const cityParam = params.get('city');
    const styleParam = params.get('style');
    const budgetParam = params.get('maxBudget');

    if (cityParam) setSelectedCity(cityParam);
    if (styleParam) setSelectedStyle(styleParam);
    if (budgetParam) setMaxBudget(Number(budgetParam));
  }, []);

  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];
  const stylesList = ['مودرن', 'كلاسيك', 'نيوكلاسيك', 'بوهو', 'مينيمال', 'سكاندينافي'];

  const filteredDesigners = DESIGNERS.filter((d) => {
    if (searchName && !d.name.toLowerCase().includes(searchName.toLowerCase()) && !d.bio.toLowerCase().includes(searchName.toLowerCase())) {
      return false;
    }
    if (selectedCity && d.city !== selectedCity) {
      return false;
    }
    if (selectedStyle && !d.styles.includes(selectedStyle as any)) {
      return false;
    }
    if (d.pricePerSqm >= maxBudget) {
      return false;
    }
    if (selectedMinRating && d.rating < Number(selectedMinRating.replace('+', ''))) {
      return false;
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
    setSearchName('');
    setSelectedCity('');
    setSelectedStyle('');
    setMaxBudget(3000);
    setSortBy('rating');
    setSelectedMinRating('');
  };

  return (
    <div className="designers-page">
      <div className="container">
        <div className="page-header reveal">
          <h2>استوديوهات التصميم والتشطيب</h2>
          <p>تصفح وقارن بين أفضل شركات ومكاتب التصميم الداخلي في مصر واجعل بيتك تحفة فنية</p>
        </div>

        <div className="designers-layout">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar reveal reveal-delay-1">
            <div className="filters-header">
              <h3>
                <SvgIcon name="sliders" className="sm-icon" />
                تصفية النتائج
              </h3>
              {(selectedCity || selectedStyle || searchName || maxBudget < 3000) && (
                <button className="reset-filters-btn" onClick={resetFilters}>
                  إعادة ضبط
                </button>
              )}
            </div>

            <div className="filter-group">
              <label>بحث بالاسم أو الكلمة</label>
              <input 
                type="text" 
                placeholder="ابحث باسم الاستوديو..." 
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>المدينة</label>
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="filter-select"
              >
                <option value="">كل المدن</option>
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>الطراز المفضل</label>
              <select 
                value={selectedStyle} 
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="filter-select"
              >
                <option value="">كل الطرازات</option>
                {stylesList.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>أقصى سعر للمتر: <span className="budget-val">{maxBudget.toLocaleString()} ج.م</span></label>
              <input 
                type="range" 
                min="1000" 
                max="3000" 
                step="100" 
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="filter-range"
              />
              <div className="range-labels">
                <span>1,000 ج.م</span>
                <span>3,000 ج.م</span>
              </div>
            </div>

            <div className="filter-group">
              <label>ترتيب حسب</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="rating">الأعلى تقييماً</option>
                <option value="price-asc">الأقل سعراً للمتر</option>
                <option value="price-desc">الأعلى سعراً للمتر</option>
                <option value="experience">الأكثر خبرة</option>
              </select>
            </div>

            <div className="filter-group">
              <label>الحد الأدنى للتقييم</label>
              <select 
                value={selectedMinRating} 
                onChange={(e) => setSelectedMinRating(e.target.value)}
                className="filter-select"
              >
                <option value="">كل التقييمات</option>
                <option value="4.0">4.0+</option>
                <option value="4.5">4.5+</option>
                <option value="4.7">4.7+</option>
                <option value="4.9+">4.9+</option>
              </select>
            </div>
          </aside>

          {/* Results Main Area */}
          <main className="designers-main reveal reveal-delay-2">
            <div className="results-count-bar">
              <span>تم العثور على <strong>{filteredDesigners.length}</strong> استوديو وشركة تناسب خياراتك</span>
            </div>

            {filteredDesigners.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon-wrap">
                  <SvgIcon name="search" className="empty-svg" />
                </div>
                <h3>عذراً، لم نجد نتائج تطابق بحثك</h3>
                <p>جرب تغيير معايير التصفية، توسيع نطاق السعر، أو اختيار مدينة وطراز آخر.</p>
                <button className="btn btn-primary" onClick={resetFilters}>
                  إعادة ضبط الفلاتر وعرض الكل
                </button>
              </div>
            ) : (
              <div className="designers-grid">
                {filteredDesigners.map((designer, index) => (
                  <div key={designer.id} className={`designer-card reveal reveal-delay-${Math.min(index, 4)}`}>
                    <div className="designer-card-banner">
                      <RoomIllustration style={designer.styles[0]} className="designer-banner-svg" />
                      <div className="designer-city-badge">
                        <SvgIcon name="map-pin" className="sm-icon" />
                        <span>{designer.city}</span>
                      </div>
                    </div>

                    <div className="designer-card-content">
                      <div className="designer-header-row">
                        <h3>{designer.name}</h3>
                        <div className="rating-badge">
                          <SvgIcon name="star" className="star-icon" />
                          <span>{designer.rating}</span>
                          <span className="reviews-count">({designer.reviewsCount})</span>
                        </div>
                      </div>

                      <p className="designer-bio-snippet">{designer.bio}</p>

                      <div className="designer-styles-tags">
                        {designer.styles.map((st) => (
                          <span key={st} className="tag">{st}</span>
                        ))}
                      </div>

                      <div className="designer-price-row">
                        <div className="price-info">
                          <span className="price-label">سعر المتر:</span>
                          <span className="price-value">{designer.pricePerSqm.toLocaleString()} ج.م / م²</span>
                        </div>
                        <button 
                          className="btn btn-sm btn-primary"
                          onClick={() => setSelectedDesignerModal(designer)}
                        >
                          التفاصيل والتواصل
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Modal for Designer Details */}
      {selectedDesignerModal && (
        <div className="modal-backdrop" onClick={() => setSelectedDesignerModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedDesignerModal(null)}>
              <SvgIcon name="x" className="icon" />
            </button>

            <div className="modal-header">
              <h2>{selectedDesignerModal.name}</h2>
              <div className="modal-meta-row">
                <span className="tag city-tag">
                  <SvgIcon name="map-pin" className="sm-icon" />
                  {selectedDesignerModal.city}
                </span>
                <span className="rating-badge">
                  <SvgIcon name="star" className="star-icon" />
                  {selectedDesignerModal.rating} ({selectedDesignerModal.reviewsCount} تقييم)
                </span>
                <span className="exp-tag">
                  خبرة {selectedDesignerModal.yearsExperience} سنوات
                </span>
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-room-preview">
                <RoomIllustration style={selectedDesignerModal.styles[0]} className="modal-svg" />
              </div>

              <div className="modal-section-block">
                <h4>نبذة عن الشركة</h4>
                <p>{selectedDesignerModal.bio}</p>
              </div>

              <div className="modal-section-block">
                <h4>الطرازات المتاحة</h4>
                <div className="designer-styles-tags">
                  {selectedDesignerModal.styles.map((st) => (
                    <span key={st} className="tag">{st}</span>
                  ))}
                </div>
              </div>

              <div className="modal-section-block">
                <h4>الخدمات المقدمة</h4>
                <ul className="modal-services-list">
                  {selectedDesignerModal.services.map((srv, idx) => (
                    <li key={idx}>
                      <SvgIcon name="check" className="check-icon" />
                      {srv}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section-block">
                <h4>نطاق العمل والمناطق</h4>
                <div className="designer-styles-tags">
                  {selectedDesignerModal.areas.map((ar) => (
                    <span key={ar} className="tag area-tag">{ar}</span>
                  ))}
                </div>
              </div>

              <div className="modal-pricing-box">
                <div>
                  <span className="label">سعر التشطيب التقريبي:</span>
                  <span className="value">{selectedDesignerModal.pricePerSqm.toLocaleString()} جنيه / متر مربع</span>
                </div>
                <a 
                  href={`tel:+201000000000`} 
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`طلب معاينة وتواصل مع ${selectedDesignerModal.name}\n الهاتف: 01000000000\n سيتم تحويلك قريباً في النسخة الكاملة.`);
                  }}
                >
                  <SvgIcon name="phone" className="btn-icon" />
                  اتصل لطلب معاينة
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};