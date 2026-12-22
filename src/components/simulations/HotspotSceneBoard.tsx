import React from 'react';
import { HotspotSimTask } from '../../types/curriculum';

interface HotspotSceneBoardProps {
  sceneType: HotspotSimTask['sceneType'];
  hotspots: HotspotSimTask['hotspots'];
  visitedIds: string[];
  activeId: string | null;
  onSelectHotspot: (id: string) => void;
}

export const HotspotSceneBoard: React.FC<HotspotSceneBoardProps> = ({
  sceneType,
  hotspots,
  visitedIds,
  activeId,
  onSelectHotspot,
}) => {
  const renderBackground = () => {
    switch (sceneType) {
      case 'underwater-reef':
        return (
          <svg viewBox="0 0 600 320" className="w-full" style={{ borderRadius: '16px' }}>
            <defs>
              <linearGradient id="reefOcean" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="100%" stopColor="#0F766E" />
              </linearGradient>
            </defs>
            <rect width="600" height="320" fill="url(#reefOcean)" />
            <path d="M0 272 Q150 250 320 272 T600 264 L600 320 L0 320 Z" fill="#FDE68A" />
            <path d="M70 280 Q55 215 80 175 Q95 215 86 280 Z" fill="#10B981" />
            <path d="M510 280 Q495 210 520 165 Q535 215 524 280 Z" fill="#34D399" />
            <circle cx="120" cy="70" r="6" fill="#BAE6FD" opacity="0.7" />
            <circle cx="132" cy="48" r="4" fill="#BAE6FD" opacity="0.7" />
            <circle cx="460" cy="60" r="7" fill="#BAE6FD" opacity="0.7" />
            <text x="20" y="34" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#FFFFFF">
              🌊 Coral Reef &amp; Deep Ocean Explorer
            </text>
          </svg>
        );

      case 'plant-growth':
        return (
          <svg viewBox="0 0 600 320" className="w-full" style={{ borderRadius: '16px' }}>
            <rect width="600" height="320" fill="#F0FDF4" />
            <circle cx="520" cy="58" r="32" fill="#FACC15" />
            <rect y="220" width="600" height="100" fill="#78350F" />
            <path d="M95 245 L505 100" stroke="#86EFAC" strokeWidth="4" strokeDasharray="8 6" />
            <text x="20" y="34" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#14532D">
              🌱 Tap Each Growth Stage (1 → 4)
            </text>
          </svg>
        );

      case 'birdhouse-fix':
        return (
          <svg viewBox="0 0 600 320" className="w-full" style={{ borderRadius: '16px' }}>
            <rect width="600" height="320" fill="#FEFCE8" />
            <rect y="245" width="600" height="75" fill="#86EFAC" />
            <rect x="275" y="130" width="22" height="130" fill="#78350F" />
            <g transform="translate(230, 56) rotate(-12 55 55)">
              <rect x="16" y="42" width="80" height="70" rx="8" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
              <polygon points="4,46 56,8 108,46" fill="#DC2626" />
              <circle cx="56" cy="76" r="15" fill="#431407" />
              <path d="M22 60 L44 82 M74 52 L86 92" stroke="#7C2D12" strokeWidth="3" strokeDasharray="4 3" />
            </g>
          </svg>
        );

      case 'magic-forest':
        return (
          <svg viewBox="0 0 600 320" className="w-full" style={{ borderRadius: '16px' }}>
            <rect width="600" height="320" fill="#E0F2FE" />
            <rect y="210" width="600" height="110" fill="#86EFAC" />
            <path d="M260 210 Q330 250 290 320 L420 320 Q450 250 355 210 Z" fill="#38BDF8" opacity="0.8" />
            <circle cx="95" cy="115" r="46" fill="#15803D" />
            <circle cx="495" cy="110" r="46" fill="#0F766E" />
          </svg>
        );

      case 'puppy-park':
        return (
          <svg viewBox="0 0 600 320" className="w-full" style={{ borderRadius: '16px' }}>
            <rect width="600" height="320" fill="#EAF6FF" />
            <circle cx="515" cy="58" r="28" fill="#FCD34D" />
            <rect y="212" width="600" height="108" fill="#86EFAC" />
            <rect x="75" y="185" width="115" height="16" rx="5" fill="#B45309" />
            <circle cx="465" cy="205" r="44" fill="#16A34A" />
          </svg>
        );

      case 'lunchbox-clues':
        return (
          <svg viewBox="0 0 600 320" className="w-full" style={{ borderRadius: '16px' }}>
            <rect width="600" height="320" fill="#FFFBEB" />
            <rect x="60" y="190" width="480" height="100" rx="14" fill="#D97706" />
            <rect x="215" y="118" width="170" height="96" rx="14" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="4" />
            <rect x="234" y="136" width="132" height="60" rx="8" fill="#F8FAFC" />
          </svg>
        );

      case 'craft-desk':
        return (
          <svg viewBox="0 0 600 320" className="w-full" style={{ borderRadius: '16px' }}>
            <rect width="600" height="320" fill="#ECFEFF" />
            <rect x="45" y="150" width="510" height="135" rx="16" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
            <text x="20" y="34" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#0F766E">
              ✂️ Craft Desk — Tap Each Item to Check If Needed
            </text>
          </svg>
        );

      case 'emotion-faces':
      default:
        return (
          <svg viewBox="0 0 600 320" className="w-full" style={{ borderRadius: '16px' }}>
            <rect width="600" height="320" fill="#F5F3FF" />
            <text x="20" y="34" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#5228D6">
              🎭 Tap Each Emotion Face to Read Its Clues
            </text>
          </svg>
        );
    }
  };

  return (
    <div style={{ position: 'relative', borderRadius: '18px', overflow: 'hidden', border: '2px solid var(--color-line)' }}>
      {renderBackground()}

      {hotspots.map((spot) => {
        const visited = visitedIds.includes(spot.id);
        const active = activeId === spot.id;
        return (
          <button
            key={spot.id}
            type="button"
            onClick={() => onSelectHotspot(spot.id)}
            style={{
              position: 'absolute',
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              transform: 'translate(-50%, -50%)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 12px',
              borderRadius: '999px',
              border: active
                ? '2.5px solid #2a0f63'
                : visited
                ? '2px solid #1b7f3b'
                : '2px solid #ffffff',
              background: active ? '#ffc83d' : visited ? '#ecfdf5' : 'rgba(255,255,255,0.95)',
              color: '#1b1238',
              fontFamily: 'var(--font-heading)',
              fontSize: '13px',
              fontWeight: 800,
              boxShadow: '0 8px 18px rgba(27, 18, 56, 0.22)',
              transition: 'transform 0.16s ease',
            }}
          >
            <span style={{ fontSize: '18px' }}>{spot.emoji}</span>
            <span>{spot.label}</span>
            {visited && <span style={{ color: '#1b7f3b' }}>✓</span>}
          </button>
        );
      })}
    </div>
  );
};
