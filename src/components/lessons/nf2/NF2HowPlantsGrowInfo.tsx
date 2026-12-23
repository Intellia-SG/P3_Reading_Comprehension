import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface NF2HowPlantsGrowInfoProps {
  onNextPhase: () => void;
}

interface PlantStage {
  id: number;
  badge: string;
  heading: string;
  facts: string[];
  narration: string;
}

const PLANT_STAGES: PlantStage[] = [
  {
    id: 1,
    badge: 'STAGE 1 · THE SEED',
    heading: '1. A Seed Is Placed in Soil',
    facts: [
      'Most flowering plants start their lives inside a tiny seed placed in warm, damp soil.',
      'Inside every seed is a baby plant and a small store of food protected by a seed coat.',
      'When soil water softens the seed coat, the baby plant wakes up and prepares to grow.',
    ],
    narration: 'Stage one: A seed is placed in warm, damp soil. Inside the seed sits a baby plant and stored food. Water softens the seed coat so growth can begin.',
  },
  {
    id: 2,
    badge: 'STAGE 2 · ROOTS',
    heading: '2. Roots Begin to Grow',
    facts: [
      'The very first part to push out of a sprouting seed is a tiny root growing downward.',
      'Roots anchor the plant firmly in the soil so wind and rain cannot wash it away.',
      'Roots also soak up water and tiny natural minerals from the soil like drinking straws!',
    ],
    narration: 'Stage two: Roots begin to grow downward first. Roots anchor the plant firmly in soil and soak up water and minerals.',
  },
  {
    id: 3,
    badge: 'STAGE 3 · SHOOT & STEM',
    heading: '3. A Small Shoot Appears',
    facts: [
      'Soon after the roots take hold, a tender green shoot pushes upward through the soil toward light.',
      'As the shoot grows, it becomes a sturdy stem that holds the plant upright.',
      'Inside the stem are tiny tubes that carry water from the roots all the way up to the top.',
    ],
    narration: 'Stage three: A small green shoot pushes upward through the soil and becomes a stem. The stem holds the plant tall and carries water upward from the roots.',
  },
  {
    id: 4,
    badge: 'STAGE 4 · LEAVES',
    heading: '4. Leaves Develop',
    facts: [
      'Green leaves unfold along the stem like tiny solar panels.',
      'Leaves are the plant’s food factory—they absorb sunlight and take in air.',
      'Using sunlight, air, and water from the roots, leaves make sugar food that powers plant growth!',
    ],
    narration: 'Stage four: Green leaves develop along the stem. Leaves collect sunlight and air, then mix them with water to make food for the plant!',
  },
  {
    id: 5,
    badge: 'STAGE 5 · SUNLIGHT & BLOOM',
    heading: '5. The Plant Grows Towards Sunlight',
    facts: [
      'Stems and leaves naturally bend and grow toward bright sunlight so leaves can collect more light.',
      'With steady sunlight, water, air, and soil minerals, the healthy plant grows strong and produces flowers and new seeds!',
    ],
    narration: 'Stage five: The plant grows toward bright sunlight! With sunlight, water, air, and minerals, it blooms with colourful flowers and new seeds.',
  },
];

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. Where does a seed grow?',
    options: ['In warm, damp soil', 'Inside a freezer', 'On top of a metal desk'],
    correctIndex: 0,
    explanation: 'A seed grows in warm, damp soil where water softens its seed coat.',
  },
  {
    id: 'q2',
    question: '2. What grows first out of the seed?',
    options: ['The roots', 'Bright red petals', 'Big green leaves'],
    correctIndex: 0,
    explanation: 'Stage 2 explains that roots push downward FIRST before the green shoot!',
  },
  {
    id: 'q3',
    question: '3. What do roots do?',
    options: [
      'Hold the plant firmly in soil and soak up water and minerals',
      'Collect sunlight like solar panels',
      'Attract butterflies with colourful petals',
    ],
    correctIndex: 0,
    explanation: 'Roots anchor the plant in soil and absorb water and minerals.',
  },
  {
    id: 'q4',
    question: '4. Why do plants need sunlight?',
    options: [
      'Leaves use sunlight (with air and water) to make food for the plant to grow.',
      'Because plants like wearing sunglasses.',
      'To turn water into ice cubes.',
    ],
    correctIndex: 0,
    explanation: 'Leaves need sunlight to make sugar food so the plant can grow strong!',
  },
];

