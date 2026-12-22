import type { HeroId } from '../data/heroes';

interface IconProps {
  className?: string;
  size?: number;
}

export function HeroIcon({ id, className = '', size = 28 }: { id: HeroId; className?: string; size?: number }) {
  switch (id) {
    case 'hasan-tahsin':
      // Newspaper & fountain pen nib
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="7" width="19" height="22" rx="3" fill="#FFF" stroke="currentColor" strokeWidth="2.1" />
          <line x1="10" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <line x1="10" y1="16.5" x2="18" y2="16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
          <line x1="10" y1="20.5" x2="17" y2="20.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
          <line x1="10" y1="24.5" x2="16" y2="24.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
          <path d="M29.5 8.5L22 24.5L19.5 29L24.5 26.8L32 10.8L29.5 8.5Z" fill="#FEF2F2" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M28 11.5L30.5 13.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'yoruk-ali-efe':
      // Traditional Efe hat (börklü fes) with tassel & star
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M9 21L12.5 9.5H23.5L27 21H9Z" fill="#B91C1C" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M7.5 21.5C11 23.8 25 23.8 28.5 21.5L27.5 25.5C23.5 27.5 12.5 27.5 8.5 25.5L7.5 21.5Z" fill="#FDE68A" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 10L25 13.5C27.5 14.8 29 17.5 29 20.5V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="29" cy="24" r="2.2" fill="#B91C1C" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="18" cy="15.5" r="2.2" fill="#FEF3C7" />
        </svg>
      );
    case 'asker-saime':
      // Sealed dispatch letter & star emblem
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="10" width="26" height="18" rx="3" fill="#FFF" stroke="currentColor" strokeWidth="2.1" />
          <path d="M6.5 11.5L18 20.5L29.5 11.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="19.5" r="4.5" fill="#CCFBF1" stroke="currentColor" strokeWidth="1.8" />
          <path d="M18 16.9L18.7 18.6L20.5 18.7L19.1 19.9L19.5 21.6L18 20.7L16.5 21.6L16.9 19.9L15.5 18.7L17.3 18.6L18 16.9Z" fill="currentColor" />
        </svg>
      );
    case 'serife-baci':
      // Kağnı wooden oxcart wheel & winter snowflake
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="21" r="9.5" fill="#FEF3C7" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="16" cy="21" r="3" fill="#FFF" stroke="currentColor" strokeWidth="2" />
          <line x1="16" y1="11.5" x2="16" y2="18" stroke="currentColor" strokeWidth="1.9" />
          <line x1="16" y1="24" x2="16" y2="30.5" stroke="currentColor" strokeWidth="1.9" />
          <line x1="6.5" y1="21" x2="13" y2="21" stroke="currentColor" strokeWidth="1.9" />
          <line x1="19" y1="21" x2="25.5" y2="21" stroke="currentColor" strokeWidth="1.9" />
          <path d="M27.5 6.5V13.5M24 10H31M25.2 7.7L29.8 12.3M29.8 7.7L25.2 12.3" stroke="#1D4ED8" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'tayyar-rahmiye':
      // Turkish crescent flag soaring with swift wing lines
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <line x1="9" y1="6.5" x2="9" y2="30.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10 8H29L25.5 14L29 20H10V8Z" fill="#C81D25" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="17" cy="14" r="3.4" fill="#FFF" />
          <circle cx="18.3" cy="14" r="2.7" fill="#C81D25" />
          <path d="M13 24.5C17 22.8 22 22.8 27 24.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M15.5 28C19 26.8 22.5 26.8 25.5 28" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'sutcu-imam':
      // Classic Anatolian milk pitcher & crescent light
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M13 9H21L20 13.5C23 15.5 24.5 19.5 24 24C23.7 27 21 29.5 17 29.5C13 29.5 10.3 27 10 24C9.5 19.5 11 15.5 14 13.5L13 9Z" fill="#FFF" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M22.5 16.5C26 16.5 27.5 18.8 27.5 21.5C27.5 24.2 25.5 25.8 23.2 25.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <line x1="12" y1="9" x2="22" y2="9" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M14 21.5C15.5 20.4 18.5 20.4 20 21.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          <circle cx="27.5" cy="9.5" r="2.6" fill="#FDE68A" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'sahin-bey':
      // Shield of defense with crescent star
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M18 5L29 9.5V17.5C29 24.2 24.2 28.8 18 31.2C11.8 28.8 7 24.2 7 17.5V9.5L18 5Z" fill="#FFEDD5" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M18 9.2L25.2 12.2V17.3C25.2 21.8 22 25.2 18 27.1C14 25.2 10.8 21.8 10.8 17.3V12.2L18 9.2Z" fill="#FFF" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M18 13.5L19.3 16.5L22.5 16.7L20 18.8L20.8 22L18 20.2L15.2 22L16 18.8L13.5 16.7L16.7 16.5L18 13.5Z" fill="currentColor" />
        </svg>
      );
    case 'ali-saip-bey':
      // Flag with olive branch / star compass
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="11" fill="#DCFCE7" stroke="currentColor" strokeWidth="2.1" />
          <polygon points="18,9.5 20.5,16 26.5,18 20.5,20 18,26.5 15.5,20 9.5,18 15.5,16" fill="#FFF" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="18" cy="18" r="2.2" fill="currentColor" />
        </svg>
      );
  }
}

