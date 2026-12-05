import React, { useState } from 'react';
import { useI18n } from '../i18n';
import { DESIGNERS } from '../data/designers';

interface DesignersMapProps {
  onNavigate: (route: string) => void;
}

export const DesignersMap: React.FC<DesignersMapProps> = ({ onNavigate }) => {
  const { num, designersMap } = useI18n();
  const [selectedDesigner, setSelectedDesigner] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [mapScale, setMapScale] = useState(1);
  const [showAll, setShowAll] = useState(false);

  // Filter designers based on search and city
  const filteredDesigners = DESIGNERS.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = !filterCity || d.city === filterCity;
    return matchesSearch && matchesCity;
  });

  // City options
  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];

  // Sample map coordinates for Cairo area (simplified with offsets for each designer)
  const mapCoordinates: Record<string, { x: number; y: number }> = {
    'القاهرة': { x: 50, y: 50 },
    'الجيزة': { x: 30, y: 70 },
    'الإسكندرية': { x: 80, y: 40 },
    'القاهرة الجديدة': { x: 60, y: 45 },
    'الشيخ زايد': { x: 70, y: 50 },
    'المعادي': { x: 55, y: 55 },
    'مصر الجديدة': { x: 65, y: 48 }
  };

  // Add offsets for each designer to prevent overlap
  const designerOffsets: Record<string, { x: number; y: number }> = {
    '1': { x: 0, y: 0 },
    '2': { x: 2, y: -1 },
    '3': { x: -1, y: 2 },
    '4': { x: 1, y: 1 },
    '5': { x: -2, y: -2 },
    '6': { x: 2, y: 2 },
    '7': { x: -1, y: -1 },
    '8': { x: 1, y: -2 }
  };

  const handleDesignerClick = (designer: any) => {
    setSelectedDesigner(designer);
  };

  const handleCloseModal = () => {
    setSelectedDesigner(null);
  };

  const handleZoomIn = () => setMapScale((s) => Math.min(s + 0.1, 2));
  const handleZoomOut = () => setMapScale((s) => Math.max(s - 0.1, 0.5));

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
            >
              <option value="">{designersMap('filterByCity')}</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="zoom-controls">
            <button onClick={handleZoomOut} disabled={mapScale <= 0.5}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
              </svg>
            </button>
            <span>{Math.round(mapScale * 100)}%</span>
            <button onClick={handleZoomIn} disabled={mapScale >= 2}>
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
            <svg viewBox="0 0 100 100" className="map-svg">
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
              {filteredDesigners.map((designer) => {
                const coords = mapCoordinates[designer.city];
                const offset = designerOffsets[designer.id] || { x: 0, y: 0 };
                if (!coords) return null;

                return (
                  <g key={designer.id} className="designer-pin" onClick={() => handleDesignerClick(designer)}>
                    <circle cx={coords.x + offset.x} cy={coords.y + offset.y} r="5" fill="#e1251b" opacity="0.8" />
                    <circle cx={coords.x + offset.x} cy={coords.y + offset.y} r="12" fill="#e1251b" opacity="0.2" />
                    <text x={coords.x + offset.x} y={coords.y + offset.y + 4} textAnchor="middle" fontSize="6" fill="#fff" fontWeight="bold">
                      {designer.rating}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="designer-list">
            <h3>{showAll ? designersMap('allDesigners') : designersMap('nearbyDesigners')}</h3>
            <div className="designers-grid">
              {filteredDesigners.map((designer) => (
                <div key={designer.id} className="designer-card" onClick={() => handleDesignerClick(designer)}>
                  <img
                    src={designer.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=200&q=80&auto=format&fit=crop`}
                    alt={designer.name}
                  />
                  <div className="designer-info">
                    <h4>{designer.name}</h4>
                    <p>{designer.city}</p>
                    <div className="rating">
                      <span>⭐</span>
                      <span>{designer.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedDesigner && (
        <div className="modal-backdrop" onClick={handleCloseModal} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close-btn" onClick={handleCloseModal} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="modal-header">
              <h2>{selectedDesigner.name}</h2>
              <div className="modal-meta-row">
                <span className="rating-badge">
                  ⭐ {selectedDesigner.rating} ({num(selectedDesigner.reviewsCount)} reviews)
                </span>
                <span className="city-tag">{selectedDesigner.city}</span>
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-room-preview">
                <img
                  src={selectedDesigner.works[0]?.image || `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80&auto=format&fit=crop`}
                  alt={selectedDesigner.name}
                />
              </div>
              <div className="modal-section-block">
                <h4>Price per m²</h4>
                <p>{num(selectedDesigner.pricePerSqm)} EGP / m²</p>
              </div>
              <div className="modal-section-block">
                <h4>Services</h4>
                <ul>
                  {selectedDesigner.styles.map((s: string) => <li key={s}>✓ {s}</li>)}
                </ul>
              </div>
              <button className="btn btn-primary" onClick={() => { handleCloseModal(); onNavigate(`/designers/${selectedDesigner.id}`); }}>
                View Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
