import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS8ScienceMuseumStoryProps {
  onNextPhase: () => void;
}

interface MuseumScene {
  id: number;
  badge: string;
  title: string;
  text: string;
  modelAnswer: string;
  narration: string;
}

const MUSEUM_SCENES: MuseumScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · ARRIVAL',
    title: '1. Arriving by School Bus',
    text: 'Last Tuesday, Maya and her Primary 3 classmates travelled to the National Science Museum by school bus. They arrived eagerly at ten o’clock in the morning.',
    modelAnswer: 'Complete Model: Maya and her classmates arrived at the museum at ten o’clock in the morning.',
    narration: 'Scene one... Last Tuesday, Maya and her Primary 3 classmates travelled to the National Science Museum by school bus. They arrived eagerly at ten o’clock in the morning.',
  },
  {
    id: 2,
    badge: 'SCENE 2 · GREAT HALL',
    title: '2. Towering Dinosaur Skeleton',
    text: 'Inside the sunlit Great Hall, Maya stared up in awe at a towering dinosaur skeleton! Its long tail stretched high above the gleaming marble floor.',
    modelAnswer: 'Complete Model: Maya saw a towering dinosaur skeleton inside the Great Hall.',
    narration: 'Scene two... Inside the sunlit Great Hall, Maya stared up in awe at a towering dinosaur skeleton!',
  },
  {
    id: 3,
    badge: 'SCENE 3 · SPACE ZONE',
    title: '3. Rockets and Swirling Planets',
    text: 'Hanging right beside the dinosaur exhibit were silver models of space rockets and brightly painted swirling planets that spun slowly overhead.',
    modelAnswer: 'Complete Model: Silver models of rockets and swirling planets hung beside the dinosaur exhibit.',
    narration: 'Scene three... Silver models of space rockets and brightly painted swirling planets spun slowly overhead.',
  },
  {
    id: 4,
    badge: 'SCENE 4 · ROBOTICS ZONE',
    title: '4. Meeting Robo-Spark',
    text: 'After lunch, everyone visited the Robotics Zone. Maya’s favourite exhibit was a friendly glowing robot named Robo-Spark because it could wave its arms and answer science riddles!',
    modelAnswer: 'Complete Model: Robo-Spark was Maya’s favourite exhibit because it could wave and answer science riddles.',
    narration: 'Scene four... Maya’s favourite exhibit was Robo-Spark because it could wave its arms and answer science riddles!',
  },
  {
    id: 5,
    badge: 'SCENE 5 · GOING HOME',
    title: '5. Glowing Star Stickers',
    text: 'Before boarding the bus home, every smiling student received a glowing star sticker for solving the museum science quiz together.',
    modelAnswer: 'Complete Model: Every student received a glowing star sticker for solving the museum quiz.',
    narration: 'Scene five... Before boarding the bus home, every student received a glowing star sticker for solving the museum science quiz!',
  },
];

const CHECKPOINTS = [
  {
    id: 'q1',
    question: '1. How did Maya’s class travel to the museum? (Pick the COMPLETE sentence)',
    options: ['Maya’s class travelled to the museum by school bus.', 'By school bus.', 'Travelled by bus'],
    correctIndex: 0,
    explanation: 'Starts with a capital letter, includes Subject + Verb ("Maya’s class travelled"), and ends with a full stop!',
  },
  {
    id: 'q2',
    question: '2. What did Maya see in the Great Hall?',
    options: ['Maya saw a towering dinosaur skeleton in the Great Hall.', 'A dinosaur skeleton.', 'In the Great Hall'],
    correctIndex: 0,
    explanation: 'Full sentence mirrors the question ("Maya saw...") and makes complete sense alone!',
  },
  {
    id: 'q3',
    question: '3. Why was Robo-Spark Maya’s favourite exhibit?',
    options: [
      'Robo-Spark was Maya’s favourite exhibit because it could wave its arms and answer science riddles.',
      'Because it answered riddles.',
      'Science riddles and waving',
    ],
    correctIndex: 0,
    explanation: 'Complete Why-answers mirror the question before adding "because..."!',
  },
];

