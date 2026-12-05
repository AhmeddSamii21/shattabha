import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Lang = 'ar' | 'en';
export const LANG_STORAGE_KEY = 'shattabha-lang';

const readStoredLang = (): Lang => {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'ar') return stored;
  } catch {
    // localStorage unavailable: default to Arabic.
  }
  return 'ar';
};

/* ------------------------------------------------------------------ */
/* Translation dictionaries                                            */
/* ------------------------------------------------------------------ */

const CITY_EN: Record<string, string> = {
  'القاهرة': 'Cairo',
  'الجيزة': 'Giza',
  'الإسكندرية': 'Alexandria',
  'القاهرة الجديدة': 'New Cairo',
  'الشيخ زايد': 'Sheikh Zayed',
  'المعادي': 'Maadi',
  'مصر الجديدة': 'Heliopolis'
};

const STYLE_EN: Record<string, string> = {
  'مودرن': 'Modern',
  'كلاسيك': 'Classic',
  'نيوكلاسيك': 'Neoclassical',
  'بوهو': 'Boho',
  'مينيمال': 'Minimal',
  'سكاندينافي': 'Scandinavian'
};

const AREA_EN: Record<string, string> = {
  'التجمع الخامس': 'Fifth Settlement',
  'مدينتي': 'Madinaty',
  'العاصمة الإدارية': 'New Administrative Capital',
  'المستقبل سيتي': 'Future City',
  'الزمالك': 'Zamalek',
  'جاردن سيتي': 'Garden City',
  'المقطم': 'Mokattam',
  'الدقي': 'Dokki',
  'مهندسين': 'Mohandessin',
  'المهندسين': 'Mohandessin',
  'الهرم': 'Haram',
  'فيصل': 'Faisal',
  'حدائق الشيخ زايد': 'Sheikh Zayed Gardens',
  'أكتوبر': 'October',
  'الرحاب': 'Rehab',
  'طريق الأوتوسترد': 'Autostrad Road',
  'زهرة المعادي': 'Zahraa Maadi',
  'بدر': 'Badr',
  'هليوبوليس': 'Heliopolis',
  'العباسية': 'Abbassia',
  'الميرغني': 'El Merghany',
  'الجيزة': 'Giza',
  'مصر الجديدة': 'Heliopolis',
  'المعادي': 'Maadi',
  'الشيخ زايد': 'Sheikh Zayed'
};

const DESIGNER_TRANSLIT: Record<string, string> = {
  'استوديو بيتك': 'Studio Betek',
  'لمسة للتصميم الداخلي': 'Lamsa',
  'دار الديكور': 'Dar al-Dekor',
  'أركان للتشطيب والديكور': 'Arkan',
  'سكن ستوديو': 'Sakan Studio',
  'فن البيت': 'Fan al-Bayt',
  'مساحات للتصميم': 'Masaha',
  'بيتنا للديكور': 'Bayna'
};

