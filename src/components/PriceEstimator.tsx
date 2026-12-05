import { useState, useEffect } from 'react';
import { useI18n } from '../i18n';

interface PriceEstimatorProps {
  pricePerSqm?: number;
  designerName?: string;
  area?: number;
  onPriceChange?: (price: number) => void;
}

const PriceEstimator = ({
  pricePerSqm = 0,
  designerName,
  area: initialArea,
  onPriceChange
}: PriceEstimatorProps) => {
  const { t, num, money } = useI18n();
  const [area, setArea] = useState<string>(initialArea?.toString() || '');
  const [estimatedPrice, setEstimatedPrice] = useState<number>(0);

  useEffect(() => {
    if (pricePerSqm > 0 && area) {
      const areaNum = parseFloat(area);
      if (!isNaN(areaNum) && areaNum > 0) {
        const price = areaNum * pricePerSqm;
        setEstimatedPrice(price);
        if (onPriceChange) {
          onPriceChange(price);
        }
      } else {
        setEstimatedPrice(0);
        if (onPriceChange) {
          onPriceChange(0);
        }
      }
    } else {
      setEstimatedPrice(0);
      if (onPriceChange) {
        onPriceChange(0);
      }
    }
  }, [area, pricePerSqm, onPriceChange]);

  const handleAreaChange = (value: string) => {
    // Only allow numbers and one decimal point
    if (value === '' || /^(\d+)?(\.\d{0,2})?$/.test(value)) {
      setArea(value);
    }
  };

  return (
    <div className="price-estimator">
      <div className="estimator-header">
        <h3>{t('مُقدر التكلفة', 'Cost Estimator')}</h3>
        {designerName && (
          <p className="designer-name">{t('لـ:', 'For:')} {designerName}</p>
        )}
      </div>

      <div className="estimator-input-group">
        <label htmlFor="area-input">{t('المساحة بالمتر المربع', 'Area (m²)')}</label>
        <div className="input-with-icon">
          <input
            id="area-input"
            type="text"
            value={area}
            onChange={(e) => handleAreaChange(e.target.value)}
            placeholder={t('أدخل المساحة', 'Enter the area')}
            className="field-control"
          />
          <span className="unit">{t('م²', 'm²')}</span>
        </div>
      </div>

      <div className="estimator-result">
        <div className="result-label">
          {area && parseFloat(area) > 0 ? t('التكلفة التقديرية', 'Estimated Cost') : t('أدخل المساحة', 'Enter the area')}
        </div>
        <div className="result-value">
          {area && parseFloat(area) > 0 ? (
            <span className="amount">{money(estimatedPrice)}</span>
          ) : (
            <span className="placeholder">-</span>
          )}
        </div>

        {pricePerSqm > 0 && area && parseFloat(area) > 0 && (
          <div className="calculation-note">
            {t(
              `${num(parseFloat(area))} م² × ${num(pricePerSqm)} جنيه/م²`,
              `${num(parseFloat(area))} m² × ${num(pricePerSqm)} EGP/m²`
            )}
          </div>
        )}

        <div className="disclaimer">
          {t(
            'ملاحظة: هذه التكلفة تقديرية وقد تتغير بناءً على متطلبات المشروع الخاصة',
            'Note: this cost is an estimate and may change based on the project’s specific requirements.'
          )}
        </div>
      </div>
    </div>
  );
};

export default PriceEstimator;
