import { useState } from 'react';
import type { MaterialTier } from '../data/materials';

interface AdvancedCostCalculatorProps {
  pricePerSqm: number;
  designerName?: string;
  materialTier?: MaterialTier;
  onMaterialTierChange?: (tier: MaterialTier) => void;
}

interface CostBreakdown {
  finishLevel: 'اقتصادي' | 'متوسط' | 'فاخر';
  materialTier: 'عادي' | 'ممتاز';
  rooms: number;
  finishRate: number;
  materialRate: number;
  furniturePerRoom: number;
  supervisionRate: number;
  breakdown: {
    تشطيب: number;
    أثاث: number;
    إشراف: number;
    خامات: number;
    total: number;
  };
}

const FINISH_RATES: Record<string, number> = {
  'اقتصادي': 0.3,
  'متوسط': 0.5,
  'فاخر': 0.8
};

const MATERIAL_RATES: Record<string, number> = {
  'عادي': 0.2,
  'ممتاز': 0.35
};

const FURNITURE_PER_ROOM = 25000;

const INSTALLMENT_OPTIONS: { months: number; interestRate: number }[] = [
  { months: 3, interestRate: 0 },
  { months: 6, interestRate: 0 },
  { months: 12, interestRate: 0.05 },
  { months: 24, interestRate: 0.05 }
];