const DESIGNER_EN: Record<string, { bio: string; services: string[] }> = {
  '1': {
    bio: 'A team of architects specializing in maximizing space efficiency and delivering contemporary designs that blend luxury and comfort.',
    services: [
      '3D interior design',
      'Full turnkey finishing',
      'Engineering supervision and execution',
      'Lighting and furniture styling'
    ]
  },
  '2': {
    bio: 'We create unique artistic touches in every corner of your home, with full commitment to deadlines and high finishing quality.',
    services: [
      'Engineering consultations',
      'Facade design and execution',
      'Luxury finishes',
      'Furniture styling'
    ]
  },
  '3': {
    bio: 'Long experience in classic and royal decor; we deliver artistic work worthy of your refined taste and built to last for years.',
    services: [
      'Palace and villa design',
      'Luxury classic finishing',
      'Gypsum and cornice works',
      'Detailed execution drawings'
    ]
  },
  '4': {
    bio: 'An integrated team that guarantees finishing your home to the highest quality standards at competitive prices that fit your budget.',
    services: [
      'Residential apartment finishing',
      'Plumbing and electrical works',
      'Flooring and ceramic installation',
      'Modern paints'
    ]
  },
  '5': {
    bio: 'We believe simplicity is the hallmark of elegance; we design comfortable, bright spaces that give you a feeling of spaciousness and calm.',
    services: [
      'Coastal and residential apartment design',
      'Smart solutions for small spaces',
      'Scandinavian decor styling',
      'Furniture supply and installation'
    ]
  },
  '6': {
    bio: 'Practical, innovative solutions for young people about to get married, with fast execution and unbeatable prices.',
    services: [
      'Turnkey finishing',
      'Apartment decor design',
      'Commercial finishing services',
      'Daily engineering supervision'
    ]
  },
  '7': {
    bio: 'We innovate in space planning and turn your home into an oasis of nature and beauty with contemporary, modern boho designs.',
    services: [
      'Interior and exterior design',
      'Home garden landscaping',
      'Sustainable, eco-friendly decor',
      'Full project management'
    ]
  },
  '8': {
    bio: 'The ideal home for a safe and comfortable finishing journey, with real promises and careful follow-up on every execution detail.',
    services: [
      'Villa and duplex finishing',
      'Wooden structural works',
      'Smart lighting',
      'Five-year finishing warranty'
    ]
  }
};

