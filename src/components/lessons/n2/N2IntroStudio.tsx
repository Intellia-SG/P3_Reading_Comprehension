import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Play, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface N2IntroStudioProps {
  onNextPhase: () => void;
}

const CAST_ITEMS = [
  {
    id: 'leo',
    emoji: '👦',
    name: 'Leo',
    role: 'Main Character (Person)',
    badgeColor: '#6a3cf0',
    detail: 'Leo is the MAIN CHARACTER—the story follows what he does from start to finish!',
  },
  {
    id: 'max',
    emoji: '🐶',
    name: 'Max the Puppy',
    role: 'Supporting Character (Animal)',
    badgeColor: '#1f5fbf',
    detail: 'Animals can be characters too! Max is a SUPPORTING CHARACTER who joins Leo’s adventure.',
  },
  {
    id: 'mrs-tan',
    emoji: '👩‍🏫',
    name: 'Coach Mei',
    role: 'Supporting Character (Person)',
    badgeColor: '#0f766e',
    detail: 'Coach Mei is a supporting character who cheers Leo on and helps in the story.',
  },
  {
    id: 'ball',
    emoji: '⚽',
    name: 'Red Football',
    role: 'Story Object (Not a Character)',
    badgeColor: '#b45309',
    detail: 'Objects like a ball or backpack are props, NOT characters—unless they magically talk and act!',
  },
];

const BACKGROUNDS = [
  {
    id: 'school',
    emoji: '🏫',
    name: 'School',
    gradient: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)',
    border: '#60a5fa',
    detail: 'Setting: At Sunshine School on a Monday morning.',
  },
  {
    id: 'park',
    emoji: '🌳',
    name: 'Park',
    gradient: 'linear-gradient(135deg, #dcfce7 0%, #f0fdf4 100%)',
    border: '#34d399',
    detail: 'Setting: In Sunny Park on a bright Saturday afternoon.',
  },
  {
    id: 'beach',
    emoji: '🏖️',
    name: 'Beach',
    gradient: 'linear-gradient(135deg, #fef3c7 0%, #e0f2fe 100%)',
    border: '#fbbf24',
    detail: 'Setting: By the sandy beach during school holidays.',
  },
  {
    id: 'forest',
    emoji: '🌲',
    name: 'Forest',
    gradient: 'linear-gradient(135deg, #ccfbf1 0%, #d1fae5 100%)',
    border: '#0f766e',
    detail: 'Setting: Deep inside a quiet green forest at sunrise.',
  },
  {
    id: 'home',
    emoji: '🏡',
    name: 'Home',
    gradient: 'linear-gradient(135deg, #fce7f3 0%, #fff1f2 100%)',
    border: '#f472b6',
    detail: 'Setting: Inside a cosy home kitchen on a rainy evening.',
  },
];

