import { useState } from 'react';
import { awardBookingPoints, getPointsBalance, REWARD_DISCOUNT_EGP, REWARD_THRESHOLD } from '../utils/points';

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
      newErrors.name = 'الاسم مطلوب';
    }

    const phoneRegex = /^01[0-9]{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'صيغة رقم الهاتف غير صحيحة (يجب أن يبدأ بـ 01 ويحتوي على 11 رقم)';
    }

    if (formData.bookingType === 'حجز') {
      if (!formData.area.trim()) {
        newErrors.area = 'المساحة مطلوبة';
      } else {
        const areaNum = parseFloat(formData.area);
        if (isNaN(areaNum) || areaNum <= 0) {
          newErrors.area = 'المساحة يجب أن تكون رقم أكبر من الصفر';
        }
      }

      if (!formData.style) {
        newErrors.style = 'النمط مطلوب';
      }
    }

    if (formData.bookingType === 'معاينة مجانية') {
      if (!formData.preferredDate) {
        newErrors.preferredDate = 'التاريخ مطلوب';
      }
      if (!formData.visitTime) {
        newErrors.visitTime = 'الوقت مطلوب';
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
          <h2>{submittedType === 'معاينة مجانية' ? 'تم حجز زيارة المعاينة بنجاح!' : 'تم الحجز بنجاح!'}</h2>
          <p>
            {submittedType === 'معاينة مجانية'
              ? 'تم حفظ طلب زيارة المعاينة المجانية الخاص بك. سيتواصل معك فريقنا قريباً لتأكيد الموعد.'
              : 'تم حفظ طلب الحجز الخاص بك. سيتواصل معك فريقنا قريباً لتأكيد التفاصيل.'}
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            window.location.hash = '/my-bookings';
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        >
          عرض حجوزاتي
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <div className="booking-type-toggle" role="group" aria-label="نوع الحجز">
        <button
          type="button"
          className={`booking-type-btn ${formData.bookingType === 'حجز' ? 'active' : ''}`}
          onClick={() => setFormData((prev) => ({ ...prev, bookingType: 'حجز' }))}
        >
          حجز عادي
        </button>
        <button
          type="button"
          className={`booking-type-btn ${formData.bookingType === 'معاينة مجانية' ? 'active' : ''}`}
          onClick={() => setFormData((prev) => ({ ...prev, bookingType: 'معاينة مجانية' }))}
        >
          زيارة معاينة مجانية
        </button>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name">الاسم الكامل *</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={`field-control ${errors.name ? 'error' : ''}`}
            placeholder="أدخل اسمك الكامل"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">رقم الهاتف *</label>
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
              <label htmlFor="city">المدينة *</label>
              <select
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className={`field-control ${errors.city ? 'error' : ''}`}
              >
                <option value="">اختر المدينة</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              {errors.city && <span className="error-text">{errors.city}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="area">المساحة بالمتر المربع *</label>
              <input
                type="number"
                id="area"
                value={formData.area}
                onChange={(e) => handleInputChange('area', e.target.value)}
                className={`field-control ${errors.area ? 'error' : ''}`}
                placeholder="أدخل المساحة بالمتر المربع"
                min="1"
                step="0.1"
              />
              {errors.area && <span className="error-text">{errors.area}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="style">نمط التصميم *</label>
              <select
                id="style"
                value={formData.style}
                onChange={(e) => handleInputChange('style', e.target.value)}
                className={`field-control ${errors.style ? 'error' : ''}`}
              >
                <option value="">اختر النمط</option>
                {styles.map(style => (
                  <option key={style} value={style}>{style}</option>
                ))}
              </select>
              {errors.style && <span className="error-text">{errors.style}</span>}
            </div>
          </>
        )}

        <div className="form-group">
          <label htmlFor="preferredDate">{isVisitBooking ? 'التاريخ المقترح' : 'التاريخ المفضل'}</label>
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
            <label htmlFor="visitTime">الوقت</label>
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
          <label htmlFor="notes">ملاحظات إضافية</label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            className="field-control"
            placeholder="أي ملاحظات إضافية تود إضافتها..."
            rows={4}
          />
        </div>
      </div>

      <button 
        type="submit" 
        className="btn btn-primary btn-block"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'جاري الحجز...' : isVisitBooking ? 'إرسال طلب المعاينة' : 'إرسال طلب الحجز'}
      </button>
    </form>
  );
};

export default BookingForm;