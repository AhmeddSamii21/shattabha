import React from 'react';
import type { MaterialGroup, MaterialTier } from '../data/materials';
import { MATERIALS_GROUPS, getMaterialsByGroup } from '../data/materials';
import { useI18n } from '../i18n';

interface MaterialsProps {
  onAddToCalculator?: (tier: MaterialTier) => void;
  materialTier?: MaterialTier;
}

export const Materials: React.FC<MaterialsProps> = ({ onAddToCalculator, materialTier }) => {
  const { t, num, materialGroup, materialName, materialUnit, tier } = useI18n();
  const [addedId, setAddedId] = React.useState<string | null>(null);

  const handleAdd = (id: string, tierValue: MaterialTier) => {
    onAddToCalculator?.(tierValue);
    setAddedId(id);
  };

  return (
    <div className="materials-page">
      <div className="container">
        <div className="page-header reveal">
          <h2>{t('كتالوج الخامات', 'Materials Catalog')}</h2>
          <p>{t('مجموعة مواد التشطيب والدهانات وبورسلين والإضاءة التي يستخدمها فنّيو شطّبها، اختر المادة لضبط مستوى الخامات في الحاسبة', 'The finishing, paint, porcelain, and lighting materials used by Shattabha experts. Choose a material to set the material level in the calculator.')}</p>
        </div>

        <div className="materials-current-tier reveal">
          <span className="materials-current-label">{t('المستوى الحالي في الحاسبة:', 'Current level in the calculator:')}</span>
          <span className="materials-current-value">{tier(materialTier === 'ممتاز' ? 'ممتاز' : 'عادي')}</span>
        </div>

        {MATERIALS_GROUPS.map((group: MaterialGroup) => (
          <section key={group} className="materials-group">
            <h3 className="materials-group-title">{materialGroup(group)}</h3>
            <div className="materials-grid">
              {getMaterialsByGroup(group).map((material) => (
                <article key={material.id} className="material-card">
                  <h4>{materialName(material.id, material.name)}</h4>
                  <div className="material-price">
                    <span className="amount">{num(material.price)}</span>
                    <span className="currency">{t('ج.م', 'EGP')}</span>
                  </div>
                  <div className="material-unit">{materialUnit(material.unit)}</div>
                  <div className="material-card-footer">
                    <span className="tag">{tier(material.tier)}</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleAdd(material.id, material.tier)}
                    >
                      {addedId === material.id ? t('تمت الإضافة', 'Added') : t('أضف للحاسبة', 'Add to Calculator')}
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
