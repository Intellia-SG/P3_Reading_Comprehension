import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface N5BirdhouseStoryProps {
  onNextPhase: () => void;
}

interface BirdScene {
  id: number;
  badge: string;
  title: string;
  caption: string;
  dialogue?: string;
  narration: string;
}

const BIRD_SCENES: BirdScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · DISCOVERY',
    title: 'Birds Near a Fallen Birdhouse',
    caption: 'After strong winds blew through the yard, Leo walked outside and spotted two tiny bluebirds chirping anxiously near a fallen birdhouse on the grass.',
    dialogue: 'Leo: “Oh dear! The wind blew the birdhouse right out of the tree!”',
    narration: 'Scene one... After strong winds blew through the yard, Leo saw little birds fluttering anxiously near a fallen birdhouse on the grass... Oh dear, said Leo, the wind blew the birdhouse right out of the tree!',
  },
  {
    id: 2,
    badge: 'SCENE 2 · THE PROBLEM',
    title: 'The Birdhouse Is Broken',
    caption: 'Leo knelt down to inspect it. One side of the wooden roof had come loose, a wall was cracked, and the hanging rope had snapped—so the birds could not safely stay inside.',
    dialogue: 'Leo: “No wonder they look worried—the roof is broken and it is not safe!”',
    narration: 'Scene two... Leo noticed that the birdhouse was broken... One side of the roof was loose, a wall was cracked, and the hanging rope had snapped... The birds could not safely rest inside.',
  },
  {
    id: 3,
    badge: 'SCENE 3 · ASKING FOR HELP',
    title: 'Leo Asks His Grandfather for Help',
    caption: 'Knowing he needed tools and skill to fix wood safely, Leo hurried inside and asked his grandfather for help.',
    dialogue: 'Grandfather: “Good eyes, Leo! Let’s bring wood glue, small nails, and fresh rope to fix it together.”',
    narration: 'Scene three... Leo hurried inside and asked his grandfather for help!... Grandfather smiled warmly, Good eyes, Leo! Let us bring wood glue, small nails, and fresh rope to fix it together.',
  },
  {
    id: 4,
    badge: 'SCENE 4 · THE SOLUTION',
    title: 'Repairing the Birdhouse Together',
    caption: 'In the workshop, Leo held the wooden wall steady while Grandfather gently glued and nailed the loose roof back into place. Then they tied sturdy new rope and hung it securely high on the tree branch.',
    dialogue: 'Leo: “It looks strong and weatherproof now, Grandpa!”',
    narration: 'Scene four... Leo and his grandfather repaired the birdhouse together using wood glue, small nails, and sturdy rope, then hung it safely back up in the tree!',
  },
  {
    id: 5,
    badge: 'SCENE 5 · HAPPY ENDING',
    title: 'The Birds Return Safely',
    caption: 'Minutes later, the two little birds fluttered straight onto the tidy perch, hopped inside their warm dry home, and sang a joyful thank-you song!',
    dialogue: 'Birds: “Chirp-chirp! Tweet-tweet!”',
    narration: 'Scene five... Minutes later, the little birds fluttered safely back inside their repaired birdhouse and sang a cheerful song!',
  },
];

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. What happened to the birdhouse?',
    options: ['Strong winds blew it down from the tree and broke it.', 'A squirrel painted it blue.', 'Leo hid it inside the garage.'],
    correctIndex: 0,
    explanation: 'Strong winds caused the birdhouse to fall from the tree and break.',
  },
  {
    id: 'q2',
    question: '2. Why could the birds not use it?',
    options: ['Because it had fallen and was broken and unsafe.', 'Because they preferred swimming in a pond.', 'Because it was full of apples.'],
    correctIndex: 0,
    explanation: 'With a loose roof, cracked wall, and snapped rope on the ground, it was broken and unsafe for birds.',
  },
  {
    id: 'q3',
    question: '3. Who helped Leo?',
    options: ['His grandfather', 'A fireman', 'His classmate'],
    correctIndex: 0,
    explanation: 'Leo asked his grandfather, who brought tools and helped repair it!',
  },
  {
    id: 'q4',
    question: '4. How was the problem solved?',
    options: ['Leo and his grandfather repaired the birdhouse together and hung it safely back in the tree.', 'They threw the birdhouse away.', 'They taped paper over the cracks.'],
    correctIndex: 0,
    explanation: 'Repairing it with wood glue, nails, and fresh rope solved the problem so the birds returned safely!',
  },
];

