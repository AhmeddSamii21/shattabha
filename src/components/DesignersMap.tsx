import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useI18n, designerTranslitOf } from '../i18n';
import { DESIGNERS } from '../data/designers';

interface DesignersMapProps {
  onNavigate: (route: string) => void;
}

// Fixed, well-separated positions (SVG units on a 100×100 board) so every pin is
// individually clickable. All pairwise distances are >= 18 units.
const PIN_POSITIONS: Record<string, { x: number; y: number }> = {
  '3': { x: 16, y: 18 },
  '6': { x: 18, y: 58 },
  '2': { x: 34, y: 80 },
  '1': { x: 46, y: 46 },
  '4': { x: 58, y: 60 },
  '8': { x: 64, y: 28 },
  '5': { x: 82, y: 44 },
  '7': { x: 74, y: 74 }
};

export const DesignersMap: React.FC<DesignersMapProps> = ({ onNavigate }) => {
  const { t, num, perSqm, city, designer, designerBio, designerServices, designersMap, isEn } = useI18n();
  const [selectedDesigner, setSelectedDesigner] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [mapScale, setMapScale] = useState(1);
  const [showAll, setShowAll] = useState(false);

  // Filter designers based on search (Arabic name or English transliteration) and city
  const filteredDesigners = DESIGNERS.filter((d) => {
    const query = searchQuery.trim().toLowerCase();
    const translit = designerTranslitOf(d.name)?.toLowerCase() ?? '';
    const matchesSearch = !query || d.name.toLowerCase().includes(query) || translit.includes(query);
    const matchesCity = !filterCity || d.city === filterCity;
    return matchesSearch && matchesCity;
  });

  // City options
  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];

  const handleDesignerClick = (item: (typeof DESIGNERS)[number]) => {
    setSelectedDesigner(item);
  };

  const handleCloseModal = () => {
    setSelectedDesigner(null);
  };

  const handleZoomIn = () => setMapScale((s) => Math.min(s + 0.1, 2));
  const handleZoomOut = () => setMapScale((s) => Math.max(s - 0.1, 0.5));

  const fallbackImage = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop';

  return (
    <div className="page-content">
      <div className="container">
        <h1>{designersMap('title')}</h1>
        <p>{designersMap('subtitle')}</p>

        <div className="map-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder={designersMap('search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-box">
            <select
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
              aria-label={designersMap('filterByCity')}
            >
              <option value="">{designersMap('filterByCity')}</option>
              {cities.map((c) => <option key={c} value={c}>{city(c)}</option>)}
            </select>
          </div>

          <div className="zoom-controls">
            <button onClick={handleZoomOut} disabled={mapScale <= 0.5} aria-label={designersMap('zoomOut')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
              </svg>
            </button>
            <span>{num(Math.round(mapScale * 100))}%</span>
            <button onClick={handleZoomIn} disabled={mapScale >= 2} aria-label={designersMap('zoomIn')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          <button className="btn btn-outline" onClick={() => setShowAll(!showAll)}>
            {showAll ? designersMap('showAll') : designersMap('nearbyDesigners')}
          </button>
        </div>

        <div className="map-container">
          <div
            className="map"
            style={{
              transform: `scale(${mapScale})`,
              transformOrigin: 'center center'
            }}
          >
            {/* Simplified Cairo Map SVG */}
            <svg viewBox="-7 -7 114 114" className="map-svg">
              {/* Background */}
              <rect x="0" y="0" width="100" height="100" fill="#f7f2f5" />

              {/* Nile River */}
              <path d="M10 40 Q 30 45 50 40 T 90 40" stroke="#a8d8ea" strokeWidth="3" fill="none" />

              {/* Cairo outline */}
              <path d="M20 20 Q 30 25 35 30 Q 40 35 45 30 Q 50 25 55 30 Q 60 35 65 30 Q 70 25 75 30 Q 80 35 85 30 Q 90 25 80 20 L 25 20 Z" fill="#e8e8e8" stroke="#ccc" strokeWidth="1" />

              {/* Areas */}
              <circle cx="50" cy="50" r="8" fill="#d4e6f1" opacity="0.5" />
              <circle cx="70" cy="50" r="6" fill="#d4e6f1" opacity="0.5" />
              <circle cx="55" cy="55" r="5" fill="#d4e6f1" opacity="0.5" />

              {/* Designer Pins */}
              {filteredDesigners.map((item) => {
                const pos = PIN_POSITIONS[item.id];
                if (!pos) return null;

                return (
                  <g
                    key={item.id}
                    className="designer-pin"
                    data-designer-id={item.id}
                    role="button"
                    tabIndex={0}
                    aria-label={designer(item.name)}
                    onClick={() => handleDesignerClick(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleDesignerClick(item);
                      }
                    }}
                  >
                    <circle className="pin-halo" cx={pos.x} cy={pos.y} r="9" fill="#e1251b" opacity="0.18" />
                    <circle className="pin-core" cx={pos.x} cy={pos.y} r="4.5" fill="#e1251b" />
                    <text x={pos.x} y={pos.y + 1.6} textAnchor="middle" fontSize="3.6" fill="#fff" fontWeight="bold" style={{ pointerEvents: 'none' }}>
                      {item.rating}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="designer-list">
            <h3>{showAll ? designersMap('allDesigners') : designersMap('nearbyDesigners')}</h3>
            <div className="designers-grid">
              {filteredDesigners.map((item) => (
                <div key={item.id} className="designer-card" onClick={() => handleDesignerClick(item)}>
                  <img
                    src={item.works[0]?.image || fallbackImage}
                    alt={designer(item.name)}
                  />
                  <div className="designer-info">
                    <h4>{designer(item.name)}</h4>
                    <p>{city(item.city)}</p>
                    <div className="rating">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                      <span>{num(item.rating)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedDesigner && typeof document !== 'undefined' && createPortal(
        <div className="modal-backdrop" dir={isEn ? 'ltr' : 'rtl'} onClick={handleCloseModal} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close-btn" onClick={handleCloseModal} aria-label={t('إغلاق', 'Close')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="modal-header">
              <h2>{designer(selectedDesigner.name)}</h2>
              <div className="modal-meta-row">
                <span className="rating-badge">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                  {num(selectedDesigner.rating)}{' '}
                  {t(`(${num(selectedDesigner.reviewsCount)} تقييم)`, `(${num(selectedDesigner.reviewsCount)} reviews)`)}
                </span>
                <span className="city-tag">{city(selectedDesigner.city)}</span>
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-room-preview">
                <img
                  src={selectedDesigner.works[0]?.image || fallbackImage}
                  alt={designer(selectedDesigner.name)}
                />
              </div>
              <div className="modal-section-block">
                <h4>{t('سعر المتر', 'Price per m²')}</h4>
                <p>{perSqm(selectedDesigner.pricePerSqm)}</p>
              </div>
              <div className="modal-section-block">
                <h4>{t('نبذة', 'About')}</h4>
                <p>{designerBio(selectedDesigner)}</p>
              </div>
              <div className="modal-section-block">
                <h4>{t('الخدمات', 'Services')}</h4>
                <ul>
                  {designerServices(selectedDesigner).map((s: string) => (
                    <li key={s}>
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <button className="btn btn-primary" onClick={() => { handleCloseModal(); onNavigate(`/designers/${selectedDesigner.id}`); }}>
                {t('عرض التفاصيل', 'View Details')}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
