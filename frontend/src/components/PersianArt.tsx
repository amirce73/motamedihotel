import React from 'react';
import { useApp } from '../context/AppContext';

export const GirihDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 my-6 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent opacity-50" />
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="text-[var(--accent-gold)] shrink-0">
      <path
        d="M18 2L22 14L34 18L22 22L18 34L14 22L2 18L14 14L18 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="18" cy="18" r="4.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="1.5" fill="currentColor" />
    </svg>
    <div className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent opacity-50" />
  </div>
);

export const BrandLogo: React.FC<{ className?: string }> = ({
  className = 'w-20 aspect-[16/9]',
}) => {
  const { lang } = useApp();
  const src = lang === 'fa' ? '/logo/persian-logo.jpg' : '/logo/english-logo.jpg';
  const alt =
    lang === 'fa'
      ? 'لوگوی خانه تاریخی معتمدی (ملاباشی)'
      : 'Motamedi Historic House Logo';

  return (
    <div
      className={`relative overflow-hidden rounded-[50%] shrink-0 ring-1 ring-[var(--accent-gold)]/55 shadow-sm select-none ${className}`}
      style={{ backgroundColor: lang === 'fa' ? '#253194' : '#0f1278' }}
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        className="w-full h-full object-cover scale-[1.04]"
        style={{ clipPath: 'ellipse(49% 48.5% at 50% 50%)' }}
      />
    </div>
  );
};

export const ShamsaSeal: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" opacity="0.7" />
    <path
      d="M32 6L37 22L54 18L42 32L54 46L37 42L32 58L27 42L10 46L22 32L10 18L27 22L32 6Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="currentColor"
      fillOpacity="0.1"
    />
    <circle cx="32" cy="32" r="9" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="32" cy="32" r="3" fill="currentColor" />
  </svg>
);

