export type FinishLevel = 'اقتصادي' | 'متوسط' | 'فاخر';
export type MaterialTierKey = 'عادي' | 'ممتاز';

export const FINISH_RATES: Record<FinishLevel, number> = {
  'اقتصادي': 0.3,
  'متوسط': 0.5,
  'فاخر': 0.8
};

export const MATERIAL_RATES: Record<MaterialTierKey, number> = {
  'عادي': 0.2,
  'ممتاز': 0.35
};

export const FURNITURE_PER_ROOM = 25000;
export const SUPERVISION_RATE = 0.1;

export const DEFAULT_FINISH_LEVEL: FinishLevel = 'متوسط';
export const DEFAULT_ROOMS = 3;
export const DEFAULT_MATERIAL_TIER: MaterialTierKey = 'عادي';

export interface CostBreakdownInput {
  area: number | string;
  pricePerSqm: number;
  finishLevel?: string;
  rooms?: number | string;
  materialTier?: string;
}

export interface CostBreakdown {
  تشطيب: number;
  أثاث: number;
  إشراف: number;
  خامات: number;
  total: number;
}

const normalizeFinishLevel = (value?: string): FinishLevel =>
  value && value in FINISH_RATES ? (value as FinishLevel) : DEFAULT_FINISH_LEVEL;

// Older builds stored the material tier under a misspelled key; treat it as the standard tier.
const normalizeMaterialTier = (value?: string): MaterialTierKey => {
  if (value === 'ممتاز') return 'ممتاز';
  return DEFAULT_MATERIAL_TIER;
};

/**
 * Exact same computation as the detailed cost calculator on the designer page:
 *   تشطيب  = area × price/m² × finish factor
 *   أثاث   = rooms × 25,000
 *   إشراف  = 10% of (تشطيب + أثاث)
 *   خامات  = area × price/m² × material rate
 */
export const computeCostBreakdown = ({
  area,
  pricePerSqm,
  finishLevel,
  rooms,
  materialTier
}: CostBreakdownInput): CostBreakdown => {
  const areaNumber = Number(area);
  const safeArea = Number.isFinite(areaNumber) && areaNumber > 0 ? areaNumber : 0;
  const safePrice = Number.isFinite(pricePerSqm) && pricePerSqm > 0 ? pricePerSqm : 0;
  const roomsNumber = Number(rooms);
  const safeRooms = Number.isFinite(roomsNumber) && roomsNumber > 0 ? roomsNumber : DEFAULT_ROOMS;

  const finishing = safeArea * safePrice * FINISH_RATES[normalizeFinishLevel(finishLevel)];
  const furniture = safeRooms * FURNITURE_PER_ROOM;
  const supervision = Math.round((finishing + furniture) * SUPERVISION_RATE);
  const materials = safeArea * safePrice * MATERIAL_RATES[normalizeMaterialTier(materialTier)];

  return {
    تشطيب: finishing,
    أثاث: furniture,
    إشراف: supervision,
    خامات: materials,
    total: finishing + furniture + supervision + materials
  };
};