const WORK_EN: Record<string, { title: string; description: string }> = {
  'فيلا التجمع الخامس — مودرن': {
    title: 'Fifth Settlement Villa — Modern',
    description: 'A standalone villa with an open living area facing the garden, using clean lines, generous natural light, and warm wooden accents.'
  },
  'شقة مدينتي — مينيمال': {
    title: 'Madinaty Apartment — Minimal',
    description: 'A family apartment with a reworked layout for smoother flow, hidden storage, and calm colors that create a sense of space.'
  },
  'دوبلكس العاصمة الإدارية — سكاندينافي': {
    title: 'New Administrative Capital Duplex — Scandinavian',
    description: 'A duplex with an open view, combining light woods and linen with flexible seating areas for family and guests.'
  },
  'صالة المستقبل سيتي — مودرن': {
    title: 'Future City Living Room — Modern',
    description: 'A reception room renovation in a modern apartment with a floating TV unit, concealed lighting, and low, simple-lined furniture.'
  },
  'فيلا التجمع الخامس — كلاسيك': {
    title: 'Fifth Settlement Villa — Classic',
    description: 'A family villa with a grand entrance and connected salons, featuring upholstered chairs, heavy curtains, and warm cream tones.'
  },
  'شقة مدينتي — مودرن': {
    title: 'Madinaty Apartment — Modern',
    description: 'An apartment for a young couple with a practical design: open kitchen, integrated dining nook, and furniture that can be rearranged as needed.'
  },
  'قصر العاصمة الإدارية — نيوكلاسيك': {
    title: 'New Administrative Capital Palace — Neoclassical',
    description: 'A palace with spacious reception areas, light gypsum ornamentation, and soft columns balancing classic luxury with contemporary comfort.'
  },
  'دوبلكس المستقبل سيتي — مودرن': {
    title: 'Future City Duplex — Modern',
    description: 'A multi-level duplex with a light staircase and pendant lighting connecting the living area to the dining room.'
  },
  'شقة الزمالك — كلاسيك': {
    title: 'Zamalek Apartment — Classic',
    description: 'A Nile-view apartment where we preserved the classic character and added light colors and comfortable everyday furniture.'
  },
  'فيلا مصر الجديدة — نيوكلاسيك': {
    title: 'Heliopolis Villa — Neoclassical',
    description: 'A villa with a private garden; we designed a formal salon and a family living room in beige and gold with fine gypsum details.'
  },
  'شقة جاردن سيتي — مينيمال': {
    title: 'Garden City Apartment — Minimal',
    description: 'A small apartment turned into a calm space by reducing furniture, concealing storage, and using indirect lighting.'
  },
  'دوبلكس المقطم — كلاسيك': {
    title: 'Mokattam Duplex — Classic',
    description: 'A duplex with a marble entrance and a classic reception room, with clear circulation between floors and separate hospitality areas.'
  },
  'شقة الدقي — بوهو': {
    title: 'Dokki Apartment — Boho',
    description: 'An apartment full of natural details: woven rugs, plants, and rattan furniture with warm earthy colors.'
  },
  'شقة المهندسين — مينيمال': {
    title: 'Mohandessin Apartment — Minimal',
    description: 'A family apartment finished in neutral colors with built-in wardrobes, a practical kitchen, and smart storage solutions.'
  },
  'فيلا الهرم — سكاندينافي': {
    title: 'Haram Villa — Scandinavian',
    description: 'A villa with an interior garden; we used light wood floors, simple furniture, and natural fabrics to create a comfortable atmosphere.'
  },
  'شقة فيصل — بوهو': {
    title: 'Faisal Apartment — Boho',
    description: 'A renovation of an old apartment that kept some original pieces and added light curtains and a cozy reading corner.'
  },
  'شقة الرحاب — سكاندينافي': {
    title: 'Rehab Apartment — Scandinavian',
    description: 'A family apartment with strong natural light, light wood furniture, cotton fabrics, and simple plant accents.'
  },
  'شقة التجمع الخامس — مينيمال': {
    title: 'Fifth Settlement Apartment — Minimal',
    description: 'A modern apartment with a pure design: white walls, light gray flooring, and a kitchen unit concealed behind wooden panels.'
  },
  'فيلا مدينتي — سكاندينافي': {
    title: 'Madinaty Villa — Scandinavian',
    description: 'A spacious family villa arranged around an interior courtyard with comfortable furniture and play areas for children.'
  },
  'شقة العاصمة الإدارية — مينيمال': {
    title: 'New Administrative Capital Apartment — Minimal',
    description: 'A small apartment for a young professional, using multi-purpose pieces and vertical storage to make the most of every meter.'
  },
  'فيلا الشيخ زايد — نيوكلاسيك': {
    title: 'Sheikh Zayed Villa — Neoclassical',
    description: 'A turnkey villa with interior walls featuring soft gypsum touches and furniture that balances formality and warmth.'
  },
  'شقة حدائق الشيخ زايد — بوهو': {
    title: 'Sheikh Zayed Gardens Apartment — Boho',
    description: 'A new apartment for newlyweds, with earthy colors, woven rugs, and plant corners that bring a sense of life.'
  },
  'شقة أكتوبر — مينيمال': {
    title: 'October Apartment — Minimal',
    description: 'A budget-friendly apartment with a simple design and easy-to-maintain materials, focusing on ventilation and natural light.'
  },
  'تاون هاوس الشيخ زايد — نيوكلاسيك': {
    title: 'Sheikh Zayed Townhouse — Neoclassical',
    description: 'A three-story townhouse where we styled the staircase and entrance with light neoclassical details and practical family spaces.'
  },
  'فيلا المعادي — بوهو': {
    title: 'Maadi Villa — Boho',
    description: 'A villa with a large garden; we connected indoors and outdoors with natural floors, plants, and rattan and cotton furniture.'
  },
  'شقة زهرة المعادي — مينيمال': {
    title: 'Zahraa Maadi Apartment — Minimal',
    description: 'A quiet street-facing apartment where we used linen curtains and low furniture to highlight the ceiling height.'
  },
  'شقة بدر — بوهو': {
    title: 'Badr Apartment — Boho',
    description: 'A small apartment with a warm boho spirit, open shelves, layered rugs, and dim evening lighting.'
  },
  'دوبلكس طريق الأوتوسترد — مينيمال': {
    title: 'Autostrad Road Duplex — Minimal',
    description: 'A family duplex with an open design; we separated work and rest areas with smart lighting and handleless built-in storage.'
  },
  'شقة مصر الجديدة — كلاسيك': {
    title: 'Heliopolis Apartment — Classic',
    description: 'An apartment in a historic building; we restored the wooden floor, kept the original doors, and updated the furniture and lighting.'
  },
  'فيلا هليوبوليس — مينيمال': {
    title: 'Heliopolis Villa — Minimal',
    description: 'A modern villa with a garden, designed with simple lines and wide openings using few but luxurious natural materials.'
  },
  'شقة العباسية — كلاسيك': {
    title: 'Abbassia Apartment — Classic',
    description: 'A family apartment with calm bedrooms and a classic reception room, with storage solutions that hide daily clutter.'
  },
  'شقة الميرغني — مينيمال': {
    title: 'El Merghany Apartment — Minimal',
    description: 'A simple apartment renovation with light colors and practical furniture, plus an open kitchen to the dining area and carefully distributed lighting.'
  }
};

