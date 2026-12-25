import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Home, Layers, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { speech } from '../utils/speech';

interface HeaderProps {
  currentView: 'home' | 'topics' | 'topic' | 'all-lessons' | 'lesson';
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGoHome: () => void;
  onGoTopics: () => void;
  onGoBack: () => void;
  onGoAllLessons: () => void;
  onRequestResetAll: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  soundEnabled,
  onToggleSound,
  onGoHome,
  onGoTopics,
  onGoBack,
  onGoAllLessons,
  onRequestResetAll,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return speech.subscribeSpeaking(setIsSpeaking);
  }, []);

  return (
    <header className="aeis-header">
      <div className="aeis-header-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={onGoHome}
          aria-label="Go to Intellia360 Primary 3 Reading Comprehension Home"
        >
          <span className="brand-badge">360</span>
          <span>
            <span className="brand-text-title">Intellia360 · P3 English</span>
            <span className="brand-text-sub">AEIS PREPARATION</span>
          </span>
        </button>

        <nav className="aeis-nav" aria-label="P3 Reading Comprehension Navigation">
          {currentView !== 'home' && (
            <button type="button" className="nav-pill-btn" onClick={onGoBack}>
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>
          )}

          <button
            type="button"
            className={`nav-pill-btn ${currentView === 'home' ? 'nav-pill-btn--active' : ''}`}
            onClick={onGoHome}
          >
            <Home size={16} />
            <span>Home</span>
          </button>

          <button
            type="button"
            className={`nav-pill-btn ${currentView === 'topics' || currentView === 'topic' ? 'nav-pill-btn--active' : ''}`}
            onClick={onGoTopics}
            title="View the 3 Main Topics"
          >
            <Layers size={16} />
            <span>Topics</span>
          </button>

          <button
            type="button"
            className={`nav-pill-btn ${currentView === 'all-lessons' ? 'nav-pill-btn--active' : ''}`}
            onClick={onGoAllLessons}
          >
            <BookOpen size={16} />
            <span>All Lessons</span>
          </button>

          <button
            type="button"
            className="nav-pill-btn nav-pill-btn--reset"
            onClick={onRequestResetAll}
            title="Reset all saved lesson progress"
          >
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            className={`nav-pill-btn ${soundEnabled ? 'nav-pill-btn--sound-on' : 'nav-pill-btn--sound-off'} ${
              isSpeaking && soundEnabled ? 'speaking-pulse' : ''
            }`}
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            title={isSpeaking ? 'Click to stop voice playback' : 'Toggle voice narration'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>{!soundEnabled ? 'Sound Off' : isSpeaking ? 'Speaking…' : 'Sound On'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
