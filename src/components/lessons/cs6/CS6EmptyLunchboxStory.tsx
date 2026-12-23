import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS6EmptyLunchboxStoryProps {
  onNextPhase: () => void;
}

interface LunchScene {
  id: number;
  badge: string;
  title: string;
  clueNote: string;
  text: string;
  narration: string;
}

const LUNCH_SCENES: LunchScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · OPEN BAG',
    title: '1. Sara Opens Her School Bag',
    clueNote: 'Detective Note: Sara expected her fresh sandwich to be inside!',
    text: 'After afternoon homework, Sara opened her school bag to grab her favourite cheese sandwich from her lunchbox.',
    narration: 'Scene one... Detective log! After afternoon homework, Sara opened her school bag to grab her favourite cheese sandwich from her lunchbox.',
  },
  {
    id: 2,
    badge: 'SCENE 2 · THE MYSTERY',
    title: '2. Her Lunchbox Is Empty!',
    clueNote: 'Clue #1: The lunchbox lid is open and ALL food is gone!',
    text: 'Sara gasped in surprise—her red lunchbox was sitting open, and it was completely empty! Not a single bite remained inside.',
    narration: 'Scene two... Mystery! Sara gasped in surprise... her red lunchbox was completely empty! Who could have taken the sandwich?',
  },
  {
    id: 3,
    badge: 'SCENE 3 · CLUE ON THE TABLE',
    title: '3. Crumbs on the Table',
    clueNote: 'Clue #2: Tiny golden sandwich crumbs trail across the wooden table.',
    text: 'Sara scanned the room like a detective. Right beside her open bag, she noticed a neat line of tiny golden sandwich crumbs trailing across the table!',
    narration: 'Scene three... Clue spotted! Sara noticed a neat line of tiny golden sandwich crumbs trailing across the wooden table!',
  },
  {
    id: 4,
    badge: 'SCENE 4 · SUSPECT NEARBY',
    title: '4. Little Brother Smiling Nearby',
    clueNote: 'Clue #3: Her little brother is smiling happily with crumbs on his chin.',
    text: 'At the end of the crumb trail, Sara’s little brother Sam sat quietly holding his tummy with a huge, happy smile—and one tiny crumb stuck on his chin!',
    narration: 'Scene four... Look who is sitting right at the end of the crumb trail! Her little brother Sam, patting his tummy with a huge smile!',
  },
  {
    id: 5,
    badge: 'SCENE 5 · CASE SOLVED',
    title: '5. The Sandwich Mystery Solved!',
    clueNote: 'Conclusion Verified: Combining all clues proved Sam ate the sandwich!',
    text: 'Sara grinned and asked, “Sam, did you eat my cheese sandwich?” Sam giggled and nodded! Combining the empty box, the crumb trail, and his happy smile helped Sara draw the exact conclusion.',
    narration: 'Scene five... Case closed! Sam giggled and nodded... he ate the sandwich! Every single clue matched the conclusion!',
  },
];

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. What did Sara discover?',
    options: ['Her lunchbox was completely empty.', 'Her school bag was locked in the garden.', 'She had packed two sandwiches.'],
    correctIndex: 0,
    explanation: 'Scene 2 shows Sara opened her lunchbox and discovered it was completely empty!',
  },
  {
    id: 'q2',
    question: '2. What clues were present?',
    options: [
      'An empty lunchbox, golden crumbs on the table, and her smiling little brother with a crumb on his chin.',
      'A wet umbrella and muddy boots.',
      'A torn kite stuck in a banyan tree.',
    ],
    correctIndex: 0,
    explanation: 'Notice all three clues: empty lunchbox + crumb trail + smiling Sam!',
  },
  {
    id: 'q3',
    question: '3. What can we conclude?',
    options: [
      'Sara’s little brother Sam ate the sandwich.',
      'A bird flew through the window and stole the bag.',
      'Sara forgot to buy a lunchbox.',
    ],
    correctIndex: 0,
    explanation: 'Every clue points directly to Sam eating the sandwich!',
  },
  {
    id: 'q4',
    question: '4. Which details support our conclusion?',
    options: [
      'The crumb trail led straight to Sam, who was smiling and had a crumb on his chin.',
      'It was a sunny afternoon.',
      'Sara owned a red school bag.',
    ],
    correctIndex: 0,
    explanation: 'Strong conclusions ALWAYS point back to exact supporting details from the story!',
  },
];

