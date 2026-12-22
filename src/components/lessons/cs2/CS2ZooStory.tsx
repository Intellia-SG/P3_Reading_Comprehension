import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS2ZooStoryProps {
  onNextPhase: () => void;
}

interface ZooScene {
  id: number;
  badge: string;
  title: string;
  whTag: string;
  text: string;
  narration: string;
}

const ZOO_SCENES: ZooScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · ARRIVAL',
    title: '1. Sunday Morning Arrival',
    whTag: 'WHO (A Family) · WHEN (Sunday morning) · HOW (By green train)',
    text: 'On Sunday morning, Maya, her brother Leo, Mum, and Dad arrived at Sunny Wildlife Zoo. They had travelled quickly on the bright green MRT train.',
    narration: 'Scene one... On Sunday morning, Maya, her brother Leo, Mum, and Dad arrived at Sunny Wildlife Zoo. How did they travel? They rode the bright green train!',
  },
  {
    id: 2,
    badge: 'SCENE 2 · GIANTS',
    title: '2. Elephants and Giraffes',
    whTag: 'WHAT (Elephants and giraffes)',
    text: 'Along the sunny zoo trail, the family saw friendly grey elephants spraying cool mist and tall spotted giraffes stretching to nibble green leaves.',
    narration: 'Scene two... What animals did they see first? Along the sunny zoo trail, the family saw grey elephants spraying water and tall spotted giraffes munching leaves.',
  },
  {
    id: 3,
    badge: 'SCENE 3 · PLAYTIME',
    title: '3. Watch Monkeys Playing',
    whTag: 'WHAT (Monkeys swinging) · WHY (Playful & exciting)',
    text: 'Next, everyone stopped to watch cheeky brown monkeys swinging gracefully from rope vines and playing tag together on tall wooden branches.',
    narration: 'Scene three... Next, they watched playful brown monkeys swinging on vines and playing tag high in the treetops!',
  },
  {
    id: 4,
    badge: 'SCENE 4 · LUNCH BREAK',
    title: '4. Lunch Near a Pond',
    whTag: 'WHERE (Near a calm pond)',
    text: 'At midday, the hungry family sat near a calm blue pond under shady palm trees to eat their warm sandwiches, sweet apples, and cool juice.',
    narration: 'Scene four... Where did they eat lunch? At midday, the family sat near a calm blue pond under shady trees to eat sandwiches and sweet apples.',
  },
  {
    id: 5,
    badge: 'SCENE 5 · GOING HOME',
    title: '5. Returning Home Happily',
    whTag: 'WHEN (In the evening) · WHY (Loved the playful animals)',
    text: 'In the evening, the family boarded the train home happily. They enjoyed the trip so much because watching all the playful animals together was unforgettable!',
    narration: 'Scene five... In the evening, the family returned home happily. Why did they enjoy the trip? Because watching all the playful animals together was unforgettable!',
  },
];

