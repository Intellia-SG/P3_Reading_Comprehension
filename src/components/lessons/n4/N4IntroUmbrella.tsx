import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, CloudRain, Play, Sparkles, Umbrella, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface N4IntroUmbrellaProps {
  onNextPhase: () => void;
}

interface RaindropItem {
  id: string;
  text: string;
  emoji: string;
  isBeeDetail: boolean;
  revealNote: string;
}

const BEE_RAINDROPS: RaindropItem[] = [
  {
    id: 'd1',
    text: 'Bees make honey.',
    emoji: '🍯',
    isBeeDetail: true,
    revealNote: 'Supporting Detail! Honey is one reason bees are useful to people and bears.',
  },
  {
    id: 'd2',
    text: 'Bees help flowers grow.',
    emoji: '🌸',
    isBeeDetail: true,
    revealNote: 'Supporting Detail! Carrying pollen from blossom to blossom helps fruits and flowers grow.',
  },
  {
    id: 'd3',
    text: 'Bees live in hives.',
    emoji: '🐝',
    isBeeDetail: true,
    revealNote: 'Supporting Detail! Bees work together inside tidy hives.',
  },
  {
    id: 'd4',
    text: 'Bicycles have two wheels.',
    emoji: '🚲',
    isBeeDetail: false,
    revealNote: 'Oops! That raindrop belongs to a Bicycle umbrella, NOT the Bees umbrella!',
  },
];

