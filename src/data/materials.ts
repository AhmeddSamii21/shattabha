export type MaterialTier = 'عادي' | 'ممتاز';

export type MaterialGroup = 'دهانات' | 'بورسلين' | 'إضاءة';

export interface Material {
  id: string;
  name: string;
  price: number; // in EGP
  unit: string; // e.g. ج.م/لتر
  group: MaterialGroup;
  tier: MaterialTier;
}

export const MATERIALS: Material[] = [
  // دهانات
  {
    id: 'paint-1',
    name: 'دهان جدران داخلي عادي',
    price: 95,
    unit: 'ج.م/لتر',
    group: 'دهانات',
    tier: 'عادي'
  },
  {
    id: 'paint-2',
    name: 'دهان جدران داخلي فاخر',
    price: 240,
    unit: 'ج.م/لتر',
    group: 'دهانات',
    tier: 'ممتاز'
  },
  {
    id: 'paint-3',
    name: 'دهان جدران داخلي عالي العزل',
    price: 160,
    unit: 'ج.م/لتر',
    group: 'دهانات',
    tier: 'عادي'
  },
  {
    id: 'paint-4',
    name: 'دهان جدران داخلي للأطفال',
    price: 110,
    unit: 'ج.م/لتر',
    group: 'دهانات',
    tier: 'عادي'
  },
  // بورسلين
  {
    id: 'tile-1',
    name: 'بورسلين جدران كلاسيكي',
    price: 45,
    unit: 'ج.م/م²',
    group: 'بورسلين',
    tier: 'عادي'
  },
  {
    id: 'tile-2',
    name: 'بورسلين أرضيات إيطالي',
    price: 40,
    unit: 'ج.م/م²',
    group: 'بورسلين',
    tier: 'عادي'
  },
  {
    id: 'tile-3',
    name: 'بورسلين بمسات فنية',
    price: 70,
    unit: 'ج.م/م²',
    group: 'بورسلين',
    tier: 'ممتاز'
  },
  {
    id: 'tile-4',
    name: 'بورسلين مطاطي للأرضيات',
    price: 55,
    unit: 'ج.م/م²',
    group: 'بورسلين',
    tier: 'عادي'
  },
  // إضاءة
  {
    id: 'light-1',
    name: 'مصباح إضاءة داخلي',
    price: 140,
    unit: 'ج.م/قطعة',
    group: 'إضاءة',
    tier: 'عادي'
  },
  {
    id: 'light-2',
    name: 'مصباح إضاءة مكتبي',
    price: 350,
    unit: 'ج.م/قطعة',
    group: 'إضاءة',
    tier: 'ممتاز'
  },
  {
    id: 'light-3',
    name: 'مصباح إضاءة زينة',
    price: 300,
    unit: 'ج.م/قطعة',
    group: 'إضاءة',
    tier: 'ممتاز'
  },
  {
    id: 'light-4',
    name: 'مصباح إضاءة خارجي',
    price: 220,
    unit: 'ج.م/قطعة',
    group: 'إضاءة',
    tier: 'عادي'
  }
];

export const MATERIALS_GROUPS: MaterialGroup[] = ['دهانات', 'بورسلين', 'إضاءة'];

export const getMaterialsByGroup = (group: MaterialGroup): Material[] =>
  MATERIALS.filter((material) => material.group === group);
