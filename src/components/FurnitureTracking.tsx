import React, { useState } from 'react';
import { useI18n } from '../i18n';

interface FurnitureTrackingProps {
  onNavigate: (route: string) => void;
}

export const FurnitureTracking: React.FC<FurnitureTrackingProps> = ({ onNavigate }) => {
  const { furnitureTracking } = useI18n();
  const [trackingNumber, setTrackingNumber] = useState('');
  const [shipment, setShipment] = useState<any>(null);
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Demo shipment data
  const demoShipment = {
    trackingNumber: 'SH-1001',
    status: 'in-transit',
    origin: 'Cairo Factory',
    destination: 'Client\'s Home',
    estimatedDelivery: '3-5 business days',
    progress: 75,
    details: 'Your furniture is currently being loaded and will arrive within 3-5 business days.',
    items: ['Sofa Set', 'Coffee Table', 'Side Tables', 'Lighting Fixtures']
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSearching(true);

    // Simulate API call
    setTimeout(() => {
      if (trackingNumber.trim().toLowerCase() === 'sh-1001') {
        setShipment(demoShipment);
      } else {
        setError(furnitureTracking('notFound'));
      }
      setIsSearching(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-transit':
      case 'processing':
        return '#e1251b';
      case 'delivered':
        return '#10b981';
      case 'pending':
      case 'cancelled':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'in-transit':
        return 'In Transit';
      case 'delivered':
        return 'Delivered';
      case 'processing':
        return 'Processing';
      case 'pending':
        return 'Pending';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  if (shipment) {
    return (
      <div className="page-content">
        <div className="container">
          <div className="glass-card">
            <div className="tracking-header">
              <h1>{furnitureTracking('title')}</h1>
              <p>Tracking Number: {shipment.trackingNumber}</p>
            </div>

            <div className="tracking-status">
              <div className="status-indicator">
                <div
                  className="status-circle"
                  style={{
                    backgroundColor: getStatusColor(shipment.status)
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="status-label">{getStatusLabel(shipment.status)}</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${shipment.progress}%` }} />
              </div>
              <p className="progress-text">{shipment.progress}% Complete</p>
            </div>

            <div className="tracking-details">
              <div className="detail-row">
                <span className="detail-label">Origin</span>
                <span className="detail-value">{shipment.origin}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Destination</span>
                <span className="detail-value">{shipment.destination}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Estimated Delivery</span>
                <span className="detail-value">{shipment.estimatedDelivery}</span>
              </div>
            </div>

            <div className="shipment-items">
              <h4>Shipment Items</h4>
              <ul>
                {shipment.items.map((item: string, index: number) => (
                  <li key={index}>
                    <span className="item-check">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shipment-message">
              <p>{shipment.details}</p>
            </div>

            <div className="tracking-actions">
              <button className="btn btn-outline" onClick={() => setShipment(null)}>
                Track Another
              </button>
              <button className="btn btn-primary" onClick={() => onNavigate('/')}>
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="container">
        <div className="glass-card">
          <h1>{furnitureTracking('title')}</h1>
          <p>{furnitureTracking('subtitle')}</p>

          <form onSubmit={handleTrack} className="tracking-form">
            <div className="form-field full-width">
              <label htmlFor="tracking-number">{furnitureTracking('trackingNumber')}</label>
              <input
                id="tracking-number"
                type="text"
                required
                placeholder={furnitureTracking('trackingPlaceholder')}
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={isSearching}>
              {isSearching ? 'Searching...' : furnitureTracking('track')}
            </button>
          </form>

          {error && <div className="error-message">{error}</div>}

          <div className="demo-info">
            <p><strong>Demo:</strong> Enter "SH-1001" to see the demo shipment</p>
          </div>
        </div>
      </div>
    </div>
  );
};
