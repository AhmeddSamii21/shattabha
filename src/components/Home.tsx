import React, { useState } from 'react';
import type { Designer } from '../data/designers';
import { DESIGNERS } from '../data/designers';
import { RoomIllustration } from './RoomIllustration';
import { SvgIcon } from './SvgIcon';

interface HomeProps {
  onNavigate: (route: string) => void;
  onSelectDesigner?: (designer: Designer) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [maxBudget, setMaxBudget] = useState('3000');
  const [selectedDesignerModal, setSelectedDesignerModal] = useState<Designer | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCity) params.set('city', selectedCity);
    if (selectedStyle) params.set('style', selectedStyle);
    if (maxBudget) params.set('maxBudget', maxBudget);
    onNavigate(`/designers?${params.toString()}`);
  };

  const featuredDesigners = DESIGNERS.sort((a, b) => b.rating - a.rating).slice(0, 4);

  const styleCards = [
    { name: 'مودرن', desc: 'خطوط نظيفة ومريحة، ألوان هادئة وعملية', icon: 'modern' },
    { name: 'كلاسيك', desc: 'فخامة الأعمدة والزخارف والأخشاب الغنية', icon: 'classic' },
    { name: 'نيوكلاسيك', desc: 'مزيج مثالي يجمع عراقة الكلاسيك وعصرية المودرن', icon: 'neoclassic' },
    { name: 'بوهو', desc: 'ألوان حيوية، نباتات منزلية وديكورات فنانة', icon: 'boho' },
    { name: 'مينيمال', desc: 'البساطة المطلقة، فراغات واسعة وأثاث قليل', icon: 'minimal' },
    { name: 'سكاندينافي', desc: 'إضاءة طبيعية، أخشاب فاتحة وأجواء دافئة', icon: 'nordic' },
  ];

  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-inner">
          <div className="hero-content reveal">
            <h1 className="hero-heading">شطب بيتك على ذوقك</h1>
            <p className="hero-sub">
              اكتشف وتواصل مع نخبة مهندسي الديكور وشركات التشطيب في مصر. قارن الأسعار، شاهد الأعمال السابقة، واختر الأنسب لميزانيتك.
            </p>

            {/* Search Box */}
            <form onSubmit={handleSearch} className="search-box-card reveal reveal-delay-1">
              <div className="search-field">
                <label>المدينة</label>
                <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                  <option value="">كل المدن</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="search-field">
                <label>الطراز</label>
                <select value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)}>
                  <option value="">كل الطرازات</option>
                  {styleCards.map((s) => (
                    <option key={s.name} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="search-field">
                <label>أقصى سعر للمتر (جنيه)</label>
                <select value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)}>
                  <option value="1500">حتى 1,500 ج.م</option>
                  <option value="2000">حتى 2,000 ج.م</option>
                  <option value="2500">حتى 2,500 ج.م</option>
                  <option value="3000">أكثر من 2,500 ج.م</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary search-submit-btn">
                <SvgIcon name="search" className="btn-icon" />
                بحث عن مصمم
              </button>
            </form>
          </div>

          <div className="hero-illustration reveal reveal-delay-2">
            <div className="hero-room-card">
              <RoomIllustration style="مودرن" className="hero-room-svg" />
              <div className="hero-floating-badge">
                <SvgIcon name="shield" className="badge-svg" />
                <span>مهندسون معتمدون ومضمونون</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item reveal">
            <h3>+8</h3>
            <p>استوديو وشركة ديكور رائدة</p>
          </div>
          <div className="stat-item reveal reveal-delay-1">
            <h3>+600</h3>
            <p>عميل راضٍ عن التشطيب</p>
          </div>
          <div className="stat-item reveal reveal-delay-2">
            <h3>6</h3>
            <p>طرازات تصميم عالمية ومصرية</p>
          </div>
          <div className="stat-item reveal reveal-delay-3">
            <h3>100%</h3>
            <p>التزام بالمواصفات والمواعيد</p>
          </div>
        </div>
      </section>

      {/* Browse by Style */}
      <section className="section styles-section">
        <div className="container">
          <div className="section-header">
            <h2>تصفح حسب الطراز المفضل</h2>
            <p>اختر الطراز الذي يعبر عن شخصيتك وشاهد الشركات المتخصصة فيه</p>
          </div>

          <div className="styles-grid">
            {styleCards.map((style, index) => (
              <div 
                key={style.name} 
                className={`style-card reveal reveal-delay-${Math.min(index, 4)}`}
                onClick={() => onNavigate(`/designers?style=${encodeURIComponent(style.name)}`)}
              >
                <div className="style-card-img-wrap">
                  <RoomIllustration style={style.name} className="style-card-svg" />
                </div>
                <div className="style-card-body">
                  <h3>{style.name}</h3>
                  <p>{style.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Designers */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2>استوديوهات التصميم المميزة</h2>
              <p>نخبة الشركات الحاصلة على أعلى تقييمات من العملاء</p>
            </div>
            <button className="btn btn-outline" onClick={() => onNavigate('/designers')}>
              عرض كل الاستوديوهات
            </button>
          </div>

          <div className="designers-grid">
            {featuredDesigners.map((designer, index) => (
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
                    {designer.styles.map((st: string) => (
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
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDesignerModal(designer);
                      }}
                    >
                      التفاصيل والتواصل
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works - 3 Steps */}
      <section className="section how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>كيف يعمل موقع شطبها؟</h2>
            <p>ثلاث خطوات بسيطة تفصلك عن بيتك الأحلام</p>
          </div>

          <div className="steps-grid">
            <div className="step-card reveal">
              <div className="step-number">01</div>
              <div className="step-icon-wrap">
                <SvgIcon name="search" className="step-svg" />
              </div>
              <h3>ابحث وقارن</h3>
              <p>استعرض استوديوهات الديكور حسب المدينة، الطراز المفضل، وميزانية المتر المناسبة لك.</p>
            </div>

            <div className="step-card reveal reveal-delay-1">
              <div className="step-number">02</div>
              <div className="step-icon-wrap">
                <SvgIcon name="award" className="step-svg" />
              </div>
              <h3>اختر المصمم</h3>
              <p>شاهد معرض الأعمال السابقة، التقييمات الحقيقية للعملاء، والخدمات المقدمة من كل شركة.</p>
            </div>

            <div className="step-card reveal reveal-delay-2">
              <div className="step-number">03</div>
              <div className="step-icon-wrap">
                <SvgIcon name="phone" className="step-svg" />
              </div>
              <h3>تواصل وابدأ التشطيب</h3>
              <p>تواصل مباشرة مع الاستوديو لطلب المعاينة والاتفاق على بدء العمل في تشطيب وحدتك.</p>
            </div>
          </div>
        </div>
      </section>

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