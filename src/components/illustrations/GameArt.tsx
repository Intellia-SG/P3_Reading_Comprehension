import React from 'react';

/* 1. Movie Stage Animated Theatre Curtains + Swaying Spotlights (N1 & N2) */
export const StageCurtainsOverlay: React.FC<{ active?: boolean }> = ({ active = true }) => (
  <svg
    viewBox="0 0 600 120"
    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 'auto', pointerEvents: 'none', zIndex: 2 }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="gmVelvet" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7f1d1d" />
        <stop offset="100%" stopColor="#b91c1c" />
      </linearGradient>
      <linearGradient id="gmSpot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
      </linearGradient>
    </defs>
    {active && (
      <>
        <polygon points="150,0 70,120 220,120" fill="url(#gmSpot)" className="gm-spotlight-sway" />
        <polygon points="450,0 380,120 530,120" fill="url(#gmSpot)" className="gm-spotlight-sway" style={{ animationDelay: '1.2s' }} />
      </>
    )}
    {/* Overhead theatre valance */}
    <path
      d="M0,0 L600,0 L600,26 Q555,44 510,26 Q465,44 420,26 Q375,44 330,26 Q285,44 240,26 Q195,44 150,26 Q105,44 60,26 Q30,38 0,28 Z"
      fill="url(#gmVelvet)"
    />
    <path
      d="M0,26 Q30,38 60,26 Q105,44 150,26 Q195,44 240,26 Q285,44 330,26 Q375,44 420,26 Q465,44 510,26 Q555,44 600,26"
      fill="none"
      stroke="#fbbf24"
      strokeWidth="3.5"
    />
    {/* Overhead lights */}
    {[150, 300, 450].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={12} r={8} fill="#1e293b" />
        <circle cx={cx} cy={12} r={4.5} fill="#fde047" />
      </g>
    ))}
  </svg>
);

/* 2. Clean Full-Quality Cartoon Sky Background for Umbrella Catch (N4) */
export const UmbrellaSkyBackdrop: React.FC<{ isPlaying: boolean }> = () => (
  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
    <img
      src="/images/sim-umbrella-sky.jpg"
      alt="Sunny cartoon rainbow meadow sky"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        display: 'block',
      }}
    />
  </div>
);

/* 3. Cute Illustrated Owl Holding Colorful Umbrella (N4) */
export const UmbrellaHeroSvg: React.FC<{ active: boolean; tilt?: number }> = ({ active, tilt = 0 }) => (
  <svg
    viewBox="0 0 150 130"
    width="130"
    height="112"
    style={{
      transform: `rotate(${tilt}deg)`,
      transition: 'transform 0.18s ease-out',
      filter: 'drop-shadow(0 8px 12px rgba(27, 18, 56, 0.25))',
    }}
    aria-hidden="true"
  >
    {/* Umbrella Pole */}
    <rect x="72" y="42" width="5" height="58" rx="2.5" fill="#78350f" />
    <path d="M74.5,100 Q74.5,108 67,108" fill="none" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
    {/* Canopy Panels */}
    <path d="M12,56 Q75,-12 138,56 Q116,46 96,56 Q75,46 54,56 Q34,46 12,56 Z" fill={active ? '#7c3aed' : '#94a3b8'} />
    <path d="M34,56 Q75,2 116,56 Q96,46 75,56 Q54,46 34,56 Z" fill={active ? '#f59e0b' : '#cbd5e1'} />
    <path d="M54,56 Q75,14 96,56 Q75,46 54,56 Z" fill={active ? '#ec4899' : '#e2e8f0'} />
    <circle cx="75" cy="14" r="5" fill="#fde047" />
    {/* Little Owl Character (Pip!) */}
    <g transform="translate(75, 92)">
      <ellipse cx="0" cy="10" rx="22" ry="20" fill="#6d28d9" />
      <ellipse cx="0" cy="14" rx="14" ry="13" fill="#ede9fe" />
      {/* Ear tufts */}
      <polygon points="-16,-5 -22,-16 -8,-10" fill="#5b21b6" />
      <polygon points="16,-5 22,-16 8,-10" fill="#5b21b6" />
      {/* Eyes */}
      <g className="gm-eye-blink">
        <circle cx="-8" cy="2" r="7" fill="#ffffff" />
        <circle cx="8" cy="2" r="7" fill="#ffffff" />
        <circle cx="-7" cy="2" r="3.6" fill="#1e1b4b" />
        <circle cx="7" cy="2" r="3.6" fill="#1e1b4b" />
        <circle cx="-6" cy="0.5" r="1.4" fill="#ffffff" />
        <circle cx="8" cy="0.5" r="1.4" fill="#ffffff" />
      </g>
      {/* Beak */}
      <polygon points="-4,8 4,8 0,14" fill="#f59e0b" />
      {/* Tiny Wing Holding Pole */}
      <path d="M-19,10 Q-28,2 -14,2" fill="#5b21b6" />
      <path d="M19,10 Q28,4 16,2" fill="#5b21b6" />
      {/* Feet */}
      <ellipse cx="-8" cy="29" rx="5" ry="3" fill="#f59e0b" />
      <ellipse cx="8" cy="29" rx="5" ry="3" fill="#f59e0b" />
    </g>
  </svg>
);