const MATERIAL_GROUP_EN: Record<string, string> = {
  'دهانات': 'Paints',
  'بورسلين': 'Porcelain',
  'إضاءة': 'Lighting'
};

const MATERIAL_EN: Record<string, { name: string; unit: string }> = {
  'paint-1': { name: 'Standard Interior Wall Paint', unit: 'EGP/L' },
  'paint-2': { name: 'Premium Interior Wall Paint', unit: 'EGP/L' },
  'paint-3': { name: 'High-Insulation Interior Wall Paint', unit: 'EGP/L' },
  'paint-4': { name: "Kids' Interior Wall Paint", unit: 'EGP/L' },
  'tile-1': { name: 'Classic Wall Porcelain', unit: 'EGP/m²' },
  'tile-2': { name: 'Italian Floor Porcelain', unit: 'EGP/m²' },
  'tile-3': { name: 'Artistic-Finish Porcelain', unit: 'EGP/m²' },
  'tile-4': { name: 'Flexible Floor Porcelain', unit: 'EGP/m²' },
  'light-1': { name: 'Indoor Light Fixture', unit: 'EGP/piece' },
  'light-2': { name: 'Desk Light Fixture', unit: 'EGP/piece' },
  'light-3': { name: 'Decorative Light Fixture', unit: 'EGP/piece' },
  'light-4': { name: 'Outdoor Light Fixture', unit: 'EGP/piece' }
};

const UNIT_EN: Record<string, string> = {
  'ج.م/لتر': 'EGP/L',
  'ج.م/م²': 'EGP/m²',
  'ج.م/قطعة': 'EGP/piece'
};

const TIER_EN: Record<string, string> = {
  'عادي': 'Standard',
  'ممتاز': 'Premium'
};

const ROOM_TYPE_EN: Record<string, string> = {
  'غرفة نوم': 'Bedroom',
  'غرفة معيشة': 'Living Room',
  'مطبخ': 'Kitchen',
  'حمام': 'Bathroom'
};

const STATUS_EN: Record<string, string> = {
  'مؤكد': 'Confirmed',
  'قيد الانتظار': 'Pending',
  'معلق': 'Pending',
  'ملغي': 'Cancelled',
  'ملغى': 'Cancelled',
  'مكتمل': 'Completed'
};

const BOOKING_TYPE_EN: Record<string, string> = {
  'حجز': 'Booking',
  'معاينة مجانية': 'Free Site Visit'
};

const PACKAGE_EN: Record<string, { name: string; description: string; includes: string[] }> = {
  '100m2': {
    name: '100 m² Apartment',
    description: 'Complete finishing solutions for a 100 m² apartment with modern, professional design.',
    includes: [
      'Professional interior design',
      'Full turnkey finishing',
      'Imported furniture installation',
      'Professional lighting setup',
      '3 months of after-sales service'
    ]
  },
  'villa': {
    name: 'Villa',
    description: 'Complete villa setup with the latest designs and colors.',
    includes: [
      '3D interior design',
      'Luxury turnkey finishing',
      'Gypsum and cornice works',
      'Luxury furniture installation',
      'Garden landscaping',
      'Full engineering supervision'
    ]
  },
  'commercial': {
    name: 'Commercial Shop',
    description: 'Finishing and decor for a commercial shop that suits your target audience.',
    includes: [
      'Facade design',
      'Professional interior finishing',
      'Digital storefront design',
      'Commercial lighting setup',
      'Signage installation'
    ]
  }
};