const WH_QUESTIONS = [
  {
    id: 'q-who',
    whWord: '🧑 WHO',
    question: '1. Who visited the zoo?',
    options: ['Maya, Leo, Mum, and Dad (a family)', 'A bus driver and a firefighter', 'Only Maya by herself'],
    correctIndex: 0,
    explanation: 'WHO asks for people! Scene 1 introduces the family: Maya, Leo, Mum, and Dad.',
  },
  {
    id: 'q-what',
    whWord: '🎁 WHAT',
    question: '2. What animals did they see?',
    options: ['Elephants, giraffes, and monkeys', 'Polar bears and penguins', 'Sharks and whales'],
    correctIndex: 0,
    explanation: 'WHAT asks for things/animals! Scenes 2 & 3 show elephants, giraffes, and monkeys.',
  },
  {
    id: 'q-where',
    whWord: '📍 WHERE',
    question: '3. Where did they eat lunch?',
    options: ['Near a calm pond under shady trees', 'Inside a noisy train station', 'On top of a rollercoaster'],
    correctIndex: 0,
    explanation: 'WHERE asks for a place! Scene 4 tells us they ate lunch near a calm blue pond.',
  },
  {
    id: 'q-when',
    whWord: '⏰ WHEN',
    question: '4. When did they visit?',
    options: ['On Sunday morning', 'On Monday night', 'During snowy winter'],
    correctIndex: 0,
    explanation: 'WHEN asks for a time or day! Scene 1 says they arrived on Sunday morning.',
  },
  {
    id: 'q-why',
    whWord: '💡 WHY',
    question: '5. Why did they enjoy the trip?',
    options: ['Because watching all the playful animals together was unforgettable', 'Because they lost their camera', 'Because the zoo gates were closed'],
    correctIndex: 0,
    explanation: 'WHY asks for a reason! Scene 5 gives "because watching all the playful animals together was unforgettable".',
  },
  {
    id: 'q-how',
    whWord: '🚌 HOW',
    question: '6. How did they travel?',
    options: ['By riding the bright green train', 'By sailing across an ocean ship', 'By walking all morning in the rain'],
    correctIndex: 0,
    explanation: 'HOW asks for the way/method! Scene 1 says they travelled on the bright green MRT train.',
  },
];

