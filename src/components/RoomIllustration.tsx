import React from 'react';

interface RoomIllustrationProps {
  style: string;
  className?: string;
}

export const RoomIllustration: React.FC<RoomIllustrationProps> = ({ style, className = '' }) => {
  const common = { width: '100%', height: '100%', preserveAspectRatio: 'xMidYMid meet' as const };
  const normMap: Record<string, string> = { 'مودERN': 'مودرن', 'سكandinavi': 'سكاندينافي', 'بHou': 'بوهو' };
  const s = normMap[style?.trim()] || style?.trim();
  switch (s) {
    case 'مودرن':
      return (
        <svg viewBox="0 0 400 250" {...common} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#F5F1EC"/>
          <rect y="185" width="400" height="65" fill="#E3D6C8"/>
          <rect x="28" y="36" width="150" height="95" rx="8" fill="#EAF1F6" stroke="#C9D7E2"/>
          <line x1="103" y1="36" x2="103" y2="131" stroke="#C9D7E2" strokeWidth="4"/>
          <line x1="28" y1="83" x2="178" y2="83" stroke="#C9D7E2" strokeWidth="4"/>
          <rect x="210" y="70" width="150" height="58" rx="10" fill="#6B4E3D"/>
          <rect x="220" y="80" width="60" height="28" rx="6" fill="#8E6A55"/>
          <rect x="290" y="80" width="60" height="28" rx="6" fill="#8E6A55"/>
          <rect x="220" y="112" width="130" height="10" rx="4" fill="#563B2D"/>
          <rect x="52" y="145" width="110" height="42" rx="6" fill="#C69C6D"/>
          <rect x="62" y="155" width="40" height="22" rx="4" fill="#F5F1EC"/>
          <line x1="250" y1="128" x2="250" y2="185" stroke="#563B2D" strokeWidth="8" strokeLinecap="round"/>
          <line x1="330" y1="128" x2="330" y2="185" stroke="#563B2D" strokeWidth="8" strokeLinecap="round"/>
        </svg>
      );
    case 'كلاسيك':
      return (
        <svg viewBox="0 0 400 250" {...common} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#F7F2E8"/>
          <rect y="190" width="400" height="60" fill="#7A5A43"/>
          <rect x="30" y="25" width="340" height="165" rx="8" fill="#EFE3D0" stroke="#CDB892" strokeWidth="4"/>
          <rect x="55" y="45" width="70" height="120" fill="#F7F2E8" stroke="#CDB892" strokeWidth="4"/>
          <rect x="275" y="45" width="70" height="120" fill="#F7F2E8" stroke="#CDB892" strokeWidth="4"/>
          <path d="M150 150 C150 120 170 110 200 110 C230 110 250 120 250 150 L250 175 L150 175 Z" fill="#5A3525"/>
          <path d="M160 125 C160 115 175 110 200 110 C225 110 240 115 240 125 L240 145 L160 145 Z" fill="#764A35"/>
          <rect x="175" y="60" width="50" height="25" rx="12" fill="#D4AF37"/>
          <line x1="200" y1="25" x2="200" y2="60" stroke="#D4AF37" strokeWidth="3"/>
          <rect x="120" y="175" width="160" height="18" rx="6" fill="#CDB892"/>
        </svg>
      );
    case 'نيوكلاسيك':
      return (
        <svg viewBox="0 0 400 250" {...common} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#FBF8F4"/>
          <rect y="188" width="400" height="62" fill="#DDD0C0"/>
          <rect x="42" y="38" width="120" height="120" fill="#F3ECE2" stroke="#CDB892" strokeWidth="3"/>
          <rect x="238" y="38" width="120" height="120" fill="#F3ECE2" stroke="#CDB892" strokeWidth="3"/>
          <rect x="110" y="132" width="180" height="48" rx="12" fill="#7B6558"/>
          <rect x="120" y="120" width="160" height="24" rx="8" fill="#988074"/>
          <ellipse cx="200" cy="180" rx="58" ry="14" fill="#CDB892" opacity="0.9"/>
          <circle cx="200" cy="70" r="18" fill="#E7D3A8" stroke="#CDB892" strokeWidth="3"/>
          <line x1="200" y1="38" x2="200" y2="52" stroke="#CDB892" strokeWidth="3"/>
        </svg>
      );
    case 'بوهو':
      return (
        <svg viewBox="0 0 400 250" {...common} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#FBF4EC"/>
          <rect y="185" width="400" height="65" fill="#E5CDB5"/>
          <circle cx="320" cy="70" r="34" fill="#E6A87C" opacity="0.45"/>
          <path d="M70 185 L70 110 C70 90 85 78 105 78 C125 78 140 90 140 110 L140 185" fill="none" stroke="#A66A3F" strokeWidth="8" strokeLinecap="round"/>
          <rect x="55" y="150" width="100" height="35" rx="10" fill="#D98C5F"/>
          <rect x="175" y="120" width="120" height="55" rx="12" fill="#F2E3D2" stroke="#C99A73"/>
          <path d="M190 120 L235 90 L280 120" fill="#C99A73"/>
          <rect x="300" y="120" width="20" height="65" rx="6" fill="#7A9B76"/>
          <circle cx="310" cy="110" r="22" fill="#8FB08A"/>
          <circle cx="295" cy="120" r="14" fill="#7A9B76"/>
          <circle cx="325" cy="122" r="14" fill="#7A9B76"/>
        </svg>
      );
    case 'مينيمال':
      return (
        <svg viewBox="0 0 400 250" {...common} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#FAFAF8"/>
          <rect y="192" width="400" height="58" fill="#ECEAE4"/>
          <rect x="60" y="145" width="280" height="34" rx="6" fill="#D9D5CC"/>
          <rect x="80" y="120" width="240" height="30" rx="6" fill="#EAE7E0"/>
          <line x1="310" y1="40" x2="310" y2="192" stroke="#2E2A27" strokeWidth="3"/>
          <line x1="310" y1="40" x2="340" y2="40" stroke="#2E2A27" strokeWidth="3"/>
          <circle cx="340" cy="56" r="16" fill="#F0EEE8" stroke="#2E2A27" strokeWidth="2"/>
          <rect x="120" y="55" width="90" height="55" rx="2" fill="#F3F1EC" stroke="#D9D5CC" strokeWidth="3"/>
        </svg>
      );
    case 'سكاندينافي':
      return (
        <svg viewBox="0 0 400 250" {...common} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#F7F6F2"/>
          <rect y="188" width="400" height="62" fill="#E7DDCF"/>
          <rect x="40" y="45" width="130" height="90" rx="6" fill="#E8F3FA" stroke="#C9DBE6"/>
          <line x1="105" y1="45" x2="105" y2="135" stroke="#C9DBE6" strokeWidth="4"/>
          <rect x="210" y="115" width="140" height="55" rx="10" fill="#C9A07A"/>
          <rect x="220" y="102" width="120" height="24" rx="8" fill="#DDBB99"/>
          <rect x="225" y="170" width="10" height="18" rx="3" fill="#8C6849"/>
          <rect x="325" y="170" width="10" height="18" rx="3" fill="#8C6849"/>
          <rect x="70" y="140" width="26" height="48" rx="4" fill="#D8C2A6"/>
          <circle cx="83" cy="128" r="20" fill="#95B59A"/>
          <circle cx="68" cy="138" r="13" fill="#7FA387"/>
          <circle cx="98" cy="138" r="13" fill="#7FA387"/>
          <rect x="180" y="156" width="44" height="32" rx="6" fill="#F1ECE4" stroke="#D8CFC1"/>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 250" {...common} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#F5F1EC"/>
          <rect y="185" width="400" height="65" fill="#E3D6C8"/>
          <rect x="110" y="120" width="180" height="55" rx="10" fill="#A88974"/>
        </svg>
      );
  }
};