const FAQ_EN: Record<number, { question: string; answer: string }> = {
  1: {
    question: 'How do I book through the platform?',
    answer: 'You can browse interior designers and choose your favorite, then contact them directly through the platform to agree on project details and a suitable date. After agreeing, the service is booked and the budget and required areas are set.'
  },
  2: {
    question: 'How is the final price calculated?',
    answer: 'Cost is calculated by area in square meters multiplied by the designer price per square meter (area × price per m²). For example: 50 m² × 2,200 = 110,000 EGP. The final price depends on the area, finishing type, and materials used.'
  },
  3: {
    question: 'Which cities does the platform cover?',
    answer: 'The platform covers the following cities: Cairo, Giza, Alexandria, New Cairo, Sheikh Zayed, Maadi, and Heliopolis. Designers may work in additional areas by agreement between the parties.'
  },
  4: {
    question: 'What design styles are available?',
    answer: 'The following styles are available: Modern, Classic, Neoclassical, Boho, Minimal, and Scandinavian. Each style has its own distinctive features, and designers can apply a mix of styles as desired.'
  },
  5: {
    question: 'How can I cancel a booking from My Bookings?',
    answer: 'You can cancel any booking from the "My Bookings" section of your account. Go to the desired booking and choose the cancel option. The amount will be refunded according to the remaining policy, and fees may apply based on the cancellation date.'
  },
  6: {
    question: 'Are the prices final?',
    answer: 'No, prices are estimates and may change based on the project specific requirements, material type, finishing area, and other factors. An initial estimate is provided based on the area and the selected designer price per square meter.'
  }
};

const QUOTE_REQUEST_EN: Record<string, string> = {
  title: 'Request a Quote',
  subtitle: 'Tell us about your project and we\'ll connect you with the best designers',
  projectName: 'Project Name',
  projectNamePlaceholder: 'e.g., My Dream Villa',
  area: 'Area (m²)',
  areaPlaceholder: 'e.g., 150',
  city: 'City',
  style: 'Design Style',
  budget: 'Estimated Budget',
  budgetPlaceholder: 'e.g., 50,000 EGP',
  message: 'Project Details',
  messagePlaceholder: 'Describe your vision, requirements, and any special requests...',
  submit: 'Send Request',
  submitting: 'Sending...',
  success: 'Your quote request has been sent successfully! We\'ll contact you soon.',
  error: 'Something went wrong. Please try again.'
};

const DESIGNERS_MAP_EN: Record<string, string> = {
  title: 'Designers Map',
  subtitle: 'Find designers near you on the map',
  search: 'Search designers...',
  filterByCity: 'Filter by city',
  allDesigners: 'All Designers',
  noResults: 'No designers found',
  loading: 'Loading map...',
  zoomIn: 'Zoom In',
  zoomOut: 'Zoom Out',
  showAll: 'Show All',
  nearbyDesigners: 'Nearby Designers',
  noNearby: 'No designers in this area'
};

const FURNITURE_TRACKING_EN: Record<string, string> = {
  title: 'Track Your Shipment',
  subtitle: 'Enter your tracking number to check shipment status',
  trackingNumber: 'Tracking Number',
  trackingPlaceholder: 'e.g., SH-1001',
  track: 'Track Shipment',
  tracking: 'Tracking',
  status: 'Status',
  estimatedDelivery: 'Estimated Delivery',
  origin: 'Origin',
  destination: 'Destination',
  progress: 'Progress',
  details: 'Details',
  trackingNumberRequired: 'Please enter a tracking number',
  notFound: 'No shipment found with this tracking number',
  demoShipment: 'Demo Shipment',
  demoStatus: 'In Transit',
  demoOrigin: 'Cairo Factory',
  demoDestination: 'Client\'s Home',
  demoProgress: '75%',
  demoDetails: 'Your furniture is currently being loaded and will arrive within 3-5 business days.'
};

