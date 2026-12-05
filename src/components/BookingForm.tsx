import { useState } from 'react';
import { awardBookingPoints, getPointsBalance, REWARD_DISCOUNT_EGP, REWARD_THRESHOLD } from '../utils/points';
import { useI18n } from '../i18n';

interface BookingFormData {
  name: string;
  phone: string;
  city: string;
  area: string;
  style: string;
  preferredDate: string;
  notes: string;
  bookingType: 'حجز' | 'معاينة مجانية';
  visitTime: string;
}

interface BookingFormProps {
  designerName?: string;
  designerPricePerSqm?: number;
  onSubmit?: (booking: BookingFormData) => void;
}

const cities = [
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'القاهرة الجديدة',
  'الشيخ زايد',
  'المعادي',
  'مصر الجديدة'
];

const styles = [
  'مودرن',
  'كلاسيك',
  'نيوكلاسيك',
  'بوهو',
  'مينيمال',
  'سكاندينافي'
];

const BookingForm = ({ designerName, designerPricePerSqm, onSubmit }: BookingFormProps) => {
  const { t, city, style } = useI18n();
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    city: '',
    area: '',
    style: '',
    preferredDate: '',
    notes: '',
    bookingType: 'حجز',
    visitTime: ''
  });
  const [errors, setErrors] = useState<Partial<BookingFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedType, setSubmittedType] = useState<'حجز' | 'معاينة مجانية'>('حجز');

  const isVisitBooking = formData.bookingType === 'معاينة مجانية';

  const validateForm = (): boolean => {
    const newErrors: Partial<BookingFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = t('الاسم مطلوب', 'Name is required');
    }

    const phoneRegex = /^01[0-9]{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = t('رقم الهاتف مطلوب', 'Phone number is required');
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = t(
        'صيغة رقم الهاتف غير صحيحة (يجب أن يبدأ بـ 01 ويحتوي على 11 رقم)',
        'Invalid phone format (it must start with 01 and contain 11 digits)'
      );
    }

    if (formData.bookingType === 'حجز') {
      if (!formData.area.trim()) {
        newErrors.area = t('المساحة مطلوبة', 'Area is required');
      } else {
        const areaNum = parseFloat(formData.area);
        if (isNaN(areaNum) || areaNum <= 0) {
          newErrors.area = t('المساحة يجب أن تكون رقم أكبر من الصفر', 'Area must be a number greater than zero');
        }
      }

      if (!formData.style) {
        newErrors.style = t('النمط مطلوب', 'Style is required');
      }
    }

    if (formData.bookingType === 'معاينة مجانية') {
      if (!formData.preferredDate) {
        newErrors.preferredDate = t('التاريخ مطلوب', 'Date is required');
      }
      if (!formData.visitTime) {
        newErrors.visitTime = t('الوقت مطلوب', 'Time is required');
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const isVisit = formData.bookingType === 'معاينة مجانية';
      const areaNumber = Number(formData.area);
      const calculatedTotal = designerPricePerSqm && Number.isFinite(areaNumber) && areaNumber > 0
        ? Math.round(designerPricePerSqm * areaNumber)
        : 0;
      const rewardDiscount = !isVisit && getPointsBalance() >= REWARD_THRESHOLD ? REWARD_DISCOUNT_EGP : 0;
      const booking = {
        ...formData,
        id: Date.now().toString(),
        designer: designerName,
        type: isVisit ? 'معاينة مجانية' : 'حجز',
        timestamp: new Date().toISOString(),
        totalPrice: isVisit ? 0 : calculatedTotal,
        discountAmount: isVisit ? 0 : rewardDiscount,
        status: 'مؤكد'
      };

      // Save to localStorage
      const existingBookings = JSON.parse(localStorage.getItem('shattabha-bookings') || '[]');
      existingBookings.push(booking);
      localStorage.setItem('shattabha-bookings', JSON.stringify(existingBookings));

      if (!isVisit && booking.totalPrice > 0) {
        awardBookingPoints(booking.totalPrice);
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      setSubmittedType(formData.bookingType);

      // Call parent callback if provided
      if (onSubmit) {
        onSubmit(formData);
      }
    }, 1000);
  };

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="booking-success">
        <div className="page-header">
          <h2>
            {submittedType === 'معاينة مجانية'
              ? t('تم حجز زيارة المعاينة بنجاح!', 'Site visit booked successfully!')
              : t('تم الحجز بنجاح!', 'Booking confirmed successfully!')}
          </h2>
          <p>
            {submittedType === 'معاينة مجانية'
              ? t(
                  'تم حفظ طلب زيارة المعاينة المجانية الخاص بك. سيتواصل معك فريقنا قريباً لتأكيد الموعد.',
                  'Your free site visit request has been saved. Our team will contact you soon to confirm the appointment.'
                )
              : t(
                  'تم حفظ طلب الحجز الخاص بك. سيتواصل معك فريقنا قريباً لتأكيد التفاصيل.',
                  'Your booking request has been saved. Our team will contact you soon to confirm the details.'
                )}
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            window.location.hash = '/my-bookings';
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        >
          {t('عرض حجوزاتي', 'View My Bookings')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <div className="booking-type-toggle" role="group" aria-label={t('نوع الحجز', 'Booking type')}>
        <button
          type="button"
          className={`booking-type-btn ${formData.bookingType === 'حجز' ? 'active' : ''}`}
          onClick={() => setFormData((prev) => ({ ...prev, bookingType: 'حجز' }))}
        >
          {t('حجز عادي', 'Standard Booking')}
        </button>
        <button
          type="button"
          className={`booking-type-btn ${formData.bookingType === 'معاينة مجانية' ? 'active' : ''}`}
          onClick={() => setFormData((prev) => ({ ...prev, bookingType: 'معاينة مجانية' }))}
        >
          {t('زيارة معاينة مجانية', 'Free Site Visit')}
        </button>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name">{t('الاسم الكامل *', 'Full Name *')}</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={`field-control ${errors.name ? 'error' : ''}`}
            placeholder={t('أدخل اسمك الكامل', 'Enter your full name')}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">{t('رقم الهاتف *', 'Phone Number *')}</label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className={`field-control ${errors.phone ? 'error' : ''}`}
            placeholder="01xxxxxxxxx"
            maxLength={11}
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        {formData.bookingType === 'حجز' && (
          <>
            <div className="form-group">
              <label htmlFor="city">{t('المدينة *', 'City *')}</label>
              <select
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className={`field-control ${errors.city ? 'error' : ''}`}
              >
                <option value="">{t('اختر المدينة', 'Choose a city')}</option>
                {cities.map((cityValue) => (
                  <option key={cityValue} value={cityValue}>{city(cityValue)}</option>
                ))}
              </select>
              {errors.city && <span className="error-text">{errors.city}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="area">{t('المساحة بالمتر المربع *', 'Area in Square Meters *')}</label>
              <input
                type="number"
                id="area"
                value={formData.area}
                onChange={(e) => handleInputChange('area', e.target.value)}
                className={`field-control ${errors.area ? 'error' : ''}`}
                placeholder={t('أدخل المساحة بالمتر المربع', 'Enter the area in square meters')}
                min="1"
                step="0.1"
              />
              {errors.area && <span className="error-text">{errors.area}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="style">{t('نمط التصميم *', 'Design Style *')}</label>
              <select
                id="style"
                value={formData.style}
                onChange={(e) => handleInputChange('style', e.target.value)}
                className={`field-control ${errors.style ? 'error' : ''}`}
              >
                <option value="">{t('اختر النمط', 'Choose a style')}</option>
                {styles.map((styleValue) => (
                  <option key={styleValue} value={styleValue}>{style(styleValue)}</option>
                ))}
              </select>
              {errors.style && <span className="error-text">{errors.style}</span>}
            </div>
          </>
        )}

        <div className="form-group">
          <label htmlFor="preferredDate">
            {isVisitBooking ? t('التاريخ المقترح', 'Proposed Date') : t('التاريخ المفضل', 'Preferred Date')}
          </label>
          <input
            type="date"
            id="preferredDate"
            value={formData.preferredDate}
            onChange={(e) => handleInputChange('preferredDate', e.target.value)}
            className={`field-control ${errors.preferredDate ? 'error' : ''}`}
          />
          {errors.preferredDate && <span className="error-text">{errors.preferredDate}</span>}
        </div>

        {isVisitBooking && (
          <div className="form-group">
            <label htmlFor="visitTime">{t('الوقت', 'Time')}</label>
            <input
              type="time"
              id="visitTime"
              value={formData.visitTime}
              onChange={(e) => handleInputChange('visitTime', e.target.value)}
              className={`field-control ${errors.visitTime ? 'error' : ''}`}
            />
            {errors.visitTime && <span className="error-text">{errors.visitTime}</span>}
          </div>
        )}

        <div className="form-group full-width">
          <label htmlFor="notes">{t('ملاحظات إضافية', 'Additional Notes')}</label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            className="field-control"
            placeholder={t('أي ملاحظات إضافية تود إضافتها...', 'Any additional notes you would like to add...')}
            rows={4}
          />
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-block"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? t('جاري الحجز...', 'Booking...')
          : isVisitBooking
            ? t('إرسال طلب المعاينة', 'Send Site Visit Request')
            : t('إرسال طلب الحجز', 'Send Booking Request')}
      </button>
    </form>
  );
};

export default BookingForm;
