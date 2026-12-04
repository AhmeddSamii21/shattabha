import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Booking } from '../pages/MyBookings';
import { SvgIcon } from './SvgIcon';

interface CancelModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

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

export const CancelModal = ({ booking, isOpen, onClose, onConfirm }: CancelModalProps) => {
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
          aria-label="إغلاق النافذة"
        >
          <SvgIcon name="x" className="icon" />
          <span>إغلاق</span>
        </button>

        <div className="modal-header">
          <h2 id="cancel-modal-title">إلغاء الحجز</h2>
          <p className="modal-subtitle">هل أنت متأكد من إلغاء هذا الحجز؟</p>
        </div>

        <div className="modal-body">
          <div className="cancel-summary">
            <div className="summary-section">
              <h4>ملخص الحجز</h4>
              <div className="summary-details">
                <div className="summary-row">
                  <span className="summary-label">المصمم</span>
                  <span className="summary-value">{booking.designerName}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">النمط</span>
                  <span className="summary-value">{booking.style}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">المدينة</span>
                  <span className="summary-value">{booking.city}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">المساحة</span>
                  <span className="summary-value">{formatArea(booking.area)}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">التاريخ</span>
                  <span className="summary-value">{formatDate(booking.date)}</span>
                </div>
                <div className="summary-row price-row">
                  <span className="summary-label">المبلغ الإجمالي</span>
                  <span className="summary-value price">
                    {booking.totalPrice > 0 ? `${formatPrice(booking.totalPrice)} ج.م` : 'غير محدد'}
                  </span>
                </div>
              </div>
            </div>

            <div className="warning-section">
              <div className="warning-icon" aria-hidden="true">
                <SvgIcon name="alert" className="icon" />
              </div>
              <div className="warning-text">
                <h4>تنبيه</h4>
                <p>سيتم حذف هذا الحجز نهائياً من قائمة حجوزاتك.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer modal-actions">
          <button type="button" className="btn btn-outline btn-block" onClick={onClose}>
            تراجع
          </button>
          <button type="button" className="btn btn-danger btn-block" onClick={handleConfirm}>
            تأكيد الإلغاء
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CancelModal;
