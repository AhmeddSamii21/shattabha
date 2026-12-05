import { useState } from 'react';
import type { MaterialTier } from '../data/materials';
import { useI18n } from '../i18n';

interface AdvancedCostCalculatorProps {
  pricePerSqm: number;
  designerName?: string;
  materialTier?: MaterialTier;
  onMaterialTierChange?: (tier: MaterialTier) => void;
  onFinishLevelChange?: (level: 'اقتصادي' | 'متوسط' | 'فاخر') => void;
  onRoomsChange?: (rooms: number) => void;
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

export const AdvancedCostCalculator = ({
  pricePerSqm,
  designerName,
  materialTier,
  onMaterialTierChange,
  onFinishLevelChange,
  onRoomsChange
}: AdvancedCostCalculatorProps) => {
  const { t, num, money } = useI18n();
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

  const handleFinishLevelChange = (level: 'اقتصادي' | 'متوسط' | 'فاخر') => {
    setFinishLevel(level);
    if (onFinishLevelChange) {
      onFinishLevelChange(level);
    }
  };

  const handleRoomsChange = (newRooms: number) => {
    setRooms(newRooms);
    if (onRoomsChange) {
      onRoomsChange(newRooms);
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
        <h3>{t('حاسبة التكلفة التفصيلية', 'Detailed Cost Calculator')}</h3>
        {designerName && (
          <p className="designer-name">{t('لـ:', 'For:')} {designerName}</p>
        )}
      </div>

      <div className="calc-inputs">
        <div className="calc-field">
          <label htmlFor="area">{t('المساحة بالمتر المربع', 'Area (m²)')}</label>
          <div className="input-with-icon">
            <input
              id="area"
              type="text"
              value={area}
              onChange={(e) => handleAreaChange(e.target.value)}
              placeholder={t('أدخل المساحة', 'Enter the area')}
              className="field-control"
            />
            <span className="unit">{t('م²', 'm²')}</span>
          </div>
        </div>

        <div className="calc-field">
          <label htmlFor="finish-level">{t('مستوى التشطيب', 'Finishing Level')}</label>
          <select
            id="finish-level"
            value={finishLevel}
            onChange={(e) => handleFinishLevelChange(e.target.value as 'اقتصادي' | 'متوسط' | 'فاخر')}
            className="field-control"
          >
            <option value="اقتصادي">{t('اقتصادي', 'Economy')}</option>
            <option value="متوسط">{t('متوسط', 'Standard')}</option>
            <option value="فاخر">{t('فاخر', 'Luxury')}</option>
          </select>
        </div>

        <div className="calc-field">
          <label htmlFor="rooms">{t('عدد الغرف', 'Number of Rooms')}</label>
          <select
            id="rooms"
            value={rooms}
            onChange={(e) => handleRoomsChange(Number(e.target.value))}
            className="field-control"
          >
            {[1, 2, 3, 4, 5, 6].map((roomCount) => (
              <option key={roomCount} value={roomCount}>{t(`${roomCount} غرف`, `${num(roomCount)} rooms`)}</option>
            ))}
          </select>
        </div>

        <div className="calc-field">
          <label htmlFor="material-tier">{t('مستوى الخامات', 'Material Level')}</label>
          <select
            id="material-tier"
            value={activeMaterialTier}
            onChange={(e) => handleMaterialTierChange(e.target.value as MaterialTier)}
            className="field-control"
          >
            <option value="عادي">{t('عادي', 'Standard')}</option>
            <option value="ممتاز">{t('ممتاز', 'Premium')}</option>
          </select>
        </div>
      </div>

      <div className="calc-breakdown">
        <h4>{t('تفاصيل التكلفة', 'Cost Breakdown')}</h4>
        <div className="breakdown-row">
          <span>{t('تشطيب (المساحة × سعر المتر × مستوى التشطيب)', 'Finishing (area × price per m² × finishing level)')}</span>
          <span>{money(breakdown.breakdown.تشطيب)}</span>
        </div>
        <div className="breakdown-row">
          <span>{t(`أثاث (${rooms} غرف × ${num(FURNITURE_PER_ROOM)} لكل غرفة)`, `Furniture (${num(rooms)} rooms × ${num(FURNITURE_PER_ROOM)} per room)`)}</span>
          <span>{money(breakdown.breakdown.أثاث)}</span>
        </div>
        <div className="breakdown-row">
          <span>{t('إشراف (10% من تشطيب + أثاث)', 'Supervision (10% of finishing + furniture)')}</span>
          <span>{money(breakdown.breakdown.إشراف)}</span>
        </div>
        <div className="breakdown-row">
          <span>{t('خامات (المساحة × سعر المتر × مستوى الخامات)', 'Materials (area × price per m² × material level)')}</span>
          <span>{money(breakdown.breakdown.خامات)}</span>
        </div>
        <div className="breakdown-row total-row">
          <span>{t('الإجمالي', 'Total')}</span>
          <span className="total-value">{money(breakdown.breakdown.total)}</span>
        </div>
      </div>

      <div className="calc-installments">
        <h4>{t('الأقساط الشهرية', 'Monthly Installments')}</h4>
        <div className="installments-plans">
          {INSTALLMENT_OPTIONS.map((option) => (
            <button
              key={option.months}
              type="button"
              className={`installment-plan-btn ${installmentsMonths === option.months ? 'active' : ''}`}
              onClick={() => setInstallmentsMonths(option.months)}
            >
              {t(`${option.months} شهراً`, `${num(option.months)} months`)}
            </button>
          ))}
        </div>
        <div className="installments-result">
          <div className="installments-row">
            <span>{t('القسط الشهري', 'Monthly Installment')}</span>
            <span className="installments-amount">{money(installmentAmount)}</span>
          </div>
          {selectedInstallment.interestRate > 0 ? (
            <>
              <div className="installments-row">
                <span>{t('رسوم التسوية (5% من التكلفة)', 'Settlement fee (5% of cost)')}</span>
                <span>{money(markupAmount)}</span>
              </div>
              <div className="installments-row installments-final">
                <span>{t('الإجمالي بعد التسوية', 'Total after settlement')}</span>
                <span>{money(Math.round(baseTotal + markupAmount))}</span>
              </div>
            </>
          ) : (
            <div className="installments-note">{t('بدون فائدة — أقساط شهرية بدون فائدة على التكلفة الكاملة', 'No interest — interest-free monthly installments on the full cost')}</div>
          )}
        </div>
      </div>

      <div className="calc-disclaimer">
        {t('ملاحظة: هذه التكلفة تقديرية وقد تتغير بناءً على متطلبات المشروع الخاصة', 'Note: this cost is an estimate and may change based on the project’s specific requirements.')}
      </div>
    </div>
  );
};

export default AdvancedCostCalculator;
