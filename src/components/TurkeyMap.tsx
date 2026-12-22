import React from 'react';
import { Check } from 'lucide-react';
import { HEROES, type HeroData, type HeroId } from '../data/heroes';
import { HeroIcon } from './HeroIcons';

interface TurkeyMapProps {
  placedIds: Set<HeroId>;
  activeHoverTargetId: HeroId | null;
  draggingHeroId: HeroId | null;
  selectedHeroId: HeroId | null;
  justPlacedId: HeroId | null;
  wrongTargetId: HeroId | null;
  onTargetClick: (targetHero: HeroData) => void;
  mapRef: React.RefObject<SVGSVGElement | null>;
}

// Accurate projection from lat/lon:
// x = 65 + (lon - 25.7) * 45.2, y = 60 + (42.1 - lat) * 58.2
// Scale ratio 45.2 / 58.2 = 0.7766 ≈ cos(39°)
const ANATOLIA_PATH = `
  M 222 111
  L 242 114 L 266 117 L 291 118 L 316 112 L 341 98 L 368 80 L 395 72 L 430 68
  L 462 68 L 492 64 L 497 72 L 512 80 L 528 82 L 546 107 L 569 110 L 588 122
  L 616 125 L 639 129 L 672 126 L 699 124 L 735 123 L 764 109 L 781 94
  L 806 94 L 840 92 L 862 114 L 876 134 L 892 152 L 896 176 L 916 188 L 929 203
  L 910 220 L 903 242 L 901 267 L 912 292 L 920 315 L 927 336
  L 892 342 L 860 344 L 819 350 L 792 352 L 767 353 L 738 360 L 705 367
  L 664 374 L 621 367 L 581 374 L 566 382 L 561 402 L 548 416 L 533 424
  L 528 410 L 533 394 L 537 381 L 524 376 L 502 382 L 485 373 L 469 368
  L 449 382 L 435 396 L 414 409 L 387 414 L 368 402 L 350 384 L 323 367
  L 291 364 L 278 380 L 266 400 L 243 403 L 219 379 L 198 371 L 181 365
  L 162 362 L 143 355 L 147 340 L 135 328 L 132 308 L 122 292 L 106 286
  L 92 281 L 103 270 L 130 274 L 118 260 L 112 246 L 114 231 L 109 216
  L 82 212 L 86 198 L 90 185 L 109 162 L 132 162 L 150 156 L 168 161
  L 188 158 L 219 158 L 214 148 L 233 145 L 256 138 L 234 132 L 215 123 Z
`;

const THRACE_PATH = `
  M 94 82
  L 112 72 L 128 66 L 149 69 L 169 73 L 186 85 L 196 98 L 216 111
  L 213 123 L 193 123 L 172 127 L 147 126 L 124 134 L 106 154 L 87 179
  L 82 172 L 96 152 L 82 140 L 89 128 L 93 115 L 91 98 Z
`;

const VAN_LAKE_PATH = `
  M 812 272 C 818 256 842 250 858 248 C 870 247 878 255 873 266
  C 868 278 852 282 835 282 C 821 282 808 281 812 272 Z
`;

const TUZ_LAKE_PATH = `
  M 402 232 C 410 228 418 238 421 254 C 423 269 418 278 408 275
  C 399 272 396 258 397 244 C 397 236 398 233 402 232 Z
`;

const CYPRUS_PATH = `
  M 378 446 C 398 440 422 436 446 426 L 452 429 C 436 441 416 449 390 452 L 378 446 Z
`;