export const ArchitecturalPlate: React.FC<{
  variant:
    | 'orosi'
    | 'howz'
    | 'ayeneh'
    | 'monajem'
    | 'shahneshin'
    | 'orosi-suite'
    | 'monajem-suite'
    | 'howz-suite'
    | 'aghd'
    | 'birthday'
    | 'gala'
    | 'formalite'
    | 'arch-shadow'
    | 'orosi-prism'
    | 'lantern-reflection'
    | 'mirror-hall'
    | 'courtyard-dusk';
  className?: string;
}> = ({ variant, className = '' }) => {
  const { theme } = useApp();
  const isNight = theme === 'night';

  const palettes: Record<string, { bg1: string; bg2: string; accent: string; gem1: string; gem2: string }> = {
    orosi: {
      bg1: isNight ? '#111a2b' : '#3a281d',
      bg2: isNight ? '#1e2c44' : '#6e4c31',
      accent: '#e0ac4b',
      gem1: '#1b8a8a',
      gem2: '#a83434',
    },
    howz: {
      bg1: isNight ? '#0c1824' : '#d8c5a8',
      bg2: isNight ? '#142a3b' : '#b7976e',
      accent: '#2eb8b8',
      gem1: '#0d6e6e',
      gem2: '#e0ac4b',
    },
    ayeneh: {
      bg1: isNight ? '#171b2e' : '#342b28',
      bg2: isNight ? '#262d47' : '#5e4f47',
      accent: '#f0d48f',
      gem1: '#9ad5d5',
      gem2: '#d9a441',
    },
    monajem: {
      bg1: isNight ? '#070c17' : '#1b263b',
      bg2: isNight ? '#13203b' : '#304363',
      accent: '#f3c15a',
      gem1: '#2eb8b8',
      gem2: '#e9d8a6',
    },
    formalite: {
      bg1: isNight ? '#19141d' : '#4e3429',
      bg2: isNight ? '#2d2332' : '#9c6e4e',
      accent: '#f2d08a',
      gem1: '#e8dcc8',
      gem2: '#1b8a8a',
    },
    aghd: {
      bg1: isNight ? '#1a1625' : '#4a3525',
      bg2: isNight ? '#2c2238' : '#8d6442',
      accent: '#f3c86c',
      gem1: '#f5efe6',
      gem2: '#2eb8b8',
    },
    birthday: {
      bg1: isNight ? '#131d2d' : '#382a24',
      bg2: isNight ? '#1f3149' : '#7a5843',
      accent: '#e6a84c',
      gem1: '#c85548',
      gem2: '#33b5b5',
    },
    gala: {
      bg1: isNight ? '#0d1522' : '#2a221c',
      bg2: isNight ? '#1d2d44' : '#574435',
      accent: '#e0ac4b',
      gem1: '#2eb8b8',
      gem2: '#d49a3a',
    },
  };

  const p = palettes[variant] || palettes[variant.split('-')[0]] || palettes.orosi;

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(155deg, ${p.bg1} 0%, ${p.bg2} 100%)`,
      }}
    >
      <svg
        viewBox="0 0 600 450"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${variant}`} cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor={p.accent} stopOpacity="0.45" />
            <stop offset="65%" stopColor={p.gem1} stopOpacity="0.14" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`arch-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={p.accent} stopOpacity="0.85" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <rect width="600" height="450" fill={`url(#glow-${variant})`} />

        {/* Subtle geometric architectural grid */}
        <g stroke={p.accent} strokeOpacity="0.14" strokeWidth="1" fill="none">
          <path d="M0 90H600M0 180H600M0 270H600M0 360H600" />
          <path d="M120 0V450M240 0V450M360 0V450M480 0V450" />
        </g>

        {/* Outer Persian Pointed Arch */}
        <path
          d="M90 450 V215 C90 120 210 55 300 32 C390 55 510 120 510 215 V450"
          fill="none"
          stroke={`url(#arch-${variant})`}
          strokeWidth="2.5"
        />
        <path
          d="M120 450 V225 C120 142 222 86 300 66 C378 86 480 142 480 225 V450"
          fill="rgba(0,0,0,0.18)"
          stroke={p.accent}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {(variant === 'orosi' || variant === 'orosi-suite' || variant === 'orosi-prism') && (
          <g>
            {/* Orosi Stained Glass Rosette */}
            <circle cx="300" cy="200" r="95" fill={p.gem1} fillOpacity="0.22" stroke={p.accent} strokeWidth="2" />
            <circle cx="300" cy="200" r="65" fill={p.gem2} fillOpacity="0.28" stroke={p.accent} strokeWidth="1.4" />
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 300 200)`}>
                <ellipse cx="300" cy="200" rx="92" ry="26" fill="none" stroke={p.accent} strokeOpacity="0.65" strokeWidth="1.2" />
                <polygon
                  points="300,115 314,155 300,195 286,155"
                  fill={deg % 60 === 0 ? p.gem1 : p.gem2}
                  fillOpacity="0.55"
                  stroke={p.accent}
                  strokeWidth="0.9"
                />
              </g>
            ))}
            <circle cx="300" cy="200" r="18" fill={p.accent} fillOpacity="0.85" />
            {/* Projected light beams on carpet */}
            <polygon points="210,295 390,295 470,450 130,450" fill={p.gem1} fillOpacity="0.16" />
            <polygon points="255,295 345,295 395,450 205,450" fill={p.accent} fillOpacity="0.18" />
          </g>
        )}

        {(variant === 'howz' || variant === 'howz-suite' || variant === 'lantern-reflection' || variant === 'courtyard-dusk') && (
          <g>
            {/* Turquoise Howz Pool Perspective */}
            <polygon
              points="180,290 420,290 500,440 100,440"
              fill={p.gem1}
              fillOpacity="0.72"
              stroke={p.accent}
              strokeWidth="2.5"
            />
            <polygon points="205,305 395,305 462,425 138,425" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
            {/* Fountain & Water Ripples */}
            <ellipse cx="300" cy="355" rx="46" ry="12" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.2" />
            <ellipse cx="300" cy="355" rx="82" ry="20" fill="none" stroke={p.accent} strokeOpacity="0.35" strokeWidth="1" />
            <path d="M300 355 V315 M300 315 C290 325 280 335 275 350 M300 315 C310 325 320 335 325 350" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.6" fill="none" />
            {/* Hanging Brass Lantern */}
            <line x1="300" y1="66" x2="300" y2="145" stroke={p.accent} strokeWidth="1.5" />
            <polygon points="282,155 318,155 326,188 300,210 274,188" fill={p.accent} fillOpacity="0.75" stroke="#fff7df" strokeWidth="1.2" />
            <circle cx="300" cy="180" r="36" fill={p.accent} fillOpacity="0.22" />
          </g>
        )}

        {(variant === 'monajem' || variant === 'monajem-suite') && (
          <g>
            {/* Brass Astrolabe & Celestial Chart */}
            <circle cx="300" cy="210" r="108" fill="none" stroke={p.accent} strokeWidth="2" />
            <circle cx="300" cy="210" r="88" fill="none" stroke={p.accent} strokeDasharray="4 6" strokeWidth="1.4" />
            <circle cx="300" cy="210" r="56" fill={p.gem1} fillOpacity="0.16" stroke={p.gem1} strokeWidth="1.4" />
            <circle cx="332" cy="186" r="42" fill="none" stroke={p.accent} strokeOpacity="0.7" strokeWidth="1.2" />
            <line x1="175" y1="210" x2="425" y2="210" stroke={p.accent} strokeOpacity="0.55" strokeWidth="1" />
            <line x1="300" y1="85" x2="300" y2="335" stroke={p.accent} strokeOpacity="0.55" strokeWidth="1" />
            {/* Constellation dots */}
            {[
              [220, 140],
              [370, 130],
              [410, 260],
              [195, 270],
              [300, 125],
              [332, 186],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={idx === 4 ? 4 : 2.5} fill="#fff3cf" />
            ))}
          </g>
        )}

        {(variant === 'ayeneh' || variant === 'mirror-hall' || variant === 'shahneshin') && (
          <g>
            {/* Ayeneh-kari diamond mirror facets */}
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2, 3, 4, 5].map((col) => {
                const x = 165 + col * 54;
                const y = 135 + row * 52;
                return (
                  <polygon
                    key={`${row}-${col}`}
                    points={`${x},${y - 20} ${x + 22},${y} ${x},${y + 20} ${x - 22},${y}`}
                    fill={row % 2 === col % 2 ? p.accent : p.gem1}
                    fillOpacity={0.14 + ((row + col) % 3) * 0.08}
                    stroke={p.accent}
                    strokeOpacity="0.48"
                    strokeWidth="0.9"
                  />
                );
              })
            )}
            <circle cx="300" cy="235" r="46" fill={p.accent} fillOpacity="0.22" />
          </g>
        )}

        {(variant === 'formalite' || variant === 'arch-shadow') && (
          <g>
            {/* Poetic Couple Silhouette Beneath Qajar Arch */}
            <ellipse cx="300" cy="215" rx="115" ry="145" fill={p.accent} fillOpacity="0.18" />
            {/* Groom silhouette */}
            <path
              d="M262 415 L268 300 C268 278 278 268 286 268 C295 268 302 278 302 300 L306 415 Z"
              fill={isNight ? '#0a0f18' : '#241812'}
              fillOpacity="0.88"
            />
            <circle cx="285" cy="248" r="14" fill={isNight ? '#0a0f18' : '#241812'} fillOpacity="0.88" />
            {/* Bride silhouette with flowing silk gown */}
            <path
              d="M304 418 C298 370 308 320 314 282 C316 270 326 266 334 270 C342 274 345 292 352 330 C362 372 384 402 410 418 Z"
              fill={p.gem1}
              fillOpacity="0.92"
              stroke={p.accent}
              strokeWidth="1.2"
            />
            <circle cx="326" cy="252" r="13" fill={isNight ? '#0a0f18' : '#241812'} fillOpacity="0.88" />
            {/* Veil arc */}
            <path d="M332 246 C362 256 382 310 388 378" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.5" />
          </g>
        )}

        {(variant === 'aghd' || variant === 'birthday' || variant === 'gala') && (
          <g>
            {/* Antique Mirror & Candelabra Sofreh composition */}
            <ellipse cx="300" cy="215" rx="64" ry="88" fill={p.gem1} fillOpacity="0.22" stroke={p.accent} strokeWidth="3" />
            <ellipse cx="300" cy="215" rx="52" ry="74" fill="none" stroke={p.accent} strokeOpacity="0.6" strokeWidth="1" />
            {/* Left & Right Candelabras */}
            {[205, 395].map((cx) => (
              <g key={cx}>
                <line x1={cx} y1="245" x2={cx} y2="345" stroke={p.accent} strokeWidth="2.5" />
                <path d={`M${cx - 22} 345 H${cx + 22}`} stroke={p.accent} strokeWidth="3" />
                <circle cx={cx} cy="235" r="7" fill="#fff0b8" />
                <circle cx={cx} cy="235" r="22" fill={p.accent} fillOpacity="0.28" />
              </g>
            ))}
            {/* Silk table drape */}
            <path d="M135 350 Q300 325 465 350 V450 H135 Z" fill={p.gem1} fillOpacity="0.32" stroke={p.accent} strokeOpacity="0.5" />
          </g>
        )}
      </svg>
    </div>
  );
};