export function IstiklalMadalyasi({ size = 148, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size * 1.28}
      viewBox="0 0 180 230"
      fill="none"
      className={className}
      role="img"
      aria-label="Kırmızı şeritli İstiklâl Madalyası"
    >
      <defs>
        <linearGradient id="medalGold" x1="40" y1="90" x2="140" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCE588" />
          <stop offset="45%" stopColor="#E6A928" />
          <stop offset="100%" stopColor="#B8760E" />
        </linearGradient>
        <linearGradient id="ribbonRed" x1="90" y1="0" x2="90" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="70%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#881313" />
        </linearGradient>
        <radialGradient id="medalInner" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#FFF3B0" />
          <stop offset="70%" stopColor="#DFA020" />
          <stop offset="100%" stopColor="#A86909" />
        </radialGradient>
      </defs>

      {/* Red Ribbon */}
      <path d="M52 10H128V98L90 122L52 98V10Z" fill="url(#ribbonRed)" stroke="#7F1D1D" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="64" y="10" width="52" height="90" fill="#EF4444" opacity="0.2" />
      {/* Gold top clasp bar */}
      <rect x="46" y="4" width="88" height="12" rx="4" fill="url(#medalGold)" stroke="#925A0A" strokeWidth="2" />
      {/* Subtle fold lines */}
      <path d="M52 80L90 105L128 80" stroke="#7F1D1D" strokeWidth="2" opacity="0.45" />
      {/* Suspension ring */}
      <rect x="78" y="114" width="24" height="14" rx="5" fill="none" stroke="url(#medalGold)" strokeWidth="5" />
      <circle cx="90" cy="127" r="7" fill="url(#medalGold)" stroke="#925A0A" strokeWidth="2" />

      {/* Outer oval wreath / rays */}
      <ellipse cx="90" cy="176" rx="48" ry="51" fill="url(#medalGold)" stroke="#8A5409" strokeWidth="2.8" />
      <ellipse cx="90" cy="176" rx="40" ry="43" fill="url(#medalInner)" stroke="#9C600C" strokeWidth="1.6" />

      {/* Laurel leaves left & right */}
      <g stroke="#8A5409" strokeWidth="1.2" fill="#FDE68A" opacity="0.9">
        <path d="M56 172C53 166 56 160 61 162C61 167 59 171 56 172Z" />
        <path d="M58 186C54 181 56 174 61 175C62 180 61 185 58 186Z" />
        <path d="M64 198C59 194 59 187 64 187C66 192 66 196 64 198Z" />
        <path d="M124 172C127 166 124 160 119 162C119 167 121 171 124 172Z" />
        <path d="M122 186C126 181 124 174 119 175C118 180 119 185 122 186Z" />
        <path d="M116 198C121 194 121 187 116 187C114 192 114 196 116 198Z" />
      </g>

      {/* Sunburst rays behind crescent */}
      <g stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" opacity="0.75">
        <line x1="90" y1="143" x2="90" y2="152" />
        <line x1="74" y1="147" x2="78" y2="155" />
        <line x1="106" y1="147" x2="102" y2="155" />
        <line x1="65" y1="158" x2="72" y2="163" />
        <line x1="115" y1="158" x2="108" y2="163" />
      </g>

      {/* Crescent and star */}
      <path d="M97 166A15 15 0 1 0 97 190A12 12 0 1 1 97 166Z" fill="#7F1D1D" stroke="#FEF08A" strokeWidth="1.1" />
      <path d="M101 171L102.7 175.4L107.4 175.7L103.8 178.7L104.9 183.3L101 180.7L97.1 183.3L98.2 178.7L94.6 175.7L99.3 175.4L101 171Z" fill="#7F1D1D" stroke="#FEF08A" strokeWidth="0.9" />

      {/* Ribbon text engraving */}
      <text x="90" y="209" textAnchor="middle" fill="#6B3E07" fontSize="9.5" fontWeight="800" letterSpacing="1.2">
        İSTİKLÂL
      </text>
      <text x="90" y="54" textAnchor="middle" fill="#FFF7ED" fontSize="11" fontWeight="800" letterSpacing="1.4" opacity="0.95">
        1920
      </text>
      <circle cx="90" cy="70" r="10" fill="none" stroke="#FEF08A" strokeWidth="1.5" opacity="0.8" />
      <path d="M90 63.5L91.6 67.6L96 67.9L92.6 70.7L93.7 75L90 72.6L86.3 75L87.4 70.7L84 67.9L88.4 67.6L90 63.5Z" fill="#FEF08A" />
    </svg>
  );
}