export const NF2HowPlantsGrowInfo: React.FC<NF2HowPlantsGrowInfoProps> = ({ onNextPhase }) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const stage = PLANT_STAGES[stageIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const st = PLANT_STAGES[idx];
    if (!st) return;
    speech.speak(st.narration, () => {
      if (autoNext && idx < PLANT_STAGES.length - 1) {
        setStageIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderPlantStageSvg = (id: number) => (
    <svg viewBox="0 0 640 270" className="w-full" style={{ borderRadius: '18px', border: '2px solid #86efac', background: '#F0FDF4' }}>
      <rect width="640" height="270" fill="#E0F2FE" />
      <circle cx="545" cy="56" r="32" fill="#FACC15" />
      {[490, 515, 575].map((rx) => (
        <line key={rx} x1={rx} y1="88" x2={rx - 18} y2="112" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
      ))}
      <rect y="185" width="640" height="85" fill="#78350F" />

      {/* Seed */}
      <ellipse cx="320" cy="212" rx="14" ry="9" fill="#D97706" stroke="#FEF3C7" strokeWidth="2" />

      {/* Roots (Stage 2+) */}
      {id >= 2 && (
        <g stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M320 220 Q312 242 296 254" />
          <path d="M320 220 Q328 244 345 256" />
          <path d="M320 220 L320 260" />
        </g>
      )}

      {/* Shoot / Stem (Stage 3+) */}
      {id >= 3 && (
        <path
          d={id === 5 ? 'M320 205 Q332 135 362 84' : id === 4 ? 'M320 205 L320 112' : 'M320 205 L320 156'}
          stroke="#15803D"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
      )}

      {/* Leaves (Stage 4+) */}
      {id >= 4 && (
        <>
          <ellipse cx="298" cy="146" rx="22" ry="11" fill="#22C55E" transform="rotate(-22 298 146)" />
          <ellipse cx={id === 5 ? 364 : 344} cy="128" rx="22" ry="11" fill="#22C55E" transform={`rotate(22 ${id === 5 ? 364 : 344} 128)`} />
        </>
      )}

      {/* Blooming Flower facing sun (Stage 5) */}
      {id === 5 && (
        <g transform="translate(362, 82)">
          <circle cx="0" cy="0" r="24" fill="#F43F5E" />
          <circle cx="0" cy="0" r="10" fill="#FDE047" />
        </g>
      )}
    </svg>
  );

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="surface-card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '26px' }}>🌱</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>How Plants Grow</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#1b7f3b', background: '#ecfdf5' }}>
            5 Growth Stages · Real Science Facts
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
                playFrom(stageIdx, true);
              }
            }}
          >
            {isPlayingAll ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlayingAll ? 'Pause Guide' : 'Play Full Guide'}</span>
          </button>
          <button type="button" className="btn-listen" onClick={() => playFrom(stageIdx, false)}>
            <Volume2 size={15} />
            <span>Read Stage {stageIdx + 1}</span>
          </button>
        </div>
      </div>

      {/* Stage Reader */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <span style={{ background: '#1b7f3b', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            Stage {stageIdx + 1} of {PLANT_STAGES.length} · {stage.badge}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={stageIdx === 0} onClick={() => setStageIdx((i) => Math.max(0, i - 1))}>
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={stageIdx === PLANT_STAGES.length - 1} onClick={() => setStageIdx((i) => Math.min(PLANT_STAGES.length - 1, i + 1))}>
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} onClick={() => setStageIdx(0)}>
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={stage.id} className="animate-pop">
          {renderPlantStageSvg(stage.id)}
          <div style={{ marginTop: '14px', background: '#ffffff', borderRadius: '18px', border: '2px solid #1b7f3b', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>{stage.heading}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(stage.narration)} title="Read stage aloud">
                <Volume2 size={16} />
              </button>
            </div>
            {stage.facts.map((fact, idx) => (
              <div key={idx} className="para-listen-row">
                <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.55, flex: 1 }}>• {fact}</p>
                <button type="button" className="para-speak-btn" onClick={() => speech.speak(fact)} title="Read fact aloud">
                  <Volume2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="scene-tab-strip">
          {PLANT_STAGES.map((st, idx) => (
            <button key={st.id} type="button" className={`scene-tab-btn ${idx === stageIdx ? 'scene-tab-btn--active' : ''}`} onClick={() => setStageIdx(idx)}>
              Stage {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Questions */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#1b7f3b', background: '#ecfdf5' }}>✓ Plant Facts Check</div>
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
                          speech.speak(rightOpt ? q.explanation : 'Check the 5 plant stages above and try again!');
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
                    {isCorrect ? q.explanation : 'Look back at Stages 1–5 above!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Fact Vault Builder (Block-Bridge Mode)</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
