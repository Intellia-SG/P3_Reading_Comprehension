import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS4IntroObservatoryProps {
  onNextPhase: () => void;
}

const CLUE_PILLARS = [
  {
    id: 'story',
    emoji: '📖',
    title: 'Story Clues',
    detail: 'Warnings, objects, and small hints hidden in earlier sentences.',
  },
  {
    id: 'actions',
    emoji: '🏃',
    title: 'Character Actions',
    detail: 'What a character grabs, carries, or decides to do right before a change.',
  },
  {
    id: 'weather',
    emoji: '⛈️',
    title: 'Weather Clues',
    detail: 'Dark clouds, fierce wind, hot sun, or falling rain that affect what happens next.',
  },
  {
    id: 'outcomes',
    emoji: '🔮',
    title: 'Possible Outcomes',
    detail: 'Logical events that could naturally happen next—not wild, random guesses!',
  },
];

export const CS4IntroObservatory: React.FC<CS4IntroObservatoryProps> = ({ onNextPhase }) => {
  const [checkedClues, setCheckedClues] = useState<Record<string, boolean>>({});
  const [pickedPrediction, setPickedPrediction] = useState<number | null>(null);

  const clue1Done = !!checkedClues['c1'];
  const clue2Done = !!checkedClues['c2'];
  const bothCluesChecked = clue1Done && clue2Done;

  const toggleClue = (key: string, narration: string) => {
    setCheckedClues((prev) => ({ ...prev, [key]: true }));
    speech.speak(narration);
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#be185d', background: '#fce7f3' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE PREDICTION OBSERVATORY</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Using Clues to Predict Outcomes</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Prediction Observatory! A prediction is a smart guess about what might happen next using clues from what we have already read—not a random guess!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* 4 Prediction Clue Pillars */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '10px', marginBottom: '18px' }}>
        {CLUE_PILLARS.map((p) => (
          <div
            key={p.id}
            style={{
              borderRadius: '16px',
              border: '2px solid #fbcfe8',
              background: '#fdf2f8',
              padding: '13px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', color: '#9d174d', marginBottom: '4px' }}>
              {p.emoji} {p.title}
            </div>
            <div style={{ fontSize: '13px', color: '#334155', fontWeight: 600 }}>{p.detail}</div>
          </div>
        ))}
      </div>

      {/* Imaginative Observatory with Glowing Crystal Ball */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #831843',
          background: 'linear-gradient(135deg, #1e1b4b 0%, #581c87 55%, #831843 100%)',
          padding: '22px',
          color: '#ffffff',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px', alignItems: 'center' }}>
          {/* Crystal Ball Visual */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <svg viewBox="0 0 180 180" width="150" height="150" aria-hidden="true">
              <defs>
                <radialGradient id="crystalGlow" cx="40%" cy="35%" r="60%">
                  <stop offset="0%" stopColor={bothCluesChecked ? '#fef08a' : '#f0abfc'} />
                  <stop offset="55%" stopColor={bothCluesChecked ? '#38bdf8' : '#a855f7'} />
                  <stop offset="100%" stopColor="#312e81" />
                </radialGradient>
              </defs>
              <g transform="translate(90, 78)">
                <g className="stage-bob">
                  <circle cx="0" cy="0" r="54" fill="url(#crystalGlow)" stroke="#fbcfe8" strokeWidth="3" />
                  <ellipse cx="-18" cy="-20" rx="14" ry="8" fill="#ffffff" opacity="0.45" />
                  <text x="0" y="10" textAnchor="middle" fontSize="34">
                    {bothCluesChecked ? '☔' : '🔮'}
                  </text>
                </g>
              </g>
              <rect x="48" y="138" width="84" height="18" rx="8" fill="#f59e0b" />
              <rect x="38" y="152" width="104" height="14" rx="6" fill="#b45309" />
            </svg>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#fbcfe8', marginTop: '4px' }}>
              {bothCluesChecked ? 'CRYSTAL BALL CHARGED WITH CLUES!' : 'TAP BOTH CLUES FIRST TO CHARGE THE CRYSTAL BALL'}
            </div>
          </div>

          {/* Clue Explorer + Weather/Umbrella Scenario */}
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#fde047', marginBottom: '6px' }}>
              🔭 OBSERVATORY CASE EXAMPLE
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.12)',
                borderRadius: '14px',
                padding: '13px 15px',
                border: '1.5px solid rgba(255,255,255,0.25)',
                fontSize: '16px',
                lineHeight: 1.65,
                marginBottom: '12px',
              }}
            >
              &ldquo;Heavy <strong>dark grey clouds</strong> roll across the sky, and a girl walks quickly down the street holding an <strong>umbrella</strong>.&rdquo;
            </div>

            <div style={{ display: 'grid', gap: '8px', marginBottom: '12px' }}>
              <button
                type="button"
                onClick={() => toggleClue('c1', 'Weather Clue: Dark grey clouds usually mean rain is coming soon!')}
                style={{
                  textAlign: 'left',
                  padding: '10px 13px',
                  borderRadius: '12px',
                  border: clue1Done ? '2px solid #fde047' : '1.5px solid rgba(255,255,255,0.3)',
                  background: clue1Done ? '#fef9c3' : 'rgba(255,255,255,0.1)',
                  color: clue1Done ? '#713f12' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                }}
              >
                <Eye size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                {clue1Done ? '✓ Weather Clue Explored: Dark clouds mean rain is coming soon!' : 'Tap to inspect Weather Clue: "Dark grey clouds"'}
              </button>

              <button
                type="button"
                onClick={() => toggleClue('c2', 'Character Action Clue: Carrying an umbrella prepares for getting wet in rain!')}
                style={{
                  textAlign: 'left',
                  padding: '10px 13px',
                  borderRadius: '12px',
                  border: clue2Done ? '2px solid #fde047' : '1.5px solid rgba(255,255,255,0.3)',
                  background: clue2Done ? '#fef9c3' : 'rgba(255,255,255,0.1)',
                  color: clue2Done ? '#713f12' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                }}
              >
                <Eye size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                {clue2Done ? '✓ Character Clue Explored: She has an umbrella ready to open!' : 'Tap to inspect Action Clue: "Holding an umbrella"'}
              </button>
            </div>
          </div>
        </div>

        {/* Reveal Question After Exploring Clues */}
        <div
          style={{
            marginTop: '14px',
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: '16px',
            padding: '16px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15.5px', marginBottom: '10px' }}>
            {bothCluesChecked
              ? '🔮 Both clues ready! Ask the Crystal Ball: What might happen next?'
              : '🔒 Explore both clues above to reveal your prediction options!'}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
            {[
              { text: 'It will start raining and the girl will open her umbrella.', ok: true },
              { text: 'Snowmen will appear on a hot sunny beach.', ok: false },
              { text: 'The girl will use the umbrella to row a boat in the sky.', ok: false },
            ].map((opt, idx) => (
              <button
                key={opt.text}
                type="button"
                disabled={!bothCluesChecked}
                onClick={() => {
                  setPickedPrediction(idx);
                  if (opt.ok) {
                    speech.speak(
                      'Smart prediction! Dark clouds plus carrying an umbrella point logically to rain coming next!'
                    );
                  }
                }}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: '11px',
                  border:
                    pickedPrediction === idx
                      ? opt.ok
                        ? '2px solid #16a34a'
                        : '2px solid #dc2626'
                      : '1.5px solid #cbd5e1',
                  background:
                    pickedPrediction === idx
                      ? opt.ok
                        ? '#dcfce7'
                        : '#fee2e2'
                      : '#f8fafc',
                  fontWeight: 700,
                  fontSize: '13.5px',
                  opacity: bothCluesChecked ? 1 : 0.55,
                  cursor: bothCluesChecked ? 'pointer' : 'not-allowed',
                }}
              >
                {opt.text}
              </button>
            ))}
          </div>

          {pickedPrediction !== null && (
            <div
              className="animate-pop"
              style={{
                marginTop: '10px',
                padding: '10px 12px',
                borderRadius: '10px',
                background: pickedPrediction === 0 ? '#dcfce7' : '#fef3c7',
                color: pickedPrediction === 0 ? '#166534' : '#92400e',
                fontWeight: 700,
                fontSize: '13.5px',
              }}
            >
              {pickedPrediction === 0 ? (
                <span>
                  <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                  Logical Prediction! Dark clouds + umbrella point to rain—predictions use evidence, even though writers can sometimes surprise us later!
                </span>
              ) : (
                '💡 Careful! That is a wild guess that does not fit dark clouds and an umbrella.'
              )}
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Go to Story: The Kite Stuck in a Tree</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
