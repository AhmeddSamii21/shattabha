import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Booking } from '../pages/MyBookings';
import { SvgIcon } from './SvgIcon';
import { useI18n } from '../i18n';

interface CancelModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const CancelModal = ({ booking, isOpen, onClose, onConfirm }: CancelModalProps) => {
  const { t, designer, style, city, formatArea, date, money } = useI18n();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen || !booking) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return createPortal(
    <div
      className="modal-backdrop cancel-modal"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label={t('إغلاق النافذة', 'Close window')}
        >
          <SvgIcon name="x" className="icon" />
          <span>{t('إغلاق', 'Close')}</span>
        </button>

        <div className="modal-header">
          <h2 id="cancel-modal-title">{t('إلغاء الحجز', 'Cancel Booking')}</h2>
          <p className="modal-subtitle">{t('هل أنت متأكد من إلغاء هذا الحجز؟', 'Are you sure you want to cancel this booking?')}</p>
        </div>

        <div className="modal-body">
          <div className="cancel-summary">
            <div className="summary-section">
              <h4>{t('ملخص الحجز', 'Booking Summary')}</h4>
              <div className="summary-details">
                <div className="summary-row">
                  <span className="summary-label">{t('المصمم', 'Designer')}</span>
                  <span className="summary-value">{designer(booking.designerName)}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">{t('النمط', 'Style')}</span>
                  <span className="summary-value">{style(booking.style)}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">{t('المدينة', 'City')}</span>
                  <span className="summary-value">{city(booking.city)}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">{t('المساحة', 'Area')}</span>
                  <span className="summary-value">{formatArea(booking.area)}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">{t('التاريخ', 'Date')}</span>
                  <span className="summary-value">{date(booking.date)}</span>
                </div>
                <div className="summary-row price-row">
                  <span className="summary-label">{t('المبلغ الإجمالي', 'Total Amount')}</span>
                  <span className="summary-value price">
                    {booking.totalPrice > 0 ? money(booking.totalPrice) : t('غير محدد', 'Not specified')}
                  </span>
                </div>
              </div>
            </div>

            <div className="warning-section">
              <div className="warning-icon" aria-hidden="true">
                <SvgIcon name="alert" className="icon" />
              </div>
              <div className="warning-text">
                <h4>{t('تنبيه', 'Warning')}</h4>
                <p>{t('سيتم حذف هذا الحجز نهائياً من قائمة حجوزاتك.', 'This booking will be permanently removed from your bookings list.')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer modal-actions">
          <button type="button" className="btn btn-outline btn-block" onClick={onClose}>
            {t('تراجع', 'Go Back')}
          </button>
          <button type="button" className="btn btn-danger btn-block" onClick={handleConfirm}>
            {t('تأكيد الإلغاء', 'Confirm Cancellation')}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CancelModal;