const formatPrice = (price: number): string => {
  return price.toLocaleString('ar-EG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
};

const formatInstallment = (value: number): string => {
  return value.toLocaleString('ar-EG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
};

export const AdvancedCostCalculator = ({
  pricePerSqm,
  designerName,
  materialTier,
  onMaterialTierChange
}: AdvancedCostCalculatorProps) => {
  const [area, setArea] = useState<string>('100');
  const [finishLevel, setFinishLevel] = useState<'اقتصادي' | 'متوسط' | 'فاخر'>('متوسط');
  const [rooms, setRooms] = useState<number>(3);
  const [internalMaterialTier, setInternalMaterialTier] = useState<MaterialTier>('عادي');
  const [installmentsMonths, setInstallmentsMonths] = useState<number>(12);

  const activeMaterialTier = materialTier ?? internalMaterialTier;

  const handleMaterialTierChange = (tier: MaterialTier) => {
    if (onMaterialTierChange) {
      onMaterialTierChange(tier);
    } else {
      setInternalMaterialTier(tier);
    }
  };

  const breakdown: CostBreakdown = {
    finishLevel,
    materialTier: activeMaterialTier,
    rooms,
    finishRate: FINISH_RATES[finishLevel],
    materialRate: MATERIAL_RATES[activeMaterialTier],
    furniturePerRoom: FURNITURE_PER_ROOM,
    supervisionRate: 0.1,
    breakdown: {
      تشطيب: area ? parseFloat(area) * pricePerSqm * FINISH_RATES[finishLevel] : 0,
      أثاث: rooms * FURNITURE_PER_ROOM,
      إشراف: 0,
      خامات: area ? parseFloat(area) * pricePerSqm * MATERIAL_RATES[activeMaterialTier] : 0,
      total: 0
    }
  };

  breakdown.breakdown.إشراف = Math.round(
    (breakdown.breakdown.تشطيب + breakdown.breakdown.أثاث) * breakdown.supervisionRate
  );
  breakdown.breakdown.total =
    breakdown.breakdown.تشطيب +
    breakdown.breakdown.أثاث +
    breakdown.breakdown.إشراف +
    breakdown.breakdown.خامات;

  const baseTotal = breakdown.breakdown.total;
  const selectedInstallment =
    INSTALLMENT_OPTIONS.find((option) => option.months === installmentsMonths) ??
    INSTALLMENT_OPTIONS[2];
  const markupAmount = selectedInstallment.interestRate > 0 ? Math.round(baseTotal * selectedInstallment.interestRate) : 0;
  const installmentAmount = (baseTotal + markupAmount) / selectedInstallment.months;

  const handleAreaChange = (value: string) => {
    if (value === '' || /^(\d+)?(\.\d{0,2})?$/.test(value)) {
      setArea(value);
    }
  };

  return (
    <div className="advanced-cost-calculator">
      <div className="calc-header">
        <h3>حاسبة التكلفة التفصيلية</h3>
        {designerName && (
          <p className="designer-name">لـ: {designerName}</p>
        )}
      </div>

      <div className="calc-inputs">
        <div className="calc-field">
          <label htmlFor="area">المساحة بالمتر المربع</label>
          <div className="input-with-icon">
            <input
              id="area"
              type="text"
              value={area}
              onChange={(e) => handleAreaChange(e.target.value)}
              placeholder="أدخل المساحة"
              className="field-control"
            />
            <span className="unit">م²</span>
          </div>
        </div>

        <div className="calc-field">
          <label htmlFor="finish-level">مستوى التشطيب</label>
          <select
            id="finish-level"
            value={finishLevel}
            onChange={(e) => setFinishLevel(e.target.value as any)}
            className="field-control"
          >
            <option value="اقتصادي">اقتصادي</option>
            <option value="متوسط">متوسط</option>
            <option value="فاخر">فاخر</option>
          </select>
        </div>

        <div className="calc-field">
          <label htmlFor="rooms">عدد الغرف</label>
          <select
            id="rooms"
            value={rooms}
            onChange={(e) => setRooms(Number(e.target.value))}
            className="field-control"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>{num} غرف</option>
            ))}
          </select>
        </div>

        <div className="calc-field">
          <label htmlFor="material-tier">مستوى الخامات</label>
          <select
            id="material-tier"
            value={activeMaterialTier}
            onChange={(e) => handleMaterialTierChange(e.target.value as MaterialTier)}
            className="field-control"
          >
            <option value="عادي">عادي</option>
            <option value="ممتاز">ممتاز</option>
          </select>
        </div>
      </div>

      <div className="calc-breakdown">
        <h4>تفاصيل التكلفة</h4>
        <div className="breakdown-row">
          <span>تشطيب (المساحة × سعر المتر × مستوى التشطيب)</span>
          <span>{formatPrice(breakdown.breakdown.تشطيب)} ج.م</span>
        </div>
        <div className="breakdown-row">
          <span>أثاث ({rooms} غرف × {formatPrice(FURNITURE_PER_ROOM)} لكل غرفة)</span>
          <span>{formatPrice(breakdown.breakdown.أثاث)} ج.م</span>
        </div>
        <div className="breakdown-row">
          <span>إشراف (10% من تشطيب + أثاث)</span>
          <span>{formatPrice(breakdown.breakdown.إشراف)} ج.م</span>
        </div>
        <div className="breakdown-row">
          <span>خامات (المساحة × سعر المتر × مستوى الخامات)</span>
          <span>{formatPrice(breakdown.breakdown.خامات)} ج.م</span>
        </div>
        <div className="breakdown-row total-row">
          <span>الإجمالي</span>
          <span className="total-value">{formatPrice(breakdown.breakdown.total)} ج.م</span>
        </div>
      </div>

      <div className="calc-installments">
        <h4>الأقساط الشهرية</h4>
        <div className="installments-plans">
          {INSTALLMENT_OPTIONS.map((option) => (
            <button
              key={option.months}
              type="button"
              className={`installment-plan-btn ${installmentsMonths === option.months ? 'active' : ''}`}
              onClick={() => setInstallmentsMonths(option.months)}
            >
              {option.months} شهراً
            </button>
          ))}
        </div>
        <div className="installments-result">
          <div className="installments-row">
            <span>القسط الشهري</span>
            <span className="installments-amount">{formatInstallment(installmentAmount)} ج.م</span>
          </div>
          {selectedInstallment.interestRate > 0 ? (
            <>
              <div className="installments-row">
                <span>رسوم التسوية (5% من التكلفة)</span>
                <span>{formatPrice(markupAmount)} ج.م</span>
              </div>
              <div className="installments-row installments-final">
                <span>الإجمالي بعد التسوية</span>
                <span>{formatPrice(Math.round(baseTotal + markupAmount))} ج.م</span>
              </div>
            </>
          ) : (
            <div className="installments-note">بدون فائدة — أقساط شهرية بدون فائدة على التكلفة الكاملة</div>
          )}
        </div>
      </div>

      <div className="calc-disclaimer">
        ملاحظة: هذه التكلفة تقديرية وقد تتغير بناءً على متطلبات المشروع الخاصة
      </div>
    </div>
  );
};

export default AdvancedCostCalculator;
