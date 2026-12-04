import { useState } from 'react';
import { DESIGNERS } from '../data/designers';

const DesignerDetail = () => {
  const id = '1';
  const [showBookingForm, setShowBookingForm] = useState(false);
  const designer = DESIGNERS.find((d) => d.id === id);

  if (!designer) {
    return (
      <div className="page-content">
        <div className="container">
          <h1>المصمم غير موجود</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="container">
        <div className="section">
          <div className="designer-card-content">
            <h1>{designer.name}</h1>
            <p className="designer-bio-snippet">{designer.bio}</p>
            <div className="designer-styles-tags">
              {designer.styles.map((style) => (
                <span key={style} className="tag">{style}</span>
              ))}
            </div>
            <button className="btn btn-primary btn-block" onClick={() => setShowBookingForm(true)}>
              احجز استشارة
            </button>
            {showBookingForm && <p>نموذج الحجز قريباً.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignerDetail;
