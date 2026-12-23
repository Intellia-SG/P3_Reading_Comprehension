import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface N2MagicForestStoryProps {
  onNextPhase: () => void;
}

interface ForestScene {
  id: number;
  badge: string;
  title: string;
  settingPill: string;
  charactersPill: string;
  caption: string;
  dialogue?: { speaker: string; emoji: string; line: string }[];
  narration: string;
}

const FOREST_SCENES: ForestScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · FOREST ENTRANCE',
    title: 'Three Friends Arrive at the Magic Forest',
    settingPill: '📍 Magic Forest Entrance · Sunny Morning',
    charactersPill: '👧 Maya · 👦 Aarav · 🐇 Coco',
    caption:
      'On a bright golden morning, best friends Maya and Aarav stepped onto the mossy trail of the Magic Forest with their fluffy white rabbit, Coco.',
    dialogue: [
      { speaker: 'Maya', emoji: '👧', line: '“Look at those glowing emerald leaves, Aarav!”' },
      { speaker: 'Aarav', emoji: '👦', line: '“Stay close, Coco! Let’s see what wonders live inside.”' },
    ],
    narration:
      'Scene one... On a bright golden morning, best friends Maya and Aarav stepped into the Magic Forest with their fluffy white rabbit, Coco... Maya gasped, Look at those glowing emerald leaves, Aarav!... Aarav smiled, Stay close, Coco! Let us see what wonders live inside.',
  },
  {
    id: 2,
    badge: 'SCENE 2 · MOSSY OAK TREE',
    title: 'Meeting Pippin the Talking Squirrel',
    settingPill: '📍 Mossy Oak Branch · Whispering Woods',
    charactersPill: '👧 Maya · 👦 Aarav · 🐇 Coco · 🐿️ Talking Squirrel',
    caption:
      'Beside an ancient oak tree, a cheerful squirrel wearing a tiny green leaf cap hopped down and greeted them in a squeaky, friendly voice!',
    dialogue: [
      { speaker: 'Talking Squirrel', emoji: '🐿️', line: '“Hello, travellers! Follow the silver mist to find our forest waterfall!”' },
      { speaker: 'Coco', emoji: '🐇', line: '“Thump, thump!” (Coco wiggled his nose excitedly.)' },
    ],
    narration:
      'Scene two... Beside an ancient oak tree, a cheerful squirrel wearing a tiny leaf cap greeted them!... The talking squirrel squeaked, Hello, travellers! Follow the silver mist to find our forest waterfall!',
  },
  {
    id: 3,
    badge: 'SCENE 3 · CRYSTAL VALLEY',
    title: 'Discovering a Sparkling Waterfall',
    settingPill: '📍 Crystal Valley · Deep Forest',
    charactersPill: '👧 Maya · 👦 Aarav · 🐇 Coco',
    caption:
      'Down in the Crystal Valley, the friends gasped in amazement! Cool silver water tumbled down mossy rocks into a sparkling turquoise pool with a tiny rainbow mist.',
    dialogue: [
      { speaker: 'Aarav', emoji: '👦', line: '“Listen to the waterfall splash! Look at the little rainbow above the rocks!”' },
    ],
    narration:
      'Scene three... Down in the Crystal Valley, the friends discovered a sparkling waterfall!... Cool silver water tumbled down mossy rocks into a turquoise pool... Aarav cheered, Listen to the waterfall splash! Look at the little rainbow!',
  },
  {
    id: 4,
    badge: 'SCENE 4 · SILVER STREAM',
    title: 'Coco Finds a Hidden Wooden Bridge',
    settingPill: '📍 Silver Stream · Behind Tall Ferns',
    charactersPill: '🐇 Coco (Discoverer) · 👧 Maya · 👦 Aarav',
    caption:
      'Coco’s long ears twitched as he hopped behind a curtain of tall green ferns. There, stretching across the Silver Stream, was a hidden wooden bridge!',
    dialogue: [
      { speaker: 'Maya', emoji: '👧', line: '“Clever Coco! You discovered the secret bridge across the stream!”' },
    ],
    narration:
      'Scene four... Coco hopped behind a curtain of tall green ferns... There, stretching across the Silver Stream, was a hidden wooden bridge!... Maya praised him, Clever Coco! You discovered the secret bridge across the stream!',
  },
  {
    id: 5,
    badge: 'SCENE 5 · RAINBOW MEADOW',
    title: 'Reaching the Beautiful Flower Garden',
    settingPill: '📍 Rainbow Flower Garden · Afternoon',
    charactersPill: '👧 Maya · 👦 Aarav · 🐇 Coco',
    caption:
      'On the far side of the wooden bridge, the friends stepped into a sunlit flower garden filled with roses, golden daisies, and fluttering blue butterflies.',
    dialogue: [
      { speaker: 'Aarav', emoji: '👦', line: '“What an unforgettable adventure in the Magic Forest!”' },
    ],
    narration:
      'Scene five... On the far side of the wooden bridge, the friends stepped into a sunlit flower garden filled with roses, daisies, and blue butterflies!... Aarav smiled, What an unforgettable adventure in the Magic Forest!',
  },
];

