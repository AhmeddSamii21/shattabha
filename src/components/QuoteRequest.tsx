import React, { useState } from 'react';
import { useI18n } from '../i18n';
import { DESIGNERS } from '../data/designers';
import { awardBookingPoints } from '../utils/points';
import { addNotification } from '../utils/notifications';

interface QuoteRequestProps {
  onNavigate: (route: string) => void;
}

interface QuoteOffer {
  id: string;
  quoteId: string;
  designerId: string;
  projectName: string;
  area: number;
  pricePerSqm: number;
  total: number;
  deliveryDays: number;
  deliveryDate: string;
  status: 'pending' | 'accepted';
  createdAt: string;
  bookingId?: string;
}

const BOOKINGS_STORAGE_KEY = 'shattabha-bookings';
const QUOTES_STORAGE_KEY = 'shattabha-quotes';

const formatDate = (iso: string, locale: string): string => {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
};

const readStoredList = (key: string): any[] => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const QuoteRequest: React.FC<QuoteRequestProps> = ({ onNavigate }) => {
  const { t, num, money, perSqm, city, style, designer, isEn, quoteRequest } = useI18n();
  const locale = isEn ? 'en-US' : 'ar-EG';
  const [formData, setFormData] = useState({
    projectName: '',
    area: '',
    city: '',
    style: '',
    budget: '',
    message: ''
  });
  const [selectedDesigners, setSelectedDesigners] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [offers, setOffers] = useState<QuoteOffer[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<QuoteOffer | null>(null);
  const [formError, setFormError] = useState('');

  const styles = ['مودرن', 'كلاسيك', 'نيوكلاسيك', 'بوهو', 'مينيمال', 'سكاندينافي'];
  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];

  // Offer prices always come from the designer record (single source of truth).
  const designerById = (id: string) => DESIGNERS.find((d) => d.id === id);
  const designerNameOf = (id: string) => designerById(id)?.name ?? t('المصمم', 'Designer');

  const toggleDesigner = (designerId: string) => {
    if (selectedDesigners.includes(designerId)) {
      setSelectedDesigners(selectedDesigners.filter((id) => id !== designerId));
    } else if (selectedDesigners.length < 3) {
      setSelectedDesigners([...selectedDesigners, designerId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const area = Number(formData.area);
    if (!Number.isFinite(area) || area <= 0) {
      setFormError(t('يرجى إدخال مساحة صحيحة أكبر من صفر', 'Please enter a valid area greater than zero'));
      return;
    }
    if (selectedDesigners.length === 0) {
      setFormError(t('يرجى اختيار مصمم واحد على الأقل', 'Please select at least one designer'));
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const offersData: QuoteOffer[] = selectedDesigners.map((designerId) => {
        const pricePerSqm = designerById(designerId)?.pricePerSqm ?? 0;
        const total = pricePerSqm * area;
        const deliveryDays = Math.floor(Math.random() * 10) + 10; // 10-20 days

        return {
          id: `offer-${Date.now()}-${designerId}`,
          quoteId: Date.now().toString(),
          designerId,
          projectName: formData.projectName,
          area,
          pricePerSqm,
          total,
          deliveryDays,
          deliveryDate: new Date(Date.now() + deliveryDays * 24 * 60 * 60 * 1000).toISOString(),
          status: 'pending',
          createdAt: new Date().toISOString()
        };
      });

      setOffers(offersData);
      setSuccess(true);
      setIsSubmitting(false);

      try {
        const existingOffers = readStoredList(QUOTES_STORAGE_KEY);
        existingOffers.push(...offersData);
        localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(existingOffers));
      } catch {
        // Storage unavailable: offers still show for this session.
      }
    }, 1000);
  };

  // Accepting an offer saves a real booking, awards points and sends a notification.
  const acceptOffer = (offer: QuoteOffer) => {
    if (selectedOffer) return;

    const designerName = designerNameOf(offer.designerId);
    const bookingId = `SH-Q${Date.now().toString().slice(-6)}`;
    const deliveryAr = formatDate(offer.deliveryDate, 'ar-EG');
    const deliveryEn = formatDate(offer.deliveryDate, 'en-US');
    const amountAr = offer.total.toLocaleString('ar-EG');
    const amountEn = offer.total.toLocaleString('en-US');
    const rateAr = offer.pricePerSqm.toLocaleString('ar-EG');
    const rateEn = offer.pricePerSqm.toLocaleString('en-US');

    const booking = {
      id: bookingId,
      designer: designerName,
      designerId: offer.designerId,
      projectName: offer.projectName,
      name: offer.projectName,
      phone: '',
      city: formData.city,
      area: String(offer.area),
      style: formData.style,
      preferredDate: offer.deliveryDate.slice(0, 10),
      deliveryDate: offer.deliveryDate,
      deliveryDays: offer.deliveryDays,
      notes: formData.message,
      bookingType: 'حجز',
      type: 'حجز',
      timestamp: new Date().toISOString(),
      totalPrice: offer.total,
      discountAmount: 0,
      status: 'مؤكد',
      source: 'quote',
      offerId: offer.id
    };

    try {
      const existingBookings = readStoredList(BOOKINGS_STORAGE_KEY);
      existingBookings.push(booking);
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(existingBookings));
    } catch {
      // Storage unavailable: the confirmation below still shows.
    }

    // Same points arithmetic as a regular booking: 1 point per 1,000 EGP.
    awardBookingPoints(offer.total);

    try {
      const storedQuotes = readStoredList(QUOTES_STORAGE_KEY);
      const updatedQuotes = storedQuotes.map((q) =>
        q && q.id === offer.id ? { ...q, status: 'accepted', bookingId } : q
      );
      localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(updatedQuotes));
    } catch {
      // Ignore storage errors.
    }

    addNotification({
      type: 'quote',
      titleAr: 'تم قبول العرض وتأكيد الحجز',
      titleEn: 'Quote accepted and booking confirmed',
      messageAr: [
        'مرحباً من شطّبها!',
        `تم قبول عرض ${designerName} وتأكيد حجزك.`,
        `رقم الحجز: ${bookingId}`,
        `المشروع: ${offer.projectName}`,
        `المساحة: ${offer.area} م²`,
        `سعر المتر: ${rateAr} ج.م / م²`,
        `الإجمالي: ${amountAr} ج.م`,
        `التسليم المتوقع: ${deliveryAr}`,
        'سيتواصل معك فريقنا قريباً لتأكيد التفاصيل.'
      ].join('\n'),
      messageEn: [
        'Hello from Shattabha!',
        `The offer from ${designerName} was accepted and your booking is confirmed.`,
        `Booking ref: ${bookingId}`,
        `Project: ${offer.projectName}`,
        `Area: ${offer.area} m²`,
        `Price per m²: ${rateEn} EGP / m²`,
        `Total: ${amountEn} EGP`,
        `Expected delivery: ${deliveryEn}`,
        'Our team will contact you soon to confirm the details.'
      ].join('\n')
    });

    const accepted: QuoteOffer = { ...offer, status: 'accepted', bookingId };
    setOffers((prev) => prev.map((o) => (o.id === offer.id ? accepted : o)));
    setSelectedOffer(accepted);
  };

  const resetQuote = () => {
    setSuccess(false);
    setOffers([]);
    setSelectedOffer(null);
    setFormError('');
    setFormData({
      projectName: '',
      area: '',
      city: '',
      style: '',
      budget: '',
      message: ''
    });
    setSelectedDesigners([]);
  };

  if (success && offers.length > 0) {
    return (
      <div className="page-content">
        <div className="container">
          <div className="glass-card success-message">
            <div className="success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2>{quoteRequest('success')}</h2>
            <p>{t('تم استلام طلبك بنجاح! إليك العروض من المصممين:', 'Your request was received! Here are the offers from the designers:')}</p>

            <div className="offers-list">
              {offers.map((offer) => {
                const name = designerNameOf(offer.designerId);
                const isAccepted = offer.status === 'accepted';
                return (
                  <div key={offer.id} className={`offer-card ${isAccepted ? 'accepted' : ''}`}>
                    <div className="offer-header">
                      <h3>{designer(name)}</h3>
                      <span className="offer-price">{money(offer.total)}</span>
                    </div>
                    <div className="offer-details">
                      <p>{t('سعر المتر:', 'Price per m²:')} {perSqm(offer.pricePerSqm)}</p>
                      <p>{t('المساحة:', 'Area:')} {t(`${num(offer.area)} م²`, `${num(offer.area)} m²`)}</p>
                      <p>{t('التسليم خلال:', 'Delivery within:')} {t(`${num(offer.deliveryDays)} يوم`, `${num(offer.deliveryDays)} days`)}</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => acceptOffer(offer)}
                      disabled={selectedOffer !== null}
                    >
                      {isAccepted ? t('تم قبول العرض', 'Offer accepted') : t('قبول العرض', 'Accept Offer')}
                    </button>
                  </div>
                );
              })}
            </div>

            {selectedOffer && (
              <div className="booking-confirmation" role="status">
                <h3>
                  {t(
                    `تم تأكيد حجزك مع ${designerNameOf(selectedOffer.designerId)}`,
                    `Your booking with ${designer(designerNameOf(selectedOffer.designerId))} is confirmed`
                  )}
                </h3>
                <p>{t('رقم الحجز:', 'Booking ref:')} {selectedOffer.bookingId}</p>
                <p>{t('الإجمالي:', 'Total:')} {money(selectedOffer.total)}</p>
                <p>{t('تاريخ التسليم المتوقع:', 'Expected delivery date:')} {formatDate(selectedOffer.deliveryDate, locale)}</p>
                <p>
                  {t(
                    'تم حفظ الحجز في "حجوزاتي" وإرسال إشعار لك.',
                    'The booking was saved to "My Bookings" and a notification was sent to you.'
                  )}
                </p>
                <div className="modal-actions">
                  <button type="button" className="btn btn-primary" onClick={() => onNavigate('/my-bookings')}>
                    {t('عرض حجوزاتي', 'View My Bookings')}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => onNavigate('/notifications')}>
                    {t('عرض الإشعارات', 'View Notifications')}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={resetQuote}>
                    {t('طلب عرض جديد', 'New Quote Request')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="container">
        <div className="glass-card">
          <h1>{quoteRequest('title')}</h1>
          <p>{quoteRequest('subtitle')}</p>

          <form onSubmit={handleSubmit} className="quote-form">
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="project-name">{quoteRequest('projectName')}</label>
                <input
                  id="project-name"
                  type="text"
                  required
                  placeholder={quoteRequest('projectNamePlaceholder')}
                  value={formData.projectName}
                  onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="area">{quoteRequest('area')}</label>
                <input
                  id="area"
                  type="number"
                  required
                  min="1"
                  placeholder={quoteRequest('areaPlaceholder')}
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="city">{quoteRequest('city')}</label>
                <select
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                >
                  <option value="">{quoteRequest('city')}</option>
                  {cities.map((c) => <option key={c} value={c}>{city(c)}</option>)}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="style">{quoteRequest('style')}</label>
                <select
                  id="style"
                  value={formData.style}
                  onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                >
                  <option value="">{quoteRequest('style')}</option>
                  {styles.map((s) => <option key={s} value={s}>{style(s)}</option>)}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="budget">{quoteRequest('budget')}</label>
              <input
                id="budget"
                type="text"
                required
                placeholder={quoteRequest('budgetPlaceholder')}
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              />
            </div>

            <div className="form-field full-width">
              <label>{t('اختر المصممين (حد أقصى 3)', 'Select designers (max 3)')}</label>
              <div className="designer-selection">
                {DESIGNERS.map((item) => {
                  const checked = selectedDesigners.includes(item.id);
                  return (
                    <label key={item.id} className={`designer-checkbox ${checked ? 'selected' : ''}`}>
                      <input
                        type="checkbox"
                        value={item.id}
                        checked={checked}
                        onChange={() => toggleDesigner(item.id)}
                        disabled={!checked && selectedDesigners.length >= 3}
                      />
                      <span>{designer(item.name)}</span>
                      <span className="price">({perSqm(item.pricePerSqm)})</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="form-field full-width">
              <label htmlFor="message">{quoteRequest('message')}</label>
              <textarea
                id="message"
                rows={5}
                required
                placeholder={quoteRequest('messagePlaceholder')}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            {formError && <div className="error-message" role="alert">{formError}</div>}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? quoteRequest('submitting') : quoteRequest('submit')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
