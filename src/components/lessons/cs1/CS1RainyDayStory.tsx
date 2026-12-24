import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { CartoonStoryFrame } from '../../illustrations/CartoonStoryFrame';

interface CS1RainyDayStoryProps {
  onNextPhase: () => void;
}

interface RainyScene {
  id: number;
  badge: string;
  title: string;
  directFact: string;
  hiddenClue: string;
  text: string;
  narration: string;
}

const RAINY_SCENES: RainyScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · DARK SKY',
    title: '1. Dark Clouds Gather',
    directFact: 'Direct Fact: Tom looked outside and saw dark clouds covering the sky.',
    hiddenClue: 'Hidden Clue: Street lamps flickered on early in the morning—a storm was coming soon!',
    text: 'On Tuesday morning, Tom looked outside his bedroom window and saw thick dark clouds filling the sky. Even though it was daytime, the street lamps flickered on.',
    narration: 'Scene one... On Tuesday morning, Tom looked outside his bedroom window and saw thick dark clouds filling the sky. Even though it was daytime, the street lamps flickered on.',
  },
  {
    id: 2,
    badge: 'SCENE 2 · RAIN BEGINS',
    title: '2. Raindrops Start to Fall',
    directFact: 'Direct Fact: Tom heard crisp raindrops falling onto the glass window.',
    hiddenClue: 'Hidden Clue: Silver puddles formed on the steps—staying outdoors without cover would soak anyone!',
    text: 'Tap, tap, tap! Tom heard raindrops falling fast against the glass windowpane. Soon, wide silver puddles covered the stone steps in front of the house.',
    narration: 'Scene two... Tap, tap, tap! Tom heard raindrops falling fast against the glass windowpane. Soon, wide silver puddles covered the stone steps in front of the house.',
  },
  {
    id: 3,
    badge: 'SCENE 3 · A KIND GIFT',
    title: '3. Mother Brings an Umbrella',
    directFact: 'Direct Fact: Tom’s mother brought a bright yellow umbrella to the door.',
    hiddenClue: 'Hidden Clue: Mother prepared early so Tom would stay dry on his walk to school.',
    text: 'Before Tom stepped out for school, his mother brought a sturdy bright yellow umbrella to the front hallway. “Hold this tightly so you stay dry,” she reminded him with a smile.',
    narration: 'Scene three... Before Tom stepped out for school, his mother brought a sturdy bright yellow umbrella to the front hallway. Hold this tightly so you stay dry, she reminded him.',
  },
  {
    id: 4,
    badge: 'SCENE 4 · A NEIGHBOUR IN THE RAIN',
    title: '4. Waiting Without Cover',
    directFact: 'Direct Fact: Tom saw his neighbour Mrs. Lee standing in the rain near the gate.',
    hiddenClue: 'Hidden Clue: Holding a brown paper bag over her hair shows Mrs. Lee had no umbrella!',
    text: 'When Tom opened the yellow umbrella outside, he saw his neighbour, Mrs. Lee, standing in the rain by the bus stop. She was holding a crumpled brown paper bag over her hair to block the water.',
    narration: 'Scene four... When Tom opened the yellow umbrella outside, he saw his neighbour, Missus Lee, standing in the rain by the bus stop, holding a paper bag over her hair.',
  },
  {
    id: 5,
    badge: 'SCENE 5 · SHARING SMILES',
    title: '5. The Rainy Day Surprise',
    directFact: 'Direct Fact: Tom walked over and shared his yellow umbrella with his neighbour.',
    hiddenClue: 'Hidden Clue: Tom gave Mrs. Lee a warm rainy-day surprise through his kindness!',
    text: 'Tom hurried across the wet pavement, lifted his big yellow umbrella high, and shared it with his neighbour until the bus arrived. Mrs. Lee beamed and thanked him for the thoughtful surprise!',
    narration: 'Scene five... Tom hurried across the wet pavement, lifted his big yellow umbrella high, and shared it with his neighbour until the bus arrived. What a kind surprise!',
  },
];