export function TurkeyMap({
  placedIds,
  activeHoverTargetId,
  draggingHeroId,
  selectedHeroId,
  justPlacedId,
  wrongTargetId,
  onTargetClick,
  mapRef,
}: TurkeyMapProps) {
  const isInteracting = Boolean(draggingHeroId || selectedHeroId);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-[#CBD9E6] bg-[#DCEBF5] shadow-[0_8px_28px_rgba(24,52,78,0.08)]">
      {/* Subtle paper-atlas texture overlay */}
      <svg
        ref={mapRef}
        viewBox="0 0 1000 470"
        className="block h-auto w-full select-none"
        role="group"
        aria-label="Türkiye Millî Mücadele Haritası"
      >
        <defs>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CFE3F1" />
            <stop offset="55%" stopColor="#DFEDF6" />
            <stop offset="100%" stopColor="#D3E5F2" />
          </linearGradient>
          <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCF8EF" />
            <stop offset="55%" stopColor="#F8F0E0" />
            <stop offset="100%" stopColor="#F1E5CE" />
          </linearGradient>
          <filter id="landShadow" x="-4%" y="-6%" width="108%" height="114%">
            <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#5B758B" floodOpacity="0.22" />
          </filter>
          <pattern id="seaGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#9BBAD1" strokeWidth="0.45" opacity="0.35" />
          </pattern>
        </defs>

        {/* Sea canvas & subtle cartographic graticule */}
        <rect width="1000" height="470" fill="url(#seaGrad)" />
        <rect width="1000" height="470" fill="url(#seaGrid)" />

        {/* Subtle sea contour wave lines */}
        <g stroke="#92B4CD" strokeWidth="1" fill="none" opacity="0.28">
          <path d="M 30 34 Q 140 24 250 38 T 470 30 T 690 36 T 940 26" />
          <path d="M 10 434 Q 140 422 280 438 T 560 448 T 840 430" />
        </g>

        {/* Distant subtle neighbor landmass silhouettes */}
        <g fill="#E6E1D5" stroke="#CFC7B6" strokeWidth="1" opacity="0.55">
          {/* Balkans / NW */}
          <path d="M 0 0 L 130 0 L 128 66 L 94 82 L 91 98 L 93 115 L 82 140 L 56 135 L 34 148 L 0 130 Z" />
          {/* Caucasus / NE */}
          <path d="M 781 94 L 820 45 L 920 0 L 1000 0 L 1000 205 L 929 203 L 916 188 L 896 176 L 892 152 L 876 134 L 862 114 L 840 92 Z" />
          {/* Iran / Iraq / Syria East-South */}
          <path d="M 929 203 L 1000 205 L 1000 470 L 542 470 L 533 424 L 561 402 L 581 374 L 621 367 L 664 374 L 738 360 L 792 352 L 860 344 L 927 336 L 920 315 L 901 267 L 910 220 Z" />
        </g>

        {/* Cyprus */}
        <path d={CYPRUS_PATH} fill="#EFE6D5" stroke="#C0B196" strokeWidth="1.2" opacity="0.72" />

        {/* Turkey Landmass (Thrace + Anatolia) */}
        <g filter="url(#landShadow)">
          <path d={THRACE_PATH} fill="url(#landGrad)" stroke="#9A866A" strokeWidth="2.1" strokeLinejoin="round" />
          <path d={ANATOLIA_PATH} fill="url(#landGrad)" stroke="#9A866A" strokeWidth="2.1" strokeLinejoin="round" />
        </g>

        {/* Subtle topographic mountain ridges for atlas warmth */}
        <g stroke="#CAB89B" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.55">
          {/* North Anatolian mountains */}
          <path d="M 335 128 l 8 -7 l 8 7 M 370 118 l 8 -7 l 8 7 M 495 112 l 9 -7 l 9 7 M 630 148 l 9 -8 l 9 8 M 685 144 l 9 -8 l 9 8" />
          {/* Taurus mountains */}
          <path d="M 330 338 l 9 -8 l 9 8 M 375 352 l 9 -8 l 9 8 M 425 344 l 9 -8 l 9 8 M 475 332 l 9 -8 l 9 8" />
          {/* Eastern highlands */}
          <path d="M 745 220 l 10 -9 l 10 9 M 780 202 l 11 -10 l 11 10 M 855 188 l 12 -11 l 12 11 M 760 288 l 10 -9 l 10 9" />
        </g>

        {/* Subtle regional tint cues (softly illustrating fronts without spoiling exact city) */}
        <g opacity="0.45">
          <ellipse cx="185" cy="285" rx="68" ry="52" fill="#FEE2E2" opacity="0.32" />
          <ellipse cx="595" cy="340" rx="88" ry="38" fill="#FEF3C7" opacity="0.36" />
        </g>

        {/* İstiklâl Yolu subtle dashed route (İnebolu -> Kastamonu -> Ankara) */}
        <path
          d="M 430 74 Q 422 108 416 142 T 396 198"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="1.9"
          strokeDasharray="4 4"
          opacity="0.45"
        />
        <text
          x="362"
          y="186"
          fill="#1E40AF"
          fontSize="10.5"
          fontWeight="700"
          opacity="0.7"
          textAnchor="end"
        >
          İstiklâl Yolu
        </text>

        {/* Ankara small reference star */}
        <g transform="translate(396, 200)">
          <circle r="4.5" fill="#B91C1C" stroke="#FFF" strokeWidth="1.4" />
          <text x="10" y="4" fill="#6B533E" fontSize="11.5" fontWeight="700">Ankara</text>
        </g>

        {/* Inland Lakes */}
        <path d={TUZ_LAKE_PATH} fill="#C6DFEF" stroke="#8FB2CA" strokeWidth="1.1" />
        <path d={VAN_LAKE_PATH} fill="#C6DFEF" stroke="#8FB2CA" strokeWidth="1.2" />
        <text x="842" y="294" textAnchor="middle" fill="#4A7391" fontSize="9.5" fontWeight="600" opacity="0.8">
          Van Gölü
        </text>

        {/* Sea Labels */}
        <g fill="#45718F" fontSize="14" fontWeight="700" letterSpacing="2.4" opacity="0.62">
          <text x="615" y="46" textAnchor="middle">KARADENİZ</text>
          <text x="275" y="428" textAnchor="middle">AKDENİZ</text>
        </g>
        <text
          x="34"
          y="330"
          textAnchor="middle"
          fill="#45718F"
          fontSize="12"
          fontWeight="700"
          letterSpacing="2"
          opacity="0.58"
          transform="rotate(-90 34 330)"
        >
          EGE DENİZİ
        </text>
        <text x="172" y="146" textAnchor="middle" fill="#45718F" fontSize="8.5" fontWeight="700" opacity="0.65">
          Marmara
        </text>

        {/* Subtle decorative compass rose (top-right over NE corner area -> actually bottom-right sea/margin) */}
        <g transform="translate(932, 405)" opacity="0.72">
          <circle r="24" fill="#F8FAFC" fillOpacity="0.65" stroke="#8AA7BC" strokeWidth="1.2" />
          <polygon points="0,-19 4,-4 0,-7 -4,-4" fill="#B91C1C" />
          <polygon points="0,19 4,4 0,7 -4,4" fill="#64748B" />
          <polygon points="-19,0 -4,-4 -7,0 -4,4" fill="#64748B" />
          <polygon points="19,0 4,-4 7,0 4,4" fill="#64748B" />
          <text x="0" y="-27" textAnchor="middle" fill="#334E68" fontSize="10" fontWeight="800">K</text>
          <text x="0" y="36" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">G</text>
          <text x="-31" y="3.5" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">B</text>
          <text x="31" y="3.5" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">D</text>
        </g>

        {/* Leader lines from exact city anchors to spacious drop circles */}
        <g>
          {HEROES.map((hero) => {
            const isPlaced = placedIds.has(hero.id);
            const isHover = activeHoverTargetId === hero.id;
            const strokeColor = isPlaced ? '#15803D' : isHover ? '#C81D25' : '#64748B';
            return (
              <g key={`leader-${hero.id}`}>
                <line
                  x1={hero.pinX}
                  y1={hero.pinY}
                  x2={hero.targetX}
                  y2={targetLineEndY(hero)}
                  stroke={strokeColor}
                  strokeWidth={isPlaced || isHover ? 2.2 : 1.7}
                  strokeDasharray={isPlaced ? undefined : '4 3'}
                  opacity={isPlaced || isHover ? 0.9 : 0.72}
                />
                {/* Geographic anchor pin dot */}
                <circle
                  cx={hero.pinX}
                  cy={hero.pinY}
                  r={isPlaced ? 5.2 : 4.5}
                  fill={isPlaced ? '#15803D' : '#C81D25'}
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
              </g>
            );
          })}
        </g>

        {/* Spacious, clickable/droppable target circles */}
        <g>
          {HEROES.map((hero) => {
            const isPlaced = placedIds.has(hero.id);
            const isHover = activeHoverTargetId === hero.id;
            const isJustPlaced = justPlacedId === hero.id;
            const isWrong = wrongTargetId === hero.id;

            const labelY = hero.labelPos === 'top' ? hero.targetY - 34 : hero.targetY + 39;

            // Compute pill-free clean text label backing halo for crisp readability on sea or land
            const displayLabel = hero.cityLabel;

            return (
              <g
                key={hero.id}
                data-drop-id={hero.id}
                onClick={() => onTargetClick(hero)}
                className="cursor-pointer outline-none"
                role="button"
                tabIndex={0}
                aria-label={`${hero.cityLabel}${isPlaced ? ` — ${hero.name} yerleştirildi` : ' hedef noktası'}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onTargetClick(hero);
                  }
                }}
              >
                {/* Invisible generous hit area for smartboards & touch */}
                <circle cx={hero.targetX} cy={hero.targetY} r={34} fill="transparent" />

                {/* Expanding confirmation ring */}
                {isJustPlaced && (
                  <circle
                    cx={hero.targetX}
                    cy={hero.targetY}
                    r={26}
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth="4"
                    className="animate-ring-expand"
                    style={{ transformOrigin: `${hero.targetX}px ${hero.targetY}px` }}
                  />
                )}

                {/* Hover / drag active halo */}
                {!isPlaced && (isHover || isInteracting) && (
                  <circle
                    cx={hero.targetX}
                    cy={hero.targetY}
                    r={isHover ? 31 : 27}
                    fill={isHover ? 'rgba(200, 29, 37, 0.14)' : 'rgba(200, 29, 37, 0.05)'}
                    stroke={isHover ? '#C81D25' : '#94A3B8'}
                    strokeWidth={isHover ? 2.4 : 1.3}
                    strokeDasharray={isHover ? undefined : '4 3'}
                  />
                )}

                {/* Main target circle */}
                <g
                  className={isJustPlaced ? 'animate-node-pop' : isWrong ? 'animate-card-shake' : ''}
                  style={{ transformOrigin: `${hero.targetX}px ${hero.targetY}px` }}
                >
                  <circle
                    cx={hero.targetX}
                    cy={hero.targetY}
                    r={23}
                    fill={isPlaced ? '#DCFCE7' : isWrong ? '#FEE2E2' : isHover ? '#FFF1F2' : '#FFFFFF'}
                    stroke={isPlaced ? '#15803D' : isWrong ? '#DC2626' : isHover ? '#C81D25' : '#334E68'}
                    strokeWidth={isPlaced || isHover ? 2.8 : 2.1}
                  />

                  {isPlaced ? (
                    <>
                      <foreignObject
                        x={hero.targetX - 15}
                        y={hero.targetY - 15}
                        width={30}
                        height={30}
                        className="pointer-events-none"
                      >
                        <div className="flex h-full w-full items-center justify-center" style={{ color: hero.accentColor }}>
                          <HeroIcon id={hero.id} size={26} />
                        </div>
                      </foreignObject>
                      {/* Small green check badge */}
                      <circle cx={hero.targetX + 16} cy={hero.targetY - 16} r={8.5} fill="#15803D" stroke="#FFFFFF" strokeWidth="1.8" />
                      <foreignObject
                        x={hero.targetX + 10}
                        y={hero.targetY - 22}
                        width={12}
                        height={12}
                        className="pointer-events-none"
                      >
                        <div className="flex h-full w-full items-center justify-center text-white">
                          <Check size={10} strokeWidth={3.5} />
                        </div>
                      </foreignObject>
                    </>
                  ) : (
                    <circle
                      cx={hero.targetX}
                      cy={hero.targetY}
                      r={6}
                      fill={isHover ? '#C81D25' : '#CBD5E1'}
                    />
                  )}
                </g>

                {/* Crisp City Name Label with white halo stroke for universal legibility */}
                <text
                  x={hero.targetX}
                  y={labelY}
                  textAnchor="middle"
                  fill={isPlaced ? '#14532D' : '#1E293B'}
                  fontSize="12.5"
                  fontWeight="800"
                  stroke="#FFFFFF"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {displayLabel}
                </text>

                {/* Quiet hero name sublabel once placed */}
                {isPlaced && (
                  <text
                    x={hero.targetX}
                    y={hero.labelPos === 'top' ? labelY - 13 : labelY + 13}
                    textAnchor="middle"
                    fill="#15803D"
                    fontSize="10"
                    fontWeight="700"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    paintOrder="stroke"
                  >
                    {hero.name}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

function targetLineEndY(hero: HeroData): number {
  return hero.targetY;
}
