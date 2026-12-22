import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS4KiteStoryProps {
  onNextPhase: () => void;
}

interface KiteScene {
  id: number;
  badge: string;
  title: string;
  text: string;
  narration: string;
  pausePredict?: {
    prompt: string;
    options: { text: string; isLogical: boolean }[];
    clueFeedback: string;
  };
}

const KITE_SCENES: KiteScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · CLEAR BREEZE',
    title: '1. Aarav Flies His Colourful Kite',
    text: 'On Saturday afternoon, Aarav ran laughing across Sunny Meadow Park flying his colourful rainbow diamond kite high into the crisp breeze.',
    narration: 'Scene one... On Saturday afternoon, Aarav ran laughing across Sunny Meadow Park... flying his colourful rainbow kite high into the breeze.',
  },
  {
    id: 2,
    badge: 'SCENE 2 · SUSPENSE PAUSE #1',
    title: '2. A Strong Wind Blows',
    text: 'Suddenly... dark grey clouds rushed overhead, and a strong gust of wind whipped the kite string sideways—straight towards the tallest banyan tree at the edge of the park!',
    narration: 'Scene two... Pause and listen closely... Suddenly, a strong gust of wind whipped the kite string sideways... straight towards the tallest banyan tree! Stop and predict... what might happen next?',
    pausePredict: {
      prompt: '⏸️ PAUSE & PREDICT: Fierce wind is pushing the kite towards tall leafy branches. What might happen next?',
      options: [
        { text: 'The kite will get caught and tangled high up in the tall tree.', isLogical: true },
        { text: 'The tree will grow wings and fly away.', isLogical: false },
      ],
      clueFeedback: 'Clue match! Strong wind blowing straight into tall branches predicts the kite will get stuck in the tree!',
    },
  },
  {
    id: 3,
    badge: 'SCENE 3 · CAUGHT HIGH UP',
    title: '3. The Kite Gets Stuck in a Tall Tree',
    text: 'Snap! Just as predicted, the colourful kite tangled high in the leafy branches—far above Aarav’s reach. He knew pulling hard would rip the thin paper.',
    narration: 'Scene three... Snap! The colourful kite caught high in the leafy branches... far above Aarav’s head. Pulling hard would tear the paper.',
  },
  {
    id: 4,
    badge: 'SCENE 4 · SUSPENSE PAUSE #2',
    title: '4. Aarav Looks for a Way Down',
    text: 'Aarav walked thoughtfully around the trunk looking for a safe way to get his kite down. Just then, his older sister Meera hurried over carrying a long picnic broomstick with a curved handle!',
    narration: 'Scene four... Aarav looked for a safe way to reach the kite... Just then, his older sister Meera hurried over holding a long broomstick! Stop and predict... what might Meera do?',
    pausePredict: {
      prompt: '⏸️ PAUSE & PREDICT: Meera is older, taller, and carrying a long pole. What will probably happen next?',
      options: [
        { text: 'Meera will use the long pole carefully to lift and retrieve Aarav’s kite safely.', isLogical: true },
        { text: 'Meera will bury the kite string in the grass.', isLogical: false },
      ],
      clueFeedback: 'Great clue reading! Having a tall older sister with a long curved pole points to retrieving the kite safely!',
    },
  },
  {
    id: 5,
    badge: 'SCENE 5 · SAFE RESCUE',
    title: '5. Older Sister Helps Retrieve It Safely',
    text: 'Standing safely on the grass, Meera lifted the long pole gently, hooked the kite frame off the branch, and floated Aarav’s kite right back into his waiting hands without a single scratch!',
    narration: 'Scene five... Standing safely on the grass, Meera raised the long pole gently... lifted the kite off the branch... and returned it safely to Aarav without a single scratch!',
  },
];

