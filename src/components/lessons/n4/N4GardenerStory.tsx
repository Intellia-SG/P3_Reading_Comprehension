import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Umbrella, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface N4GardenerStoryProps {
  onNextPhase: () => void;
}

interface GardenerScene {
  id: number;
  badge: string;
  title: string;
  caption: string;
  samLine?: string;
  narration: string;
}

const SAM_SCENES: GardenerScene[] = [
  {
    id: 1,
    badge: 'SCENE 1',
    title: 'An Empty Patch of Soil',
    caption: 'Behind his house, a young boy named Sam noticed a quiet, empty patch of brown soil. Nothing was growing there yet.',
    samLine: '“Hmm! I can turn this bare soil into a bright flower garden!”',
    narration: 'Scene one... Behind his house, Sam discovered an empty patch of brown soil... Sam smiled, I can turn this bare soil into a bright flower garden!',
  },
  {
    id: 2,
    badge: 'SCENE 2',
    title: 'Planting Flower Seeds',
    caption: 'First, Sam loosened the soil gently with a small trowel and tucked tiny flower seeds neatly into warm rows.',
    samLine: '“Sleep tight in the soil, little seeds!”',
    narration: 'Scene two... Sam loosened the soil gently and planted tiny flower seeds into neat rows... Sleep tight in the soil, little seeds!',
  },
  {
    id: 3,
    badge: 'SCENE 3',
    title: 'Watering the Plants Every Day',
    caption: 'Every morning and evening, Sam carried his blue watering can and gave the thirsty soil a gentle shower of water.',
    samLine: '“Drink up, little seeds! Fresh water will help you grow.”',
    narration: 'Scene three... Every single day, Sam watered the garden carefully with his blue watering can... Drink up, little seeds!',
  },
  {
    id: 4,
    badge: 'SCENE 4',
    title: 'Small Plants Begin to Grow',
    caption: 'After several sunny days, tiny green shoots poked out of the soil and grew sturdy stems and bright green leaves!',
    samLine: '“Look! Little green leaves are sprouting everywhere!”',
    narration: 'Scene four... After some sunny days, small green plants began to grow upward toward the warm sunlight!',
  },
  {
    id: 5,
    badge: 'SCENE 5',
    title: 'Beautiful Flowers Attract Butterflies',
    caption: 'Soon, tall yellow sunflowers and pink blossoms opened wide! Colourful butterflies fluttered happily around Sam’s thriving garden.',
    samLine: '“Taking good care of plants really helps them grow!”',
    narration: 'Scene five... Beautiful flowers bloomed and attracted fluttering butterflies!... Sam beamed, Taking good care of plants really helps them grow!',
  },
];

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. What was Sam doing?',
    options: ['Taking care of a small garden by planting and watering seeds', 'Playing video games inside', 'Painting a wooden fence'],
    correctIndex: 0,
    explanation: 'Sam planted flower seeds and watered his small garden every day.',
  },
  {
    id: 'q2',
    question: '2. Why did he water the plants?',
    options: ['To help the seeds and plants grow healthy', 'To make mud puddles for jumping', 'To wash away the soil'],
    correctIndex: 0,
    explanation: 'Sam watered the plants every day so they could grow into strong flowers.',
  },
  {
    id: 'q3',
    question: '3. What happened after some days?',
    options: ['Small plants grew and bloomed into flowers that attracted butterflies', 'Snow covered the yard', 'All the seeds vanished'],
    correctIndex: 0,
    explanation: 'Small plants grew, bloomed into flowers, and attracted butterflies!',
  },
  {
    id: 'q4',
    question: '4. What is the story mostly about? (Main Idea)',
    options: ['Caring for plants helps them grow.', 'Butterflies are yellow.', 'Watering cans are blue.'],
    correctIndex: 0,
    explanation: 'Every scene supports the central Main Idea: Caring for plants helps them grow!',
  },
];