const CHECKPOINTS = [
  {
    id: 'c1',
    question: '1. Who explored the forest?',
    options: ['Maya, Aarav, and their rabbit Coco', 'Only a talking squirrel', 'A lion and a bear'],
    correctIndex: 0,
    explanation: 'Three friends—Maya, Aarav, and their rabbit Coco—explored the Magic Forest together!',
  },
  {
    id: 'c2',
    question: '2. Which animal did they meet?',
    options: ['A green crocodile', 'A talking squirrel', 'A sleepy owl'],
    correctIndex: 1,
    explanation: 'In Scene 2, they met a cheerful talking squirrel beside the mossy oak tree.',
  },
  {
    id: 'c3',
    question: '3. Where did they find the waterfall?',
    options: ['In the Crystal Valley inside the forest', 'Inside Maya’s bedroom', 'At a busy train station'],
    correctIndex: 0,
    explanation: 'Scene 3 shows the friends discovering the sparkling waterfall in the Crystal Valley.',
  },
  {
    id: 'c4',
    question: '4. Who discovered the hidden wooden bridge?',
    options: ['The talking squirrel', 'Coco the rabbit', 'A postman'],
    correctIndex: 1,
    explanation: 'In Scene 4, Coco hopped behind the tall ferns and discovered the hidden wooden bridge!',
  },
];

