import React, { useState } from 'react';
import type { Designer } from '../data/designers';
import { DESIGNERS } from '../data/designers';
import { PACKAGES } from '../data/packages';
import { RoomIllustration } from './RoomIllustration';
import { SvgIcon } from './SvgIcon';
import { Testimonials } from './Testimonials';
import { FAQ } from './FAQ';
import { designerTranslitOf, useI18n } from '../i18n';

interface HomeProps {
  onNavigate: (route: string) => void;
  onSelectDesigner?: (designer: Designer) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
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
    area,
    localizedPackage
  } = useI18n();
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
    { name: 'مودرن', desc: 'خطوط نظيفة وألوان هادئة ومساحات عملية', descEn: 'Clean lines, calm colors, and practical spaces' },
    { name: 'كلاسيك', desc: 'تفاصيل فاخرة ولمسات أنيقة ودفء تقليدي', descEn: 'Luxury details, elegant touches, and traditional warmth' },
    { name: 'نيوكلاسيك', desc: 'فخامة هادئة تجمع بين الأصالة والعصرية', descEn: 'Quiet luxury combining authenticity and modernity' },
    { name: 'بوهو', desc: 'ألوان دافئة وطبقات ناعمة ولمسات طبيعية', descEn: 'Warm colors, soft layers, and natural touches' },
    { name: 'مينيمال', desc: 'بساطة مدروسة وهدوء بصري ووظيفة واضحة', descEn: 'Thoughtful simplicity, visual calm, and clear function' },
    { name: 'سكاندينافي', desc: 'خشب فاتح وإضاءة طبيعية وراحة يومية', descEn: 'Light wood, natural light, and everyday comfort' },
  ];

  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];

  const text = (ar: string, en: string) => t(ar, en);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container hero-inner">
          <div className="hero-content reveal">
            <h1 className="hero-heading">{text('شطب بيتك على ذوقك', 'Finish your home your way')}</h1>
            <p className="hero-sub">
              {text(
                'منصّة تربطك بأفضل مصممي الديكور والتشطيب في مصر. اختار المصمم اللي يناسب ذوقك وميزانيتك وابدأ مشروعك بثقة.',
                'A platform connecting you with the best interior designers and finishing experts in Egypt. Choose the designer who matches your taste and budget, and start your project with confidence.'
              )}
            </p>

            <form onSubmit={handleSearch} className="search-box-card reveal reveal-delay-1">
              <div className="search-bar-row">
                <div className="search-field">
                  <label htmlFor="home-city">{text('المدينة', 'City')}</label>
                  <div className="select-wrap">
                    <select id="home-city" className="field-control" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                      <option value="">{text('كل المدن', 'All Cities')}</option>
                      {cities.map((c) => <option key={c} value={c}>{city(c)}</option>)}
                    </select>
                  </div>
                </div>

                <div className="search-field">
                  <label htmlFor="home-style">{text('الستايل', 'Style')}</label>
                  <div className="select-wrap">
                    <select id="home-style" className="field-control" value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)}>
                      <option value="">{text('كل الستايلات', 'All Styles')}</option>
                      {styleCards.map((s) => <option key={s.name} value={s.name}>{style(s.name)}</option>)}
                    </select>
                  </div>
                </div>

                <div className="search-field">
                  <label htmlFor="home-budget">{text('الحد الأقصى للسعر', 'Max Price')}</label>
                  <div className="select-wrap">
                    <select id="home-budget" className="field-control" value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)}>
                      <option value="1500">{text('حتى 1,500 ج.م', 'Up to 1,500 EGP')}</option>
                      <option value="2000">{text('حتى 2,000 ج.م', 'Up to 2,000 EGP')}</option>
                      <option value="2500">{text('حتى 2,500 ج.م', 'Up to 2,500 EGP')}</option>
                      <option value="3000">{text('أكثر من 2,500 ج.م', 'Over 2,500 EGP')}</option>
                    </select>
                  </div>
                </div>

                <div className="search-field search-field-grow">
                  <label htmlFor="home-q">{text('ابحث بالاسم', 'Search by Name')}</label>
                  <input id="home-q" type="text" className="field-control" placeholder={text('اكتب اسم المصمم أو كلمة...', 'Type a designer name or keyword...')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>

                <button type="submit" className="btn btn-primary search-submit-btn">
                  <SvgIcon name="search" className="btn-icon" />
                  {text('ابحث عن مصمم', 'Find a Designer')}
                </button>
              </div>
            </form>
          </div>

          <div className="hero-illustration reveal reveal-delay-2">
            <div className="hero-room-card">
              <RoomIllustration style="مودرن" className="hero-room-svg" />
              <div className="hero-floating-badge">
                <SvgIcon name="shield" className="badge-svg" />
                <span>{text('مصممون موثوقون ومحترفون', 'Trusted, professional designers')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item reveal"><h3>+8</h3><p>{text('مصممين محترفين جاهزين لخدمتك', 'Professional designers ready to serve you')}</p></div>
          <div className="stat-item reveal reveal-delay-1"><h3>+600</h3><p>{text('عميل وثق في منصتنا', 'Clients who trusted our platform')}</p></div>
          <div className="stat-item reveal reveal-delay-2"><h3>6</h3><p>{text('أنماط تصميم تناسب كل ذوق', 'Design styles for every taste')}</p></div>
          <div className="stat-item reveal reveal-delay-3"><h3>100%</h3><p>{text('تقييمات ومراجعات موثوقة', 'Trusted ratings and reviews')}</p></div>
        </div>
      </section>

      <section className="section styles-section">
        <div className="container">
          <div className="section-header">
            <h2>{text('اختار نمط التصميم المفضل', 'Choose Your Favorite Design Style')}</h2>
            <p>{text('تصفح الأنماط واعرف أقرب ستايل لذوقك قبل اختيار المصمم', 'Browse the styles and discover the one closest to your taste before choosing a designer.')}</p>
          </div>
          <div className="styles-grid">
            {styleCards.map((styleCard, index) => (
              <button
                key={styleCard.name}
                type="button"
                className={`style-card reveal reveal-delay-${Math.min(index, 4)}`}
                onClick={() => onNavigate(`/designers?style=${encodeURIComponent(styleCard.name)}`)}
              >
                <div className="style-card-img-wrap">
                  <RoomIllustration style={styleCard.name} className="style-card-svg" />
                </div>
                <div className="style-card-body">
                  <h3>{style(styleCard.name)}</h3>
                  <p>{isEn ? styleCard.descEn : styleCard.desc}</p>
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
              <h2>{text('المصممون الأعلى تقييماً', 'Top-Rated Designers')}</h2>
              <p>{text('نخبة المصممين المختارين بناءً على تقييمات العملاء', 'An elite selection of designers chosen based on client ratings.')}</p>
            </div>
            <button className="btn btn-outline" onClick={() => onNavigate('/designers')}>
              {text('عرض كل المصممين', 'View All Designers')}
            </button>
          </div>

          <div className="designers-grid">
            {featuredDesigners.map((designer, index) => (
              <article key={designer.id} className={`designer-card reveal reveal-delay-${Math.min(index, 4)}`}>
                <div className="designer-card-banner">
                  <img 
                    src={designer.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop`} 
                    alt={text(
                      `صالة تصميم ${designer.name} - ${designer.styles[0]}`,
                      `Interior design by ${designerTranslitOf(designer.name) ?? designer.name} - ${style(designer.styles[0])}`
                    )}
                    className="designer-banner-image"
                    loading="lazy"
                  />
                  <div className="designer-city-badge">
                    <SvgIcon name="map-pin" className="sm-icon" />
                    <span>{city(designer.city)}</span>
                  </div>
                </div>
                <div className="designer-card-content">
                  <div className="designer-header-row">
                    <h3>{designerLabel(designer.name)}</h3>
                    <div className="rating-badge">
                      <SvgIcon name="star" className="star-icon" />
                      <span>{designer.rating}</span>
                      <span className="reviews-count">({num(designer.reviewsCount)})</span>
                    </div>
                  </div>
                  <p className="designer-bio-snippet">{designerBio(designer)}</p>
                  <div className="designer-styles-tags">
                    {designer.styles.map((st) => <span key={st} className="tag">{style(st)}</span>)}
                  </div>
                  <div className="designer-price-row">
                    <div className="price-info">
                      <span className="price-label">{text('سعر المتر:', 'Price per m²:')}</span>
                      <span className="price-value">{perSqm(designer.pricePerSqm)}</span>
                    </div>
                    <button className="btn btn-primary btn-sm btn-block" onClick={() => onNavigate(`/designers/${designer.id}`)}>
                      {text('التفاصيل والتواصل', 'Details & Contact')}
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
            <h2>{text('كيف تعمل منصة شطّبها؟', 'How Does Shattabha Work?')}</h2>
            <p>{text('ثلاث خطوات بسيطة تفصلك عن بيت أحلامك', 'Three simple steps to your dream home')}</p>
          </div>
          <div className="steps-grid">
            <div className="step-card reveal">
              <div className="step-number">01</div>
              <div className="step-icon-wrap"><SvgIcon name="search" className="step-svg" /></div>
              <h3>{text('ابحث وفلتر', 'Search & Filter')}</h3>
              <p>{text('استخدم الفلاتر المتقدمة حسب المدينة والستايل والميزانية واعثر على الأنسب لك.', 'Use advanced filters by city, style, and budget to find the best fit for you.')}</p>
            </div>
            <div className="step-card reveal reveal-delay-1">
              <div className="step-number">02</div>
              <div className="step-icon-wrap"><SvgIcon name="award" className="step-svg" /></div>
              <h3>{text('قارن واختر', 'Compare & Choose')}</h3>
              <p>{text('اطلع على ملفات المصممين والأعمال السابقة والأسعار واختر الأنسب من كل ناحية.', 'Review designer profiles, previous work, and prices, then choose the best option on every level.')}</p>
            </div>
            <div className="step-card reveal reveal-delay-2">
              <div className="step-number">03</div>
              <div className="step-icon-wrap"><SvgIcon name="phone" className="step-svg" /></div>
              <h3>{text('تواصل وابدأ التنفيذ', 'Contact & Start')}</h3>
              <p>{text('تواصل مباشرة مع المصمم لبدء التنفيذ وتحويل رؤيتك إلى واقع ملموس.', 'Contact the designer directly to begin execution and turn your vision into reality.')}</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <FAQ />

      <section className="section packages-section">
        <div className="container">
          <div className="section-header">
            <h2>{text('باقات جاهزة', 'Ready-Made Packages')}</h2>
            <p>{text('اختر الباقة المناسبة لمشروعك وابدأ التنفيذ مباشرة', 'Choose the package that suits your project and start right away.')}</p>
          </div>

          <div className="packages-grid">
            {PACKAGES.map((pkg, index) => {
              const localized = localizedPackage(pkg);
              return (
                <article key={pkg.id} className={`package-card reveal reveal-delay-${Math.min(index, 3)}`}>
                  <div className="package-header">
                    <h3>{localized.name}</h3>
                    <div className="package-price">
                      {isEn ? (
                        <>
                          <span className="price-value">{num(pkg.price)}</span>
                          <span className="currency">{' '}EGP</span>
                        </>
                      ) : (
                        <>
                          <span className="currency">ج.م</span>
                          <span className="price-value">{num(pkg.price)}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="package-description">{localized.description}</p>

                  <div className="package-includes">
                    <h4>{text('ما يتضمنه الباقة:', 'What the package includes:')}</h4>
                    <ul>
                      {localized.includes.map((item, idx) => (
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
                    {text('احجز الباقة', 'Book the Package')}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {selectedDesignerModal && (
        <div className="modal-backdrop" onClick={() => setSelectedDesignerModal(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close-btn" onClick={() => setSelectedDesignerModal(null)} aria-label={text('إغلاق النافذة', 'Close window')}>
              <SvgIcon name="x" className="icon" />
              <span>{text('إغلاق', 'Close')}</span>
            </button>
            <div className="modal-header">
              <h2>{designerLabel(selectedDesignerModal.name)}</h2>
              <div className="modal-meta-row">
                <span className="tag city-tag"><SvgIcon name="map-pin" className="sm-icon" />{city(selectedDesignerModal.city)}</span>
                <span className="rating-badge"><SvgIcon name="star" className="star-icon" />{selectedDesignerModal.rating} ({text(`${selectedDesignerModal.reviewsCount} تقييم`, `${num(selectedDesignerModal.reviewsCount)} reviews`)})</span>
                <span className="exp-tag">{text(`خبرة ${selectedDesignerModal.yearsExperience} سنوات`, `${num(selectedDesignerModal.yearsExperience)} years experience`)}</span>
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-room-preview">
                <img 
                  src={selectedDesignerModal.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop`} 
                  alt={text(
                    `صالة تصميم ${selectedDesignerModal.name} - ${selectedDesignerModal.styles[0]}`,
                    `Interior design by ${designerTranslitOf(selectedDesignerModal.name) ?? selectedDesignerModal.name} - ${style(selectedDesignerModal.styles[0])}`
                  )}
                  className="modal-image"
                  loading="lazy"
                />
              </div>
              <div className="modal-section-block">
                <h4>{text('نبذة عن المصمم', 'About the Designer')}</h4>
                <p>{designerBio(selectedDesignerModal)}</p>
              </div>
              <div className="modal-section-block">
                <h4>{text('الأنماط المتقنة', 'Mastered Styles')}</h4>
                <div className="designer-styles-tags">{selectedDesignerModal.styles.map((st) => <span key={st} className="tag">{style(st)}</span>)}</div>
              </div>
              <div className="modal-section-block">
                <h4>{text('الخدمات المقدمة', 'Services Offered')}</h4>
                <ul className="modal-services-list">
                  {designerServices(selectedDesignerModal).map((srv, idx) => (
                    <li key={idx}><SvgIcon name="check" className="check-icon" />{srv}</li>
                  ))}
                </ul>
              </div>
              <div className="modal-section-block">
                <h4>{text('نطاق العمل والمناطق', 'Work Scope & Areas')}</h4>
                <div className="designer-styles-tags">{selectedDesignerModal.areas.map((ar) => <span key={ar} className="tag area-tag">{area(ar)}</span>)}</div>
              </div>
              <div className="modal-pricing-box">
                <div>
                  <span className="label">{text('سعر المتر التقريبي:', 'Approx. price per m²:')}</span>
                  <span className="value">{text(`${num(selectedDesignerModal.pricePerSqm)} جنيه / متر مربع`, `${num(selectedDesignerModal.pricePerSqm)} EGP / m²`)}</span>
                </div>
                <a href="tel:+201000000000" className="btn btn-primary" onClick={(e) => { e.preventDefault(); alert(text(
                  `تم تسجيل طلب تواصل مع ${selectedDesignerModal.name}\nالهاتف: 01000000000\nسيتواصل معك المصمم في أقرب وقت ممكن.`,
                  `A contact request has been recorded for ${designerTranslitOf(selectedDesignerModal.name) ?? selectedDesignerModal.name}.\nPhone: 01000000000\nThe designer will contact you as soon as possible.`
                )); }}>
                  <SvgIcon name="phone" className="btn-icon" />
                  {text('تواصل للحجز الآن', 'Contact to Book Now')}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
