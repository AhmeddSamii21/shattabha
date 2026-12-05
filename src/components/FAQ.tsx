import React, { useState } from 'react';
import { useI18n } from '../i18n';

const toggleExpand = (expandedIds: number[], id: number): number[] => {
  if (expandedIds.includes(id)) return expandedIds.filter((i) => i !== id);
  return [...expandedIds, id];
};

const faqItems = [
  {
    id: 1,
    question: 'كيف يتم الحجز عبر المنصة؟',
    answer: 'يمكنك تصفح مصممي الديكور واختيار المفضل لديك، ثم التواصل معه مباشرة عبر المنصة لتتفق على تفاصيل المشروع والموعد المناسب. بعد الاتفاق، يتم حجز الخدمة وتحديد الميزانية والمناطق المطلوبة.',
  },
  {
    id: 2,
    question: 'كيف يتم حساب السعر النهائي؟',
    answer: 'يتم حساب التكلفة بالمساحة بالمتر المربع ضرب سعر المتر للمصمم (المتر × السعر لكل م²). كمثال: 50 م² × 2,200 = 110,000 ج.م. السعر النهائي يعتمد على المساحة ونوع التشطيب والمواد المستخدمة.',
  },
  {
    id: 3,
    question: 'ما المدن المغطاة بخدمة المنصة؟',
    answer: 'تغطي المنصة المدن التالية: القاهرة، الجيزة، الإسكندرية، القاهرة الجديدة، الشيخ زايد، المعادي، مصر الجديدة. يمكن للمصممين العمل في مناطق إضافية حسب اتفاق الطرفين.',
  },
  {
    id: 4,
    question: 'ما أنماط التصميم المتاحة؟',
    answer: 'تتوفر الأنماط التالية: مودرن، كلاسيك، نيوكلاسيك، بوهو، مينيمال، سكاندينافي. كل نمط له خصائصه المميزة ويمكن للمصورين تطبيق مزيج من الأنماط حسب الرغبة.',
  },
  {
    id: 5,
    question: 'كيف يمكنني إلغاء حجز من حجوزاتي؟',
    answer: 'يمكنك إلغاء أي حجز من قسم "حجوزاتي" في حسابك. انتقل إلى الحجز المطلوب واختر خيار الإلغاء. سيُعاد المبلغ وفقًا للسياسة المتبقية، وقد يتم احتساب رسوم بناءً على موعد الإلغاء.',
  },
  {
    id: 6,
    question: 'هل الأسعار النهائية؟',
    answer: 'لا، الأسعار هي تقديرية وقد تتغير بناءً على متطلبات المشروع الخاصة، نوع المواد، مساحة التشطيب، والعوامل الأخرى. يتم تقديم تقدير أولي بناءً على المساحة وسعر المتر للمصمم المختار.',
  },
];

export const FAQ: React.FC = () => {
  const { t, faq } = useI18n();
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  return (
    <section
      style={{
        padding: '56px 0',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          marginInline: 'auto',
          maxWidth: 1180,
          width: '100%',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: 800,
            lineHeight: 1.2,
            color: '#201520',
            marginBottom: '10px'
          }}>
            {t('الأسئلة الشائعة', 'Frequently Asked Questions')}
          </h2>
        </div>
        <div style={{ display: 'grid', gap: '24px' }}>
          {faqItems.map((item) => {
            const localized = faq(item);
            return (
            <div
              key={item.id}
              style={{
                background: 'rgba(255, 255, 255, 0.72)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.85)',
                borderRadius: '24px',
                padding: '24px',
                boxShadow:
                  '0 2px 8px rgba(70,20,55,0.04), 0 16px 32px -16px rgba(70,20,55,0.18)',
                transition: 'transform .25s ease, box-shadow .25s ease',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  gap: '12px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid rgba(74,32,58,0.08)',
                  marginBottom: '12px',
                }}
                onClick={() => setExpandedIds((prev) => toggleExpand(prev, item.id))}
                role="button"
                tabIndex={0}
                aria-expanded={expandedIds.includes(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setExpandedIds((prev) => toggleExpand(prev, item.id));
                  }
                }}
              >
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#201520',
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  {localized.question}
                </h3>
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden={true}
                  style={{
                    width: 20,
                    height: 20,
                    flexShrink: 0,
                    transition: 'transform .25s ease',
                  }}
                >
                  <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
                </svg>
              </div>
              {expandedIds.includes(item.id) && (
                <div style={{ marginTop: '12px' }}>
                  <p
                    style={{
                      fontSize: '14px',
                      lineHeight: 1.7,
                      color: '#66586a',
                      margin: 0,
                    }}
                  >
                    {localized.answer}
                  </p>
                </div>
              )}
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
