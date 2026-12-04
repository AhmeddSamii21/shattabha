import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Work } from '../data/designers';
import { RoomIllustration } from './RoomIllustration';
import { SvgIcon } from './SvgIcon';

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
      alt={`${work.title} — تصميم ${work.style} في ${work.city}`}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
    />
  );
};

export const WorksGallery = ({ works, designerName }: WorksGalleryProps) => {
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
              aria-label={`عرض تفاصيل ${work.title}`}
            >
              <WorkPhoto work={work} className="work-photo" />
              <span className="work-photo-hint" aria-hidden="true">
                <SvgIcon name="search" className="sm-icon" />
                عرض المشروع
              </span>
            </button>

            <div className="work-card-body">
              <h3>{work.title}</h3>
              <div className="work-card-tags">
                <span className="tag">{work.style}</span>
                <span className="work-meta">{work.area} م²</span>
                <span className="work-meta">{work.year}</span>
              </div>
              <p className="work-city">
                <SvgIcon name="map-pin" className="sm-icon" />
                {work.city}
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
          aria-label={activeWork.title}
          onClick={() => setActiveWork(null)}
          style={{ marginTop: 'calc(var(--header-h) + 24px)' }}
        >
          <div className="work-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="work-lightbox-close"
              onClick={() => setActiveWork(null)}
              aria-label="إغلاق معرض الصور"
            >
              <SvgIcon name="x" className="icon" />
              <span>إغلاق</span>
            </button>

            <div className="work-lightbox-media">
              <WorkPhoto work={activeWork} className="work-lightbox-photo" eager />
            </div>

            <div className="work-lightbox-body">
              <h3>{activeWork.title}</h3>
              <div className="work-card-tags">
                <span className="tag">{activeWork.style}</span>
                <span className="work-meta">{activeWork.area} م²</span>
                <span className="work-meta">{activeWork.year}</span>
                <span className="work-meta">
                  <SvgIcon name="map-pin" className="sm-icon" />
                  {activeWork.city}
                </span>
              </div>
              <p>{activeWork.description}</p>
              <p className="work-lightbox-byline">تنفيذ {designerName}</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default WorksGallery;
