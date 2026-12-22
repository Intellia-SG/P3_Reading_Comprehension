import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speech } from '../../utils/speech';

export const HeroIllustration: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const handleClickHero = () => {
    speech.speak(
      'Welcome to Intellia360 Primary 3 Reading Comprehension! Explore Narrative stories, Non-fiction passages, and Comprehension Skills.'
    );
  };

  if (!imgError) {
    return (
      <div
        className="interactive-story-frame"
        onClick={handleClickHero}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleClickHero();
        }}
        title="Tap to hear Pip welcome you!"
      >
        <img
          src="/images/hero-p3.jpg"
          alt="Pip the Owl perched beside a glowing Primary 3 storybook"
          className="interactive-story-img"
          onError={() => setImgError(true)}
        />
        <span className="interactive-img-badge">
          <Volume2 size={14} />
          <span>Tap picture to hear Pip</span>
        </span>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 880 280"
      className="w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Primary 3 students and Pip the Owl exploring Narrative, Non-fiction, and Comprehension Skills"
    >
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5F1FF" />
          <stop offset="55%" stopColor="#FFF9EE" />
          <stop offset="100%" stopColor="#EAF4FF" />
        </linearGradient>
      </defs>
      <rect width="880" height="280" rx="18" fill="url(#heroSky)" />
      <text x="440" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill="#2A0F63">
        🦉 Intellia360 · Primary 3 Reading Comprehension
      </text>
    </svg>
  );
};