export const N4IntroUmbrella: React.FC<N4IntroUmbrellaProps> = ({ onNextPhase }) => {
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [selectedDropId, setSelectedDropId] = useState<string | null>(null);
  const [mainIdeaRevealed, setMainIdeaRevealed] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const beeDrops = BEE_RAINDROPS.filter((d) => d.isBeeDetail);
  const allPlaced = beeDrops.every((d) => placedIds.includes(d.id));

  const handleSelectDrop = (drop: RaindropItem) => {
    setSelectedDropId(drop.id);
    speech.speak(`${drop.text} ${drop.revealNote}`);
    if (!drop.isBeeDetail) {
      setFeedback({ ok: false, msg: drop.revealNote });
    } else {
      setFeedback({ ok: true, msg: `Good detail! Now tap the Bees Umbrella below to shelter "${drop.text}".` });
    }
  };

  const handlePlaceUnderUmbrella = (umbrellaType: 'bees' | 'bikes') => {
    if (!selectedDropId) {
      setFeedback({ ok: false, msg: 'Tap a raindrop in the sky first, then tap the matching umbrella!' });
      return;
    }
    const drop = BEE_RAINDROPS.find((d) => d.id === selectedDropId);
    if (!drop) return;

    if (umbrellaType === 'bees' && drop.isBeeDetail) {
      if (!placedIds.includes(drop.id)) {
        const next = [...placedIds, drop.id];
        setPlacedIds(next);
        if (next.length === beeDrops.length) {
          setMainIdeaRevealed(true);
          speech.speak('All three bee details are under the umbrella! Main Idea revealed: Bees are important insects!');
        }
      }
      setSelectedDropId(null);
      setFeedback({ ok: true, msg: `Sheltered under the Bees Umbrella! (${drop.text})` });
    } else if (umbrellaType === 'bikes' && !drop.isBeeDetail) {
      setSelectedDropId(null);
      setFeedback({ ok: true, msg: 'Good sort! "Bicycles have two wheels" goes under the Bicycle umbrella instead.' });
    } else {
      setFeedback({ ok: false, msg: 'Check which topic that raindrop talks about—try the other umbrella!' });
    }
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#b45309', background: '#fef3c7' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE MAIN IDEA UMBRELLA</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>The Main Idea Covers Supporting Details</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'The Main Idea is what a passage is mostly about—just like a big umbrella! Supporting details are the information raindrops that explain the main idea. Tap each raindrop to discover details about bees, then place them under the Bees umbrella!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Clear Concept Row */}
      <div className="concept-chips-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', marginTop: 0 }}>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #6a3cf0' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>☂️</div>
          <h3 style={{ fontSize: '16.5px', fontWeight: 800 }}>Main Idea = The Umbrella</h3>
          <p style={{ margin: '4px 0 0', fontSize: '15px', color: 'var(--color-muted)' }}>
            What the whole passage is <strong>mostly about</strong>. One big idea covers all the details!
          </p>
        </div>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #1f5fbf' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>💧</div>
          <h3 style={{ fontSize: '16.5px', fontWeight: 800 }}>Supporting Details = Raindrops</h3>
          <p style={{ margin: '4px 0 0', fontSize: '15px', color: 'var(--color-muted)' }}>
            Facts and examples that <strong>explain and prove</strong> the main idea.
          </p>
        </div>
      </div>

      {/* Animated Rainy-Day Environment */}
      <div
        style={{
          borderRadius: '22px',
          border: '2.5px solid #1f5fbf',
          background: 'linear-gradient(180deg, #bae6fd 0%, #e0f2fe 65%, #bbf7d0 65%, #86efac 100%)',
          padding: '20px',
          margin: '18px 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#1f5fbf', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
            <CloudRain size={14} />
            <span>TOPIC EXAMPLE: BEES · TAP RAINDROPS &amp; PLACE UNDER UMBRELLA</span>
          </span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#1b1238' }}>
            Sheltered: {placedIds.length} / {beeDrops.length} Bee Details
          </span>
        </div>

        {/* Raindrops in the Sky */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
          {BEE_RAINDROPS.map((drop) => {
            const placed = placedIds.includes(drop.id);
            const selected = selectedDropId === drop.id;
            return (
              <button
                key={drop.id}
                type="button"
                disabled={placed}
                onClick={() => handleSelectDrop(drop)}
                className={!placed ? 'stage-bob' : ''}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 16px',
                  borderRadius: '18px 18px 18px 4px',
                  border: selected ? '2.5px solid #6a3cf0' : placed ? '2px solid #86efac' : '2px solid #38bdf8',
                  background: placed ? '#ecfdf5' : selected ? '#f3efff' : '#ffffff',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '14.5px',
                  fontWeight: 800,
                  color: '#1b1238',
                  opacity: placed ? 0.65 : 1,
                  boxShadow: '0 8px 16px rgba(31, 95, 191, 0.16)',
                }}
              >
                <span>💧</span>
                <span>{drop.emoji} {drop.text}</span>
                {placed && <CheckCircle2 size={16} color="#1b7f3b" />}
              </button>
            );
          })}
        </div>

        {/* Two Interactive Umbrellas */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
          <button
            type="button"
            onClick={() => handlePlaceUnderUmbrella('bees')}
            style={{
              textAlign: 'left',
              background: '#fffbeb',
              border: '2.5px solid #d97706',
              borderRadius: '20px',
              padding: '16px',
              boxShadow: '0 10px 22px rgba(180, 83, 9, 0.18)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <Umbrella size={28} color="#b45309" />
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#b45309', textTransform: 'uppercase' }}>
                  Main Idea Umbrella 1
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '17px', fontWeight: 800, color: '#1b1238' }}>
                  {mainIdeaRevealed ? '🐝 Bees are important insects!' : '🐝 Topic: Bees (Tap to place details)'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {placedIds.map((id) => {
                const d = BEE_RAINDROPS.find((x) => x.id === id);
                return (
                  <div key={id} style={{ background: '#ffffff', borderRadius: '10px', padding: '6px 10px', fontSize: '14px', fontWeight: 700, border: '1px solid #fcd34d' }}>
                    💧 {d?.emoji} {d?.text}
                  </div>
                );
              })}
              {placedIds.length === 0 && (
                <span style={{ fontSize: '13.5px', color: 'var(--color-muted)' }}>
                  Tap a bee detail raindrop above, then tap here!
                </span>
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => handlePlaceUnderUmbrella('bikes')}
            style={{
              textAlign: 'left',
              background: '#ffffff',
              border: '2px solid #94a3b8',
              borderRadius: '20px',
              padding: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <Umbrella size={28} color="#475569" />
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#475569', textTransform: 'uppercase' }}>
                  Main Idea Umbrella 2
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '17px', fontWeight: 800, color: '#1b1238' }}>
                  🚲 Riding bicycles is fun
                </div>
              </div>
            </div>
            <span style={{ fontSize: '13.5px', color: 'var(--color-muted)' }}>
              Does a raindrop talk about bicycles instead of bees? Place it here!
            </span>
          </button>
        </div>

        {/* Reveal Main Idea Banner */}
        <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            className="btn-outline"
            style={{ background: '#ffffff' }}
            onClick={() => {
              setMainIdeaRevealed(true);
              speech.speak('Main Idea revealed! Because bees make honey, help flowers grow, and live in hives, the main idea is: Bees are important insects.');
            }}
          >
            <span>☂️ Reveal Main Idea</span>
          </button>

          {(mainIdeaRevealed || allPlaced) && (
            <div className="feedback-banner feedback-banner--success animate-pop" style={{ margin: 0, flex: 1 }}>
              <strong>☂️ Main Idea Revealed:</strong> <em>“Bees are important insects.”</em> All 3 bee raindrops explain why!
            </div>
          )}
        </div>

        {feedback && !allPlaced && (
          <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
            {feedback.msg}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Story (“The Helpful Little Gardener”)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
