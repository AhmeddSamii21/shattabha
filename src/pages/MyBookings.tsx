import { useState, useEffect, useCallback } from 'react';
import { DESIGNERS } from '../data/designers';
import { SvgIcon } from '../components/SvgIcon';
import { CancelModal } from '../components/CancelModal';

const STORAGE_KEY = 'shattabha-bookings';

interface StoredBooking {
  id?: string | number;
  designer?: string;
  designerName?: string;
  style?: string;
  city?: string;
  area?: string | number;
  preferredDate?: string;
  date?: string;
  totalPrice?: number | string;
  status?: string;
  phone?: string;
  timestamp?: string;
}

export interface Booking {
  id: string;
  designerName: string;
  style: string;
  city: string;
  area: string;
  date: string;
  totalPrice: number;
  phone: string;
  status: string;
}

const pickFirstString = (...values: unknown[]): string => {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value.trim();
    if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  }
  return '';
};

const calculateTotalPrice = (item: StoredBooking, designerName: string): number => {
  const storedTotal = Number(item.totalPrice);
  if (Number.isFinite(storedTotal) && storedTotal > 0) {
    return Math.round(storedTotal);
  }

  const designer = DESIGNERS.find((candidate) => candidate.name === designerName);
  const areaNumber = Number(item.area);
  if (designer && Number.isFinite(areaNumber) && areaNumber > 0) {
    return Math.round(designer.pricePerSqm * areaNumber);
  }

  return 0;
};

const normalizeBooking = (value: unknown, index: number): Booking | null => {
  if (typeof value !== 'object' || value === null) return null;
  const item = value as StoredBooking;
  const designerName = pickFirstString(item.designerName, item.designer);
  const date = pickFirstString(item.preferredDate, item.date);

  return {
    id: pickFirstString(item.id) || `booking-${pickFirstString(item.timestamp) || index}`,
    designerName: designerName || 'غير محدد',
    style: pickFirstString(item.style) || 'غير محدد',
    city: pickFirstString(item.city) || 'غير محدد',
    area: pickFirstString(item.area),
    date,
    totalPrice: calculateTotalPrice(item, designerName),
    phone: pickFirstString(item.phone) || 'غير محدد',
    status: pickFirstString(item.status) || 'مؤكد'
  };
};

const normalizeBookings = (raw: unknown[]): Booking[] =>
  raw
    .map((item, index) => normalizeBooking(item, index))
    .filter((booking): booking is Booking => booking !== null);

const readStoredBookings = (): unknown[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const formatPrice = (price: number): string => price.toLocaleString('ar-EG');

const formatArea = (area: string): string => {
  const number = Number(area);
  if (!Number.isFinite(number) || number <= 0) return 'غير محدد';
  return `${number.toLocaleString('ar-EG')} م²`;
};

const formatDate = (value: string): string => {
  if (!value) return 'غير محدد';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

const getStatusClass = (status: string): string => {
  if (status === 'قيد الانتظار' || status === 'معلق') return 'status-badge status-pending';
  if (status === 'ملغي' || status === 'ملغى') return 'status-badge status-cancelled';
  if (status === 'مكتمل') return 'status-badge status-completed';
  return 'status-badge status-confirmed';
};

interface MyBookingsProps {
  onNavigate?: (route: string) => void;
}

export const MyBookings = ({ onNavigate }: MyBookingsProps) => {
  const [bookings, setBookings] = useState<Booking[]>(() => normalizeBookings(readStoredBookings()));
  const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);

  const refreshBookings = useCallback(() => {
    setBookings(normalizeBookings(readStoredBookings()));
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) refreshBookings();
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [refreshBookings]);

  const goToDesigners = () => {
    if (onNavigate) {
      onNavigate('/designers');
      return;
    }
    window.location.hash = '/designers';
  };

  const confirmCancel = () => {
    if (!bookingToCancel) return;

    const rawBookings = readStoredBookings();
    const targetIndex = rawBookings.findIndex(
      (item, index) => normalizeBooking(item, index)?.id === bookingToCancel.id
    );

    if (targetIndex >= 0) {
      const updatedRaw = rawBookings.filter((_, index) => index !== targetIndex);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRaw));
      } catch {
        // Keep the in-memory state in sync even if storage is unavailable.
      }
      setBookings(normalizeBookings(updatedRaw));
    } else {
      setBookings((current) => current.filter((booking) => booking.id !== bookingToCancel.id));
    }

    setBookingToCancel(null);
  };

  return (
    <div className="my-bookings-page">
      <div className="container">
        <div className="page-header reveal">
          <h2>حجوزاتي</h2>
          <p>تابع كل حجوزاتك مع المصممين المعتمدين وأدرها من مكان واحد</p>
        </div>

        {bookings.length === 0 ? (
          <div className="empty-state reveal reveal-delay-1">
            <div className="empty-icon-wrap">
              <SvgIcon name="calendar" className="empty-svg" />
            </div>
            <h3>لا توجد حجوزات بعد</h3>
            <p>لم تقم بإجراء أي حجوزات بعد. ابدأ رحلتك في تصميم منزلك الآن.</p>
            <button type="button" className="btn btn-primary" onClick={goToDesigners}>
              تصفح استوديوهات التصميم
            </button>
          </div>
        ) : (
          <div className="bookings-grid">
            {bookings.map((booking, index) => (
              <article
                key={booking.id}
                className={`booking-card reveal reveal-delay-${Math.min(index, 4)}`}
              >
                <div className="booking-card-top">
                  <div className="booking-card-heading">
                    <span className="booking-card-icon" aria-hidden="true">
                      <SvgIcon name="calendar" className="icon" />
                    </span>
                    <div className="booking-card-title">
                      <h3>{booking.designerName}</h3>
                      <div className="booking-meta">
                        <span className="tag">{booking.style}</span>
                        <span className="area-tag booking-city">
                          <SvgIcon name="map-pin" className="sm-icon" />
                          {booking.city}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className={getStatusClass(booking.status)}>{booking.status}</span>
                </div>

                <div className="booking-details">
                  <div className="booking-detail">
                    <span className="booking-detail-label">المساحة</span>
                    <span className="booking-detail-value">{formatArea(booking.area)}</span>
                  </div>
                  <div className="booking-detail">
                    <span className="booking-detail-label">التاريخ</span>
                    <span className="booking-detail-value">{formatDate(booking.date)}</span>
                  </div>
                  <div className="booking-detail">
                    <span className="booking-detail-label">المبلغ الإجمالي</span>
                    <span className="booking-detail-value price">
                      {booking.totalPrice > 0 ? `${formatPrice(booking.totalPrice)} ج.م` : 'غير محدد'}
                    </span>
                  </div>
                  <div className="booking-detail">
                    <span className="booking-detail-label">رقم الهاتف</span>
                    <span className="booking-detail-value">{booking.phone}</span>
                  </div>
                </div>

                <div className="booking-actions">
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setBookingToCancel(booking)}
                  >
                    إلغاء الحجز
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <CancelModal
        booking={bookingToCancel}
        isOpen={bookingToCancel !== null}
        onClose={() => setBookingToCancel(null)}
        onConfirm={confirmCancel}
      />
    </div>
  );
};

export default MyBookings;