export const CS4KiteStory: React.FC<CS4KiteStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [pauseAnswers, setPauseAnswers] = useState<Record<number, number>>({});

  const scene = KITE_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = KITE_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < KITE_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderKiteSvg = (id: number) => (
    <svg viewBox="0 0 600 220" className="w-full" style={{ borderRadius: '18px', border: '2px solid #fbcfe8', background: '#fdf2f8' }}>
      <rect width="600" height="165" fill={id === 2 ? '#94a3b8' : '#bae6fd'} />
      <rect y="165" width="600" height="55" fill="#86efac" />

      {/* Tall Banyan Tree on Right */}
      <rect x="445" y="75" width="38" height="100" rx="8" fill="#78350f" />
      <ellipse cx="464" cy="64" rx="95" ry="48" fill="#15803d" />

      {/* Aarav Character */}
      <g transform="translate(120, 130)">
        <circle cx="0" cy="0" r="18" fill="#fed7aa" />
        <rect x="-15" y="18" width="30" height="40" rx="9" fill="#be185d" />
      </g>

      {/* Kite position per scene */}
      {id === 1 && (
        <g transform="translate(260, 62)">
          <g className="stage-bob">
            <polygon points="0,-24 22,0 0,24 -22,0" fill="#f43f5e" stroke="#fde047" strokeWidth="3" />
          </g>
        </g>
      )}
      {id === 2 && (
        <g>
          <path d="M160 65 Q260 40 365 65" fill="none" stroke="#e2e8f0" strokeWidth="5" strokeDasharray="8 6" />
          <g transform="translate(365, 62)">
            <g className="stage-bob">
              <polygon points="0,-22 20,0 0,22 -20,0" fill="#f43f5e" stroke="#fde047" strokeWidth="3" />
            </g>
          </g>
        </g>
      )}
      {(id === 3 || id === 4) && (
        <g transform="translate(450, 58)">
          <polygon points="0,-20 18,0 0,20 -18,0" fill="#f43f5e" stroke="#fde047" strokeWidth="3" />
        </g>
      )}
      {id >= 4 && (
        <g>
          {/* Older Sister Meera */}
          <circle cx="290" cy="116" r="20" fill="#fed7aa" />
          <rect x="272" y="136" width="36" height="46" rx="10" fill="#7c3aed" />
          <line x1="304" y1="142" x2={id === 5 ? 430 : 350} y2={id === 5 ? 72 : 95} stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
      {id === 5 && (
        <g transform="translate(215, 118)">
          <g className="stage-bob">
            <polygon points="0,-20 18,0 0,20 -18,0" fill="#f43f5e" stroke="#fde047" strokeWidth="3" />
          </g>
        </g>
      )}
    </svg>
  );

  const pickedPause = pauseAnswers[scene.id];

  return (
    <div className="story-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#be185d', background: '#fce7f3' }}>
            <span>PHASE 2 · STORY — PAUSE & PREDICT WITH AARAV</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>🪁 The Kite Stuck in a Tree</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-listen" onClick={() => playFrom(sceneIdx, false)}>
            <Volume2 size={16} />
            <span>Read Scene</span>
          </button>

          {!isPlayingAll ? (
            <button
              type="button"
              className="btn-main"
              style={{ minHeight: '38px', padding: '6px 14px', fontSize: '13.5px' }}
              onClick={() => {
                setIsPlayingAll(true);
                playFrom(sceneIdx, true);
              }}
            >
              <Play size={15} />
              <span>Play Story</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '38px', padding: '6px 14px', fontSize: '13.5px' }}
              onClick={() => {
                speech.stop();
                setIsPlayingAll(false);
              }}
            >
              <Pause size={15} />
              <span>Pause</span>
            </button>
          )}
        </div>
      </div>

      {/* 5 Scene Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        {KITE_SCENES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              speech.stop();
              setIsPlayingAll(false);
              setSceneIdx(idx);
            }}
            style={{
              padding: '7px 13px',
              borderRadius: '999px',
              border: sceneIdx === idx ? '2px solid #be185d' : '1.5px solid var(--color-line)',
              background: sceneIdx === idx ? '#fce7f3' : '#ffffff',
              color: sceneIdx === idx ? '#9d174d' : 'var(--color-ink)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            Scene {s.id}{s.pausePredict ? ' ⏸️' : ''}
          </button>
        ))}
      </div>

      {/* Visual Story Scene Card */}
      <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '18px', border: '2px solid #e2e8f0', marginBottom: '18px' }}>
        {renderKiteSvg(scene.id)}

        <div style={{ marginTop: '14px' }}>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-heading)',
              fontSize: '11.5px',
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: '999px',
              background: '#fce7f3',
              color: '#9d174d',
              marginBottom: '6px',
            }}
          >
            {scene.badge}
          </span>
          <h3 style={{ margin: '0 0 8px', fontSize: '21px', fontWeight: 800 }}>{scene.title}</h3>
          <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.75, color: '#0f172a' }}>{scene.text}</p>
        </div>

        {/* Inline Suspense Prediction Pause */}
        {scene.pausePredict && (
          <div
            style={{
              marginTop: '16px',
              background: '#fdf2f8',
              border: '2px solid #f472b6',
              borderRadius: '16px',
              padding: '15px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', color: '#9d174d', marginBottom: '10px' }}>
              {scene.pausePredict.prompt}
            </div>
            <div style={{ display: 'grid', gap: '8px' }}>
              {scene.pausePredict.options.map((opt, idx) => (
                <button
                  key={opt.text}
                  type="button"
                  onClick={() => {
                    setPauseAnswers((prev) => ({ ...prev, [scene.id]: idx }));
                    if (opt.isLogical) speech.speak(scene.pausePredict!.clueFeedback);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '10px 13px',
                    borderRadius: '11px',
                    border:
                      pickedPause === idx
                        ? opt.isLogical
                          ? '2px solid #16a34a'
                          : '2px solid #dc2626'
                        : '1.5px solid #cbd5e1',
                    background:
                      pickedPause === idx
                        ? opt.isLogical
                          ? '#dcfce7'
                          : '#fee2e2'
                        : '#ffffff',
                    fontWeight: 700,
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>
            {pickedPause !== undefined && (
              <div style={{ marginTop: '8px', fontSize: '13.5px', fontWeight: 700, color: scene.pausePredict.options[pickedPause].isLogical ? '#166534' : '#b91c1c' }}>
                {scene.pausePredict.options[pickedPause].isLogical ? (
                  <span>
                    <CheckCircle2 size={14} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                    {scene.pausePredict.clueFeedback}
                  </span>
                ) : (
                  'Look closely at the clues in this scene—which option is logical?'
                )}
              </div>
            )}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            className="btn-outline"
            disabled={sceneIdx === 0}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.max(0, i - 1));
            }}
          >
            <SkipBack size={15} />
            <span>Previous Scene</span>
          </button>

          <button type="button" className="btn-outline" onClick={() => playFrom(sceneIdx, false)}>
            <RotateCcw size={15} />
            <span>Replay Audio</span>
          </button>

          <button
            type="button"
            className="btn-outline"
            disabled={sceneIdx === KITE_SCENES.length - 1}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.min(KITE_SCENES.length - 1, i + 1));
            }}
          >
            <span>Next Scene</span>
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Enter Crystal Ball Predictor</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
