import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface N1StoryTheatreProps {
  onNextPhase: () => void;
}

interface PuppyScene {
  id: number;
  badge: string;
  title: string;
  caption: string;
  riyaLine?: string;
  brunoSound?: string;
  narration: string;
}

const SCENES: PuppyScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · BEGINNING',
    title: 'Playtime in the Garden',
    caption: 'On a sunny morning, Riya tossed a yellow ball across the green garden while her playful brown puppy, Bruno, leaped with joy!',
    riyaLine: '“Catch the ball, Bruno! Good boy!”',
    brunoSound: 'Woof! Woof!',
    narration:
      'Scene one... On a sunny morning, Riya tossed a yellow ball across the green garden... Riya laughed, Catch the ball, Bruno! Good boy!... Bruno barked happily, Woof! Woof!',
  },
  {
    id: 2,
    badge: 'SCENE 2 · INSIDE THE HOUSE',
    title: 'Fetching Bruno’s Water Bowl',
    caption: 'After running around, Bruno panted softly. Riya stepped inside the kitchen for a moment to fill his blue water bowl.',
    riyaLine: '“Wait right here in the garden, Bruno. I’ll be right back!”',
    narration:
      'Scene two... After running around, Bruno panted softly... Riya said gently, Wait right here in the garden, Bruno! I will be right back!... She hurried inside to fetch his blue water bowl.',
  },
  {
    id: 3,
    badge: 'SCENE 3 · UH-OH!',
    title: 'Bruno Disappears!',
    caption: 'When Riya stepped back into the garden with the water bowl, she gasped. The yellow ball lay on the grass—but Bruno was nowhere to be seen!',
    riyaLine: '“Oh no! Bruno? Where did you go?”',
    narration:
      'Scene three... When Riya stepped back into the garden, she gasped!... The yellow ball lay on the grass... but Bruno had disappeared! Riya called out, Oh no! Bruno? Where did you go?',
  },
  {
    id: 4,
    badge: 'SCENE 4 · TINY CLUES',
    title: 'Tiny Footprints by the Flowers',
    caption: 'Riya knelt near the bright pink and yellow flowerbed. Look! Five tiny muddy paw footprints led along the garden path toward the terrace!',
    riyaLine: '“Aha! Tiny footprints! Let’s follow these clues!”',
    narration:
      'Scene four... Riya knelt near the bright flowerbed... Look! Five tiny muddy paw footprints led along the path! Riya whispered excitedly, Aha! Tiny footprints! Let us follow these clues!',
  },
  {
    id: 5,
    badge: 'SCENE 5 · ENDING',
    title: 'Fast Asleep Behind the Flower Pot',
    caption: 'The footprints stopped behind a large terracotta flower pot. There was Bruno, curled up fast asleep in the cool shade! Riya smiled with relief.',
    riyaLine: '“There you are, sleepyhead! What a cosy hiding spot!”',
    brunoSound: 'Zzz… snuffle…',
    narration:
      'Scene five... The tiny footprints stopped behind a large terracotta flower pot... There was Bruno, curled up fast asleep in the cool shade!... Riya smiled softly, There you are, sleepyhead! What a cosy hiding spot!',
  },
];

const STORY_QUESTIONS = [
  {
    id: 'q1',
    question: '1. Who is the main character in the story?',
    options: ['Riya (and her puppy Bruno)', 'A postman', 'A grey cat'],
    correctIndex: 0,
    explanation: 'The story follows Riya searching for her missing puppy Bruno!',
  },
  {
    id: 'q2',
    question: '2. Where was Riya playing?',
    options: ['Inside a library', 'In the garden', 'At the beach'],
    correctIndex: 1,
    explanation: 'Scene 1 shows Riya tossing the ball for Bruno in the sunny garden.',
  },
  {
    id: 'q3',
    question: '3. What happened to Bruno?',
    options: [
      'He disappeared while Riya went inside to get his water bowl.',
      'He climbed to the top of an oak tree.',
      'He boarded a yellow school bus.',
    ],
    correctIndex: 0,
    explanation: 'In Scene 2 and 3, Bruno disappeared while Riya stepped inside for his water bowl.',
  },
  {
    id: 'q4',
    question: '4. How did Riya find him?',
    options: [
      'She followed his tiny footprints near the flowers to behind a flower pot.',
      'She asked a squirrel on the roof.',
      'She waited until next morning.',
    ],
    correctIndex: 0,
    explanation: 'Riya spotted Bruno’s tiny footprints near the flowers and found him sleeping behind a flower pot!',
  },
];

