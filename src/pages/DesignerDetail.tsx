import { useRef } from 'react';
import { DESIGNERS } from '../data/designers';
import BookingForm from '../components/BookingForm';
import AdvancedCostCalculator from '../components/AdvancedCostCalculator';
import { RoomIllustration } from '../components/RoomIllustration';
import { SvgIcon } from '../components/SvgIcon';
import { WorksGallery } from '../components/WorksGallery';
import type { MaterialTier } from '../data/materials';

interface DesignerDetailProps {
  designerId?: string;
  onNavigate?: (route: string) => void;
  materialTier?: MaterialTier;
  onMaterialTierChange?: (tier: MaterialTier) => void;
}

const normalizeService = (service: string) => service.replace(/الإسكندنافي/g, 'سكاندينافي');

const matchIdFromHash = (): string => {
  const match = window.location.hash.match(/#\/designers\/([^/?]+)/);
  return match ? decodeURIComponent(match[1]) : '';
};

export const DesignerDetail = ({ designerId, onNavigate, materialTier, onMaterialTierChange }: DesignerDetailProps) => {
  const bookingRef = useRef<HTMLDivElement | null>(null);
  const id = designerId || matchIdFromHash();
  const designer = DESIGNERS.find((d) => d.id === id);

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
            <h1>المصمم غير موجود</h1>
            <p>قد يكون الرابط غير صحيح أو تم حذف هذا المصمم.</p>
            <button type="button" className="btn btn-primary" onClick={goBack}>
              العودة إلى المصممين
            </button>
          </div>
        </div>
      </div>
    );
  }

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="designer-detail-page">
      <div className="container">
        <div className="detail-topbar">
          <button type="button" className="detail-back-btn" onClick={goBack}>
            <span aria-hidden="true">→</span>
            <span>العودة إلى المصممين</span>
          </button>
        </div>

        <section className="detail-hero">
          <div className="detail-hero-media">
            <RoomIllustration style={designer.styles[0]} className="detail-room-svg" />
            <span className="detail-city-badge">
              <SvgIcon name="map-pin" className="sm-icon" />
              {designer.city}
            </span>
          </div>

          <div className="detail-hero-info">
            <div className="detail-rating-row">
              <span className="rating-badge">
                <SvgIcon name="star" className="star-icon" />
                {designer.rating}
                <span className="reviews-count">({designer.reviewsCount} تقييم)</span>
              </span>
              <span className="exp-tag">خبرة {designer.yearsExperience} سنوات</span>
            </div>

            <h1>{designer.name}</h1>
            <p className="detail-bio">{designer.bio}</p>

            <div className="detail-styles">
              {designer.styles.map((style) => (
                <span key={style} className="tag">{style}</span>
              ))}
            </div>

            <div className="detail-hero-actions">
              <button type="button" className="btn btn-primary" onClick={scrollToBooking}>
                احجز استشارة
              </button>
              <button type="button" className="btn btn-outline" onClick={() => onNavigate?.(`/designers`)}>
                قارن مع مصممين آخرين
              </button>
            </div>

            <div className="detail-summary-row">
              <div>
                <span className="detail-summary-label">سعر المتر</span>
                <span className="detail-summary-value">{designer.pricePerSqm.toLocaleString('ar-EG')} جنيه / م²</span>
              </div>
              <div>
                <span className="detail-summary-label">المناطق</span>
                <span className="detail-summary-value">{designer.areas.length} مناطق خدمة</span>
              </div>
            </div>
          </div>
        </section>

        <div className="detail-grid">
          <div className="detail-main">
            <section className="detail-panel">
              <h2>الخدمات المقدمة</h2>
              <ul className="modal-services-list detail-services-list">
                {designer.services.map((service) => (
                  <li key={service}>
                    <SvgIcon name="check" className="check-icon" />
                    {normalizeService(service)}
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-panel">
              <h2>نطاق العمل والمناطق</h2>
              <p className="detail-panel-text">
                يغطي هذا المصمم المشروعات في المناطق التالية، مع إمكانية التنسيق لزيارات المعاينة حسب موعد المشروع.
              </p>
              <div className="designer-styles-tags">
                {designer.areas.map((area) => (
                  <span key={area} className="area-tag">{area}</span>
                ))}
              </div>
            </section>

            <section className="detail-panel" ref={bookingRef} id="booking">
              <h2>احجز استشارة</h2>
              <p className="detail-panel-text">
                املأ بياناتك وسيتواصل معك فريق شطّبها لتأكيد الاستشارة مع {designer.name}.
              </p>
              <BookingForm designerName={designer.name} designerPricePerSqm={designer.pricePerSqm} />
            </section>

            <section className="detail-panel">
              <h2>خدمة غرفة واحدة</h2>
              <p className="detail-panel-text">
                تصميم وتشطيب غرفة واحدة بخدمة سريعة واحترافية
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
                      alert(`تم اختيار خدمة ${room.type}\nالسعر: ${room.price.toLocaleString('ar-EG')} ج.م\nسيتم التواصل معك لتأكيد الطلب`);
                    }}
                  >
                    <div className="room-type">{room.type}</div>
                    <div className="room-price">{room.price.toLocaleString('ar-EG')} ج.م</div>
                    <div className="room-badge">خدمة سريعة</div>
                  </button>
                ))}
              </div>
            </section>

            <section className="detail-panel">
              <h2>حاسبة التكلفة التفصيلية</h2>
              <p className="detail-panel-text">
                احسب تكلفة مشروعك بدقة مع تفاصيل كل عنصر من عناصر التكلفة
              </p>
              <AdvancedCostCalculator pricePerSqm={designer.pricePerSqm} designerName={designer.name} materialTier={materialTier} onMaterialTierChange={onMaterialTierChange} />
            </section>

            <section className="detail-panel works-panel" aria-labelledby="works-heading">
              <h2 id="works-heading">أعمال سابقة</h2>
              <p className="detail-panel-text">
                مشروعات حقيقية نفذها {designer.name} بمساحات وأنماط مختلفة، اضغط على أي صورة لمشاهدة تفاصيل المشروع.
              </p>
              <WorksGallery works={designer.works} designerName={designer.name} />
            </section>
          </div>

          <aside className="detail-side">
            <div className="detail-note-card">
              <h3>قبل ما تحجز</h3>
              <ul>
                <li>السعر التقديري يعتمد على مساحة المكان وسعر المتر.</li>
                <li>الاستشارة الأولى بدون التزام بتنفيذ.</li>
                <li>سيتم تأكيد الموعد والتفاصيل عبر الهاتف.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DesignerDetail;
