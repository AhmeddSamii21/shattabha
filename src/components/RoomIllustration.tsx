import React from 'react';

interface RoomIllustrationProps {
  style: string;
  className?: string;
}

export const RoomIllustration: React.FC<RoomIllustrationProps> = ({ style, className = '' }) => {
  // Simple SVG room illustration per style
  switch (style) {
    case 'מודרנ':
      return (
        <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#fdfbf7"/>
          {/* Floor & Back Wall */}
          <path d="M0 180H400V250H0Z" fill="#e8dfd5"/>
          <path d="M0 0H400V180H0Z" fill="#f5f0eb"/>
          {/* Modern Sofa */}
          <rect x="80" y="120" width="180" height="70" rx="12" fill="#5c4033"/>
          <rect x="95" y="105" width="150" height="30" rx="8" fill="#7a5544"/>
          <rect x="70" y="140" width="20" height="50" rx="6" fill="#4a3227"/>
          <rect x="250" y="140" width="20" height="50" rx="6" fill="#4a3227"/>
          {/* Coffee Table */}
          <rect x="120" y="175" width="100" height="40" rx="6" fill="#d4bcaf"/>
          {/* Abstract Wall Art */}
          <rect x="130" y="35" width="80" height="55" rx="4" fill="#c49a6c"/>
          <circle cx="170" cy="62" r="18" fill="#fdfbf7"/>
          {/* Pendant Light */}
          <line x1="170" y1="0" x2="170" y2="35" stroke="#332219" strokeWidth="2"/>
          <circle cx="170" cy="35" r="12" fill="#d4bcaf"/>
        </svg>
      );
    case 'כלס':
      return (
        <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#f9f6f0"/>
          {/* Floor */}
          <path d="M0 175H400V250H0Z" fill="#3b261b"/>
          <path d="M0 0H400V175H0Z" fill="#efe8dd"/>
          {/* Classic Pillars */}
          <rect x="40" y="20" width="25" height="155" fill="#e6dcd0"/>
          <rect x="335" y="20" width="25" height="155" fill="#e6dcd0"/>
          {/* Classic Velvet Sofa */}
          <path d="M100 130C100 115 120 100 200 100C280 100 300 115 300 130V185H100V130Z" fill="#422418"/>
          <rect x="115" y="115" width="170" height="45" rx="8" fill="#593425"/>
          {/* Ornate Mirror */}
          <ellipse cx="200" cy="65" rx="45" ry="50" fill="#d4af37"/>
          <ellipse cx="200" cy="65" rx="40" ry="45" fill="#ffffff"/>
          {/* Chandelier */}
          <line x1="200" y1="0" x2="200" y2="25" stroke="#d4af37" strokeWidth="2"/>
          <circle cx="200" cy="30" r="15" fill="#d4af37"/>
        </svg>
      );
    case 'ניוקלאסיק':
      return (
        <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#fcfbfa"/>
          <path d="M0 180H400V250H0Z" fill="#e2d8cd"/>
          <path d="M0 0H400V180H0Z" fill="#f4efe9"/>
          {/* Wall molding rectangles */}
          <rect x="50" y="30" width="120" height="120" stroke="#d4bcaf" strokeWidth="3" fill="none"/>
          <rect x="230" y="30" width="120" height="120" stroke="#d4bcaf" strokeWidth="3" fill="none"/>
          {/* Sofa */}
          <rect x="110" y="130" width="180" height="60" rx="10" fill="#6e5348"/>
          <rect x="120" y="115" width="160" height="30" rx="6" fill="#8c6d60"/>
          {/* Brass Table */}
          <circle cx="200" cy="185" r="30" fill="#d4af37"/>
        </svg>
      );
    case 'בHou':
      return (
        <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#fdf8f2"/>
          <path d="M0 180H400V250H0Z" fill="#dfd0c1"/>
          <path d="M0 0H400V180H0Z" fill="#f2eae1"/>
          {/* Macrame / Wall hanging */}
          <path d="M150 30L250 30L220 90L180 90Z" fill="#c49a6c"/>
          {/* Rattan Chair */}
          <circle cx="200" cy="130" r="45" stroke="#8a5a36" strokeWidth="6" fill="#f7f1eb"/>
          <rect x="175" y="150" width="50" height="40" rx="8" fill="#d4bcaf"/>
          {/* Green Plant */}
          <path d="M70 180C70 140 90 120 90 100C90 120 110 140 110 180Z" fill="#4d6b52"/>
          <rect x="80" y="180" width="20" height="25" fill="#a36b48"/>
        </svg>
      );
    case 'בוהימי':
      return (
        <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#fdf8f2"/>
          <path d="M0 180H400V250H0Z" fill="#dfd0c1"/>
          <path d="M0 0H400V180H0Z" fill="#f2eae1"/>
          {/* Macrame / Wall hanging */}
          <path d="M150 30L250 30L220 90L180 90Z" fill="#c49a6c"/>
          {/* Rattan Chair */}
          <circle cx="200" cy="130" r="45" stroke="#8a5a36" strokeWidth="6" fill="#f7f1eb"/>
          <rect x="175" y="150" width="50" height="40" rx="8" fill="#d4bcaf"/>
          {/* Green Plant */}
          <path d="M70 180C70 140 90 120 90 100C90 120 110 140 110 180Z" fill="#4d6b52"/>
          <rect x="80" y="180" width="20" height="25" fill="#a36b48"/>
        </svg>
      );
    case 'מינימל':
      return (
        <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#ffffff"/>
          <path d="M0 190H400V250H0Z" fill="#f0ede6"/>
          <path d="M0 0H400V190H0Z" fill="#faf8f5"/>
          {/* Low platform sofa */}
          <rect x="90" y="145" width="220" height="30" rx="4" fill="#d9d2c9"/>
          <rect x="110" y="115" width="180" height="40" rx="4" fill="#e8e2d8"/>
          {/* Simple floor lamp */}
          <line x1="320" y1="20" x2="320" y2="190" stroke="#332219" strokeWidth="2"/>
          <path d="M305 20H335L320 40Z" fill="#332219"/>
        </svg>
      );
    case 'סקנדינבי':
      return (
        <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#f6f8f7"/>
          <path d="M0 185H400V250H0Z" fill="#dfd7cb"/>
          <path d="M0 0H400V185H0Z" fill="#edf1ee"/>
          {/* Light wood sofa with grey cushions */}
          <rect x="95" y="130" width="210" height="55" rx="8" fill="#c49a6c"/>
          <rect x="105" y="115" width="190" height="35" rx="6" fill="#8c9690"/>
          <line x1="115" y1="185" x2="115" y2="200" stroke="#5c4033" strokeWidth="6"/>
          <line x1="285" y1="185" x2="285" y2="200" stroke="#5c4033" strokeWidth="6"/>
          {/* Wooden Round Table */}
          <ellipse cx="200" cy="190" rx="45" ry="15" fill="#d4bcaf"/>
          <line x1="175" y1="190" x2="170" y2="210" stroke="#8a5a36" strokeWidth="4"/>
          <line x1="225" y1="190" x2="230" y2="210" stroke="#8a5a36" strokeWidth="4"/>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="250" fill="#f5f0eb"/>
          <path d="M0 180H400V250H0Z" fill="#d4bcaf"/>
          <rect x="100" y="100" width="200" height="80" rx="8" fill="#5c4033"/>
        </svg>
      );
  }
};