export const N1StoryTheatre: React.FC<N1StoryTheatreProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFromScene = (idx: number, autoNext: boolean) => {
    const sc = SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFromScene(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const handleTogglePlay = () => {
    if (isPlayingAll) {
      setIsPlayingAll(false);
      speech.stop();
    } else {
      setIsPlayingAll(true);
      playFromScene(sceneIdx, true);
    }
  };

  const renderVisualScene = (id: number) => {
    return (
      <svg
        viewBox="0 0 640 330"
        className="w-full"
        style={{ borderRadius: '18px', border: '2px solid #ebd8b0', background: '#eaf6ff' }}
        role="img"
        aria-label={scene.title}
      >
        <defs>
          <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#FEF9C3" />
          </linearGradient>
        </defs>
        <rect width="640" height="330" fill="url(#gSky)" />
        <circle cx="565" cy="58" r="32" fill="#FDE047" />
        {/* Garden Lawn & Fence */}
        <rect x="0" y="195" width="640" height="40" fill="#FEF3C7" />
        {[20, 68, 116, 164, 212, 260, 308, 356, 404, 452, 500, 548, 596].map((fx) => (
          <rect key={fx} x={fx} y="168" width="26" height="58" rx="6" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
        ))}
        <path d="M0 220 Q180 202 360 220 T640 212 L640 330 L0 330 Z" fill="#86EFAC" />
        <path d="M0 264 Q260 245 640 270 L640 330 L0 330 Z" fill="#4ADE80" />

        {/* Cozy House Door on Left */}
        <g transform="translate(22, 84)">
          <rect width="122" height="145" rx="8" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="3" />
          <polygon points="-8,4 61,-44 130,4" fill="#EA580C" />
          <rect x="42" y="68" width="42" height="77" rx="6" fill="#9A3412" />
          <circle cx="75" cy="108" r="4" fill="#FCD34D" />
        </g>

        {/* Flowers & Terracotta Pot on Right */}
        <g transform="translate(415, 200)">
          {[0, 36, 72].map((dx, i) => (
            <g key={dx} transform={`translate(${dx}, 0)`}>
              <line x1="12" y1="45" x2="12" y2="14" stroke="#15803D" strokeWidth="4" />
              <circle cx="12" cy="12" r="11" fill={i === 1 ? '#FACC15' : '#EC4899'} />
              <circle cx="12" cy="12" r="4.5" fill="#FFFBEB" />
            </g>
          ))}
        </g>

        {/* Big Flower Pot */}
        <g transform="translate(500, 198)">
          <polygon points="10,28 84,28 74,92 20,92" fill="#C2410C" stroke="#7C2D12" strokeWidth="3" />
          <rect x="4" y="18" width="86" height="14" rx="5" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
          <ellipse cx="47" cy="12" rx="34" ry="16" fill="#16A34A" />
        </g>

        {/* Scene-Specific Visual Storytelling */}
        {id === 1 && (
          <>
            {/* Riya happy in garden */}
            <g transform="translate(210, 146)">
              <g className="stage-bob">
                <circle cx="30" cy="24" r="19" fill="#FDBA74" />
                <path d="M11 22 C11 2, 49 2, 49 22" fill="#2A0F63" />
                <circle cx="24" cy="24" r="2.5" fill="#1B1238" />
                <circle cx="36" cy="24" r="2.5" fill="#1B1238" />
                <path d="M25 32 Q30 37 35 32" stroke="#9A3412" strokeWidth="2.2" fill="none" />
                <rect x="13" y="43" width="34" height="54" rx="12" fill="#6A3CF0" />
                <rect x="16" y="97" width="11" height="28" rx="4" fill="#1E293B" />
                <rect x="33" y="97" width="11" height="28" rx="4" fill="#1E293B" />
              </g>
            </g>
            {/* Bruno leaping + yellow ball */}
            <g transform="translate(325, 200)">
              <g className="stage-bob">
                <ellipse cx="38" cy="44" rx="28" ry="18" fill="#B4682A" />
                <circle cx="58" cy="26" r="16" fill="#D9904E" />
                <ellipse cx="47" cy="24" rx="6" ry="11" fill="#7C4315" />
                <circle cx="62" cy="23" r="2.5" fill="#1B1238" />
                <circle cx="68" cy="30" r="3" fill="#1B1238" />
                <rect x="18" y="54" width="8" height="16" rx="4" fill="#92400E" />
                <rect x="46" y="54" width="8" height="16" rx="4" fill="#92400E" />
              </g>
            </g>
            <circle cx="430" cy="248" r="13" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          </>
        )}

        {id === 2 && (
          <>
            {/* Riya stepping through door with blue water bowl */}
            <g transform="translate(106, 152)">
              <circle cx="28" cy="22" r="18" fill="#FDBA74" />
              <path d="M10 20 C10 2, 46 2, 46 20" fill="#2A0F63" />
              <rect x="12" y="40" width="32" height="50" rx="11" fill="#6A3CF0" />
              <ellipse cx="52" cy="64" rx="14" ry="7" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
            </g>
            {/* Bruno looking toward flower pot */}
            <g transform="translate(320, 212)">
              <ellipse cx="34" cy="42" rx="26" ry="16" fill="#B4682A" />
              <circle cx="52" cy="26" r="15" fill="#D9904E" />
              <ellipse cx="42" cy="24" rx="5.5" ry="10" fill="#7C4315" />
              <circle cx="57" cy="24" r="2.4" fill="#1B1238" />
            </g>
          </>
        )}

        {id === 3 && (
          <>
            {/* Surprised Riya holding blue bowl; empty garden */}
            <g transform="translate(190, 146)">
              <circle cx="30" cy="24" r="19" fill="#FDBA74" />
              <path d="M11 22 C11 2, 49 2, 49 22" fill="#2A0F63" />
              <circle cx="24" cy="23" r="2.8" fill="#1B1238" />
              <circle cx="36" cy="23" r="2.8" fill="#1B1238" />
              <circle cx="30" cy="33" r="4" fill="#9A3412" />
              <rect x="13" y="43" width="34" height="54" rx="12" fill="#6A3CF0" />
              <ellipse cx="56" cy="68" rx="15" ry="7" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
              <text x="64" y="20" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="26" fontWeight="800" fill="#DC2626">!?</text>
            </g>
            {/* Lone yellow ball on grass */}
            <circle cx="345" cy="268" r="13" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          </>
        )}

        {id === 4 && (
          <>
            {/* Riya kneeling with magnifying glass + 5 tiny muddy footprints */}
            <g transform="translate(268, 168)">
              <circle cx="30" cy="22" r="18" fill="#FDBA74" />
              <path d="M12 20 C12 2, 48 2, 48 20" fill="#2A0F63" />
              <rect x="14" y="40" width="32" height="46" rx="11" fill="#6A3CF0" />
              <circle cx="64" cy="58" r="16" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="4" />
              <line x1="75" y1="70" x2="88" y2="83" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
            </g>
            {[365, 395, 425, 455, 485].map((px, i) => (
              <g key={px} transform={`translate(${px}, ${265 - i * 4})`}>
                <circle cx="0" cy="0" r="5" fill="#78350F" />
                <circle cx="-5" cy="-6" r="2.2" fill="#78350F" />
                <circle cx="0" cy="-7" r="2.2" fill="#78350F" />
                <circle cx="5" cy="-6" r="2.2" fill="#78350F" />
              </g>
            ))}
          </>
        )}

        {id === 5 && (
          <>
            {/* Riya smiling warmly discovering Bruno sleeping behind the pot */}
            <g transform="translate(390, 152)">
              <g className="stage-bob">
                <circle cx="30" cy="24" r="19" fill="#FDBA74" />
                <path d="M11 22 C11 2, 49 2, 49 22" fill="#2A0F63" />
                <path d="M23 32 Q30 38 37 32" stroke="#9A3412" strokeWidth="2.4" fill="none" />
                <rect x="13" y="43" width="34" height="54" rx="12" fill="#6A3CF0" />
                <text x="58" y="22" fontSize="22">💛</text>
              </g>
            </g>
            {/* Bruno curled up sleeping right behind pot */}
            <g transform="translate(555, 244)">
              <ellipse cx="26" cy="22" rx="24" ry="15" fill="#B4682A" />
              <circle cx="14" cy="18" r="13" fill="#D9904E" />
              <path d="M9 17 Q13 20 17 17" stroke="#1B1238" strokeWidth="2" fill="none" />
              <text x="26" y="-4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800" fill="#2A0F63">Zzz</text>
            </g>
          </>
        )}
      </svg>
    );
  };

  const allAnswered = STORY_QUESTIONS.every((q) => answers[q.id] === q.correctIndex);

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Top Bar */}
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
          <span style={{ fontSize: '26px' }}>🐶</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>The Missing Little Puppy</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
            5 Visual Scenes · Riya &amp; Bruno
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-listen" onClick={handleTogglePlay}>
            {isPlayingAll ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlayingAll ? 'Pause Story' : 'Play Full Story'}</span>
          </button>
          <button type="button" className="btn-listen" onClick={() => playFromScene(sceneIdx, false)}>
            <Volume2 size={15} />
            <span>Read Scene {sceneIdx + 1}</span>
          </button>
        </div>
      </div>

      {/* Visual Storybook Stage */}
      <div className="reading-paper-card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                background: '#6a3cf0',
                color: '#ffffff',
                borderRadius: '999px',
                padding: '4px 12px',
                fontFamily: 'var(--font-heading)',
                fontSize: '13px',
                fontWeight: 800,
              }}
            >
              Scene {sceneIdx + 1} of {SCENES.length}
            </span>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#5d5878' }}>
              {scene.badge}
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
              disabled={sceneIdx === SCENES.length - 1}
              onClick={() => {
                setIsPlayingAll(false);
                speech.stop();
                setSceneIdx((i) => Math.min(SCENES.length - 1, i + 1));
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
              title="Restart story"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop">
          {renderVisualScene(scene.id)}

          {/* Speech Bubbles & Visual Caption Strip */}
          <div
            style={{
              marginTop: '14px',
              background: '#ffffff',
              borderRadius: '18px',
              border: '2px solid #6a3cf0',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800 }}>{scene.title}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read scene aloud">
                <Volume2 size={16} />
              </button>
            </div>

            <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.55 }}>{scene.caption}</p>

            {(scene.riyaLine || scene.brunoSound) && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '2px' }}>
                {scene.riyaLine && (
                  <button
                    type="button"
                    onClick={() => speech.speak(scene.riyaLine!)}
                    style={{
                      background: '#f3efff',
                      border: '1.5px solid #c9b8ff',
                      borderRadius: '14px',
                      padding: '8px 14px',
                      fontSize: '15px',
                      fontWeight: 700,
                      color: '#2a0f63',
                      textAlign: 'left',
                    }}
                  >
                    👧 <strong>Riya:</strong> {scene.riyaLine}
                  </button>
                )}
                {scene.brunoSound && (
                  <button
                    type="button"
                    onClick={() => speech.speak(scene.brunoSound!)}
                    style={{
                      background: '#fffbeb',
                      border: '1.5px solid #fcd34d',
                      borderRadius: '14px',
                      padding: '8px 14px',
                      fontSize: '15px',
                      fontWeight: 700,
                      color: '#78350f',
                    }}
                  >
                    🐶 <strong>Bruno:</strong> {scene.brunoSound}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 5-Scene Strip */}
        <div className="scene-tab-strip">
          {SCENES.map((sc, idx) => (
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

      {/* End-of-Story 4 Quick Questions */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="section-header-row" style={{ marginBottom: '12px' }}>
          <div>
            <div className="eyebrow-pill">✓ Story Check</div>
            <h3 style={{ fontSize: '21px', fontWeight: 800 }}>Check What Happened in the Story</h3>
          </div>
          {allAnswered && (
            <span className="progress-summary-pill" style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)' }}>
              ✓ All 4 Answered!
            </span>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '16px' }}>
          {STORY_QUESTIONS.map((q) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div
                key={q.id}
                style={{
                  background: '#faf9fe',
                  border: '1.5px solid var(--color-line)',
                  borderRadius: '16px',
                  padding: '14px',
                }}
              >
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15.5px', fontWeight: 800, marginBottom: '10px' }}>
                  {q.question}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {q.options.map((opt, idx) => {
                    const isThisPicked = picked === idx;
                    const rightOpt = idx === q.correctIndex;
                    let cls = 'btn-option';
                    if (picked !== undefined && isThisPicked && rightOpt) cls += ' btn-option--correct';
                    else if (picked !== undefined && isThisPicked && !rightOpt) cls += ' btn-option--wrong';

                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cls}
                        style={{ padding: '9px 12px', fontSize: '14.5px' }}
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                          if (rightOpt) speech.speak(q.explanation);
                          else speech.speak('Check the 5 story scenes above and try again!');
                        }}
                      >
                        <span>{opt}</span>
                        {picked !== undefined && isThisPicked && rightOpt && <CheckCircle2 size={16} />}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <div className={`feedback-banner ${isCorrect ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ fontSize: '13.5px', padding: '8px 10px' }}>
                    {isCorrect ? q.explanation : 'Have another look at the story scenes above!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Story Stage Builder Simulation</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