export const N2IntroStudio: React.FC<N2IntroStudioProps> = ({ onNextPhase }) => {
  const [selectedCastId, setSelectedCastId] = useState<string>('leo');
  const [selectedBgId, setSelectedBgId] = useState<string>('park');
  const [q1Pick, setQ1Pick] = useState<number | null>(null);
  const [q2Pick, setQ2Pick] = useState<number | null>(null);

  const activeCast = CAST_ITEMS.find((c) => c.id === selectedCastId) ?? CAST_ITEMS[0];
  const activeBg = BACKGROUNDS.find((b) => b.id === selectedBgId) ?? BACKGROUNDS[1];

  const handleListenIntro = () => {
    speech.speak(
      'Welcome to Meet the Story Cast! Characters are the people or animals in a story. A main character leads the story, while supporting characters help along the way. Setting tells us where and when the story happens, like a school, park, beach, forest, or home.'
    );
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#1f5fbf' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — MEET THE STORY CAST</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Animated Story Studio: Cast &amp; Settings</h2>
        </div>

        <button type="button" className="btn-listen" onClick={handleListenIntro}>
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Clear Concept Cards */}
      <div className="concept-chips-grid" style={{ marginTop: 0 }}>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #6a3cf0' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>🌟</div>
          <h3 style={{ fontSize: '16.5px', fontWeight: 800 }}>Main &amp; Supporting Characters</h3>
          <p style={{ margin: '4px 0 0', fontSize: '14.5px', color: 'var(--color-muted)' }}>
            Characters are the <strong>people or animals</strong> in a story. The <strong>main character</strong> leads the story; <strong>supporting characters</strong> appear with them.
          </p>
        </div>

        <div className="concept-chip-card" style={{ borderLeft: '5px solid #0f766e' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>🗺️</div>
          <h3 style={{ fontSize: '16.5px', fontWeight: 800 }}>Setting (Where &amp; When)</h3>
          <p style={{ margin: '4px 0 0', fontSize: '14.5px', color: 'var(--color-muted)' }}>
            Setting tells us <strong>where</strong> the story takes place (school, park, beach, forest, home) and <strong>when</strong> it happens (morning, rainy day).
          </p>
        </div>

        <div className="concept-chip-card" style={{ borderLeft: '5px solid #b45309' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>⚽</div>
          <h3 style={{ fontSize: '16.5px', fontWeight: 800 }}>Objects Are Props</h3>
          <p style={{ margin: '4px 0 0', fontSize: '14.5px', color: 'var(--color-muted)' }}>
            Things like a football, bag, or bridge are <strong>story objects</strong>, not characters!
          </p>
        </div>
      </div>

      {/* Interactive Animated Story Studio Stage */}
      <div
        style={{
          borderRadius: '22px',
          border: '2.5px solid #1f5fbf',
          background: activeBg.gradient,
          padding: '20px',
          margin: '18px 0',
          transition: 'background 0.35s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <span
            style={{
              background: '#1f5fbf',
              color: '#ffffff',
              borderRadius: '999px',
              padding: '4px 12px',
              fontFamily: 'var(--font-heading)',
              fontSize: '12.5px',
              fontWeight: 800,
            }}
          >
            🎬 LIVE STUDIO PREVIEW · {activeBg.emoji} {activeBg.name.toUpperCase()}
          </span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 700, color: '#1b1238' }}>
            Tap characters &amp; backgrounds below to test!
          </span>
        </div>

        {/* Character Stage Row */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.88)',
            borderRadius: '18px',
            padding: '16px',
            border: '1.5px solid rgba(255,255,255,0.95)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-around',
            gap: '14px',
          }}
        >
          {CAST_ITEMS.map((item) => {
            const active = item.id === selectedCastId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedCastId(item.id);
                  speech.speak(`${item.name}. ${item.role}. ${item.detail}`);
                }}
                className={active ? 'stage-bob' : ''}
                style={{
                  minWidth: '140px',
                  padding: '12px 14px',
                  borderRadius: '16px',
                  border: active ? `2.5px solid ${item.badgeColor}` : '1.5px solid var(--color-line)',
                  background: active ? '#ffffff' : '#faf8ff',
                  boxShadow: active ? '0 10px 20px rgba(27, 18, 56, 0.14)' : 'none',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '38px', lineHeight: 1.1 }}>{item.emoji}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '14.5px', fontWeight: 800, marginTop: '6px' }}>
                  {item.name}
                </div>
                <div
                  style={{
                    marginTop: '4px',
                    fontSize: '11.5px',
                    fontWeight: 800,
                    color: item.badgeColor,
                  }}
                >
                  {item.role}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Character Reveal Banner */}
        <div
          style={{
            marginTop: '12px',
            background: '#fff9ee',
            border: '1.5px solid #f3e6c8',
            borderRadius: '14px',
            padding: '10px 14px',
            fontSize: '15.5px',
          }}
        >
          <strong>
            {activeCast.emoji} {activeCast.name} ({activeCast.role}):
          </strong>{' '}
          {activeCast.detail}
        </div>

        {/* 5 Background Switcher */}
        <div style={{ marginTop: '14px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, marginBottom: '8px', color: '#1b1238' }}>
            🖼️ Tap a Setting Background to Switch the Studio:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {BACKGROUNDS.map((bg) => {
              const active = bg.id === selectedBgId;
              return (
                <button
                  key={bg.id}
                  type="button"
                  className="nav-pill-btn"
                  style={{
                    background: active ? '#1f5fbf' : '#ffffff',
                    borderColor: active ? '#1f5fbf' : bg.border,
                    color: active ? '#ffffff' : '#1b1238',
                  }}
                  onClick={() => {
                    setSelectedBgId(bg.id);
                    speech.speak(`${bg.name}. ${bg.detail}`);
                  }}
                >
                  <span>{bg.emoji}</span>
                  <span>{bg.name}</span>
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: '8px', fontSize: '14.5px', fontWeight: 700, color: '#1b1238' }}>
            {activeBg.detail}
          </div>
        </div>
      </div>

      {/* 2 Quick Check Questions */}
      <div
        style={{
          background: '#f7f4ff',
          border: '2px solid #d9cffb',
          borderRadius: '18px',
          padding: '18px',
          marginBottom: '20px',
        }}
      >
        <div className="eyebrow-pill">🎯 Studio Quick Check</div>
        <p style={{ margin: '0 0 14px', fontSize: '17px', fontWeight: 700 }}>
          Read this mini-scene: <em>“On Saturday morning, Leo raced his puppy Max across Sunny Park while Coach Mei timed them.”</em>
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
          <div style={{ background: '#ffffff', borderRadius: '14px', padding: '14px', border: '1.5px solid var(--color-line)' }}>
            <h4 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '10px' }}>1. Who is the main character?</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {['Leo', 'Sunny Park', 'Saturday morning'].map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  className={`btn-option ${
                    q1Pick === idx ? (idx === 0 ? 'btn-option--correct' : 'btn-option--wrong') : ''
                  }`}
                  style={{ padding: '9px 12px', fontSize: '15px' }}
                  onClick={() => {
                    setQ1Pick(idx);
                    speech.speak(idx === 0 ? 'Correct! Leo is the main character.' : 'Remember: a character is a person or animal, not a place or time!');
                  }}
                >
                  <span>{opt}</span>
                  {q1Pick === idx && idx === 0 && <CheckCircle2 size={16} />}
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '14px', padding: '14px', border: '1.5px solid var(--color-line)' }}>
            <h4 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '10px' }}>2. Where does the story take place?</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {['In a classroom', 'Across Sunny Park', 'On a sandy beach'].map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  className={`btn-option ${
                    q2Pick === idx ? (idx === 1 ? 'btn-option--correct' : 'btn-option--wrong') : ''
                  }`}
                  style={{ padding: '9px 12px', fontSize: '15px' }}
                  onClick={() => {
                    setQ2Pick(idx);
                    speech.speak(idx === 1 ? 'Great! Sunny Park is the setting place.' : 'Check the mini-scene again—where did Leo race Max?');
                  }}
                >
                  <span>{opt}</span>
                  {q2Pick === idx && idx === 1 && <CheckCircle2 size={16} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Story (“The Adventure in the Magic Forest”)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