export const CS2ZooStory: React.FC<CS2ZooStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = ZOO_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = ZOO_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < ZOO_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderZooSceneSvg = (id: number) => (
    <svg viewBox="0 0 600 220" className="w-full" style={{ borderRadius: '18px', border: '2px solid #99f6e4', background: '#ecfeff' }}>
      <rect width="600" height="165" fill={id === 5 ? '#fdba74' : '#bae6fd'} />
      <rect y="165" width="600" height="55" fill="#86efac" />
      <circle cx="520" cy="46" r="24" fill={id === 5 ? '#f97316' : '#fde047'} />

      {id === 1 && (
        <g>
          {/* Green Train + Zoo Entrance Gate */}
          <rect x="65" y="102" width="190" height="62" rx="14" fill="#0f766e" />
          <rect x="85" y="116" width="42" height="24" rx="5" fill="#ccfbf1" />
          <rect x="140" y="116" width="42" height="24" rx="5" fill="#ccfbf1" />
          <rect x="195" y="116" width="42" height="24" rx="5" fill="#ccfbf1" />
          <rect x="330" y="88" width="205" height="77" rx="10" fill="none" stroke="#b45309" strokeWidth="8" />
          <rect x="360" y="72" width="145" height="32" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <text x="432" y="93" textAnchor="middle" fill="#92400e" fontWeight="800" fontSize="14">SUNNY ZOO</text>
        </g>
      )}

      {id === 2 && (
        <g>
          {/* Giraffe */}
          <rect x="405" y="55" width="24" height="82" rx="10" fill="#f59e0b" />
          <ellipse cx="422" cy="52" rx="18" ry="12" fill="#f59e0b" />
          <ellipse cx="395" cy="142" rx="34" ry="22" fill="#fbbf24" />
          {/* Elephant */}
          <g transform="translate(175, 130)">
            <g className="stage-bob">
              <ellipse cx="0" cy="0" rx="52" ry="34" fill="#94a3b8" />
              <circle cx="48" cy="-12" r="24" fill="#94a3b8" />
              <path d="M68 -6 Q88 10 74 28" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )}

      {id === 3 && (
        <g>
          {/* Monkeys swinging on vine */}
          <path d="M80 25 Q300 95 520 25" fill="none" stroke="#15803d" strokeWidth="6" />
          <g transform="translate(220, 92)">
            <g className="stage-bob">
              <circle cx="0" cy="0" r="22" fill="#92400e" />
              <circle cx="0" cy="4" r="14" fill="#fed7aa" />
              <circle cx="-5" cy="2" r="3" fill="#0f172a" />
              <circle cx="5" cy="2" r="3" fill="#0f172a" />
            </g>
          </g>
          <g transform="translate(380, 95)">
            <g className="stage-bob">
              <circle cx="0" cy="0" r="20" fill="#92400e" />
              <circle cx="0" cy="4" r="12" fill="#fed7aa" />
              <circle cx="-4" cy="2" r="2.5" fill="#0f172a" />
              <circle cx="4" cy="2" r="2.5" fill="#0f172a" />
            </g>
          </g>
        </g>
      )}

      {id === 4 && (
        <g>
          {/* Pond + Picnic Basket */}
          <ellipse cx="400" cy="188" rx="135" ry="22" fill="#38bdf8" />
          <rect x="115" y="138" width="130" height="44" rx="10" fill="#f97316" stroke="#c2410c" strokeWidth="3" />
          <text x="180" y="165" textAnchor="middle" fill="#ffffff" fontWeight="800" fontSize="14">🥪 Picnic Lunch</text>
        </g>
      )}

      {id === 5 && (
        <g>
          {/* Family riding green train home at sunset */}
          <rect x="160" y="102" width="280" height="62" rx="16" fill="#0f766e" />
          <circle cx="215" cy="166" r="12" fill="#1e293b" />
          <circle cx="385" cy="166" r="12" fill="#1e293b" />
          <text x="300" y="140" textAnchor="middle" fill="#fef08a" fontWeight="800" fontSize="16">
            💛 Happy Train Ride Home!
          </text>
        </g>
      )}
    </svg>
  );

  return (
    <div className="story-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
            <span>PHASE 2 · STORY — ALL 6 WH-QUESTIONS</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>🦒 A Day at the Zoo</h2>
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

      {/* Scene Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        {ZOO_SCENES.map((s, idx) => (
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
              border: sceneIdx === idx ? '2px solid #0f766e' : '1.5px solid var(--color-line)',
              background: sceneIdx === idx ? '#ccfbf1' : '#ffffff',
              color: sceneIdx === idx ? '#0f766e' : 'var(--color-ink)',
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

      {/* Illustrated Zoo Scene */}
      <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '18px', border: '2px solid #e2e8f0', marginBottom: '18px' }}>
        {renderZooSceneSvg(scene.id)}

        <div style={{ marginTop: '14px' }}>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-heading)',
              fontSize: '11.5px',
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: '999px',
              background: '#ccfbf1',
              color: '#0f766e',
              marginBottom: '6px',
            }}
          >
            {scene.badge} · {scene.whTag}
          </span>
          <h3 style={{ margin: '0 0 8px', fontSize: '21px', fontWeight: 800 }}>{scene.title}</h3>
          <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.75, color: '#0f172a' }}>{scene.text}</p>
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
            disabled={sceneIdx === ZOO_SCENES.length - 1}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.min(ZOO_SCENES.length - 1, i + 1));
            }}
          >
            <span>Next Scene</span>
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      {/* 6 WH-Questions Checkpoint */}
      <div style={{ background: '#f0fdfa', border: '2px solid #99f6e4', borderRadius: '18px', padding: '18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#0f766e', marginBottom: '6px' }}>
          ✓ SIX WH-QUESTION CHECKPOINT
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: '19px', fontWeight: 800 }}>Answer All 6 WH-Questions About the Zoo Trip!</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
          {WH_QUESTIONS.map((q) => {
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
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#0f766e', marginBottom: '4px' }}>{q.whWord}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', marginBottom: '10px' }}>
                  {q.question}
                </div>
                <div style={{ display: 'grid', gap: '7px' }}>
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
                        padding: '8px 11px',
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
                        fontSize: '13.5px',
                        cursor: 'pointer',
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {answered && (
                  <div style={{ marginTop: '8px', fontSize: '13px', fontWeight: 700, color: correct ? '#166534' : '#b91c1c' }}>
                    {correct ? (
                      <span>
                        <CheckCircle2 size={14} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                        {q.explanation}
                      </span>
                    ) : (
                      'Check the WH-word clue above and try another option!'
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
          <span>Start WH-Wheel Trivia Race</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
