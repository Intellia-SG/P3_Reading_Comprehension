import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { CartoonStoryFrame } from '../../illustrations/CartoonStoryFrame';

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
        <CartoonStoryFrame lessonId="cs2" sceneId={scene.id} badge={scene.badge} title={scene.title} accentColor="#0f766e" height={300} onClick={() => speech.speak(scene.narration)} />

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
