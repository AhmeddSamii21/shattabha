import { useState, useEffect } from 'react';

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

  const formatPrice = (price: number): string => {
    return price.toLocaleString('ar-EG', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  };

  return (
    <div className="price-estimator">
      <div className="estimator-header">
        <h3>مُقدر التكلفة</h3>
        {designerName && (
          <p className="designer-name">لـ: {designerName}</p>
        )}
      </div>
      
      <div className="estimator-input-group">
        <label htmlFor="area-input">المساحة بالمتر المربع</label>
        <div className="input-with-icon">
          <input
            id="area-input"
            type="text"
            value={area}
            onChange={(e) => handleAreaChange(e.target.value)}
            placeholder="أدخل المساحة"
            className="field-control"
          />
          <span className="unit">م²</span>
        </div>
      </div>

      <div className="estimator-result">
        <div className="result-label">
          {area && parseFloat(area) > 0 ? 'التكلفة التقديرية' : 'أدخل المساحة'}
        </div>
        <div className="result-value">
          {area && parseFloat(area) > 0 ? (
            <>
              <span className="currency">جنيه</span>
              <span className="amount">{formatPrice(estimatedPrice)}</span>
            </>
          ) : (
            <span className="placeholder">-</span>
          )}
        </div>
        
        {pricePerSqm > 0 && area && parseFloat(area) > 0 && (
          <div className="calculation-note">
            {formatPrice(parseFloat(area))} م² × {formatPrice(pricePerSqm)} جنيه/م²
          </div>
        )}
        
        <div className="disclaimer">
          ملاحظة: هذه التكلفة تقديرية وقد تتغير بناءً على متطلبات المشروع الخاصة
        </div>
      </div>
    </div>
  );
};

export default PriceEstimator;