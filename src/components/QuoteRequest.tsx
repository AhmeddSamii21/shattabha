import React, { useState } from 'react';
import { useI18n } from '../i18n';

interface QuoteRequestProps {
  onNavigate: (route: string) => void;
}

export const QuoteRequest: React.FC<QuoteRequestProps> = ({ onNavigate }) => {
  const { quoteRequest } = useI18n();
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
  const [offers, setOffers] = useState<any[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      // Generate offers for selected designers
      const area = parseInt(formData.area) || 0;
      const offersData = selectedDesigners.map((designerId: string) => {
        // Use different price per m² for each designer
        const pricePerSqm = {
          '1': 2500,
          '2': 2800,
          '3': 3200,
          '4': 2200,
          '5': 2600,
          '6': 2000,
          '7': 3000,
          '8': 2700
        }[designerId] || 2500;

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

      // Save offers to localStorage
      const existingOffers = JSON.parse(localStorage.getItem('shattabha-quotes') || '[]');
      existingOffers.push(...offersData);
      localStorage.setItem('shattabha-quotes', JSON.stringify(existingOffers));

      // Reset form after 3 seconds
      setTimeout(() => {
        setSuccess(false);
        setFormData({
          projectName: '',
          area: '',
          city: '',
          style: '',
          budget: '',
          message: ''
        });
        setSelectedDesigners([]);
        setOffers([]);
        setSelectedOffer(null);
      }, 3000);
    }, 1000);
  };

  const styles = ['مودرن', 'كلاسيك', 'نيوكلاسيك', 'بوهو', 'مينيمال', 'سكاندينافي'];
  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];

  const availableDesigners = [
    { id: '1', name: 'استوديو بيتك', pricePerSqm: 2500 },
    { id: '2', name: 'لمسة للتصميم الداخلي', pricePerSqm: 2800 },
    { id: '3', name: 'دار الديكور', pricePerSqm: 3200 },
    { id: '4', name: 'أركان للتشطيب والديكور', pricePerSqm: 2200 },
    { id: '5', name: 'سكن ستوديو', pricePerSqm: 2600 },
    { id: '6', name: 'فن البيت', pricePerSqm: 2000 },
    { id: '7', name: 'مساحات للتصميم', pricePerSqm: 3000 },
    { id: '8', name: 'بيتنا للديكور', pricePerSqm: 2700 }
  ];

  const toggleDesigner = (designerId: string) => {
    if (selectedDesigners.includes(designerId)) {
      setSelectedDesigners(selectedDesigners.filter((id) => id !== designerId));
    } else if (selectedDesigners.length < 3) {
      setSelectedDesigners([...selectedDesigners, designerId]);
    }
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
            <p>تم استلام طلبك بنجاح! إليك العروض من المصممين:</p>

            <div className="offers-list">
              {offers.map((offer) => {
                const designer = availableDesigners.find((d) => d.id === offer.designerId);
                return (
                  <div key={offer.id} className="offer-card">
                    <div className="offer-header">
                      <h3>{designer?.name}</h3>
                      <span className="offer-price">{offer.total.toLocaleString()} ج.م</span>
                    </div>
                    <div className="offer-details">
                      <p>السعر: {offer.pricePerSqm.toLocaleString()} ج.م / م²</p>
                      <p>المساحة: {offer.area} م²</p>
                      <p>تسليم خلال: {offer.deliveryDays} أيام</p>
                    </div>
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        const designer = availableDesigners.find((d) => d.id === offer.designerId);
                        createBookingNotification(offer, designer?.name || 'المصمم');
                        setSelectedOffer(offer);
                      }}
                    >
                      قبول العرض
                    </button>
                  </div>
                );
              })}
            </div>

            {selectedOffer && (
              <div className="booking-confirmation">
                <h3>تم حجزك مع {availableDesigners.find((d) => d.id === selectedOffer.designerId)?.name}</h3>
                <p>المجموع: {selectedOffer.total.toLocaleString()} ج.م</p>
                <p>تاريخ التسليم المتوقع: {new Date(selectedOffer.deliveryDate).toLocaleDateString('ar-EG')}</p>
                <button className="btn btn-secondary" onClick={() => onNavigate('/')}>
                  العودة للرئيسية
                </button>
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
                  {cities.map((c) => <option key={c} value={c}>{c}</option>)}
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
                  {styles.map((s) => <option key={s} value={s}>{s}</option>)}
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
              <label>اختر المصممين (حد أقصى 3)</label>
              <div className="designer-selection">
                {availableDesigners.map((designer) => (
                  <label key={designer.id} className={`designer-checkbox ${selectedDesigners.includes(designer.id) ? 'selected' : ''}`}>
                    <input
                      type="checkbox"
                      value={designer.id}
                      checked={selectedDesigners.includes(designer.id)}
                      onChange={() => toggleDesigner(designer.id)}
                      disabled={selectedDesigners.includes(designer.id) && selectedDesigners.length >= 3 && !selectedDesigners.includes(designer.id)}
                    />
                    <span>{designer.name}</span>
                    <span className="price">({designer.pricePerSqm.toLocaleString()} ج.م / م²)</span>
                  </label>
                ))}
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

  // Generate notification when booking is created
  const createBookingNotification = (offer: any, designerName: string) => {
    const notification = {
      id: `notif-${Date.now()}`,
      type: 'booking',
      title: 'تأكيد الحجز',
      message: `تم حجزك مع ${designerName}. سيتم التواصل معك قريباً لتأكيد التفاصيل. المبلغ: ${offer.total.toLocaleString()} ج.م.`,
      read: false,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    };

    const existingNotifications = JSON.parse(localStorage.getItem('shattabha-notifications') || '[]');
    existingNotifications.unshift(notification);
    localStorage.setItem('shattabha-notifications', JSON.stringify(existingNotifications));
  };
};
