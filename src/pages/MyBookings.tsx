import { useState, useEffect, useCallback } from 'react';
import { DESIGNERS } from '../data/designers';
import { SvgIcon } from '../components/SvgIcon';
import { CancelModal } from '../components/CancelModal';
import { POINTS_EVENT_NAME, REWARD_DISCOUNT_EGP, REWARD_THRESHOLD, getPointsBalance, getRewardProgress } from '../utils/points';
import { computeCostBreakdown } from '../utils/costBreakdown';
import { useI18n } from '../i18n';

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
  visitTime?: string;
  type?: string;
  discountAmount?: number;
  totalPrice?: number | string;
  status?: string;
  phone?: string;
  timestamp?: string;
  // Calculator inputs captured when the booking was created (BookingForm flow).
  finishLevel?: string;
  rooms?: number | string;
  materialTier?: string;
  pricePerSqm?: number | string;
  source?: string;
}

export interface Booking {
  id: string;
  designerName: string;
  style: string;
  city: string;
  area: string;
  date: string;
  visitTime?: string;
  type?: string;
  discountAmount?: number;
  totalPrice: number;
  phone: string;
  status: string;
  finishLevel?: string;
  rooms?: number;
  materialTier?: string;
  pricePerSqm?: number;
  source?: string;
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

const toOptionalNumber = (value: unknown): number | undefined => {
  if (value === undefined || value === null || value === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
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
    visitTime: pickFirstString(item.visitTime) || undefined,
    type: pickFirstString(item.type) || 'حجز',
    discountAmount: typeof item.discountAmount === 'number' ? item.discountAmount : (item.discountAmount ? Number(item.discountAmount) : 0),
    totalPrice: calculateTotalPrice(item, designerName),
    phone: pickFirstString(item.phone) || 'غير محدد',
    status: pickFirstString(item.status) || 'مؤكد',
    finishLevel: pickFirstString(item.finishLevel) || undefined,
    rooms: toOptionalNumber(item.rooms),
    materialTier: pickFirstString(item.materialTier) || undefined,
    pricePerSqm: toOptionalNumber(item.pricePerSqm),
    source: pickFirstString(item.source) || undefined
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
  const { t, city, style, designer, status, formatArea, date, money } = useI18n();
  const [bookings, setBookings] = useState<Booking[]>(() => normalizeBookings(readStoredBookings()));
  const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);
  const [pointsBalance, setPointsBalance] = useState<number>(() => getPointsBalance());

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

  useEffect(() => {
    const syncPoints = () => setPointsBalance(getPointsBalance());
    window.addEventListener(POINTS_EVENT_NAME, syncPoints);
    window.addEventListener('storage', syncPoints);
    return () => {
      window.removeEventListener(POINTS_EVENT_NAME, syncPoints);
      window.removeEventListener('storage', syncPoints);
    };
  }, []);

  const rewardProgress = getRewardProgress(pointsBalance);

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
          <h2>{t('حجوزاتي', 'My Bookings')}</h2>
          <p>{t('تابع كل حجوزاتك مع المصممين المعتمدين وأدرها من مكان واحد', 'Track all your bookings with certified designers and manage them in one place.')}</p>
        </div>

        <section className="points-panel reveal reveal-delay-1">
          <div className="points-panel-icon">
            <SvgIcon name="award" className="icon" />
          </div>
          <div className="points-panel-info">
            <h3>{t('نقاط شطّبها', 'Shattabha Points')}</h3>
            <p className="points-balance">{t(`${pointsBalance} نقطة`, `${pointsBalance} points`)}</p>
          </div>
          <div className="points-panel-reward">
            <p>
              {t(
                `الخصم القادم: عند وصول رصيدك إلى ${REWARD_THRESHOLD} نقطة تحصل على خصم ${REWARD_DISCOUNT_EGP} ج.م على الحجز التالي.`,
                `Next reward: when your balance reaches ${REWARD_THRESHOLD} points you get a ${REWARD_DISCOUNT_EGP} EGP discount on your next booking.`
              )}
            </p>
            {rewardProgress.isRedeemable ? (
              <span className="points-reward-ready">{t(`خصم ${REWARD_DISCOUNT_EGP} ج.م جاهز الآن`, `${REWARD_DISCOUNT_EGP} EGP discount ready now`)}</span>
            ) : (
              <span className="points-reward-pending">
                {t(
                  `تبقى ${rewardProgress.pointsNeeded} نقطة حتى خصم ${REWARD_DISCOUNT_EGP} ج.م`,
                  `${rewardProgress.pointsNeeded} points left until a ${REWARD_DISCOUNT_EGP} EGP discount`
                )}
              </span>
            )}
          </div>
        </section>

        {bookings.length === 0 ? (
          <div className="empty-state reveal reveal-delay-1">
            <div className="empty-icon-wrap">
              <SvgIcon name="calendar" className="empty-svg" />
            </div>
            <h3>{t('لا توجد حجوزات بعد', 'No bookings yet')}</h3>
            <p>{t('لم تقم بإجراء أي حجوزات بعد. ابدأ رحلتك في تصميم منزلك الآن.', 'You have not made any bookings yet. Start your home design journey now.')}</p>
            <button type="button" className="btn btn-primary" onClick={goToDesigners}>
              {t('تصفح استوديوهات التصميم', 'Browse Design Studios')}
            </button>
          </div>
        ) : (
          <div className="bookings-grid">
            {bookings.map((booking, index) => {
              const isVisit = booking.type === 'معاينة مجانية';
              const discountAmount =
                booking.discountAmount && booking.discountAmount > 0
                  ? booking.discountAmount
                  : 0;
              const finalTotal = booking.totalPrice > 0 ? Math.max(0, Math.round(booking.totalPrice - discountAmount)) : 0;

              // The breakdown is only meaningful for bookings that carry the calculator inputs.
              // It reuses the exact same formula as the detailed cost calculator.
              const designerRecord = DESIGNERS.find((candidate) => candidate.name === booking.designerName);
              const pricePerSqm = designerRecord?.pricePerSqm ?? booking.pricePerSqm ?? 0;
              const hasCalculatorInputs = Boolean(booking.finishLevel || booking.rooms || booking.materialTier);
              const breakdown =
                hasCalculatorInputs && pricePerSqm > 0 && Number(booking.area) > 0
                  ? computeCostBreakdown({
                      area: booking.area,
                      pricePerSqm,
                      finishLevel: booking.finishLevel,
                      rooms: booking.rooms,
                      materialTier: booking.materialTier
                    })
                  : null;

              return (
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
                      <h3>{booking.designerName === 'غير محدد' ? t('غير محدد', 'Not specified') : designer(booking.designerName)}</h3>
                      <div className="booking-meta">
                        <span className="tag">{booking.style === 'غير محدد' ? t('غير محدد', 'Not specified') : style(booking.style)}</span>
                        <span className="area-tag booking-city">
                          <SvgIcon name="map-pin" className="sm-icon" />
                          {booking.city === 'غير محدد' ? t('غير محدد', 'Not specified') : city(booking.city)}
                        </span>
                      </div>
                    </div>
                  </div>
                  {isVisit ? (
                    <span className="status-badge status-completed">{t('معاينة مجانية — بدون تكلفة', 'Free site visit — no cost')}</span>
                  ) : (
                    <span className={getStatusClass(booking.status)}>{status(booking.status)}</span>
                  )}
                </div>

                <div className="booking-details">
                  <div className="booking-detail">
                    <span className="booking-detail-label">{t('المساحة', 'Area')}</span>
                    <span className="booking-detail-value">{formatArea(booking.area)}</span>
                  </div>
                  <div className="booking-detail">
                    <span className="booking-detail-label">{t('التاريخ', 'Date')}</span>
                    <span className="booking-detail-value">
                      {date(booking.date)}
                      {booking.visitTime ? ` - ${booking.visitTime}` : ''}
                    </span>
                  </div>
                  {booking.totalPrice > 0 ? (
                    <>
                      <div className="booking-detail">
                        <span className="booking-detail-label">{t('المبلغ الإجمالي', 'Total Amount')}</span>
                        <span className="booking-detail-value price">
                          {money(booking.totalPrice)}
                        </span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="booking-detail">
                          <span className="booking-detail-label">{t('خصم نقاط', 'Points Discount')}</span>
                          <span className="booking-detail-value price">
                            - {money(discountAmount)}
                          </span>
                        </div>
                      )}
                      <div className="booking-detail">
                        <span className="booking-detail-label">{t('الإجمالي النهائي', 'Final Total')}</span>
                        <span className="booking-detail-value price">
                          {money(finalTotal)}
                        </span>
                      </div>
                      {breakdown && (
                        <div className="booking-detail">
                          <span className="booking-detail-label">{t('تفاصيل التكلفة', 'Cost Breakdown')}</span>
                          <div className="breakdown-details">
                            <div className="breakdown-row">
                              <span>{t('تشطيب', 'Finishing')}</span>
                              <span>{money(breakdown.تشطيب)}</span>
                            </div>
                            <div className="breakdown-row">
                              <span>{t('أثاث', 'Furniture')}</span>
                              <span>{money(breakdown.أثاث)}</span>
                            </div>
                            <div className="breakdown-row">
                              <span>{t('إشراف', 'Supervision')}</span>
                              <span>{money(breakdown.إشراف)}</span>
                            </div>
                            <div className="breakdown-row">
                              <span>{t('خامات', 'Materials')}</span>
                              <span>{money(breakdown.خامات)}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="booking-detail">
                      <span className="booking-detail-label">{t('المبلغ الإجمالي', 'Total Amount')}</span>
                      <span className="booking-detail-value price">{t('بدون تكلفة', 'No cost')}</span>
                    </div>
                  )}
                  <div className="booking-detail">
                    <span className="booking-detail-label">{t('رقم الهاتف', 'Phone Number')}</span>
                    <span className="booking-detail-value">
                      {booking.phone === 'غير محدد' ? t('غير محدد', 'Not specified') : booking.phone}
                    </span>
                  </div>
                </div>

                <div className="booking-actions">
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setBookingToCancel(booking)}
                  >
                    {t('إلغاء الحجز', 'Cancel Booking')}
                  </button>
                </div>
              </article>
              );
            })}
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