export const N5BirdhouseStory: React.FC<N5BirdhouseStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = BIRD_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = BIRD_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < BIRD_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderBirdSceneSvg = (id: number) => (
    <svg viewBox="0 0 640 300" className="w-full" style={{ borderRadius: '18px', border: '2px solid #fbcfe8', background: '#FEFCE8' }}>
      <rect width="640" height="300" fill={id <= 2 ? '#E0F2FE' : '#FEFCE8'} />
      <rect y="210" width="640" height="90" fill="#86EFAC" />
      {/* Tree Trunk & Branch */}
      <rect x="440" y="30" width="44" height="195" rx="8" fill="#78350F" />
      <rect x="305" y="75" width="150" height="18" rx="8" fill="#78350F" />
      <circle cx="462" cy="48" r="78" fill="#15803D" />

      {/* Birdhouse position: fallen on ground in Scenes 1-2, on workbench in 3-4, safely hung in 5 */}
      {id <= 2 && (
        <g transform="translate(260, 178) rotate(22 45 45)">
          <rect x="12" y="28" width="66" height="58" rx="6" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
          <polygon points="2,32 45,2 88,32" fill="#DC2626" />
          <circle cx="45" cy="56" r="13" fill="#431407" />
          {id === 2 && <path d="M18 42 L38 64 M62 34 L72 72" stroke="#7C2D12" strokeWidth="3" strokeDasharray="4 3" />}
        </g>
      )}

      {id === 3 && (
        <g transform="translate(300, 106)">
          {/* Grandfather */}
          <circle cx="30" cy="24" r="20" fill="#FDBA74" />
          <path d="M10 22 C10 4, 50 4, 50 22" fill="#CBD5E1" />
          <rect x="10" y="44" width="40" height="56" rx="12" fill="#1F5FBF" />
        </g>
      )}

      {id === 4 && (
        <g transform="translate(245, 168)">
          <rect x="0" y="42" width="150" height="18" rx="6" fill="#92400E" />
          <rect x="44" y="-8" width="62" height="52" rx="6" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
          <polygon points="34,-4 75,-34 116,-4" fill="#0F766E" />
          <circle cx="75" cy="18" r="12" fill="#431407" />
          <text x="124" y="18" fontSize="26">🔨</text>
        </g>
      )}

      {id === 5 && (
        <g transform="translate(320, 88)">
          <line x1="45" y1="-6" x2="45" y2="12" stroke="#78350F" strokeWidth="4" />
          <rect x="12" y="28" width="66" height="58" rx="6" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
          <polygon points="2,32 45,2 88,32" fill="#0F766E" />
          <circle cx="45" cy="56" r="13" fill="#431407" />
          <text x="92" y="34" fontSize="24">🎶</text>
        </g>
      )}

      {/* Leo */}
      <g transform="translate(110, 126)">
        <g className="stage-bob">
          <circle cx="28" cy="22" r="19" fill="#FDBA74" />
          <path d="M9 18 C9 2, 47 2, 47 18" fill="#1E293B" />
          <rect x="11" y="41" width="34" height="52" rx="12" fill="#BE185D" />
          <rect x="14" y="93" width="11" height="24" rx="4" fill="#1E293B" />
          <rect x="31" y="93" width="11" height="24" rx="4" fill="#1E293B" />
        </g>
      </g>

      {/* Bluebirds */}
      <text x={id === 5 ? 390 : 210} y={id === 5 ? 116 : 190} fontSize="30">🐦</text>
      <text x={id === 5 ? 280 : 370} y={id === 5 ? 124 : 185} fontSize="26">🐦</text>
    </svg>
  );

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="surface-card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '26px' }}>🐦</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>The Broken Birdhouse</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#be185d', background: '#fce7f3' }}>
            5 Scenes · Leo &amp; Grandfather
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

      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <span style={{ background: '#be185d', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            Scene {sceneIdx + 1} of {BIRD_SCENES.length} · {scene.badge}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === 0} onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}>
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === BIRD_SCENES.length - 1} onClick={() => setSceneIdx((i) => Math.min(BIRD_SCENES.length - 1, i + 1))}>
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} onClick={() => setSceneIdx(0)}>
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop">
          {renderBirdSceneSvg(scene.id)}
          <div style={{ marginTop: '14px', background: '#ffffff', borderRadius: '18px', border: '2px solid #be185d', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800 }}>{scene.title}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read scene aloud">
                <Volume2 size={16} />
              </button>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '17px', lineHeight: 1.55 }}>{scene.caption}</p>
            {scene.dialogue && (
              <button
                type="button"
                onClick={() => speech.speak(scene.dialogue!)}
                style={{ background: '#fdf2f8', border: '1.5px solid #fbcfe8', borderRadius: '12px', padding: '7px 12px', fontSize: '14.5px', fontWeight: 700, color: '#831843' }}
              >
                💬 {scene.dialogue}
              </button>
            )}
          </div>
        </div>

        <div className="scene-tab-strip">
          {BIRD_SCENES.map((sc, idx) => (
            <button key={sc.id} type="button" className={`scene-tab-btn ${idx === sceneIdx ? 'scene-tab-btn--active' : ''}`} onClick={() => setSceneIdx(idx)}>
              Scene {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Comprehension Questions */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#be185d', background: '#fce7f3' }}>✓ Problem &amp; Solution Check</div>
        <h3 style={{ fontSize: '21px', fontWeight: 800, marginBottom: '14px' }}>Check What Happened in the Story</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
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
                          speech.speak(rightOpt ? q.explanation : 'Look closely at Leo’s 5 scenes above and try again!');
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
                    {isCorrect ? q.explanation : 'Check the 5 scenes above for Leo and his grandfather!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Lock &amp; Key Escape Room</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
