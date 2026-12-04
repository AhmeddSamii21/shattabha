import React, { useState, useEffect } from 'react';
import type { Designer } from '../data/designers';
import { DESIGNERS } from '../data/designers';
import { RoomIllustration } from './RoomIllustration';
import { SvgIcon } from './SvgIcon';

export const DesignersList: React.FC = () => {
  const [searchName, setSearchName] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [maxBudget, setMaxBudget] = useState(3000);
  const [sortBy, setSortBy] = useState('rating');
  const [selectedMinRating, setSelectedMinRating] = useState('');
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

  const cities = ['???????', '??????', '??????????', '??????? ???????', '????? ????', '???????', '??? ???????'];
  const stylesList = ['?????', '??????', '?????????', '????', '???????', '??????????'];

  const filteredDesigners = DESIGNERS.filter((d) => {
    if (searchName && !d.name.toLowerCase().includes(searchName.toLowerCase()) && !d.bio.toLowerCase().includes(searchName.toLowerCase())) return false;
    if (selectedCity && d.city !== selectedCity) return false;
    if (selectedStyle && !d.styles.includes(selectedStyle as any)) return false;
    if (d.pricePerSqm >= maxBudget) return false;
    if (selectedMinRating && d.rating < Number(selectedMinRating.replace('+', ''))) return false;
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
  };

  const hasActiveFilters = selectedCity || selectedStyle || searchName || maxBudget < 3000 || selectedMinRating;

  return (
    <div className="designers-page">
      <div className="container">
        <div className="page-header reveal">
          <h2>?????????? ??????? ????????</h2>
          <p>???? ????? ??? ???? ????? ?????? ??????? ??????? ?? ??? ????? ???? ???? ????</p>
        </div>

        <div className="designers-layout">
          <aside className="filters-sidebar reveal reveal-delay-1">
            <div className="filters-header">
              <h3><SvgIcon name="sliders" className="sm-icon" />????? ???????</h3>
              {hasActiveFilters && <button className="reset-filters-btn" onClick={resetFilters}>????? ???</button>}
            </div>

            <div className="filter-group">
              <label htmlFor="filter-search">??? ?????? ?? ??????</label>
              <input id="filter-search" type="text" placeholder="???? ???? ?????????..." value={searchName} onChange={(e) => setSearchName(e.target.value)} className="filter-input" />
            </div>

            <div className="filter-group">
              <label htmlFor="filter-city">???????</label>
              <select id="filter-city" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="filter-select">
                <option value="">?? ?????</option>
                {cities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-style">?????? ??????</label>
              <select id="filter-style" value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)} className="filter-select">
                <option value="">?? ????????</option>
                {stylesList.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-budget">???? ??? ?????: <span className="budget-val">{maxBudget.toLocaleString()} ?.?</span></label>
              <input id="filter-budget" type="range" min="1000" max="3000" step="100" value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))} className="filter-range" />
              <div className="range-labels"><span>1,000 ?.?</span><span>3,000 ?.?</span></div>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-sort">????? ???</label>
              <select id="filter-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
                <option value="rating">?????? ???????</option>
                <option value="price-asc">????? ????? ?????</option>
                <option value="price-desc">?????? ????? ?????</option>
                <option value="experience">?????? ????</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-rating">???? ?????? ???????</label>
              <select id="filter-rating" value={selectedMinRating} onChange={(e) => setSelectedMinRating(e.target.value)} className="filter-select">
                <option value="">?? ?????????</option>
                <option value="4.0">4.0+</option>
                <option value="4.5">4.5+</option>
                <option value="4.7">4.7+</option>
                <option value="4.9+">4.9+</option>
              </select>
            </div>
          </aside>

          <main className="designers-main reveal reveal-delay-2">
            <div className="results-count-bar">
              <span>?? ?????? ??? <strong>{filteredDesigners.length}</strong> ??????? ????? ????? ???????</span>
            </div>

            {filteredDesigners.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon-wrap"><SvgIcon name="search" className="empty-svg" /></div>
                <h3>?????? ?? ??? ????? ????? ????</h3>
                <p>??? ????? ?????? ???????? ????? ???? ?????? ?? ?????? ????? ????? ???.</p>
                <button className="btn btn-primary" onClick={resetFilters}>????? ??? ??????? ???? ????</button>
              </div>
            ) : (
              <div className="designers-grid">
                {filteredDesigners.map((designer, index) => (
                  <article key={designer.id} className={`designer-card reveal reveal-delay-${Math.min(index, 4)}`}>
                    <div className="designer-card-banner">
                      <RoomIllustration style={designer.styles[0]} className="designer-banner-svg" />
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
                          <span className="price-label">??? ?????:</span>
                          <span className="price-value">{designer.pricePerSqm.toLocaleString()} ?.? / ??</span>
                        </div>
                        <button className="btn btn-primary btn-sm btn-block" onClick={() => setSelectedDesignerModal(designer)}>???????? ????????</button>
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
        <div className="modal-backdrop" onClick={() => setSelectedDesignerModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedDesignerModal(null)} aria-label="?????"><SvgIcon name="x" className="icon" /></button>
            <div className="modal-header">
              <h2>{selectedDesignerModal.name}</h2>
              <div className="modal-meta-row">
                <span className="tag city-tag"><SvgIcon name="map-pin" className="sm-icon" />{selectedDesignerModal.city}</span>
                <span className="rating-badge"><SvgIcon name="star" className="star-icon" />{selectedDesignerModal.rating} ({selectedDesignerModal.reviewsCount} ?????)</span>
                <span className="exp-tag">???? {selectedDesignerModal.yearsExperience} ?????</span>
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-room-preview"><RoomIllustration style={selectedDesignerModal.styles[0]} className="modal-svg" /></div>
              <div className="modal-section-block"><h4>???? ?? ??????</h4><p>{selectedDesignerModal.bio}</p></div>
              <div className="modal-section-block"><h4>???????? ???????</h4><div className="designer-styles-tags">{selectedDesignerModal.styles.map((st) => <span key={st} className="tag">{st}</span>)}</div></div>
              <div className="modal-section-block"><h4>??????? ???????</h4><ul className="modal-services-list">{selectedDesignerModal.services.map((srv, idx) => <li key={idx}><SvgIcon name="check" className="check-icon" />{srv}</li>)}</ul></div>
              <div className="modal-section-block"><h4>???? ????? ????????</h4><div className="designer-styles-tags">{selectedDesignerModal.areas.map((ar) => <span key={ar} className="tag area-tag">{ar}</span>)}</div></div>
              <div className="modal-pricing-box">
                <div><span className="label">??? ??????? ????????:</span><span className="value">{selectedDesignerModal.pricePerSqm.toLocaleString()} ???? / ??? ????</span></div>
                <a href="tel:+201000000000" className="btn btn-primary" onClick={(e) => { e.preventDefault(); alert(`??? ?????? ?????? ?? ${selectedDesignerModal.name}\n??????: 01000000000\n???? ?????? ?????? ?? ?????? ???????.`); }}>
                  <SvgIcon name="phone" className="btn-icon" />???? ???? ??????
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
