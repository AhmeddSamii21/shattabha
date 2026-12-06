import React, { useState } from 'react';
import { useI18n } from '../i18n';

interface FurnitureTrackingProps {
  onNavigate: (route: string) => void;
}

type StageId = 'confirmed' | 'preparation' | 'shipped' | 'transit' | 'delivered';

const STAGE_LABELS: Record<StageId, { ar: string; en: string }> = {
  confirmed: { ar: 'تم تأكيد الطلب', en: 'Order Confirmed' },
  preparation: { ar: 'تم التجهيز', en: 'Preparation Complete' },
  shipped: { ar: 'تم الشحن', en: 'Shipped' },
  transit: { ar: 'في الطريق', en: 'In Transit' },
  delivered: { ar: 'تم التسليم', en: 'Delivered' }
};

const STATUS_LABELS: Record<string, { ar: string; en: string }> = {
  'in-transit': { ar: 'في الطريق', en: 'In Transit' },
  delivered: { ar: 'تم التسليم', en: 'Delivered' },
  processing: { ar: 'قيد التجهيز', en: 'Processing' },
  pending: { ar: 'قيد الانتظار', en: 'Pending' },
  cancelled: { ar: 'ملغي', en: 'Cancelled' }
};

const TIMELINE_STAGES: { id: StageId; completed: boolean; date: string | null }[] = [
  { id: 'confirmed', completed: true, date: '2026-12-01' },
  { id: 'preparation', completed: true, date: '2026-12-02' },
  { id: 'shipped', completed: true, date: '2026-12-03' },
  { id: 'transit', completed: true, date: '2026-12-04' },
  { id: 'delivered', completed: false, date: null }
];

const DEMO_SHIPMENT = {
  trackingNumber: 'SH-1001',
  status: 'in-transit',
  progress: 75,
  items: {
    ar: ['طقم أنتريه', 'ترابيزة قهوة', 'ترابيزات جانبية', 'وحدات إضاءة'],
    en: ['Sofa Set', 'Coffee Table', 'Side Tables', 'Lighting Fixtures']
  }
};

export const FurnitureTracking: React.FC<FurnitureTrackingProps> = ({ onNavigate }) => {
  const { t, num, date, furnitureTracking, isEn } = useI18n();
  const [trackingNumber, setTrackingNumber] = useState('');
  const [shipment, setShipment] = useState<typeof DEMO_SHIPMENT | null>(null);
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSearching(true);

    // Simulate API call
    setTimeout(() => {
      if (trackingNumber.trim().toLowerCase() === 'sh-1001') {
        setShipment(DEMO_SHIPMENT);
      } else {
        setError(furnitureTracking('notFound'));
      }
      setIsSearching(false);
    }, 1000);
  };

  const statusLabel = (status: string) => {
    const labels = STATUS_LABELS[status];
    if (!labels) return status;
    return isEn ? labels.en : labels.ar;
  };

  const stageLabel = (id: StageId) => (isEn ? STAGE_LABELS[id].en : STAGE_LABELS[id].ar);

  if (shipment) {
    const items = isEn ? shipment.items.en : shipment.items.ar;
    return (
      <div className="page-content">
        <div className="container">
          <div className="glass-card">
            <div className="tracking-header">
              <h1>{furnitureTracking('title')}</h1>
              <p>{furnitureTracking('trackingNumber')}: {shipment.trackingNumber}</p>
            </div>

            <div className="tracking-status">
              <div className="status-indicator">
                <div className="status-circle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="status-label">{statusLabel(shipment.status)}</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${shipment.progress}%` }} />
              </div>
              <p className="progress-text">{t(`${num(shipment.progress)}% مكتمل`, `${num(shipment.progress)}% Complete`)}</p>
            </div>

            <div className="tracking-timeline">
              <h3>{t('مراحل الشحنة', 'Shipment Progress')}</h3>
              <div className="timeline">
                {TIMELINE_STAGES.map((stage) => {
                  const isCompleted = stage.completed;
                  const isCurrent = !isCompleted && stage.id === 'delivered';
                  const isFuture = !isCompleted && !isCurrent;

                  return (
                    <div key={stage.id} className={`timeline-item ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${isFuture ? 'future' : ''}`}>
                      <div className="timeline-marker">
                        {isCompleted ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <div className="timeline-marker-dot" />
                        )}
                      </div>
                      <div className="timeline-content">
                        <h4>{stageLabel(stage.id)}</h4>
                        {stage.date && <span className="timeline-date">{date(stage.date)}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="tracking-details">
              <div className="detail-row">
                <span className="detail-label">{furnitureTracking('origin')}</span>
                <span className="detail-value">{furnitureTracking('demoOrigin')}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">{furnitureTracking('destination')}</span>
                <span className="detail-value">{furnitureTracking('demoDestination')}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">{furnitureTracking('estimatedDelivery')}</span>
                <span className="detail-value">{t('خلال 3-5 أيام عمل', 'Within 3-5 business days')}</span>
              </div>
            </div>

            <div className="shipment-items">
              <h4>{t('محتويات الشحنة', 'Shipment Items')}</h4>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <span className="item-check" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="14" height="14">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shipment-message">
              <p>{furnitureTracking('demoDetails')}</p>
            </div>

            <div className="tracking-actions">
              <button className="btn btn-outline" onClick={() => setShipment(null)}>
                {t('تتبع شحنة أخرى', 'Track Another')}
              </button>
              <button className="btn btn-primary" onClick={() => onNavigate('/')}>
                {t('العودة للرئيسية', 'Back to Home')}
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
              {isSearching ? t('جاري البحث...', 'Searching...') : furnitureTracking('track')}
            </button>
          </form>

          {error && <div className="error-message" role="alert">{error}</div>}

          <div className="demo-info">
            <p>
              <strong>{t('تجريبي:', 'Demo:')}</strong>{' '}
              {t('أدخل "SH-1001" لعرض الشحنة التجريبية', 'Enter "SH-1001" to see the demo shipment')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
