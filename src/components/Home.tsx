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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDesignerModal, setSelectedDesignerModal] = useState<Designer | null>(null);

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
    { name: '?????', desc: '???? ????? ??????? ????? ????? ??????' },
    { name: '??????', desc: '????? ??????? ???????? ???????? ??????' },
    { name: '?????????', desc: '???? ????? ???? ????? ???????? ?????? ???????' },
    { name: '????', desc: '????? ?????? ?????? ?????? ???????? ?????' },
    { name: '???????', desc: '??????? ???????? ?????? ????? ????? ????' },
    { name: '??????????', desc: '????? ??????? ????? ????? ?????? ?????' },
  ];

  const cities = ['???????', '??????', '??????????', '??????? ???????', '????? ????', '???????', '??? ???????'];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container hero-inner">
          <div className="hero-content reveal">
            <h1 className="hero-heading">??? ???? ??? ????</h1>
            <p className="hero-sub">
              ????? ?????? ?? ???? ?????? ??????? ?????? ??????? ?? ???. ???? ???????? ???? ??????? ???????? ????? ?????? ?????????.
            </p>

            <form onSubmit={handleSearch} className="search-box-card reveal reveal-delay-1">
              <div className="search-bar-row">
                <div className="search-field">
                  <label htmlFor="home-city">???????</label>
                  <div className="select-wrap">
                    <select id="home-city" className="field-control" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                      <option value="">?? ?????</option>
                      {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div className="search-field">
                  <label htmlFor="home-style">??????</label>
                  <div className="select-wrap">
                    <select id="home-style" className="field-control" value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)}>
                      <option value="">?? ????????</option>
                      {styleCards.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="search-field">
                  <label htmlFor="home-budget">???? ??? ?????</label>
                  <div className="select-wrap">
                    <select id="home-budget" className="field-control" value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)}>
                      <option value="1500">??? 1,500 ?.?</option>
                      <option value="2000">??? 2,000 ?.?</option>
                      <option value="2500">??? 2,500 ?.?</option>
                      <option value="3000">???? ?? 2,500 ?.?</option>
                    </select>
                  </div>
                </div>

                <div className="search-field search-field-grow">
                  <label htmlFor="home-q">???? ??????</label>
                  <input id="home-q" type="text" className="field-control" placeholder="??? ????????? ?? ????..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>

                <button type="submit" className="btn btn-primary search-submit-btn">
                  <SvgIcon name="search" className="btn-icon" />
                  ??? ?? ????
                </button>
              </div>
            </form>
          </div>

          <div className="hero-illustration reveal reveal-delay-2">
            <div className="hero-room-card">
              <RoomIllustration style="?????" className="hero-room-svg" />
              <div className="hero-floating-badge">
                <SvgIcon name="shield" className="badge-svg" />
                <span>??????? ??????? ????????</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item reveal"><h3>+8</h3><p>??????? ????? ????? ?????</p></div>
          <div className="stat-item reveal reveal-delay-1"><h3>+600</h3><p>???? ???? ?? ???????</p></div>
          <div className="stat-item reveal reveal-delay-2"><h3>6</h3><p>?????? ????? ?????? ??????</p></div>
          <div className="stat-item reveal reveal-delay-3"><h3>100%</h3><p>?????? ?????????? ?????????</p></div>
        </div>
      </section>

      <section className="section styles-section">
        <div className="container">
          <div className="section-header">
            <h2>???? ??? ?????? ??????</h2>
            <p>???? ?????? ???? ???? ?? ?????? ????? ??????? ???????? ???</p>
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
              <h2>?????????? ??????? ???????</h2>
              <p>???? ??????? ??????? ??? ???? ??????? ?? ???????</p>
            </div>
            <button className="btn btn-outline" onClick={() => onNavigate('/designers')}>
              ??? ?? ????????????
            </button>
          </div>

          <div className="designers-grid">
            {featuredDesigners.map((designer, index) => (
              <article key={designer.id} className={`designer-card reveal reveal-delay-${Math.min(index, 4)}`}>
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
                    {designer.styles.map((st) => <span key={st} className="tag">{st}</span>)}
                  </div>
                  <div className="designer-price-row">
                    <div className="price-info">
                      <span className="price-label">??? ?????:</span>
                      <span className="price-value">{designer.pricePerSqm.toLocaleString()} ?.? / ??</span>
                    </div>
                    <button className="btn btn-primary btn-sm btn-block" onClick={() => setSelectedDesignerModal(designer)}>
                      ???????? ????????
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
            <h2>??? ???? ???? ??????</h2>
            <p>???? ????? ????? ????? ?? ???? ???????</p>
          </div>
          <div className="steps-grid">
            <div className="step-card reveal">
              <div className="step-number">01</div>
              <div className="step-icon-wrap"><SvgIcon name="search" className="step-svg" /></div>
              <h3>???? ?????</h3>
              <p>?????? ?????????? ??????? ??? ???????? ?????? ??????? ???????? ????? ???????? ??.</p>
            </div>
            <div className="step-card reveal reveal-delay-1">
              <div className="step-number">02</div>
              <div className="step-icon-wrap"><SvgIcon name="award" className="step-svg" /></div>
              <h3>???? ??????</h3>
              <p>???? ???? ??????? ???????? ????????? ???????? ???????? ???????? ??????? ?? ?? ????.</p>
            </div>
            <div className="step-card reveal reveal-delay-2">
              <div className="step-number">03</div>
              <div className="step-icon-wrap"><SvgIcon name="phone" className="step-svg" /></div>
              <h3>????? ????? ???????</h3>
              <p>????? ?????? ?? ????????? ???? ???????? ???????? ??? ??? ????? ?? ????? ?????.</p>
            </div>
          </div>
        </div>
      </section>

      {selectedDesignerModal && (
        <div className="modal-backdrop" onClick={() => setSelectedDesignerModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedDesignerModal(null)} aria-label="?????">
              <SvgIcon name="x" className="icon" />
            </button>
            <div className="modal-header">
              <h2>{selectedDesignerModal.name}</h2>
              <div className="modal-meta-row">
                <span className="tag city-tag"><SvgIcon name="map-pin" className="sm-icon" />{selectedDesignerModal.city}</span>
                <span className="rating-badge"><SvgIcon name="star" className="star-icon" />{selectedDesignerModal.rating} ({selectedDesignerModal.reviewsCount} ?????)</span>
                <span className="exp-tag">???? {selectedDesignerModal.yearsExperience} ?????</span>
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-room-preview">
                <RoomIllustration style={selectedDesignerModal.styles[0]} className="modal-svg" />
              </div>
              <div className="modal-section-block">
                <h4>???? ?? ??????</h4>
                <p>{selectedDesignerModal.bio}</p>
              </div>
              <div className="modal-section-block">
                <h4>???????? ???????</h4>
                <div className="designer-styles-tags">{selectedDesignerModal.styles.map((st) => <span key={st} className="tag">{st}</span>)}</div>
              </div>
              <div className="modal-section-block">
                <h4>??????? ???????</h4>
                <ul className="modal-services-list">
                  {selectedDesignerModal.services.map((srv, idx) => (
                    <li key={idx}><SvgIcon name="check" className="check-icon" />{srv}</li>
                  ))}
                </ul>
              </div>
              <div className="modal-section-block">
                <h4>???? ????? ????????</h4>
                <div className="designer-styles-tags">{selectedDesignerModal.areas.map((ar) => <span key={ar} className="tag area-tag">{ar}</span>)}</div>
              </div>
              <div className="modal-pricing-box">
                <div>
                  <span className="label">??? ??????? ????????:</span>
                  <span className="value">{selectedDesignerModal.pricePerSqm.toLocaleString()} ???? / ??? ????</span>
                </div>
                <a href="tel:+201000000000" className="btn btn-primary" onClick={(e) => { e.preventDefault(); alert(`??? ?????? ?????? ?? ${selectedDesignerModal.name}\n??????: 01000000000\n???? ?????? ?????? ?? ?????? ???????.`); }}>
                  <SvgIcon name="phone" className="btn-icon" />
                  ???? ???? ??????
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