export const CS6EmptyLunchboxStory: React.FC<CS6EmptyLunchboxStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = LUNCH_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = LUNCH_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < LUNCH_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderSceneSvg = (id: number) => (
    <svg viewBox="0 0 600 220" className="w-full" style={{ borderRadius: '18px', border: '2px solid #fde68a', background: '#fffbeb' }}>
      <rect width="600" height="160" fill="#fef3c7" />
      <rect y="160" width="600" height="60" fill="#d97706" />

      {/* School Bag */}
      <rect x="70" y="96" width="90" height="72" rx="14" fill="#2563eb" />
      <rect x="92" y="84" width="46" height="16" rx="6" fill="#1d4ed8" />

      {/* Empty Lunchbox */}
      {id >= 2 && (
        <g>
          <rect x="195" y="128" width="96" height="42" rx="8" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <rect x="203" y="136" width="80" height="24" rx="4" fill="#fee2e2" />
          <text x="243" y="152" textAnchor="middle" fill="#991b1b" fontWeight="800" fontSize="11">EMPTY!</text>
        </g>
      )}

      {/* Golden Crumbs Trail */}
      {id >= 3 &&
        [312, 336, 362, 388, 412].map((cx, i) => (
          <circle key={cx} cx={cx} cy={156 + (i % 2) * 4} r="4.5" fill="#b45309" />
        ))}

      {/* Smiling Little Brother Sam */}
      {id >= 4 && (
        <g transform="translate(475, 118)">
          <g className="stage-bob">
            <circle cx="0" cy="0" r="24" fill="#fed7aa" />
            <path d="M-24 -6 Q0 -30 24 -6 Z" fill="#451a03" />
            <circle cx="-8" cy="-2" r="3" fill="#0f172a" />
            <circle cx="8" cy="-2" r="3" fill="#0f172a" />
            <path d="M-10 8 Q0 18 10 8" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
            <circle cx="8" cy="12" r="2.5" fill="#d97706" />
            <rect x="-20" y="24" width="40" height="36" rx="10" fill="#16a34a" />
          </g>
        </g>
      )}

      {id === 5 && (
        <text x="300" y="48" textAnchor="middle" fill="#15803d" fontWeight="800" fontSize="18">
          🎉 Case Solved: Sam Ate the Sandwich!
        </text>
      )}
    </svg>
  );

  return (
    <div className="story-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#b45309', background: '#fef3c7' }}>
            <span>PHASE 2 · STORY — DETECTIVE MYSTERY</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>🍱 The Empty Lunchbox</h2>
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
        {LUNCH_SCENES.map((s, idx) => (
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
              border: sceneIdx === idx ? '2px solid #b45309' : '1.5px solid var(--color-line)',
              background: sceneIdx === idx ? '#fef3c7' : '#ffffff',
              color: sceneIdx === idx ? '#92400e' : 'var(--color-ink)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            Scene {s.id}
          </button>
        ))}
      </div>

      {/* Scene Card */}
      <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '18px', border: '2px solid #e2e8f0', marginBottom: '18px' }}>
        {renderSceneSvg(scene.id)}

        <div style={{ marginTop: '14px' }}>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-heading)',
              fontSize: '11.5px',
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: '999px',
              background: '#fef3c7',
              color: '#92400e',
              marginBottom: '6px',
            }}
          >
            {scene.badge}
          </span>
          <h3 style={{ margin: '0 0 8px', fontSize: '21px', fontWeight: 800 }}>{scene.title}</h3>
          <p style={{ margin: '0 0 12px', fontSize: '16.5px', lineHeight: 1.75, color: '#0f172a' }}>{scene.text}</p>

          <div
            style={{
              padding: '10px 13px',
              borderRadius: '12px',
              background: '#fef9c3',
              border: '1.5px solid #fde047',
              fontSize: '13.5px',
              fontWeight: 700,
              color: '#713f12',
            }}
          >
            🔎 {scene.clueNote}
          </div>
        </div>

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
            disabled={sceneIdx === LUNCH_SCENES.length - 1}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.min(LUNCH_SCENES.length - 1, i + 1));
            }}
          >
            <span>Next Scene</span>
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      {/* 4 Conclusion Questions */}
      <div style={{ background: '#fffbeb', border: '2px solid #fde68a', borderRadius: '18px', padding: '18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#92400e', marginBottom: '6px' }}>
          ✓ CONCLUSION DETECTIVE CHECKPOINT
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: '19px', fontWeight: 800 }}>Examine Every Clue to Support the Conclusion!</h3>

        <div style={{ display: 'grid', gap: '12px' }}>
          {QUESTIONS.map((q) => {
            const picked = answers[q.id];
            const answered = picked !== undefined;
            const correct = picked === q.correctIndex;
            return (
              <div
                key={q.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '14px',
                  padding: '14px',
                  border: answered ? (correct ? '2px solid #16a34a' : '2px solid #dc2626') : '1.5px solid #cbd5e1',
                }}
              >
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15.5px', marginBottom: '10px' }}>
                  {q.question}
                </div>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {q.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                        if (idx === q.correctIndex) speech.speak(q.explanation);
                      }}
                      style={{
                        textAlign: 'left',
                        padding: '9px 12px',
                        borderRadius: '10px',
                        border:
                          picked === idx
                            ? idx === q.correctIndex
                              ? '2px solid #16a34a'
                              : '2px solid #dc2626'
                            : '1.5px solid #e2e8f0',
                        background:
                          picked === idx
                            ? idx === q.correctIndex
                              ? '#dcfce7'
                              : '#fee2e2'
                            : '#f8fafc',
                        fontWeight: 700,
                        fontSize: '14px',
                        cursor: 'pointer',
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {answered && (
                  <div style={{ marginTop: '8px', fontSize: '13.5px', fontWeight: 700, color: correct ? '#166534' : '#b91c1c' }}>
                    {correct ? (
                      <span>
                        <CheckCircle2 size={14} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                        {q.explanation}
                      </span>
                    ) : (
                      'Look back at Sara’s clues—try another option!'
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Enter Conclusion Court!</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