const NOTIFICATIONS_EN: Record<string, string> = {
  title: 'Notifications',
  subtitle: 'Stay updated with your account activity',
  all: 'All',
  unread: 'Unread',
  noNotifications: 'No notifications yet',
  markAllRead: 'Mark all as read',
  notificationSettings: 'Notification Settings',
  push: 'Push Notifications',
  email: 'Email Notifications',
  sms: 'SMS Notifications',
  save: 'Save Settings',
  saved: 'Settings saved successfully',
  trackingUpdates: 'Tracking Updates',
  bookingConfirmations: 'Booking Confirmations',
  newMessages: 'New Messages',
  systemAlerts: 'System Alerts',
  noUnread: 'No unread notifications'
};

const NOTIFICATIONS_AR: Record<string, string> = {
  title: 'الإشعارات',
  subtitle: 'ابق على اطلاع بأنشطة حسابك',
  all: 'الكل',
  unread: 'غير مقروء',
  noNotifications: 'لا توجد إشعارات بعد',
  markAllRead: 'تحديد الكل كمقروء',
  notificationSettings: 'إعدادات الإشعارات',
  push: 'إشعارات الدفع',
  email: 'إشعارات البريد الإلكتروني',
  sms: 'إشعارات الرسائل القصيرة',
  save: 'حفظ الإعدادات',
  saved: 'تم حفظ الإعدادات بنجاح',
  trackingUpdates: 'تحديثات التتبع',
  bookingConfirmations: 'تأكيد الحجز',
  newMessages: 'رسائل جديدة',
  systemAlerts: 'تنبيهات النظام',
  noUnread: 'لا توجد إشعارات غير مقروءة'
};

const QUOTE_REQUEST_AR: Record<string, string> = {
  title: 'اطلب عرض سعر',
  subtitle: 'أخبرنا عن مشروعك وسنربطك بأفضل المصممين',
  projectName: 'اسم المشروع',
  projectNamePlaceholder: 'مثال: فيلا أحلامي',
  area: 'المساحة (م²)',
  areaPlaceholder: 'مثال: 150',
  city: 'المدينة',
  style: 'نمط التصميم',
  budget: 'الميزانية التقديرية',
  budgetPlaceholder: 'مثال: 50,000 ج.م',
  message: 'تفاصيل المشروع',
  messagePlaceholder: 'صف رؤيتك ومتطلباتك وأي طلبات خاصة...',
  submit: 'إرسال الطلب',
  submitting: 'جاري الإرسال...',
  success: 'تم إرسال طلب عرض السعر بنجاح! سنتواصل معك قريباً.',
  error: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.'
};

const DESIGNERS_MAP_AR: Record<string, string> = {
  title: 'خريطة المصممين',
  subtitle: 'ابحث عن المصممين حولك على الخريطة',
  search: 'ابحث عن مصممين...',
  filterByCity: 'تصفية حسب المدينة',
  allDesigners: 'جميع المصممين',
  noResults: 'لم يتم العثور على مصممين',
  loading: 'جاري تحميل الخريطة...',
  zoomIn: 'تكبير',
  zoomOut: 'تصغير',
  showAll: 'عرض الكل',
  nearbyDesigners: 'المصممون القريبون',
  noNearby: 'لا يوجد مصممون في هذه المنطقة'
};

const FURNITURE_TRACKING_AR: Record<string, string> = {
  title: 'تتبع شحنتك',
  subtitle: 'أدخل رقم الشحنة للتحقق من حالة الشحن',
  trackingNumber: 'رقم الشحنة',
  trackingPlaceholder: 'مثال: SH-1001',
  track: 'تتبع الشحنة',
  tracking: 'التتبع',
  status: 'الحالة',
  estimatedDelivery: 'التسليم المتوقع',
  origin: 'المصدر',
  destination: 'الوجهة',
  progress: 'التقدم',
  details: 'التفاصيل',
  trackingNumberRequired: 'يرجى إدخال رقم شحنة',
  notFound: 'لم يتم العثور على شحنة بهذا الرقم',
  demoShipment: 'شحنة تجريبية',
  demoStatus: 'في الطريق',
  demoOrigin: 'مصنع القاهرة',
  demoDestination: 'منزل العميل',
  demoProgress: '75%',
  demoDetails: 'قطع الأثاث الخاصة بك يتم تحميلها حالياً وستصل خلال 3-5 أيام عمل.'
};