export const N4GardenerStory: React.FC<N4GardenerStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = SAM_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = SAM_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < SAM_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderGardenSvg = (id: number) => (
    <svg viewBox="0 0 640 310" className="w-full" style={{ borderRadius: '18px', border: '2px solid #fcd34d', background: '#ECFDF5' }}>
      <rect width="640" height="310" fill="#ECFDF5" />
      <circle cx="560" cy="56" r="30" fill="#FDE047" />
      <rect y="205" width="640" height="105" fill="#86EFAC" />
      {/* Soil Patch */}
      <rect x="150" y="210" width="350" height="72" rx="14" fill="#92400E" />

      {/* Sam */}
      <g transform="translate(72, 128)">
        <g className="stage-bob">
          <circle cx="30" cy="24" r="19" fill="#FDBA74" />
          <path d="M11 20 C11 3, 49 3, 49 20" fill="#1E293B" />
          <rect x="13" y="43" width="34" height="52" rx="12" fill="#0F766E" />
          <rect x="16" y="95" width="11" height="24" rx="4" fill="#1E293B" />
          <rect x="33" y="95" width="11" height="24" rx="4" fill="#1E293B" />
        </g>
      </g>

      {/* Progressive Garden Growth */}
      {id >= 2 &&
        [200, 275, 350, 425].map((sx) => <ellipse key={sx} cx={sx} cy="244" rx="9" ry="6" fill="#FDE68A" />)}

      {id === 3 && (
        <g transform="translate(135, 146)">
          <rect x="10" y="14" width="44" height="34" rx="8" fill="#0EA5E9" />
          <path d="M54 24 L82 10 L86 18 L54 34 Z" fill="#0284C7" />
          {[92, 104, 116].map((wx) => (
            <line key={wx} x1={wx} y1="22" x2={wx + 8} y2="55" stroke="#38BDF8" strokeWidth="3" strokeDasharray="4 4" />
          ))}
        </g>
      )}

      {id === 4 &&
        [200, 275, 350, 425].map((sx) => (
          <g key={sx} transform={`translate(${sx}, 178)`}>
            <line x1="0" y1="36" x2="0" y2="8" stroke="#15803D" strokeWidth="5" />
            <ellipse cx="-10" cy="14" rx="10" ry="6" fill="#22C55E" />
            <ellipse cx="10" cy="10" rx="10" ry="6" fill="#22C55E" />
          </g>
        ))}

      {id === 5 && (
        <>
          {[200, 275, 350, 425].map((sx, i) => (
            <g key={sx} transform={`translate(${sx}, 136)`}>
              <line x1="0" y1="78" x2="0" y2="20" stroke="#15803D" strokeWidth="6" />
              <circle cx="0" cy="18" r="18" fill={i % 2 === 0 ? '#FACC15' : '#EC4899'} />
              <circle cx="0" cy="18" r="7" fill="#78350F" />
            </g>
          ))}
          <text x="235" y="112" fontSize="30">🦋</text>
          <text x="380" y="102" fontSize="28">🦋</text>
        </>
      )}
    </svg>
  );

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="surface-card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '26px' }}>🌻</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>The Helpful Little Gardener</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#b45309', background: '#fef3c7' }}>
            5 Scenes · Sam’s Garden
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
                playFrom(sceneIdx, true);
              }
            }}
          >
            {isPlayingAll ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlayingAll ? 'Pause Story' : 'Play Full Story'}</span>
          </button>
          <button type="button" className="btn-listen" onClick={() => playFrom(sceneIdx, false)}>
            <Volume2 size={15} />
            <span>Read Scene {sceneIdx + 1}</span>
          </button>
        </div>
      </div>

      {/* Story Visual Reader */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <span style={{ background: '#b45309', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            Scene {sceneIdx + 1} of {SAM_SCENES.length}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === 0} onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}>
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === SAM_SCENES.length - 1} onClick={() => setSceneIdx((i) => Math.min(SAM_SCENES.length - 1, i + 1))}>
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} onClick={() => setSceneIdx(0)}>
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop">
          {renderGardenSvg(scene.id)}
          <div style={{ marginTop: '14px', background: '#ffffff', borderRadius: '18px', border: '2px solid #b45309', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800 }}>{scene.title}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read scene aloud">
                <Volume2 size={16} />
              </button>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '17px', lineHeight: 1.55 }}>{scene.caption}</p>
            {scene.samLine && (
              <button
                type="button"
                onClick={() => speech.speak(scene.samLine!)}
                style={{ background: '#ecfdf5', border: '1.5px solid #86efac', borderRadius: '12px', padding: '7px 12px', fontSize: '14.5px', fontWeight: 700, color: '#14532d' }}
              >
                🧑‍🌾 <strong>Sam:</strong> {scene.samLine}
              </button>
            )}
          </div>
        </div>

        <div className="scene-tab-strip">
          {SAM_SCENES.map((sc, idx) => (
            <button key={sc.id} type="button" className={`scene-tab-btn ${idx === sceneIdx ? 'scene-tab-btn--active' : ''}`} onClick={() => setSceneIdx(idx)}>
              Scene {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Central Idea Banner */}
      <div className="surface-card" style={{ padding: '18px 20px', background: '#f3efff', border: '2px solid #c9b8ff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Umbrella size={32} color="#6a3cf0" />
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
              Central Main Idea of the Story
            </div>
            <div style={{ fontSize: '19px', fontWeight: 800, color: '#2a0f63' }}>
              “Caring for plants helps them grow.”
            </div>
          </div>
        </div>
        <button type="button" className="btn-listen" onClick={() => speech.speak('The central idea of this story is: Caring for plants helps them grow. Everything Sam did—planting seeds and watering daily—supports this main idea.')}>
          <Volume2 size={15} />
          <span>Explain Main Idea</span>
        </button>
      </div>

      {/* 4 Questions */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#b45309', background: '#fef3c7' }}>✓ Story &amp; Main Idea Check</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px', marginTop: '10px' }}>
          {QUESTIONS.map((q) => {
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
                          speech.speak(rightOpt ? q.explanation : 'Check Sam’s 5 garden scenes above and try again!');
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
                    {isCorrect ? q.explanation : 'Think about what the whole story is mostly about!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Umbrella Catch Game</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
