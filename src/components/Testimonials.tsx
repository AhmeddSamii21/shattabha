import React from 'react';
import { useI18n } from '../i18n';

interface Testimonial {
  clientName: string;
  city: string;
  designerName: string;
  style: string;
  rating: number; // 4.5 or 5
  quote: string;
  quoteEn: string;
}

const CLIENT_EN: Record<string, string> = {
  'أحمد': 'Ahmed',
  'سارة': 'Sara',
  'محمد': 'Mohamed',
  'مريم': 'Mariam'
};

const testimonials: Testimonial[] = [
  {
    clientName: 'أحمد',
    city: 'القاهرة',
    designerName: 'استوديو بيتك',
    style: 'مودرن',
    rating: 5,
    quote: 'تصميم أنيق وعصري بما كنت أطمح إليه، والمصمم التقط كل تفاصيلي بسرعة وبدون تعقيدات.',
    quoteEn: 'An elegant, modern design exactly as I had hoped, and the designer captured every detail quickly and without complications.'
  },
  {
    clientName: 'سارة',
    city: 'الجيزة',
    designerName: 'لمسة للتصميم الداخلي',
    style: 'كلاسيك',
    rating: 4.5,
    quote: 'كلاسيك فاخر بفخامة تفوق التوقعات، إجراءات الحجز كانت سلسة والمصمم متعاون جداً.',
    quoteEn: 'Luxurious classic beyond expectations. The booking process was smooth and the designer was very cooperative.'
  },
  {
    clientName: 'محمد',
    city: 'الإسكندرية',
    designerName: 'دار الديكور',
    style: 'نيوكلاسيك',
    rating: 5,
    quote: 'تصميم يوازن بين التراث والعصرية، التواصل كان ممتاز وفهموا الهدف من أول مرة.',
    quoteEn: 'A design balancing heritage and modernity. Communication was excellent and they understood the goal from the first time.'
  },
  {
    clientName: 'مريم',
    city: 'القاهرة الجديدة',
    designerName: 'سكن ستوديو',
    style: 'مينيمال',
    rating: 4.5,
    quote: 'المساحة أصبحت أكبر وأكثر هدوءاً، تجربة الحجز خالية من التعقيدات والمصمم متعاون جداً.',
    quoteEn: 'The space became larger and calmer. The booking experience was hassle-free and the designer was very cooperative.'
  }
];

export const Testimonials: React.FC = () => {
  const { isEn, t, city, style, designer } = useI18n();

  return (
    <section className="section" style={{
      padding: '56px 0',
      position: 'relative',
      zIndex: 1
    }}>
      <div style={{
        marginInline: 'auto',
        maxWidth: 1180,
        width: '100%'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: 800,
            lineHeight: 1.2,
            color: '#201520',
            marginBottom: '10px'
          }}>
            {t('آراء عملائنا', 'What Our Clients Say')}
          </h2>
          <p style={{
            fontSize: '16px',
            color: '#66586a',
            lineHeight: 1.75
          }}>
            {t('ما يقوله عملاؤنا عن تجربتهم في التصميم والحجز', 'What our clients say about their design and booking experience')}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '24px'
        }}>

          {testimonials.map((item) => (
            <article
              key={item.clientName}
              style={{
                background: 'rgba(255, 255, 255, 0.72)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1px solid rgba(255, 255, 255, 0.85)',
                borderRadius: '24px',
                padding: '28px 20px',
                boxShadow: '0 2px 8px rgba(70,20,55,0.04), 0 16px 32px -16px rgba(70,20,55,0.18)',
                transition: 'transform .25s ease, box-shadow .25s ease'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px',
                paddingBottom: '16px',
                borderBottom: '1px solid rgba(74,32,58,0.08)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '16px', fontWeight: 800, color: '#201520' }}>
                    {isEn ? CLIENT_EN[item.clientName] ?? item.clientName : item.clientName}
                  </span>
                  <span style={{ fontSize: '12px', color: '#66586a', fontWeight: 600 }}>{city(item.city)}</span>
                </div>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {Array.from({ length: item.rating === 5 ? 5 : 4 }, (_, i) => (
                    <span key={i}
                      style={{ width: '14px', height: '14px', color: '#f5a623', flexShrink: 0, display: 'block' }}
                    >★</span>
                  ))}
                </div>
              </div>

              <p style={{
                fontSize: '14px',
                lineHeight: 1.7,
                color: '#66586a',
                margin: '0 auto',
                maxWidth: '90%',
                textAlign: 'start'
              }}>
                {isEn ? item.quoteEn : item.quote}
              </p>

              <div style={{
                marginTop: '16px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(74,32,58,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#66586a' }}>
                  {designer(item.designerName)}
                </span>
                <span style={{ fontSize: '12px', color: '#66586a', fontWeight: 600 }}>
                  {style(item.style)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
