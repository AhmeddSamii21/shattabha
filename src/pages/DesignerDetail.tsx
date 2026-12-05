import { useRef, useState } from 'react';
import { DESIGNERS } from '../data/designers';
import BookingForm from '../components/BookingForm';
import AdvancedCostCalculator from '../components/AdvancedCostCalculator';
import { RoomIllustration } from '../components/RoomIllustration';
import { SvgIcon } from '../components/SvgIcon';
import { WorksGallery } from '../components/WorksGallery';
import type { MaterialTier } from '../data/materials';
import { designerTranslitOf, useI18n } from '../i18n';

interface DesignerDetailProps {
  designerId?: string;
  onNavigate?: (route: string) => void;
  materialTier?: MaterialTier;
  onMaterialTierChange?: (tier: MaterialTier) => void;
}

const matchIdFromHash = (): string => {
  const match = window.location.hash.match(/#\/designers\/([^/?]+)/);
  return match ? decodeURIComponent(match[1]) : '';
};

export const DesignerDetail = ({ designerId, onNavigate, materialTier, onMaterialTierChange }: DesignerDetailProps) => {
  const { isEn, t, num, city, style, designer: designerLabel, designerBio, designerServices, area, roomType } = useI18n();
  const bookingRef = useRef<HTMLDivElement | null>(null);
  const id = designerId || matchIdFromHash();
  const designer = DESIGNERS.find((d) => d.id === id);

  // Calculator state
  const [finishLevel, setFinishLevel] = useState<'اقتصادي' | 'متوسط' | 'فاخر'>('متوسط');
  const [rooms, setRooms] = useState<number>(3);

  const goBack = () => {
    if (onNavigate) {
      onNavigate('/designers');
    } else {
      window.location.hash = '/designers';
    }
  };

  if (!designer) {
    return (
      <div className="designer-detail-page">
        <div className="container">
          <div className="detail-empty">
            <h1>{t('المصمم غير موجود', 'Designer not found')}</h1>
            <p>{t('قد يكون الرابط غير صحيح أو تم حذف هذا المصمم.', 'The link may be incorrect, or this designer has been removed.')}</p>
            <button type="button" className="btn btn-primary" onClick={goBack}>
              {t('العودة إلى المصممين', 'Back to Designers')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const labeledName = designerLabel(designer.name);

  return (
    <div className="designer-detail-page">
      <div className="container">
        <div className="detail-topbar">
          <button type="button" className="detail-back-btn" onClick={goBack}>
            <span aria-hidden="true">{isEn ? '←' : '→'}</span>
            <span>{t('العودة إلى المصممين', 'Back to Designers')}</span>
          </button>
        </div>

        <section className="detail-hero">
          <div className="detail-hero-media">
            <RoomIllustration style={designer.styles[0]} className="detail-room-svg" />
            <span className="detail-city-badge">
              <SvgIcon name="map-pin" className="sm-icon" />
              {city(designer.city)}
            </span>
          </div>

          <div className="detail-hero-info">
            <div className="detail-rating-row">
              <span className="rating-badge">
                <SvgIcon name="star" className="star-icon" />
                {designer.rating}
                <span className="reviews-count">({t(`${designer.reviewsCount} تقييم`, `${num(designer.reviewsCount)} reviews`)})</span>
              </span>
              <span className="exp-tag">{t(`خبرة ${designer.yearsExperience} سنوات`, `${num(designer.yearsExperience)} years experience`)}</span>
            </div>

            <h1>{labeledName}</h1>
            <p className="detail-bio">{designerBio(designer)}</p>

            <div className="detail-styles">
              {designer.styles.map((designerStyle) => (
                <span key={designerStyle} className="tag">{style(designerStyle)}</span>
              ))}
            </div>

            <div className="detail-hero-actions">
              <button type="button" className="btn btn-primary" onClick={scrollToBooking}>
                {t('احجز استشارة', 'Book a Consultation')}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => onNavigate?.(`/designers`)}>
                {t('قارن مع مصممين آخرين', 'Compare with Other Designers')}
              </button>
            </div>

            <div className="detail-summary-row">
              <div>
                <span className="detail-summary-label">{t('سعر المتر', 'Price per m²')}</span>
                <span className="detail-summary-value">{t(`${num(designer.pricePerSqm)} جنيه / م²`, `${num(designer.pricePerSqm)} EGP / m²`)}</span>
              </div>
              <div>
                <span className="detail-summary-label">{t('المناطق', 'Areas')}</span>
                <span className="detail-summary-value">{t(`${designer.areas.length} مناطق خدمة`, `${num(designer.areas.length)} service areas`)}</span>
              </div>
            </div>
          </div>
        </section>

        <div className="detail-grid">
          <div className="detail-main">
            <section className="detail-panel">
              <h2>{t('الخدمات المقدمة', 'Services Offered')}</h2>
              <ul className="modal-services-list detail-services-list">
                {designerServices(designer).map((service) => (
                  <li key={service}>
                    <SvgIcon name="check" className="check-icon" />
                    {service}
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-panel">
              <h2>{t('نطاق العمل والمناطق', 'Work Scope & Areas')}</h2>
              <p className="detail-panel-text">
                {t('يغطي هذا المصمم المشروعات في المناطق التالية، مع إمكانية التنسيق لزيارات المعاينة حسب موعد المشروع.', 'This designer covers projects in the following areas, with site visits arranged according to the project schedule.')}
              </p>
              <div className="designer-styles-tags">
                {designer.areas.map((designerArea) => (
                  <span key={designerArea} className="area-tag">{area(designerArea)}</span>
                ))}
              </div>
            </section>

            <section className="detail-panel" ref={bookingRef} id="booking">
              <h2>{t('احجز استشارة', 'Book a Consultation')}</h2>
              <p className="detail-panel-text">
                {t(`املأ بياناتك وسيتواصل معك فريق شطّبها لتأكيد الاستشارة مع ${designer.name}.`, `Fill in your details and the Shattabha team will contact you to confirm the consultation with ${designerTranslitOf(designer.name) ?? designer.name}.`)}
              </p>
              <BookingForm
                designerName={designer.name}
                designerPricePerSqm={designer.pricePerSqm}
                finishLevel={finishLevel}
                rooms={rooms}
                materialTier={materialTier as 'عاني' | 'ممتاز' | undefined}
              />
            </section>

            <section className="detail-panel">
              <h2>{t('خدمة غرفة واحدة', 'Single-Room Service')}</h2>
              <p className="detail-panel-text">
                {t('تصميم وتشطيب غرفة واحدة بخدمة سريعة واحترافية', 'Design and finishing for a single room with a fast, professional service.')}
              </p>
              <div className="single-room-options">
                {[
                  { type: 'غرفة نوم', price: 15000, icon: 'bed' },
                  { type: 'غرفة معيشة', price: 25000, icon: 'sofa' },
                  { type: 'مطبخ', price: 30000, icon: 'kitchen' },
                  { type: 'حمام', price: 20000, icon: 'bath' }
                ].map((room) => (
                  <button
                    key={room.type}
                    type="button"
                    className="single-room-option"
                    onClick={() => {
                      alert(t(
                        `تم اختيار خدمة ${room.type}\nالسعر: ${room.price.toLocaleString('ar-EG')} ج.م\nسيتم التواصل معك لتأكيد الطلب`,
                        `You selected the ${roomType(room.type)} service.\nPrice: ${num(room.price)} EGP\nWe will contact you to confirm the request.`
                      ));
                    }}
                  >
                    <div className="room-type">{roomType(room.type)}</div>
                    <div className="room-price">{t(`${num(room.price)} ج.م`, `${num(room.price)} EGP`)}</div>
                    <div className="room-badge">{t('خدمة سريعة', 'Fast Service')}</div>
                  </button>
                ))}
              </div>
            </section>

            <section className="detail-panel">
              <h2>{t('حاسبة التكلفة التفصيلية', 'Detailed Cost Calculator')}</h2>
              <p className="detail-panel-text">
                {t('احسب تكلفة مشروعك بدقة مع تفاصيل كل عنصر من عناصر التكلفة', 'Calculate your project cost accurately with a breakdown of every cost element.')}
              </p>
              <AdvancedCostCalculator
                pricePerSqm={designer.pricePerSqm}
                designerName={labeledName}
                materialTier={materialTier}
                onMaterialTierChange={onMaterialTierChange}
                onFinishLevelChange={setFinishLevel}
                onRoomsChange={setRooms}
              />
            </section>

            <section className="detail-panel works-panel" aria-labelledby="works-heading">
              <h2 id="works-heading">{t('أعمال سابقة', 'Previous Work')}</h2>
              <p className="detail-panel-text">
                {t(`مشروعات حقيقية نفذها ${designer.name} بمساحات وأنماط مختلفة، اضغط على أي صورة لمشاهدة تفاصيل المشروع.`, `Real projects delivered by ${designerTranslitOf(designer.name) ?? designer.name} across different areas and styles. Click any photo to view the project details.`)}
              </p>
              <WorksGallery works={designer.works} designerName={labeledName} />
            </section>
          </div>

          <aside className="detail-side">
            <div className="detail-note-card">
              <h3>{t('قبل ما تحجز', 'Before You Book')}</h3>
              <ul>
                <li>{t('السعر التقديري يعتمد على مساحة المكان وسعر المتر.', 'The estimated price depends on the space area and the price per m².')}</li>
                <li>{t('الاستشارة الأولى بدون التزام بتنفيذ.', 'The first consultation involves no obligation to proceed.')}</li>
                <li>{t('سيتم تأكيد الموعد والتفاصيل عبر الهاتف.', 'The appointment and details will be confirmed by phone.')}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DesignerDetail;
