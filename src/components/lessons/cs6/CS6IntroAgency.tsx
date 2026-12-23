import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS6IntroAgencyProps {
  onNextPhase: () => void;
}

const AGENCY_CLUES = [
  { id: 'c1', emoji: '👣', label: 'Wet footprints near the door' },
  { id: 'c2', emoji: '☂️', label: 'A dripping umbrella' },
  { id: 'c3', emoji: '👟', label: 'Muddy shoes on the mat' },
];

export const CS6IntroAgency: React.FC<CS6IntroAgencyProps> = ({ onNextPhase }) => {
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);

  const allPinned = pinnedIds.length === AGENCY_CLUES.length;

  const pinClue = (id: string, label: string) => {
    if (!pinnedIds.includes(id)) {
      const next = [...pinnedIds, id];
      setPinnedIds(next);
      speech.speak(`Clue pinned: ${label}.`);
      if (next.length === AGENCY_CLUES.length) {
        setRevealed(true);
        speech.speak(
          'All three clues connected! We can conclude: Someone has just come inside from the rain!'
        );
      }
    }
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#b45309', background: '#fef3c7' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE CONCLUSION DETECTIVE AGENCY</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Combining Clues to Draw a Conclusion</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Conclusion Detective Agency! A conclusion is an idea we form after combining information from a passage with clues and what we already know. Notice we are figuring out what ALREADY happened from clues—not predicting the future!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Formula Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px', marginBottom: '18px' }}>
        {[
          { emoji: '📌', title: '1. Text Clues', desc: 'Details and evidence already in the passage.' },
          { emoji: '🧠', title: '2. What I Know', desc: 'Real-life knowledge you already have.' },
          { emoji: '🎯', title: '3. Conclusion', desc: 'The smart idea supported by ALL clues!' },
        ].map((c) => (
          <div
            key={c.title}
            style={{
              borderRadius: '16px',
              border: '2px solid #fde68a',
              background: '#fffbeb',
              padding: '13px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', color: '#92400e', marginBottom: '4px' }}>
              {c.emoji} {c.title}
            </div>
            <div style={{ fontSize: '13px', color: '#451a03', fontWeight: 600 }}>{c.desc}</div>
          </div>
        ))}
      </div>

      {/* Detective Office Corkboard */}
      <div
        style={{
          borderRadius: '22px',
          border: '6px solid #78350f',
          background: 'linear-gradient(135deg, #d97706 0%, #b45309 55%, #92400e 100%)',
          padding: '22px',
          color: '#ffffff',
          marginBottom: '18px',
          boxShadow: 'inset 0 0 28px rgba(0,0,0,0.22)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#fef3c7' }}>
            🕵️ DETECTIVE CORKBOARD · TAP ALL 3 EVIDENCE CARDS TO CONNECT WITH RED STRING
          </div>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '12.5px',
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.2)',
            }}
          >
            Connected: {pinnedIds.length}/3
          </span>
        </div>

        {/* 3 Evidence Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px', position: 'relative' }}>
          {AGENCY_CLUES.map((clue) => {
            const pinned = pinnedIds.includes(clue.id);
            return (
              <button
                key={clue.id}
                type="button"
                onClick={() => pinClue(clue.id, clue.label)}
                style={{
                  position: 'relative',
                  textAlign: 'center',
                  background: pinned ? '#fef9c3' : '#fffbeb',
                  color: '#451a03',
                  borderRadius: '14px',
                  border: pinned ? '3px solid #dc2626' : '2px dashed #92400e',
                  padding: '18px 14px',
                  cursor: pinned ? 'default' : 'pointer',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                  transform: pinned ? 'rotate(0deg)' : 'rotate(-1.5deg)',
                  transition: 'all 0.22s ease',
                }}
              >
                <div
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: pinned ? '#dc2626' : '#78350f',
                    margin: '0 auto 8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.35)',
                  }}
                />
                <div style={{ fontSize: '30px', marginBottom: '6px' }}>{clue.emoji}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px' }}>
                  {pinned ? '✓ ' : ''}{clue.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Red String SVG Connector */}
        {pinnedIds.length > 0 && (
          <svg viewBox="0 0 600 44" className="w-full" style={{ marginTop: '6px', display: 'block' }} aria-hidden="true">
            {pinnedIds.includes('c1') && <line x1="100" y1="2" x2="300" y2="40" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />}
            {pinnedIds.includes('c2') && <line x1="300" y1="2" x2="300" y2="40" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />}
            {pinnedIds.includes('c3') && <line x1="500" y1="2" x2="300" y2="40" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />}
            <circle cx="300" cy="40" r="6" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
          </svg>
        )}

        {/* Revealed Conclusion Card */}
        <div
          style={{
            marginTop: '8px',
            background: allPinned && revealed ? '#f0fdf4' : 'rgba(255,255,255,0.16)',
            color: allPinned && revealed ? '#166534' : '#fef3c7',
            borderRadius: '16px',
            padding: '16px',
            border: allPinned && revealed ? '2.5px solid #16a34a' : '1.5px dashed rgba(255,255,255,0.5)',
            textAlign: 'center',
          }}
        >
          {allPinned && revealed ? (
            <div className="animate-pop">
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#15803d', marginBottom: '4px' }}>
                <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                CONCLUSION UNLOCKED!
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 800 }}>
                “Someone has just come inside from the rain!”
              </div>
            </div>
          ) : (
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '15px' }}>
              ❓ What can we conclude? Tap all 3 evidence cards above to connect the red strings!
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Go to Story: The Empty Lunchbox</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
