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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const quotes = JSON.parse(localStorage.getItem('shattabha-quotes') || '[]');
      const newQuote = {
        id: Date.now().toString(),
        projectName: formData.projectName,
        area: formData.area,
        city: formData.city,
        style: formData.style,
        budget: formData.budget,
        message: formData.message,
        status: 'pending',
        createdAt: new Date().toISOString(),
        requestedBy: 'guest'
      };
      quotes.push(newQuote);
      localStorage.setItem('shattabha-quotes', JSON.stringify(quotes));

      setSuccess(true);
      setIsSubmitting(false);

      // Reset form after 2 seconds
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
      }, 2000);
    }, 1000);
  };

  const styles = ['مودرن', 'كلاسيك', 'نيوكلاسيك', 'بوهو', 'مينيمال', 'سكاندينافي'];
  const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'مصر الجديدة'];

  if (success) {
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
            <p>{quoteRequest('subtitle')}</p>
            <button className="btn btn-primary" onClick={() => onNavigate('/')}>
              {quoteRequest('submit')}
            </button>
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
};