const QUESTIONS = [
  {
    id: 'q1',
    typeLabel: '🔎 Literal Question',
    question: '1. What did Tom see outside?',
    options: ['Dark clouds filling the sky', 'A rainbow over the playground', 'Snow falling on the trees'],
    correctIndex: 0,
    explanation: 'Literal! Scene 1 states directly: "Tom looked outside his bedroom window and saw thick dark clouds."',
  },
  {
    id: 'q2',
    typeLabel: '🔎 Literal Question',
    question: '2. Who brought the umbrella?',
    options: ['Tom’s mother', 'Tom’s neighbour Mrs. Lee', 'The bus driver'],
    correctIndex: 0,
    explanation: 'Literal! Scene 3 tells us directly: "his mother brought a sturdy bright yellow umbrella."',
  },
  {
    id: 'q3',
    typeLabel: '🥽 Inferential Question',
    question: '3. Why did Tom share his umbrella?',
    options: [
      'Because Mrs. Lee was standing in the rain with no umbrella and needed help staying dry',
      'Because Tom wanted to throw away his umbrella',
      'Because the sun was shining too brightly',
    ],
    correctIndex: 0,
    explanation: 'Inferential! Seeing Mrs. Lee shield her hair with a paper bag gives us the clue that she had no umbrella and was getting wet.',
  },
  {
    id: 'q4',
    typeLabel: '🥽 Inferential Question',
    question: '4. How do we know it was raining?',
    options: [
      'Tom heard raindrops falling, silver puddles formed, and Mrs. Lee covered her hair from water',
      'A weather report played on the radio',
      'Tom put on his sunglasses',
    ],
    correctIndex: 0,
    explanation: 'Inferential + Text Clues! Hearing raindrops, seeing puddles on the steps, and watching Mrs. Lee block water prove it was raining!',
  },
];

export const CS1RainyDayStory: React.FC<CS1RainyDayStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [showClueMode, setShowClueMode] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = RAINY_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = RAINY_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < RAINY_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  

  return (
    <div className="story-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#1f5fbf', background: '#dbeafe' }}>
            <span>PHASE 2 · STORY — DIRECT FACTS & CLUES</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>☔ The Rainy Day Surprise</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-outline"
            onClick={() => setShowClueMode((prev) => !prev)}
            style={{
              borderColor: showClueMode ? '#0284c7' : undefined,
              background: showClueMode ? '#e0f2fe' : undefined,
              color: showClueMode ? '#0369a1' : undefined,
            }}
          >
            <Eye size={15} />
            <span>{showClueMode ? 'Clues Spotlight: ON' : 'Clues Spotlight: OFF'}</span>
          </button>

          <button
            type="button"
            className="btn-listen"
            onClick={() => playFrom(sceneIdx, false)}
          >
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
        {RAINY_SCENES.map((s, idx) => (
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
              border: sceneIdx === idx ? '2px solid #1f5fbf' : '1.5px solid var(--color-line)',
              background: sceneIdx === idx ? '#dbeafe' : '#ffffff',
              color: sceneIdx === idx ? '#1e3a8a' : 'var(--color-ink)',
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

      {/* Visual Story Scene Card */}
      <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '18px', border: '2px solid #e2e8f0', marginBottom: '18px' }}>
        <CartoonStoryFrame lessonId="cs1" sceneId={scene.id} badge={scene.badge} title={scene.title} accentColor="#1f5fbf" height={300} onClick={() => speech.speak(scene.narration)} />

        <div style={{ marginTop: '14px' }}>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-heading)',
              fontSize: '11.5px',
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: '999px',
              background: '#dbeafe',
              color: '#1e40af',
              marginBottom: '6px',
            }}
          >
            {scene.badge}
          </span>
          <h3 style={{ margin: '0 0 8px', fontSize: '21px', fontWeight: 800 }}>{scene.title}</h3>
          <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.75, color: '#0f172a' }}>{scene.text}</p>
        </div>

        {showClueMode && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px', marginTop: '14px' }}>
            <div style={{ padding: '10px 12px', borderRadius: '12px', background: '#fef9c3', border: '1.5px solid #fde047', fontSize: '13.5px', color: '#713f12', fontWeight: 700 }}>
              🔎 {scene.directFact}
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '12px', background: '#ecfeff', border: '1.5px solid #22d3ee', fontSize: '13.5px', color: '#164e63', fontWeight: 700 }}>
              🥽 {scene.hiddenClue}
            </div>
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

          <button
            type="button"
            className="btn-outline"
            onClick={() => playFrom(sceneIdx, false)}
          >
            <RotateCcw size={15} />
            <span>Replay Audio</span>
          </button>

          <button
            type="button"
            className="btn-outline"
            disabled={sceneIdx === RAINY_SCENES.length - 1}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.min(RAINY_SCENES.length - 1, i + 1));
            }}
          >
            <span>Next Scene</span>
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      {/* End-of-Story Literal & Inferential Checkpoints */}
      <div style={{ background: '#eff6ff', border: '2px solid #93c5fd', borderRadius: '18px', padding: '18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#1e40af', marginBottom: '6px' }}>
          ✓ DETECTIVE STORY CHECKPOINT
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: '19px', fontWeight: 800 }}>Answer Using Direct Facts & Clues!</h3>

        <div style={{ display: 'grid', gap: '14px' }}>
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
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#1f5fbf', marginBottom: '4px' }}>{q.typeLabel}</div>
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
                      'Look back at Tom’s scenes and clues—try another option!'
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
          <span>Start X-Ray Detective Game</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
