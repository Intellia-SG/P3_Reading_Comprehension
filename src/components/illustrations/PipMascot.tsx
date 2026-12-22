import React from 'react';

interface PipMascotProps {
  size?: number;
  mood?: 'happy' | 'thinking' | 'celebrate';
}

export const PipMascot: React.FC<PipMascotProps> = ({ size = 64, mood = 'happy' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Pip the Owl mascot"
    >
      <circle cx="40" cy="40" r="38" fill="#ECE6FF" stroke="#C9B8FF" strokeWidth="2.5" />
      {/* Graduation / Explorer Cap */}
      <path d="M18 22L40 13L62 22L40 31L18 22Z" fill="#2A0F63" />
      <rect x="27" y="23" width="26" height="6" rx="2" fill="#5228D6" />
      <path d="M58 23V33" stroke="#FFC83D" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="58" cy="34.5" r="2.5" fill="#FFC83D" />
      {/* Owl Body */}
      <ellipse cx="40" cy="52" rx="20" ry="18" fill="#6A3CF0" />
      <ellipse cx="40" cy="55" rx="13" ry="12" fill="#FFF9EE" />
      {/* Wings */}
      <path d="M20 46C15 51 16 60 22 63C24 58 25 51 20 46Z" fill="#5228D6" />
      <path d="M60 46C65 51 64 60 58 63C56 58 55 51 60 46Z" fill="#5228D6" />
      {/* Eyes */}
      <circle cx="32" cy="40" r="7.5" fill="#FFFFFF" stroke="#2A0F63" strokeWidth="1.5" />
      <circle cx="48" cy="40" r="7.5" fill="#FFFFFF" stroke="#2A0F63" strokeWidth="1.5" />
      {mood === 'celebrate' ? (
        <>
          <path d="M29 40Q32 36 35 40" stroke="#1B1238" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M45 40Q48 36 51 40" stroke="#1B1238" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={mood === 'thinking' ? 33.5 : 32.5} cy={mood === 'thinking' ? 38.5 : 40} r="3.2" fill="#1B1238" />
          <circle cx={mood === 'thinking' ? 49.5 : 48.5} cy={mood === 'thinking' ? 38.5 : 40} r="3.2" fill="#1B1238" />
          <circle cx="33.8" cy="38.5" r="1.1" fill="#FFFFFF" />
          <circle cx="49.8" cy="38.5" r="1.1" fill="#FFFFFF" />
        </>
      )}
      {/* Beak */}
      <path d="M37 44L40 49L43 44H37Z" fill="#FFC83D" stroke="#B45309" strokeWidth="1" />
      {/* Little Book */}
      <rect x="29" y="57" width="22" height="12" rx="2.5" fill="#FFC83D" stroke="#B45309" strokeWidth="1.3" />
      <line x1="40" y1="57" x2="40" y2="69" stroke="#B45309" strokeWidth="1.3" />
    </svg>
  );
};