export const N2MagicForestStory: React.FC<N2MagicForestStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = FOREST_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFromScene = (idx: number, autoNext: boolean) => {
    const sc = FOREST_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < FOREST_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFromScene(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderForestSceneSvg = (id: number) => {
    const bgSky = id === 3 ? '#CCFBF1' : id === 5 ? '#FEFCE8' : '#E0F2FE';
    return (
      <svg viewBox="0 0 640 320" className="w-full" style={{ borderRadius: '18px', border: '2px solid #99f6e4', background: bgSky }}>
        <rect width="640" height="320" fill={bgSky} />
        <circle cx="560" cy="54" r="30" fill="#FDE047" />
        <path d="M0 225 Q180 205 360 225 T640 215 L640 320 L0 320 Z" fill="#86EFAC" />

        {/* Trees framing the Magic Forest setting */}
        {[30, 535].map((tx, idx) => (
          <g key={tx} transform={`translate(${tx}, 72)`}>
            <rect x="24" y="75" width="24" height="90" rx="6" fill="#78350F" />
            <circle cx="36" cy="52" r="52" fill={idx === 0 ? '#15803D' : '#0F766E'} />
            <circle cx="20" cy="40" r="6" fill="#FDE047" />
            <circle cx="50" cy="60" r="5" fill="#FDE047" />
          </g>
        ))}

        {/* Scene-Specific Setting Element */}
        {id === 2 && (
          <g transform="translate(425, 118)">
            <rect x="12" y="55" width="84" height="16" rx="6" fill="#92400E" />
            {/* Talking Squirrel */}
            <ellipse cx="48" cy="38" rx="16" ry="18" fill="#D97706" />
            <circle cx="48" cy="18" r="12" fill="#F59E0B" />
            <path d="M62 42 Q88 18 76 6" stroke="#B45309" strokeWidth="12" strokeLinecap="round" fill="none" />
            <polygon points="38,8 48,-2 58,8" fill="#16A34A" />
          </g>
        )}

        {id === 3 && (
          <g transform="translate(335, 70)">
            <path d="M40 20 L150 20 L168 185 L22 185 Z" fill="#64748B" />
            <rect x="64" y="20" width="62" height="165" fill="#38BDF8" />
            <line x1="80" y1="30" x2="80" y2="175" stroke="#E0F2FE" strokeWidth="4" strokeDasharray="10 8" />
            <line x1="108" y1="40" x2="108" y2="175" stroke="#E0F2FE" strokeWidth="4" strokeDasharray="8 10" />
            <ellipse cx="95" cy="195" rx="95" ry="24" fill="#0EA5E9" />
            <path d="M46 168 A48 48 0 0 1 144 168" fill="none" stroke="#F43F5E" strokeWidth="5" />
            <path d="M52 168 A42 42 0 0 1 138 168" fill="none" stroke="#FACC15" strokeWidth="5" />
          </g>
        )}

        {id === 4 && (
          <g transform="translate(260, 178)">
            <path d="M0 40 Q130 65 260 40 L260 110 L0 110 Z" fill="#38BDF8" />
            <path d="M35 45 Q130 8 225 45" stroke="#92400E" strokeWidth="14" fill="none" />
            <path d="M35 30 Q130 -6 225 30" stroke="#B45309" strokeWidth="5" fill="none" />
          </g>
        )}

        {id === 5 && (
          <g transform="translate(150, 224)">
            {[0, 55, 110, 165, 220, 275, 330].map((fx, i) => (
              <g key={fx} transform={`translate(${fx}, ${i % 2 === 0 ? 8 : 22})`}>
                <line x1="12" y1="36" x2="12" y2="10" stroke="#15803D" strokeWidth="3.5" />
                <circle cx="12" cy="10" r="11" fill={i % 3 === 0 ? '#EC4899' : i % 3 === 1 ? '#FACC15' : '#8B5CF6'} />
                <circle cx="12" cy="10" r="4" fill="#FFFBEB" />
              </g>
            ))}
          </g>
        )}

        {/* Maya, Aarav & Coco in every scene */}
        <g transform={id === 4 ? 'translate(135, 160)' : 'translate(145, 148)'}>
          {/* Maya */}
          <g transform="translate(0, 0)">
            <g className="stage-bob">
              <circle cx="24" cy="20" r="16" fill="#FDBA74" />
              <path d="M8 18 C8 2, 40 2, 40 18" fill="#2A0F63" />
              <rect x="10" y="36" width="28" height="44" rx="10" fill="#6A3CF0" />
              <rect x="12" y="80" width="9" height="22" rx="4" fill="#1E293B" />
              <rect x="27" y="80" width="9" height="22" rx="4" fill="#1E293B" />
            </g>
          </g>
          {/* Aarav */}
          <g transform="translate(56, 2)">
            <g className="stage-bob">
              <circle cx="24" cy="20" r="16" fill="#FDBA74" />
              <path d="M8 16 C8 3, 40 3, 40 16" fill="#1E293B" />
              <rect x="10" y="36" width="28" height="44" rx="10" fill="#0F766E" />
              <rect x="12" y="80" width="9" height="22" rx="4" fill="#1E293B" />
              <rect x="27" y="80" width="9" height="22" rx="4" fill="#1E293B" />
            </g>
          </g>
          {/* Coco the white rabbit */}
          <g transform={id === 4 ? 'translate(160, 42)' : 'translate(114, 58)'}>
            <g className="stage-bob">
              <ellipse cx="18" cy="26" rx="15" ry="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <circle cx="28" cy="15" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <ellipse cx="24" cy="2" rx="3.5" ry="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <ellipse cx="32" cy="3" rx="3.5" ry="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <circle cx="31" cy="14" r="2" fill="#1B1238" />
            </g>
          </g>
        </g>
      </svg>
    );
  };

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div
        className="surface-card"
        style={{
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '26px' }}>🌲</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>The Adventure in the Magic Forest</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#1f5fbf', background: '#dbeafe' }}>
            Maya, Aarav &amp; Coco
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-listen"
            onClick={() => {
              if (isPlayingAll) {
                setIsPlayingAll(false);
                speech.stop();
              } else {
                setIsPlayingAll(true);
                playFromScene(sceneIdx, true);
              }
            }}
          >
            {isPlayingAll ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlayingAll ? 'Pause Story' : 'Play Full Story'}</span>
          </button>
          <button type="button" className="btn-listen" onClick={() => playFromScene(sceneIdx, false)}>
            <Volume2 size={15} />
            <span>Read Scene {sceneIdx + 1}</span>
          </button>
        </div>
      </div>

      {/* Visual Reader */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span style={{ background: '#1f5fbf', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
              Scene {sceneIdx + 1} of {FOREST_SCENES.length}
            </span>
            <span style={{ background: '#e0f2fe', color: '#0369a1', borderRadius: '999px', padding: '4px 11px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 700 }}>
              {scene.settingPill}
            </span>
            <span style={{ background: '#f3efff', color: '#5228d6', borderRadius: '999px', padding: '4px 11px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 700 }}>
              {scene.charactersPill}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '36px', padding: '4px 10px' }}
              disabled={sceneIdx === 0}
              onClick={() => {
                setIsPlayingAll(false);
                speech.stop();
                setSceneIdx((i) => Math.max(0, i - 1));
              }}
            >
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '36px', padding: '4px 10px' }}
              disabled={sceneIdx === FOREST_SCENES.length - 1}
              onClick={() => {
                setIsPlayingAll(false);
                speech.stop();
                setSceneIdx((i) => Math.min(FOREST_SCENES.length - 1, i + 1));
              }}
            >
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '36px', padding: '4px 10px' }}
              onClick={() => {
                setIsPlayingAll(false);
                speech.stop();
                setSceneIdx(0);
              }}
              title="Restart"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop">
          {renderForestSceneSvg(scene.id)}

          <div style={{ marginTop: '14px', background: '#ffffff', borderRadius: '18px', border: '2px solid #1f5fbf', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800 }}>{scene.title}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read scene aloud">
                <Volume2 size={16} />
              </button>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '17px', lineHeight: 1.55 }}>{scene.caption}</p>
            {scene.dialogue && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {scene.dialogue.map((d) => (
                  <button
                    key={d.speaker}
                    type="button"
                    onClick={() => speech.speak(d.line)}
                    style={{
                      background: '#f0fdf4',
                      border: '1.5px solid #86efac',
                      borderRadius: '12px',
                      padding: '7px 12px',
                      fontSize: '14.5px',
                      fontWeight: 700,
                      color: '#14532d',
                      textAlign: 'left',
                    }}
                  >
                    {d.emoji} <strong>{d.speaker}:</strong> {d.line}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="scene-tab-strip">
          {FOREST_SCENES.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              className={`scene-tab-btn ${idx === sceneIdx ? 'scene-tab-btn--active' : ''}`}
              onClick={() => {
                setIsPlayingAll(false);
                speech.stop();
                setSceneIdx(idx);
              }}
            >
              Scene {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Comprehension Checkpoints */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#1f5fbf' }}>✓ Comprehension Checkpoints</div>
        <h3 style={{ fontSize: '21px', fontWeight: 800, marginBottom: '14px' }}>Characters &amp; Settings Check</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
          {CHECKPOINTS.map((q) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div key={q.id} style={{ background: '#faf9fe', border: '1.5px solid var(--color-line)', borderRadius: '16px', padding: '14px' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15.5px', fontWeight: 800, marginBottom: '10px' }}>
                  {q.question}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {q.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const rightOpt = idx === q.correctIndex;
                    let cls = 'btn-option';
                    if (picked !== undefined && isPicked && rightOpt) cls += ' btn-option--correct';
                    else if (picked !== undefined && isPicked && !rightOpt) cls += ' btn-option--wrong';

                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cls}
                        style={{ padding: '9px 12px', fontSize: '14.5px' }}
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                          speech.speak(rightOpt ? q.explanation : 'Check the 5 forest scenes above and try again!');
                        }}
                      >
                        <span>{opt}</span>
                        {picked !== undefined && isPicked && rightOpt && <CheckCircle2 size={16} />}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <div className={`feedback-banner ${isCorrect ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ fontSize: '13.5px', padding: '8px 10px' }}>
                    {isCorrect ? q.explanation : 'Look at the character & setting pills in the scenes above!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Character Casting Studio Simulation</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