/* ------------------------------------------------------------------ */
/* Pure lookup helpers                                                 */
/* ------------------------------------------------------------------ */

export const designerTranslitOf = (value?: string): string | undefined =>
  value ? DESIGNER_TRANSLIT[value.trim()] : undefined;

export const cityOf = (lang: Lang, value?: string): string => {
  if (!value) return '';
  if (lang === 'ar') return value;
  return CITY_EN[value.trim()] ?? value;
};

export const styleOf = (lang: Lang, value?: string): string => {
  if (!value) return '';
  if (lang === 'ar') return value;
  return STYLE_EN[value.trim()] ?? value;
};

export const areaOf = (lang: Lang, value?: string): string => {
  if (!value) return '';
  if (lang === 'ar') return value;
  return AREA_EN[value.trim()] ?? value;
};

export const materialNameOf = (lang: Lang, id: string, fallback: string): string => {
  if (lang === 'ar') return fallback;
  return MATERIAL_EN[id]?.name ?? fallback;
};

export const materialUnitOf = (lang: Lang, unit: string): string => {
  if (lang === 'ar') return unit;
  return UNIT_EN[unit.trim()] ?? unit;
};

/* ------------------------------------------------------------------ */
/* Context                                                             */
/* ------------------------------------------------------------------ */

