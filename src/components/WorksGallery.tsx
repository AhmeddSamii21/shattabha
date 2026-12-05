import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Work } from '../data/designers';
import { RoomIllustration } from './RoomIllustration';
import { SvgIcon } from './SvgIcon';
import { useI18n } from '../i18n';

interface WorksGalleryProps {
  works: Work[];
  designerName: string;
}

interface WorkPhotoProps {
  work: Work;
  className?: string;
  eager?: boolean;
}

const WorkPhoto = ({ work, className = '', eager = false }: WorkPhotoProps) => {
  const { t, style, area, workTitle } = useI18n();
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`work-photo-fallback ${className}`.trim()}>
        <RoomIllustration style={work.style} className="work-fallback-svg" />
      </div>
    );
  }

  return (
    <img
      src={work.image}
      alt={t(
        `${work.title} — تصميم ${work.style} في ${work.city}`,
        `${workTitle(work.title)} — ${style(work.style)} design in ${area(work.city)}`
      )}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
    />
  );
};

export const WorksGallery = ({ works, designerName }: WorksGalleryProps) => {
  const { t, num, style, area, designer, workTitle, workDescription } = useI18n();
  const [activeWork, setActiveWork] = useState<Work | null>(null);

  useEffect(() => {
    if (!activeWork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveWork(null);
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeWork]);

  if (!works.length) return null;

  return (
    <div className="works-gallery">
      <div className="works-grid">
        {works.map((work) => (
          <article key={work.title} className="work-card">
            <button
              type="button"
              className="work-photo-btn"
              onClick={() => setActiveWork(work)}
              aria-label={t(`عرض تفاصيل ${work.title}`, `View details of ${workTitle(work.title)}`)}
            >
              <WorkPhoto work={work} className="work-photo" />
              <span className="work-photo-hint" aria-hidden="true">
                <SvgIcon name="search" className="sm-icon" />
                {t('عرض المشروع', 'View Project')}
              </span>
            </button>

            <div className="work-card-body">
              <h3>{workTitle(work.title)}</h3>
              <div className="work-card-tags">
                <span className="tag">{style(work.style)}</span>
                <span className="work-meta">{t(`${work.area} م²`, `${num(work.area)} m²`)}</span>
                <span className="work-meta">{num(work.year)}</span>
              </div>
              <p className="work-city">
                <SvgIcon name="map-pin" className="sm-icon" />
                {area(work.city)}
              </p>
            </div>
          </article>
        ))}
      </div>

      {activeWork && createPortal(
        <div
          className="work-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={workTitle(activeWork.title)}
          onClick={() => setActiveWork(null)}
          style={{ marginTop: 'calc(var(--header-h) + 24px)' }}
        >
          <div className="work-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="work-lightbox-close"
              onClick={() => setActiveWork(null)}
              aria-label={t('إغلاق معرض الصور', 'Close image gallery')}
            >
              <SvgIcon name="x" className="icon" />
              <span>{t('إغلاق', 'Close')}</span>
            </button>

            <div className="work-lightbox-media">
              <WorkPhoto work={activeWork} className="work-lightbox-photo" eager />
            </div>

            <div className="work-lightbox-body">
              <h3>{workTitle(activeWork.title)}</h3>
              <div className="work-card-tags">
                <span className="tag">{style(activeWork.style)}</span>
                <span className="work-meta">{t(`${activeWork.area} م²`, `${num(activeWork.area)} m²`)}</span>
                <span className="work-meta">{num(activeWork.year)}</span>
                <span className="work-meta">
                  <SvgIcon name="map-pin" className="sm-icon" />
                  {area(activeWork.city)}
                </span>
              </div>
              <p>{workDescription(activeWork.title, activeWork.description)}</p>
              <p className="work-lightbox-byline">{t(`تنفيذ ${designer(designerName)}`, `Delivered by ${designer(designerName)}`)}</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default WorksGallery;
