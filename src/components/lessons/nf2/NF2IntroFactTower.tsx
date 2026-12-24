import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, HardHat, Play, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface NF2IntroFactTowerProps {
  onNextPhase: () => void;
}

const TOWER_BRICKS = [
  { id: 'b1', text: 'Sunlight helps plants make food.', emoji: '☀️', supportsMain: true },
  { id: 'b2', text: 'Plants also need water.', emoji: '💧', supportsMain: true },
  { id: 'b3', text: 'Leaves collect sunlight.', emoji: '🌿', supportsMain: true },
  { id: 'b4', text: 'My toy train runs on batteries.', emoji: '🚂', supportsMain: false },
];

export const NF2IntroFactTower: React.FC<NF2IntroFactTowerProps> = ({ onNextPhase }) => {
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [wobble, setWobble] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const validBricks = TOWER_BRICKS.filter((b) => b.supportsMain);
  const towerComplete = validBricks.every((b) => placedIds.includes(b.id));

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#1b7f3b', background: '#ecfdf5' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — BUILD THE FACT TOWER</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Facts &amp; Supporting Details Construction Site</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Fact Construction Site! Facts are true information that can be checked or proved. Supporting details give more information about a main fact. Only relevant details hold up the Main Fact Roof! Tap the supporting bricks to build the tower!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* 3 Concept Cards */}
      <div className="concept-chips-grid" style={{ marginTop: 0 }}>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #1b7f3b' }}>
          <div style={{ fontSize: '22px', marginBottom: '4px' }}>📌</div>
          <h3 style={{ fontSize: '16px', fontWeight: 800 }}>What Is a Fact?</h3>
          <p style={{ margin: '4px 0 0', fontSize: '14.5px', color: 'var(--color-muted)' }}>
            Information that is <strong>real</strong> and can be checked or proved in science and nature.
          </p>
        </div>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #0f766e' }}>
          <div style={{ fontSize: '22px', marginBottom: '4px' }}>🧱</div>
          <h3 style={{ fontSize: '16px', fontWeight: 800 }}>Supporting Details</h3>
          <p style={{ margin: '4px 0 0', fontSize: '14.5px', color: 'var(--color-muted)' }}>
            Strong bricks that give <strong>more information</strong> about a main fact.
          </p>
        </div>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #b45309' }}>
          <div style={{ fontSize: '22px', marginBottom: '4px' }}>🎯</div>
          <h3 style={{ fontSize: '16px', fontWeight: 800 }}>Relevant Details</h3>
          <p style={{ margin: '4px 0 0', fontSize: '14.5px', color: 'var(--color-muted)' }}>
            Details must <strong>match the main topic</strong>—unrelated details make a tower wobble!
          </p>
        </div>
      </div>

      {/* Animated Construction Site */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #d97706',
          background: 'linear-gradient(180deg, #e0f2fe 0%, #fef9c3 65%, #fde68a 65%, #fcd34d 100%)',
          padding: '20px',
          margin: '18px 0',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#b45309', color: '#fff', borderRadius: '999px', padding: '4px 14px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
            <HardHat size={15} />
            <span>CONSTRUCTION ZONE · STACK 3 RELEVANT BRICKS</span>
          </span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#1b1238' }}>
            🏗️ Built: {placedIds.length} / {validBricks.length} Bricks
          </span>
        </div>

        <div className="sim-split-grid">
          {/* Left: Brick Palette */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', fontWeight: 800, color: '#78350f' }}>
              Tap detail bricks that support the Main Fact Roof:
            </div>
            {TOWER_BRICKS.map((brick) => {
              const used = placedIds.includes(brick.id);
              return (
                <button
                  key={brick.id}
                  type="button"
                  disabled={used}
                  className={`btn-option ${used ? 'btn-option--correct' : ''}`}
                  onClick={() => {
                    if (brick.supportsMain) {
                      const next = [...placedIds, brick.id];
                      setPlacedIds(next);
                      setFeedback({ ok: true, msg: `🧱 Brick snapped in! "${brick.text}" directly supports how plants grow with sunlight.` });
                      speech.speak(`Good brick! ${brick.text}`);
                    } else {
                      setWobble(true);
                      window.setTimeout(() => setWobble(false), 400);
                      setFeedback({ ok: false, msg: 'Whoa! That brick is about toy trains, NOT plants—it makes the tower wobble!' });
                      speech.speak('Whoa! Toy trains do not support the plant fact. Try another brick!');
                    }
                  }}
                >
                  <span>{brick.emoji} {brick.text}</span>
                  {used && <CheckCircle2 size={18} />}
                </button>
              );
            })}
          </div>

          {/* Right: Main Fact Roof + Supporting Pillar */}
          <div className={wobble ? 'shake-hint' : ''} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
            {/* Roof */}
            <div
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #1b7f3b, #0f766e)',
                color: '#ffffff',
                borderRadius: '22px 22px 8px 8px',
                padding: '14px 16px',
                textAlign: 'center',
                border: '3px solid #14532d',
                boxShadow: '0 8px 18px rgba(20, 83, 45, 0.25)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '11.5px', fontWeight: 800, color: '#bbf7d0' }}>
                🏠 MAIN FACT ROOF
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '17px', fontWeight: 800 }}>
                “Plants need sunlight to grow.”
              </div>
            </div>

            {/* Stacked Bricks */}
            <div style={{ width: '90%', display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '8px' }}>
              {[0, 1, 2].map((slot) => {
                const bid = placedIds[slot];
                const b = TOWER_BRICKS.find((x) => x.id === bid);
                return (
                  <div
                    key={slot}
                    className={b ? 'animate-pop' : ''}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: b ? '2px solid #1b7f3b' : '2px dashed #b45309',
                      background: b ? '#ffffff' : 'rgba(255,255,255,0.55)',
                      textAlign: 'center',
                      fontWeight: 700,
                      fontSize: '14px',
                    }}
                  >
                    {b ? `${b.emoji} ${b.text}` : `Pillar Slot ${slot + 1}`}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {feedback && (
          <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
            {feedback.msg}
          </div>
        )}
        {towerComplete && (
          <div className="feedback-banner feedback-banner--success animate-pop">
            <strong>🏗️ Fact Tower Complete!</strong> Every supporting detail brick helps explain how plants use sunlight and water to grow!
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Read “How Plants Grow”</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
