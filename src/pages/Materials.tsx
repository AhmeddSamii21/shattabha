import React from 'react';
import type { MaterialGroup, MaterialTier } from '../data/materials';
import { MATERIALS_GROUPS, getMaterialsByGroup } from '../data/materials';

interface MaterialsProps {
  onAddToCalculator?: (tier: MaterialTier) => void;
  materialTier?: MaterialTier;
}

export const Materials: React.FC<MaterialsProps> = ({ onAddToCalculator, materialTier }) => {
  const [addedId, setAddedId] = React.useState<string | null>(null);

  const handleAdd = (id: string, tier: MaterialTier) => {
    onAddToCalculator?.(tier);
    setAddedId(id);
  };

  return (
    <div className="materials-page">
      <div className="container">
        <div className="page-header reveal">
          <h2>كتالوج الخامات</h2>
          <p>مجموعة مواد التشطيب والدهانات وبورسلين والإضاءة التي يستخدمها فنّيو شطّبها، اختر المادة لضبط مستوى الخامات في الحاسبة</p>
        </div>

        <div className="materials-current-tier reveal">
          <span className="materials-current-label">المستوى الحالي في الحاسبة:</span>
          <span className="materials-current-value">{materialTier === 'ممتاز' ? 'ممتاز' : 'عادي'}</span>
        </div>

        {MATERIALS_GROUPS.map((group: MaterialGroup) => (
          <section key={group} className="materials-group">
            <h3 className="materials-group-title">{group}</h3>
            <div className="materials-grid">
              {getMaterialsByGroup(group).map((material) => (
                <article key={material.id} className="material-card">
                  <h4>{material.name}</h4>
                  <div className="material-price">
                    <span className="amount">{material.price.toLocaleString('ar-EG')}</span>
                    <span className="currency">ج.م</span>
                  </div>
                  <div className="material-unit">{material.unit}</div>
                  <div className="material-card-footer">
                    <span className="tag">{material.tier === 'ممتاز' ? 'ممتاز' : 'عادي'}</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleAdd(material.id, material.tier)}
                    >
                      {addedId === material.id ? 'تمت الإضافة' : 'أضف للحاسبة'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Materials;