interface I18nContextValue {
  lang: Lang;
  isEn: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (ar: string, en: string) => string;
  num: (value: number, options?: Intl.NumberFormatOptions) => string;
  money: (value: number) => string;
  perSqm: (value: number) => string;
  formatArea: (value: string | number) => string;
  date: (value: string) => string;
  city: (value?: string) => string;
  style: (value?: string) => string;
  area: (value?: string) => string;
  designer: (value?: string) => string;
  roomType: (value?: string) => string;
  tier: (value?: string) => string;
  status: (value?: string) => string;
  bookingType: (value?: string) => string;
  designerBio: (designer: { id: string; bio: string }) => string;
  designerServices: (designer: { id: string; services: string[] }) => string[];
  workTitle: (title: string) => string;
  workDescription: (title: string, description: string) => string;
  materialName: (id: string, fallback: string) => string;
  materialUnit: (unit: string) => string;
  materialGroup: (group: string) => string;
  localizedPackage: (pkg: {
    id: string;
    name: string;
    description: string;
    includes: string[];
  }) => { name: string; description: string; includes: string[] };
  faq: (item: { id: number; question: string; answer: string }) => {
    question: string;
    answer: string;
  };
  quoteRequest: (key: string) => string;
  designersMap: (key: string) => string;
  furnitureTracking: (key: string) => string;
  notifications: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  useEffect(() => {
    const isEn = lang === 'en';
    document.documentElement.lang = isEn ? 'en' : 'ar';
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    document.title = isEn
      ? 'Shattabha - Interior Design & Finishing Platform in Egypt'
      : 'شطبها - منصة التصميم الداخلي والتشطيب في مصر';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors; language still applies for this session.
    }
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));

  const value = useMemo<I18nContextValue>(() => {
    const isEn = lang === 'en';
    const locale = isEn ? 'en-US' : 'ar-EG';

    const num = (input: number, options?: Intl.NumberFormatOptions) =>
      Number.isFinite(input) ? input.toLocaleString(locale, options) : '';

    return {
      lang,
      isEn,
      setLang,
      toggleLang,
      t: (ar: string, en: string) => (isEn ? en : ar),
      num,
      money: (amount: number) => (isEn ? `${num(amount)} EGP` : `${num(amount)} ج.م`),
      perSqm: (amount: number) => (isEn ? `${num(amount)} EGP / m²` : `${num(amount)} ج.م / م²`),
      formatArea: (input: string | number) => {
        const parsed = Number(input);
        if (!Number.isFinite(parsed) || parsed <= 0) return isEn ? 'Not specified' : 'غير محدد';
        return isEn ? `${num(parsed)} m²` : `${num(parsed)} م²`;
      },
      date: (input: string) => {
        if (!input) return isEn ? 'Not specified' : 'غير محدد';
        const parsed = new Date(input);
        if (Number.isNaN(parsed.getTime())) return input;
        return parsed.toLocaleDateString(locale, {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        });
      },
      city: (cityValue?: string) => cityOf(lang, cityValue),
      style: (styleValue?: string) => styleOf(lang, styleValue),
      area: (areaValue?: string) => areaOf(lang, areaValue),
      designer: (name?: string) => {
        if (!name) return '';
        if (isEn) {
          if (name === 'غير محدد') return 'Not specified';
          const translit = DESIGNER_TRANSLIT[name.trim()];
          return translit ? `${name} (${translit})` : name;
        }
        return name;
      },
      roomType: (room?: string) => {
        if (!room) return '';
        return isEn ? ROOM_TYPE_EN[room.trim()] ?? room : room;
      },
      tier: (tierValue?: string) => {
        if (!tierValue) return '';
        return isEn ? TIER_EN[tierValue.trim()] ?? tierValue : tierValue;
      },
      status: (statusValue?: string) => {
        if (!statusValue) return '';
        return isEn ? STATUS_EN[statusValue.trim()] ?? statusValue : statusValue;
      },
      bookingType: (typeValue?: string) => {
        if (!typeValue) return '';
        return isEn ? BOOKING_TYPE_EN[typeValue.trim()] ?? typeValue : typeValue;
      },
      designerBio: (designer) => (isEn ? DESIGNER_EN[designer.id]?.bio ?? designer.bio : designer.bio),
      designerServices: (designer) =>
        isEn
          ? DESIGNER_EN[designer.id]?.services ?? designer.services
          : designer.services.map((service) => service.replace(/الإسكندنافي/g, 'سكاندينافي')),
      workTitle: (title) => (isEn ? WORK_EN[title]?.title ?? title : title),
      workDescription: (title, description) =>
        isEn ? WORK_EN[title]?.description ?? description : description,
      materialName: (id, fallback) => materialNameOf(lang, id, fallback),
      materialUnit: (unit) => materialUnitOf(lang, unit),
      materialGroup: (group) => (isEn ? MATERIAL_GROUP_EN[group.trim()] ?? group : group),
      localizedPackage: (pkg) => {
        if (!isEn) return { name: pkg.name, description: pkg.description, includes: pkg.includes };
        const en = PACKAGE_EN[pkg.id];
        return en
          ? { name: en.name, description: en.description, includes: en.includes }
          : { name: pkg.name, description: pkg.description, includes: pkg.includes };
      },
      faq: (item) => {
        if (!isEn) return { question: item.question, answer: item.answer };
        return FAQ_EN[item.id] ?? { question: item.question, answer: item.answer };
      },
      quoteRequest: (key) => (isEn ? QUOTE_REQUEST_EN[key] ?? key : QUOTE_REQUEST_AR[key] ?? key),
      designersMap: (key) => (isEn ? DESIGNERS_MAP_EN[key] ?? key : DESIGNERS_MAP_AR[key] ?? key),
      furnitureTracking: (key) => (isEn ? FURNITURE_TRACKING_EN[key] ?? key : FURNITURE_TRACKING_AR[key] ?? key),
      notifications: (key) => (isEn ? NOTIFICATIONS_EN[key] ?? key : NOTIFICATIONS_AR[key] ?? key)
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = (): I18nContextValue => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return context;
};