/* 4. Animated Escape Room Archway Door & Lock (N5) */
export const EscapeDoorSvg: React.FC<{ unlocked: boolean; problemLocked: boolean; shaking?: boolean }> = ({
  unlocked,
  problemLocked,
  shaking,
}) => (
  <svg viewBox="0 0 260 210" width="240" height="194" aria-hidden="true">
    <defs>
      <linearGradient id="gmDoorWood" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#92400e" />
        <stop offset="100%" stopColor="#78350f" />
      </linearGradient>
      <radialGradient id="gmGlowGold" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Stone Arch */}
    <path d="M35,195 L35,95 A95,90 0 0,1 225,95 L225,195 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="4" />
    <path d="M55,195 L55,98 A75,72 0 0,1 205,98 L205,195 Z" fill={unlocked ? 'url(#gmGlowGold)' : '#1e293b'} />
    {unlocked ? (
      <g className="animate-pop">
        {/* Open door leaf + sparkling exit */}
        <polygon points="55,98 100,112 100,192 55,195" fill="url(#gmDoorWood)" stroke="#451a03" strokeWidth="3" />
        <circle cx="145" cy="115" r="40" fill="#fef9c3" opacity="0.7" />
        <text x="145" y="128" textAnchor="middle" fontSize="38" className="gm-sparkle">✨</text>
        <text x="145" y="162" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#14532d">
          UNLOCKED!
        </text>
      </g>
    ) : (
      <g className={shaking ? 'gm-shake' : ''}>
        {/* Closed Wooden Door */}
        <path d="M55,195 L55,98 A75,72 0 0,1 205,98 L205,195 Z" fill="url(#gmDoorWood)" stroke="#451a03" strokeWidth="3" />
        <line x1="130" y1="26" x2="130" y2="195" stroke="#451a03" strokeWidth="2.5" opacity="0.45" />
        {/* Iron Hinges */}
        <rect x="55" y="106" width="38" height="8" rx="3" fill="#334155" />
        <rect x="55" y="162" width="38" height="8" rx="3" fill="#334155" />
        {/* Center Padlock */}
        <g transform="translate(130, 118)">
          <path
            d="M-16,-14 L-16,-28 A16,16 0 0,1 16,-28 L16,-14"
            fill="none"
            stroke={problemLocked ? '#fbbf24' : '#94a3b8'}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <rect x="-24" y="-16" width="48" height="40" rx="10" fill={problemLocked ? '#f59e0b' : '#475569'} stroke="#1e293b" strokeWidth="3" />
          <circle cx="0" cy="0" r="6" fill="#1e293b" />
          <polygon points="-3,2 3,2 5,15 -5,15" fill="#1e293b" />
        </g>
      </g>
    )}
    {/* Floor threshold */}
    <rect x="20" y="192" width="220" height="12" rx="6" fill="#475569" />
  </svg>
);

