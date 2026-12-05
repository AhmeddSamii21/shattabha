import React, { useState } from 'react';
import type { Designer } from '../data/designers';
import { DESIGNERS } from '../data/designers';
import { PACKAGES } from '../data/packages';
import { RoomIllustration } from './RoomIllustration';
import { SvgIcon } from './SvgIcon';
import { Testimonials } from './Testimonials';
import { FAQ } from './FAQ';

interface HomeProps {
  onNavigate: (route: string) => void;
  onSelectDesigner?: (designer: Designer) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [maxBudget, setMaxBudget] = useState('3000');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDesignerModal, setSelectedDesignerModal] = useState<Designer | null>(null);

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCity) params.set('city', selectedCity);
    if (selectedStyle) params.set('style', selectedStyle);
    if (maxBudget) params.set('maxBudget', maxBudget);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    onNavigate(`/designers?${params.toString()}`);
  };

  const featuredDesigners = [...DESIGNERS].sort((a, b) => b.rating - a.rating).slice(0, 4);

  const styleCards = [
    { name: 'مودرن', desc: 'خطوط نظيفة وألوان هادئة ومساحات عملية' },
    { name: 'كلاسيك', desc: 'تفاصيل فاخرة ولمسات أنيقة ودفء تقليدي' },
    { name: 'نيوكلاسيك', desc: 'فخامة هادئة تجمع بين الأصالة والعصرية' },
    { name: 'بوهو', desc: 'ألوان دافئة وطبقات ناعمة ولمسات طبيعية' },
    { name: 'مينيمال', desc: 'بساطة مدروسة وهدوء بصري ووظيفة واضحة' },
    { name: 'سكاندينافي', desc: 'خشب فاتح وإضاءة طبيعية وراحة يومية' },
  ];

  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container hero-inner">
          <div className="hero-content reveal">
            <h1 className="hero-heading">شطب بيتك على ذوقك</h1>
            <p className="hero-sub">
              منصّة تربطك بأفضل مصممي الديكور والتشطيب في مصر. اختار المصمم اللي يناسب ذوقك وميزانيتك وابدأ مشروعك بثقة.
            </p>

            <form onSubmit={handleSearch} className="search-box-card reveal reveal-delay-1">
              <div className="search-bar-row">
                <div className="search-field">
                  <label htmlFor="home-city">المدينة</label>
                  <div className="select-wrap">
                    <select id="home-city" className="field-control" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                      <option value="">كل المدن</option>
                      {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div className="search-field">
                  <label htmlFor="home-style">الستايل</label>
                  <div className="select-wrap">
                    <select id="home-style" className="field-control" value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)}>
                      <option value="">كل الستايلات</option>
                      {styleCards.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="search-field">
                  <label htmlFor="home-budget">الحد الأقصى للسعر</label>
                  <div className="select-wrap">
                    <select id="home-budget" className="field-control" value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)}>
                      <option value="1500">حتى 1,500 ج.م</option>
                      <option value="2000">حتى 2,000 ج.م</option>
                      <option value="2500">حتى 2,500 ج.م</option>
                      <option value="3000">أكثر من 2,500 ج.م</option>
                    </select>
                  </div>
                </div>

                <div className="search-field search-field-grow">
                  <label htmlFor="home-q">ابحث بالاسم</label>
                  <input id="home-q" type="text" className="field-control" placeholder="اكتب اسم المصمم أو كلمة..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>

                <button type="submit" className="btn btn-primary search-submit-btn">
                  <SvgIcon name="search" className="btn-icon" />
                  ابحث عن مصمم
                </button>
              </div>
            </form>
          </div>

          <div className="hero-illustration reveal reveal-delay-2">
            <div className="hero-room-card">
              <RoomIllustration style="مودرن" className="hero-room-svg" />
              <div className="hero-floating-badge">
                <SvgIcon name="shield" className="badge-svg" />
                <span>مصممون موثوقون ومحترفون</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item reveal"><h3>+8</h3><p>مصممين محترفين جاهزين لخدمتك</p></div>
          <div className="stat-item reveal reveal-delay-1"><h3>+600</h3><p>عميل وثق في منصتنا</p></div>
          <div className="stat-item reveal reveal-delay-2"><h3>6</h3><p>أنماط تصميم تناسب كل ذوق</p></div>
          <div className="stat-item reveal reveal-delay-3"><h3>100%</h3><p>تقييمات ومراجعات موثوقة</p></div>
        </div>
      </section>

      <section className="section styles-section">
        <div className="container">
          <div className="section-header">
            <h2>اختار نمط التصميم المفضل</h2>
            <p>تصفح الأنماط واعرف أقرب ستايل لذوقك قبل اختيار المصمم</p>
          </div>
          <div className="styles-grid">
            {styleCards.map((style, index) => (
              <button
                key={style.name}
                type="button"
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
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2>المصممون الأعلى تقييماً</h2>
              <p>نخبة المصممين المختارين بناءً على تقييمات العملاء</p>
            </div>
            <button className="btn btn-outline" onClick={() => onNavigate('/designers')}>
              عرض كل المصممين
            </button>
          </div>

          <div className="designers-grid">
            {featuredDesigners.map((designer, index) => (
              <article key={designer.id} className={`designer-card reveal reveal-delay-${Math.min(index, 4)}`}>
                <div className="designer-card-banner">
                  <img 
                    src={designer.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop`} 
                    alt={`صالة تصميم ${designer.name} - ${designer.styles[0]}`}
                    className="designer-banner-image"
                    loading="lazy"
                  />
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
                    {designer.styles.map((st) => { const m: Record<string,string>={'مودERN':'مودرن','سكandinavi':'سكاندينافي','بHou':'بوهو'}; const label=m[st]||st; return <span key={st} className="tag">{label}</span>; })}
                  </div>
                  <div className="designer-price-row">
                    <div className="price-info">
                      <span className="price-label">سعر المتر:</span>
                      <span className="price-value">{designer.pricePerSqm.toLocaleString()} ج.م / م²</span>
                    </div>
                    <button className="btn btn-primary btn-sm btn-block" onClick={() => onNavigate(`/designers/${designer.id}`)}>
                      التفاصيل والتواصل
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>كيف تعمل منصة شطّبها؟</h2>
            <p>ثلاث خطوات بسيطة تفصلك عن بيت أحلامك</p>
          </div>
          <div className="steps-grid">
            <div className="step-card reveal">
              <div className="step-number">01</div>
              <div className="step-icon-wrap"><SvgIcon name="search" className="step-svg" /></div>
              <h3>ابحث وفلتر</h3>
              <p>استخدم الفلاتر المتقدمة حسب المدينة والستايل والميزانية واعثر على الأنسب لك.</p>
            </div>
            <div className="step-card reveal reveal-delay-1">
              <div className="step-number">02</div>
              <div className="step-icon-wrap"><SvgIcon name="award" className="step-svg" /></div>
              <h3>قارن واختر</h3>
              <p>اطلع على ملفات المصممين والأعمال السابقة والأسعار واختر الأنسب من كل ناحية.</p>
            </div>
            <div className="step-card reveal reveal-delay-2">
              <div className="step-number">03</div>
              <div className="step-icon-wrap"><SvgIcon name="phone" className="step-svg" /></div>
              <h3>تواصل وابدأ التنفيذ</h3>
              <p>تواصل مباشرة مع المصمم لبدء التنفيذ وتحويل رؤيتك إلى واقع ملموس.</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <FAQ />

      <section className="section packages-section">
        <div className="container">
          <div className="section-header">
            <h2>باقات جاهزة</h2>
            <p>اختر الباقة المناسبة لمشروعك وابدأ التنفيذ مباشرة</p>
          </div>

          <div className="packages-grid">
            {PACKAGES.map((pkg, index) => (
              <article key={pkg.id} className={`package-card reveal reveal-delay-${Math.min(index, 3)}`}>
                <div className="package-header">
                  <h3>{pkg.name}</h3>
                  <div className="package-price">
                    <span className="currency">ج.م</span>
                    <span className="price-value">{pkg.price.toLocaleString('ar-EG')}</span>
                  </div>
                </div>

                <p className="package-description">{pkg.description}</p>

                <div className="package-includes">
                  <h4>ما يتضمنه الباقة:</h4>
                  <ul>
                    {pkg.includes.map((item, idx) => (
                      <li key={idx}>
                        <SvgIcon name="check" className="check-icon" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-block package-book-btn"
                  onClick={() => onNavigate('/designers')}
                >
                  احجز الباقة
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedDesignerModal && (
        <div className="modal-backdrop" onClick={() => setSelectedDesignerModal(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close-btn" onClick={() => setSelectedDesignerModal(null)} aria-label="إغلاق النافذة">
              <SvgIcon name="x" className="icon" />
              <span>إغلاق</span>
            </button>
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
              <div className="modal-section-block">
                <h4>نبذة عن المصمم</h4>
                <p>{selectedDesignerModal.bio}</p>
              </div>
              <div className="modal-section-block">
                <h4>الأنماط المتقنة</h4>
                <div className="designer-styles-tags">{selectedDesignerModal.styles.map((st) => { const m: Record<string,string>={'مودERN':'مودرن','سكandinavi':'سكاندينافي','بHou':'بوهو'}; const label=m[st]||st; return <span key={st} className="tag">{label}</span>; })}</div>
              </div>
              <div className="modal-section-block">
                <h4>الخدمات المقدمة</h4>
                <ul className="modal-services-list">
                  {selectedDesignerModal.services.map((srv, idx) => (
                    <li key={idx}><SvgIcon name="check" className="check-icon" />{srv.replace(/الإسكندنافي/g, 'سكاندينافي')}</li>
                  ))}
                </ul>
              </div>
              <div className="modal-section-block">
                <h4>نطاق العمل والمناطق</h4>
                <div className="designer-styles-tags">{selectedDesignerModal.areas.map((ar) => <span key={ar} className="tag area-tag">{ar}</span>)}</div>
              </div>
              <div className="modal-pricing-box">
                <div>
                  <span className="label">سعر المتر التقريبي:</span>
                  <span className="value">{selectedDesignerModal.pricePerSqm.toLocaleString()} جنيه / متر مربع</span>
                </div>
                <a href="tel:+201000000000" className="btn btn-primary" onClick={(e) => { e.preventDefault(); alert(`تم تسجيل طلب تواصل مع ${selectedDesignerModal.name}\nالهاتف: 01000000000\nسيتواصل معك المصمم في أقرب وقت ممكن.`); }}>
                  <SvgIcon name="phone" className="btn-icon" />
                  تواصل للحجز الآن
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