export const CS8ScienceMuseumStory: React.FC<CS8ScienceMuseumStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = MUSEUM_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = MUSEUM_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < MUSEUM_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderMuseumSvg = (id: number) => (
    <svg viewBox="0 0 600 220" className="w-full" style={{ borderRadius: '18px', border: '2px solid #c4b5fd', background: '#f5f3ff' }}>
      <rect width="600" height="165" fill="#e0e7ff" />
      <rect y="165" width="600" height="55" fill="#cbd5e1" />

      {id === 1 && (
        <g>
          <rect x="130" y="96" width="230" height="72" rx="16" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
          <rect x="155" y="110" width="44" height="24" rx="5" fill="#fef3c7" />
          <rect x="215" y="110" width="44" height="24" rx="5" fill="#fef3c7" />
          <rect x="275" y="110" width="44" height="24" rx="5" fill="#fef3c7" />
          <circle cx="185" cy="170" r="14" fill="#1e293b" />
          <circle cx="315" cy="170" r="14" fill="#1e293b" />
          <text x="455" y="135" textAnchor="middle" fill="#4338ca" fontWeight="800" fontSize="16">🏛️ 10:00 AM</text>
        </g>
      )}
      {id === 2 && (
        <text x="300" y="130" textAnchor="middle" fontSize="72">🦕</text>
      )}
      {id === 3 && (
        <text x="300" y="128" textAnchor="middle" fontSize="64">🚀 🪐 ✨</text>
      )}
      {id === 4 && (
        <g>
          <g transform="translate(300, 118)">
            <g className="stage-bob">
              <text x="0" y="12" textAnchor="middle" fontSize="70">🤖</text>
            </g>
          </g>
          <text x="300" y="195" textAnchor="middle" fill="#5b21b6" fontWeight="800" fontSize="15">
            “Beep! Ask me a science riddle!”
          </text>
        </g>
      )}
      {id === 5 && (
        <text x="300" y="128" textAnchor="middle" fontSize="66">⭐ 🏅 ⭐</text>
      )}
    </svg>
  );

  return (
    <div className="story-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#6a3cf0', background: '#ede9fe' }}>
            <span>PHASE 2 · STORY — SCIENCE MUSEUM ADVENTURE</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>🦕 A Visit to the Science Museum</h2>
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
        {MUSEUM_SCENES.map((s, idx) => (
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
              border: sceneIdx === idx ? '2px solid #6a3cf0' : '1.5px solid var(--color-line)',
              background: sceneIdx === idx ? '#ede9fe' : '#ffffff',
              color: sceneIdx === idx ? '#5b21b6' : 'var(--color-ink)',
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

      <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '18px', border: '2px solid #e2e8f0', marginBottom: '18px' }}>
        {renderMuseumSvg(scene.id)}

        <div style={{ marginTop: '14px' }}>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-heading)',
              fontSize: '11.5px',
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: '999px',
              background: '#ede9fe',
              color: '#5b21b6',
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
              background: '#dcfce7',
              border: '1.5px solid #22c55e',
              fontSize: '13.5px',
              fontWeight: 700,
              color: '#166534',
            }}
          >
            ✍️ {scene.modelAnswer}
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
            disabled={sceneIdx === MUSEUM_SCENES.length - 1}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.min(MUSEUM_SCENES.length - 1, i + 1));
            }}
          >
            <span>Next Scene</span>
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      {/* Complete-Sentence Checkpoints */}
      <div style={{ background: '#f5f3ff', border: '2px solid #c4b5fd', borderRadius: '18px', padding: '18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#5b21b6', marginBottom: '6px' }}>
          ✓ COMPLETE SENTENCE CHECKPOINT
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: '19px', fontWeight: 800 }}>Choose the Full, Well-Formed Answer!</h3>

        <div style={{ display: 'grid', gap: '12px' }}>
          {CHECKPOINTS.map((q) => {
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
                      'Watch out—incomplete fragments are missing a subject, verb, or full stop!'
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
          <span>Start Sentence Brick Builder</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
