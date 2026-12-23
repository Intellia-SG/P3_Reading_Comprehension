import React from 'react';

export type EmotionId =
  | 'happy'
  | 'sad'
  | 'excited'
  | 'worried'
  | 'surprised'
  | 'angry'
  | 'nervous'
  | 'relieved';

interface AnimatedEmotionAvatarProps {
  emotion: EmotionId;
  shirtColor?: string;
  size?: number;
}

export const AnimatedEmotionAvatar: React.FC<AnimatedEmotionAvatarProps> = ({
  emotion,
  shirtColor = '#6a3cf0',
  size = 190,
}) => {
  const renderBrowsAndEyes = () => {
    switch (emotion) {
      case 'happy':
        return (
          <>
            <path d="M52 54 Q60 48 68 54" stroke="#2A0F63" strokeWidth="2.5" fill="none" />
            <path d="M92 54 Q100 48 108 54" stroke="#2A0F63" strokeWidth="2.5" fill="none" />
            <circle cx="60" cy="64" r="4.2" fill="#1B1238" />
            <circle cx="100" cy="64" r="4.2" fill="#1B1238" />
            <path d="M64 82 Q80 98 96 82" stroke="#9A3412" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </>
        );
      case 'sad':
        return (
          <>
            <path d="M50 56 Q60 50 68 48" stroke="#2A0F63" strokeWidth="2.5" fill="none" />
            <path d="M110 56 Q100 50 92 48" stroke="#2A0F63" strokeWidth="2.5" fill="none" />
            <circle cx="60" cy="66" r="3.8" fill="#1B1238" />
            <circle cx="100" cy="66" r="3.8" fill="#1B1238" />
            <circle cx="65" cy="76" r="3.5" fill="#38BDF8" />
            <path d="M66 90 Q80 78 94 90" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        );
      case 'excited':
        return (
          <>
            <path d="M50 50 Q60 40 70 50" stroke="#2A0F63" strokeWidth="2.8" fill="none" />
            <path d="M90 50 Q100 40 110 50" stroke="#2A0F63" strokeWidth="2.8" fill="none" />
            <circle cx="60" cy="63" r="5" fill="#1B1238" />
            <circle cx="100" cy="63" r="5" fill="#1B1238" />
            <circle cx="62" cy="61" r="1.8" fill="#FFFFFF" />
            <circle cx="102" cy="61" r="1.8" fill="#FFFFFF" />
            <path d="M62 80 Q80 100 98 80 Z" fill="#EF4444" stroke="#9A3412" strokeWidth="2.5" />
          </>
        );
      case 'worried':
        return (
          <>
            <path d="M50 58 Q60 50 68 48" stroke="#2A0F63" strokeWidth="2.5" fill="none" />
            <path d="M110 58 Q100 50 92 48" stroke="#2A0F63" strokeWidth="2.5" fill="none" />
            <circle cx="60" cy="65" r="4" fill="#1B1238" />
            <circle cx="100" cy="65" r="4" fill="#1B1238" />
            <path d="M65 88 Q74 82 80 86 Q86 82 95 88" stroke="#9A3412" strokeWidth="2.8" fill="none" />
          </>
        );
      case 'surprised':
        return (
          <>
            <path d="M50 48 Q60 38 70 48" stroke="#2A0F63" strokeWidth="2.6" fill="none" />
            <path d="M90 48 Q100 38 110 48" stroke="#2A0F63" strokeWidth="2.6" fill="none" />
            <circle cx="60" cy="63" r="5.5" fill="#1B1238" />
            <circle cx="100" cy="63" r="5.5" fill="#1B1238" />
            <ellipse cx="80" cy="86" rx="8" ry="10" fill="#9A3412" />
          </>
        );
      case 'angry':
        return (
          <>
            <line x1="50" y1="50" x2="70" y2="58" stroke="#7F1D1D" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="110" y1="50" x2="90" y2="58" stroke="#7F1D1D" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="60" cy="65" r="4" fill="#1B1238" />
            <circle cx="100" cy="65" r="4" fill="#1B1238" />
            <path d="M64 90 Q80 78 96 90" stroke="#7F1D1D" strokeWidth="3.2" fill="none" />
          </>
        );
      case 'nervous':
        return (
          <>
            <path d="M50 56 Q60 48 68 52" stroke="#2A0F63" strokeWidth="2.5" fill="none" />
            <path d="M110 56 Q100 48 92 52" stroke="#2A0F63" strokeWidth="2.5" fill="none" />
            <circle cx="60" cy="64" r="4.2" fill="#1B1238" />
            <circle cx="100" cy="64" r="4.2" fill="#1B1238" />
            <path d="M64 85 Q70 81 76 85 T88 85 T96 85" stroke="#9A3412" strokeWidth="2.6" fill="none" />
            <path d="M116 42 Q122 36 122 46 Q116 50 116 42 Z" fill="#38BDF8" />
          </>
        );
      case 'relieved':
        return (
          <>
            <path d="M53 64 Q60 69 67 64" stroke="#1B1238" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d="M93 64 Q100 69 107 64" stroke="#1B1238" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d="M68 82 Q80 92 92 82" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <text x="112" y="48" fontSize="16">💨</text>
          </>
        );
    }
  };

  const renderArms = () => {
    if (emotion === 'excited' || emotion === 'happy') {
      return (
        <>
          <path d="M46 116 L24 88" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
          <path d="M114 116 L136 88" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
        </>
      );
    }
    if (emotion === 'angry') {
      return (
        <>
          <path d="M46 118 L72 132" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
          <path d="M114 118 L88 132" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <path d="M46 118 L34 146" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
        <path d="M114 118 L126 146" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
      </>
    );
  };

  return (
    <svg width={size} height={size} viewBox="0 0 160 170" role="img" aria-label={`Character feeling ${emotion}`}>
      <circle cx="80" cy="86" r="74" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="3" />
      <g className={emotion === 'excited' || emotion === 'happy' ? 'stage-bob' : ''}>
        {renderArms()}
        <rect x="48" y="106" width="64" height="52" rx="18" fill={shirtColor} />
        <circle cx="80" cy="68" r="38" fill="#FDBA74" stroke="#F59E0B" strokeWidth="1.5" />
        <path d="M42 62 C42 26, 118 26, 118 62 C108 48, 52 48, 42 62 Z" fill="#2A0F63" />
        {renderBrowsAndEyes()}
      </g>
    </svg>
  );
};