/* 5. Expressive Animated Character Face for Mood Mask Studio (N6) */
export const MoodFaceAvatar: React.FC<{ mood: string; size?: number }> = ({ mood, size = 120 }) => {
  const m = mood.toLowerCase();
  const isHappy = m.includes('relief') || m.includes('reliev') || m.includes('proud') || m.includes('excit') || m.includes('happy');
  const isNervous = m.includes('nerv') || m.includes('worr') || m.includes('anx') || m.includes('scared');
  const isJealous = m.includes('jeal') || m.includes('envy') || m.includes('angry') || m.includes('upset');
  const isSad = m.includes('sad') || m.includes('disapp');

  const bg = isJealous ? '#dcfce7' : isNervous ? '#fef3c7' : isSad ? '#dbeafe' : isHappy ? '#fce7f3' : '#ede9fe';
  const ring = isJealous ? '#16a34a' : isNervous ? '#d97706' : isSad ? '#2563eb' : isHappy ? '#db2777' : '#7c3aed';

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill={bg} stroke={ring} strokeWidth="5" />
      {/* Head */}
      <circle cx="60" cy="62" r="34" fill="#fde68a" stroke="#f59e0b" strokeWidth="2.5" />
      {/* Hair */}
      <path d="M26,56 Q34,22 62,24 Q90,26 94,56 Q80,40 60,42 Q38,40 26,56 Z" fill="#4c1d95" />
      {/* Cheeks */}
      <circle cx="40" cy="70" r="6" fill="#fda4af" opacity="0.65" />
      <circle cx="80" cy="70" r="6" fill="#fda4af" opacity="0.65" />
      {/* Eyebrows */}
      {isJealous && (
        <>
          <line x1="38" y1="50" x2="52" y2="55" stroke="#1e1b4b" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="82" y1="50" x2="68" y2="55" stroke="#1e1b4b" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      {isNervous && (
        <>
          <line x1="38" y1="54" x2="52" y2="49" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
          <line x1="82" y1="54" x2="68" y2="49" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {isHappy && (
        <>
          <path d="M39,51 Q46,45 52,50" fill="none" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
          <path d="M68,50 Q74,45 81,51" fill="none" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {/* Eyes */}
      <g className="gm-eye-blink">
        <circle cx="46" cy="60" r={isNervous ? 5.2 : 4.5} fill="#1e1b4b" />
        <circle cx="74" cy="60" r={isNervous ? 5.2 : 4.5} fill="#1e1b4b" />
        <circle cx="47.5" cy="58.5" r="1.5" fill="#ffffff" />
        <circle cx="75.5" cy="58.5" r="1.5" fill="#ffffff" />
      </g>
      {/* Mouth */}
      {isHappy && <path d="M46,74 Q60,88 74,74" fill="none" stroke="#991b1b" strokeWidth="3.5" strokeLinecap="round" />}
      {isNervous && <path d="M47,78 Q53,73 60,78 T73,78" fill="none" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />}
      {isJealous && <path d="M48,79 Q60,72 72,79" fill="none" stroke="#14532d" strokeWidth="3.5" strokeLinecap="round" />}
      {isSad && <path d="M48,81 Q60,72 72,81" fill="none" stroke="#1e3a8a" strokeWidth="3" strokeLinecap="round" />}
      {!isHappy && !isNervous && !isJealous && !isSad && (
        <line x1="50" y1="77" x2="70" y2="77" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
      )}
      {/* Emotion Accent Effects */}
      {isNervous && (
        <path d="M90,46 Q98,58 90,62 Q82,58 90,46 Z" fill="#38bdf8" className="gm-float-slow" />
      )}
      {isHappy && (
        <>
          <text x="16" y="34" fontSize="18" className="gm-sparkle">✨</text>
          <text x="90" y="32" fontSize="15" className="gm-sparkle" style={{ animationDelay: '0.6s' }}>⭐</text>
        </>
      )}
      {isJealous && <text x="88" y="34" fontSize="16" className="gm-float-slow">😤</text>}
      {isSad && <path d="M42,68 Q38,76 42,79 Q46,76 42,68 Z" fill="#38bdf8" className="gm-float-slow" />}
    </svg>
  );
};

/* 6. Deep-Sea / Knowledge Vault Animated Chamber (NF1) */
export const FactVaultBannerSvg: React.FC<{ progressPct: number }> = ({ progressPct }) => (
  <svg viewBox="0 0 640 120" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '18px' }} aria-hidden="true">
    <defs>
      <linearGradient id="gmOceanBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0e7490" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
    </defs>
    <rect width="640" height="120" fill="url(#gmOceanBg)" />
    {/* Light Rays */}
    <polygon points="100,0 160,0 240,120 120,120" fill="#38bdf8" opacity="0.1" className="gm-spotlight-sway" />
    <polygon points="360,0 440,0 520,120 390,120" fill="#2dd4bf" opacity="0.09" className="gm-spotlight-sway" style={{ animationDelay: '1.1s' }} />
    {/* Rising Bubbles */}
    {[70, 180, 310, 480, 580].map((bx, i) => (
      <circle
        key={bx}
        cx={bx}
        cy={95}
        r={5 + (i % 3) * 3}
        fill="none"
        stroke="#bae6fd"
        strokeWidth="2"
        className="gm-bubble-rise"
        style={{ animationDelay: `${i * 0.55}s` }}
      />
    ))}
    {/* Vault Chest */}
    <g transform="translate(52, 24)">
      <rect x="0" y="20" width="76" height="52" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="3.5" />
      <circle cx="38" cy="46" r="14" fill="#0f766e" stroke="#fde047" strokeWidth="3" />
      <rect x="35" y="39" width="6" height="14" rx="2" fill="#fde047" className="gm-portal-spin" />
    </g>
    {/* Progress label */}
    <text x="150" y="54" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="20" fontWeight="800" fill="#f0fdfa">
      Fact Vault Energy: {progressPct}%
    </text>
    <rect x="150" y="68" width="430" height="16" rx="8" fill="#1e293b" />
    <rect x="150" y="68" width={Math.max(12, (430 * progressPct) / 100)} height="16" rx="8" fill="#2dd4bf" style={{ transition: 'width 0.35s ease' }} />
  </svg>
);

/* 7. Temple Roof & Building Pillars (NF2 Fact Vault Builder) */
export const FactTempleSvg: React.FC<{ roofText: string; placedCount: number; targetCount: number; wobbling: boolean }> = ({
  roofText,
  placedCount,
  targetCount,
  wobbling,
}) => (
  <svg
    viewBox="0 0 560 220"
    style={{ width: '100%', height: 'auto', display: 'block' }}
    className={wobbling ? 'gm-wobble' : ''}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="gmRoofGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0f766e" />
        <stop offset="100%" stopColor="#115e59" />
      </linearGradient>
    </defs>
    {/* Sky background */}
    <rect width="560" height="220" rx="18" fill="#ecfeff" />
    <rect x="0" y="182" width="560" height="38" rx="0" fill="#99f6e4" />
    {/* Triangular Main Fact Roof */}
    <polygon points="280,14 40,86 520,86" fill="url(#gmRoofGrad)" stroke="#042f2e" strokeWidth="3.5" />
    <text x="280" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#ffffff">
      {roofText.length > 52 ? roofText.slice(0, 50) + '…' : roofText}
    </text>
    {/* Twin Pillars Slots */}
    {Array.from({ length: Math.max(targetCount, 2) }).map((_, i) => {
      const total = Math.max(targetCount, 2);
      const spacing = 400 / total;
      const x = 80 + spacing * i + spacing / 2 - 44;
      const filled = i < placedCount;
      return (
        <g key={i}>
          <rect
            x={x}
            y={94}
            width={88}
            height={88}
            rx={10}
            fill={filled ? '#14b8a6' : '#e2e8f0'}
            stroke={filled ? '#0f766e' : '#94a3b8'}
            strokeWidth="3"
            strokeDasharray={filled ? undefined : '7 5'}
          />
          {filled ? (
            <>
              <line x1={x + 12} y1={122} x2={x + 76} y2={122} stroke="#0f766e" strokeWidth="2.5" opacity="0.45" />
              <line x1={x + 12} y1={152} x2={x + 76} y2={152} stroke="#0f766e" strokeWidth="2.5" opacity="0.45" />
              <text x={x + 44} y={145} textAnchor="middle" fontSize="26">🧱</text>
            </>
          ) : (
            <text x={x + 44} y={144} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#64748b">
              Pillar {i + 1}
            </text>
          )}
        </g>
      );
    })}
    {/* Solid stone base */}
    <rect x="44" y="180" width="472" height="18" rx="6" fill="#0f766e" />
    {placedCount >= targetCount && (
      <text x="280" y="34" textAnchor="middle" fontSize="20" className="gm-sparkle">⭐</text>
    )}
  </svg>
);

/* 8. Glowing Author Purpose Vortex Portal Icon (NF3) */
export const PurposePortalSvg: React.FC<{ color: string; emoji: string; label: string }> = ({ color, emoji, label }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
    <svg viewBox="0 0 90 90" width="76" height="76" aria-hidden="true">
      <circle cx="45" cy="45" r="40" fill="none" stroke={color} strokeWidth="5" strokeDasharray="14 8" className="gm-portal-spin" />
      <circle cx="45" cy="45" r="30" fill="none" stroke={color} strokeWidth="3" strokeDasharray="9 7" opacity="0.7" className="gm-portal-spin-rev" />
      <circle cx="45" cy="45" r="24" fill={color} opacity="0.18" />
      <text x="45" y="53" textAnchor="middle" fontSize="26">{emoji}</text>
    </svg>
    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 800, color }}>{label}</span>
  </div>
);

/* 9. Adorable Animated Robo-Chef SVG Character + Creations (NF4) */
export const RoboChefSvg: React.FC<{
  mode: 'idle' | 'happy' | 'oops' | 'done';
  creation?: 'sandwich' | 'salad' | 'boat';
}> = ({ mode, creation }) => {
  if (mode === 'done' && creation) {
    return (
      <svg viewBox="0 0 220 175" width="210" height="168" aria-hidden="true" className="animate-pop">
        <circle cx="110" cy="88" r="76" fill="#ecfdf5" stroke="#34d399" strokeWidth="4" />
        {creation === 'sandwich' && (
          <g className="gm-float-slow" transform="translate(46, 48)">
            <rect x="6" y="56" width="116" height="22" rx="8" fill="#d97706" stroke="#92400e" strokeWidth="3" />
            <path d="M4,52 Q20,40 36,52 T68,52 T100,52 T124,52 L124,60 L4,60 Z" fill="#22c55e" />
            <rect x="10" y="38" width="108" height="14" rx="4" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" />
            <rect x="6" y="14" width="116" height="26" rx="12" fill="#f59e0b" stroke="#92400e" strokeWidth="3" />
            <circle cx="38" cy="24" r="2.5" fill="#fef3c7" />
            <circle cx="72" cy="28" r="2.5" fill="#fef3c7" />
          </g>
        )}
        {creation === 'salad' && (
          <g className="gm-float-slow" transform="translate(44, 48)">
            <circle cx="44" cy="40" r="18" fill="#ef4444" />
            <circle cx="80" cy="36" r="17" fill="#facc15" />
            <circle cx="62" cy="28" r="14" fill="#fb7185" />
            <circle cx="94" cy="48" r="13" fill="#4ade80" />
            <path d="M10,48 L122,48 A52,44 0 0,1 10,48 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="3.5" />
          </g>
        )}
        {creation === 'boat' && (
          <g transform="translate(40, 42)">
            <g className="gm-wave-bob">
              <polygon points="70,12 70,64 114,64" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
              <polygon points="66,24 66,64 34,64" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
              <polygon points="18,64 122,64 102,94 38,94" fill="#2563eb" stroke="#1e3a8a" strokeWidth="3" />
            </g>
            <path d="M6,96 Q34,84 62,96 T118,96 T140,96" fill="none" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
        <text x="26" y="42" fontSize="22" className="gm-sparkle">✨</text>
        <text x="172" y="44" fontSize="22" className="gm-sparkle" style={{ animationDelay: '0.5s' }}>⭐</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 200 180"
      width="180"
      height="162"
      className={mode === 'oops' ? 'gm-shake' : 'gm-float-slow'}
      aria-hidden="true"
    >
      {/* Antenna */}
      <line x1="100" y1="28" x2="100" y2="12" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="10" r="8" className="gm-antenna-blink" />
      {/* Chef Hat */}
      <path d="M66,44 Q62,24 84,26 Q98,12 116,26 Q138,24 134,44 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
      {/* Head */}
      <rect x="52" y="42" width="96" height="66" rx="20" fill="#e2e8f0" stroke="#334155" strokeWidth="4" />
      {/* Screen Face */}
      <rect x="64" y="54" width="72" height="42" rx="12" fill="#0f172a" />
      {/* Eyes */}
      {mode === 'oops' ? (
        <g stroke="#f87171" strokeWidth="4" strokeLinecap="round">
          <line x1="78" y1="68" x2="90" y2="80" />
          <line x1="90" y1="68" x2="78" y2="80" />
          <line x1="110" y1="68" x2="122" y2="80" />
          <line x1="122" y1="68" x2="110" y2="80" />
        </g>
      ) : (
        <g className="gm-eye-blink">
          <circle cx="85" cy="73" r="8" fill={mode === 'happy' ? '#4ade80' : '#38bdf8'} />
          <circle cx="115" cy="73" r="8" fill={mode === 'happy' ? '#4ade80' : '#38bdf8'} />
          <circle cx="87" cy="70" r="2.5" fill="#ffffff" />
          <circle cx="117" cy="70" r="2.5" fill="#ffffff" />
        </g>
      )}
      {/* Smile / Mouth */}
      {mode === 'happy' && <path d="M88,84 Q100,93 112,84" fill="none" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />}
      {mode === 'oops' && <ellipse cx="100" cy="87" rx="8" ry="5" fill="#f87171" />}
      {mode === 'idle' && <line x1="89" y1="86" x2="111" y2="86" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />}
      {/* Body */}
      <rect x="64" y="114" width="72" height="50" rx="14" fill="#0ea5e9" stroke="#0369a1" strokeWidth="4" />
      <circle cx="100" cy="138" r="10" fill={mode === 'oops' ? '#f87171' : '#fde047'} />
      {/* Arms */}
      <path d="M64,128 L34,116" stroke="#64748b" strokeWidth="9" strokeLinecap="round" />
      <path d="M136,128 L166,116" stroke="#64748b" strokeWidth="9" strokeLinecap="round" />
      <circle cx="32" cy="115" r="8" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
      <circle cx="168" cy="115" r="8" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
    </svg>
  );
};

/* 10. Glowing Mystical Crystal Ball (CS4 Predictor) */
export const CrystalBallSvg: React.FC<{ label: string; color: string; selected?: boolean; isCorrect?: boolean }> = ({
  label,
  color,
  selected,
  isCorrect,
}) => (
  <svg viewBox="0 0 110 115" width="84" height="88" className={selected ? 'gm-crystal-pulse' : 'gm-float-slow'} aria-hidden="true">
    <defs>
      <radialGradient id={`gmBall-${label.replace(/\W/g, '')}`} cx="35%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="45%" stopColor={color} stopOpacity="0.72" />
        <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.92" />
      </radialGradient>
    </defs>
    {/* Stand */}
    <ellipse cx="55" cy="98" rx="34" ry="10" fill="#b45309" stroke="#78350f" strokeWidth="2.5" />
    <path d="M28,96 L36,78 L74,78 L82,96 Z" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
    {/* Sphere */}
    <circle
      cx="55"
      cy="48"
      r="38"
      fill={`url(#gmBall-${label.replace(/\W/g, '')})`}
      stroke={selected ? (isCorrect ? '#22c55e' : '#f59e0b') : '#e0e7ff'}
      strokeWidth={selected ? 5 : 2.5}
    />
    {/* Specular shine */}
    <ellipse cx="41" cy="30" rx="11" ry="6" fill="#ffffff" opacity="0.65" transform="rotate(-24 41 30)" />
    {/* Label */}
    <text x="55" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill="#ffffff">
      {label}
    </text>
    {selected && isCorrect && <text x="84" y="24" fontSize="20" className="gm-sparkle">✨</text>}
  </svg>
);

/* 11. Codebreaker Secret Alien Vault Emblem (CS3) */
export const SecretVaultSvg: React.FC<{ unlocked: boolean }> = ({ unlocked }) => (
  <svg viewBox="0 0 110 110" width="84" height="84" aria-hidden="true">
    <circle cx="55" cy="55" r="48" fill={unlocked ? '#ecfdf5' : '#0f172a'} stroke={unlocked ? '#22c55e' : '#8b5cf6'} strokeWidth="5" />
    <circle cx="55" cy="55" r="36" fill="none" stroke={unlocked ? '#10b981' : '#38bdf8'} strokeWidth="3" strokeDasharray="12 6" className={unlocked ? '' : 'gm-portal-spin'} />
    <rect x="40" y="50" width="30" height="24" rx="6" fill={unlocked ? '#22c55e' : '#a855f7'} />
    <path
      d={unlocked ? 'M46,50 L46,38 A9,9 0 0,1 66,34' : 'M46,50 L46,40 A9,9 0 0,1 64,40 L64,50'}
      fill="none"
      stroke={unlocked ? '#15803d' : '#e0f2fe'}
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <circle cx="55" cy="62" r="3.5" fill="#ffffff" />
  </svg>
);

/* 12. Animated CASE CLOSED Stamp Seal (CS6) */
export const CaseClosedStampSvg: React.FC = () => (
  <div className="gm-stamp-slam" style={{ display: 'inline-block' }}>
    <svg viewBox="0 0 220 90" width="190" height="78" aria-label="Case Closed!">
      <rect x="6" y="8" width="208" height="74" rx="14" fill="#fee2e2" stroke="#b91c1c" strokeWidth="6" />
      <rect x="14" y="16" width="192" height="58" rx="9" fill="none" stroke="#b91c1c" strokeWidth="2.5" strokeDasharray="6 4" />
      <text x="110" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="26" fontWeight="900" fill="#991b1b" letterSpacing="1.5">
        CASE CLOSED!
      </text>
    </svg>
  </div>
);

/* 13. Animated Detective Scanner Icon (CS1) */
export const XRayLensBadgeSvg: React.FC<{ tool: 'highlighter' | 'xray' }> = ({ tool }) => (
  <svg viewBox="0 0 90 90" width="66" height="66" aria-hidden="true">
    <circle cx="40" cy="40" r="28" fill="none" stroke={tool === 'xray' ? '#0ea5e9' : '#eab308'} strokeWidth="3" opacity="0.45" className="gm-sonar-ring" />
    <line x1="56" y1="56" x2="78" y2="78" stroke="#334155" strokeWidth="9" strokeLinecap="round" />
    <circle cx="40" cy="40" r="22" fill={tool === 'xray' ? '#0f172a' : '#fef9c3'} stroke={tool === 'xray' ? '#38bdf8' : '#eab308'} strokeWidth="5" />
    <text x="40" y="48" textAnchor="middle" fontSize="22">{tool === 'xray' ? '🩻' : '🖍️'}</text>
  </svg>
);

/* 14. Glowing Animated Domino Tile Icon (CS5) */
export const DominoChainHeaderSvg: React.FC<{ toppled: boolean }> = ({ toppled }) => (
  <svg viewBox="0 0 260 72" width="220" height="60" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => {
      const angle = toppled ? (i === 4 ? 66 : 58) : 0;
      const delay = `${i * 0.16}s`;
      return (
        <g
          key={i}
          transform={`translate(${28 + i * 44}, 62)`}
          style={{
            transformOrigin: '0 0',
          }}
        >
          <g
            style={{
              transform: `rotate(${angle}deg)`,
              transformOrigin: '0 0',
              transition: `transform 0.35s cubic-bezier(0.22, 1.15, 0.36, 1) ${delay}`,
            }}
          >
            <rect x="-11" y="-50" width="22" height="50" rx="5" fill={i % 2 === 0 ? '#2563eb' : '#f97316'} stroke="#0f172a" strokeWidth="2.5" />
            <line x1="-8" y1="-25" x2="8" y2="-25" stroke="#ffffff" strokeWidth="2" />
            <circle cx="0" cy="-37" r="3.5" fill="#ffffff" />
            <circle cx="0" cy="-13" r="3.5" fill="#ffffff" />
          </g>
        </g>
      );
    })}
    {toppled && <text x="234" y="34" fontSize="22" className="gm-sparkle">💥</text>}
  </svg>
);
