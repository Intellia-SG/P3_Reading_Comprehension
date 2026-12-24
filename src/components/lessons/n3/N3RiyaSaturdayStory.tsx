import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { CartoonStoryFrame } from '../../illustrations/CartoonStoryFrame';

interface N3RiyaSaturdayStoryProps {
  onNextPhase: () => void;
}

interface SaturdayScene {
  id: number;
  time: string;
  seqWord: string;
  title: string;
  emoji: string;
  caption: string;
  narration: string;
}

const SATURDAY_SCENES: SaturdayScene[] = [
  {
    id: 1,
    time: '8:00 AM',
    seqWord: 'First',
    title: 'Waking Up & Brushing Teeth',
    emoji: '🪥',
    caption: 'First, at eight o’clock on Saturday morning, Riya stretched awake in her sunny bedroom and brushed her teeth until they sparkled.',
    narration: 'First, at eight o’clock on Saturday morning, Riya woke up smiling and brushed her teeth until they sparkled!',
  },
  {
    id: 2,
    time: '9:00 AM',
    seqWord: 'Next',
    title: 'Breakfast with Her Family',
    emoji: '🥞',
    caption: 'Next, Riya sat around the dining table with Mum, Dad, and her brother to enjoy warm pancakes and fresh orange juice.',
    narration: 'Next, at nine o’clock, Riya ate a delicious breakfast of warm pancakes with her family around the dining table.',
  },
  {
    id: 3,
    time: '11:00 AM',
    seqWord: 'Then',
    title: 'Visiting the Park with Her Brother',
    emoji: '🛝',
    caption: 'Then, after breakfast, Riya and her brother hurried to the neighbourhood park to race on the swings and kick a football on the green grass.',
    narration: 'Then, after breakfast, Riya visited the sunny park with her brother to play on the swings!',
  },
  {
    id: 4,
    time: '3:00 PM',
    seqWord: 'After That',
    title: 'Helping Mother Bake a Cake',
    emoji: '🎂',
    caption: 'After that, in the afternoon, Riya put on her apron and helped her mother mix flour, eggs, and strawberries to bake a fluffy birthday cake.',
    narration: 'After that, at three o’clock, Riya put on an apron and helped her mother bake a yummy strawberry cake in the kitchen!',
  },
  {
    id: 5,
    time: '8:30 PM',
    seqWord: 'Finally',
    title: 'Reading a Book Before Sleeping',
    emoji: '📖',
    caption: 'Finally, at bedtime, Riya tucked into her cosy blanket and read her favourite adventure storybook before drifting off to sleep.',
    narration: 'Finally, at eight-thirty at night, Riya read a cosy adventure book in bed before falling fast asleep!',
  },
];

const STORY_QUESTIONS = [
  {
    id: 'q1',
    question: '1. What did Riya do first?',
    options: ['She woke up and brushed her teeth.', 'She baked a cake.', 'She went to sleep.'],
    correctIndex: 0,
    explanation: 'At 8:00 AM (First), Riya woke up and brushed her teeth.',
  },
  {
    id: 'q2',
    question: '2. Where did she go after breakfast?',
    options: ['To the library', 'To the park with her brother', 'To the supermarket'],
    correctIndex: 1,
    explanation: 'Right after breakfast (Scene 3), Riya visited the park with her brother!',
  },
  {
    id: 'q3',
    question: '3. What did she bake?',
    options: ['Oatmeal bread', 'Chocolate cookies', 'A cake with her mother'],
    correctIndex: 2,
    explanation: 'In Scene 4, Riya helped her mother bake a cake!',
  },
  {
    id: 'q4',
    question: '4. What did she do before sleeping?',
    options: ['She rode a bicycle.', 'She read a book.', 'She brushed the floor.'],
    correctIndex: 1,
    explanation: 'Finally, before sleeping, Riya read a book in bed!',
  },
];

export const N3RiyaSaturdayStory: React.FC<N3RiyaSaturdayStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = SATURDAY_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = SATURDAY_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < SATURDAY_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="surface-card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '26px' }}>⏰</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>Riya’s Busy Saturday</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#0f766e', background: '#ccfbf1' }}>
            5-Event Visual Timeline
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
            <span>Read Event {sceneIdx + 1}</span>
          </button>
        </div>
      </div>

      {/* Connected Visual Timeline */}
      <div className="surface-card" style={{ padding: '16px 18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: 'var(--color-muted)', marginBottom: '10px', textTransform: 'uppercase' }}>
          Saturday Event Timeline (Tap any stop to jump)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '10px', position: 'relative' }}>
          {SATURDAY_SCENES.map((sc, idx) => {
            const active = idx === sceneIdx;
            const passed = idx <= sceneIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setIsPlayingAll(false);
                  speech.stop();
                  setSceneIdx(idx);
                }}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: '14px',
                  border: active ? '2.5px solid #0f766e' : passed ? '1.8px solid #6ee7b7' : '1.5px solid var(--color-line)',
                  background: active ? '#0f766e' : passed ? '#ecfdf5' : '#ffffff',
                  color: active ? '#ffffff' : '#1b1238',
                  transition: 'all 0.18s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 800, opacity: 0.9 }}>{sc.seqWord.toUpperCase()}</span>
                  <span style={{ fontSize: '18px' }}>{sc.emoji}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>{sc.time}</div>
                <div style={{ fontSize: '12px', opacity: 0.9, lineHeight: 1.3 }}>{sc.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Scene Card */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <span style={{ background: '#0f766e', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            {scene.seqWord} · {scene.time}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '36px', padding: '4px 10px' }}
              disabled={sceneIdx === 0}
              onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}
            >
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '36px', padding: '4px 10px' }}
              disabled={sceneIdx === SATURDAY_SCENES.length - 1}
              onClick={() => setSceneIdx((i) => Math.min(SATURDAY_SCENES.length - 1, i + 1))}
            >
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} onClick={() => setSceneIdx(0)}>
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop">
          <CartoonStoryFrame lessonId="n3" sceneId={scene.id} badge={`${scene.seqWord} · ${scene.time}`} title={scene.title} accentColor="#0f766e" height={300} onClick={() => speech.speak(scene.narration)} />
          <div style={{ marginTop: '14px', background: '#ffffff', borderRadius: '18px', border: '2px solid #0f766e', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800 }}>{scene.title}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read scene aloud">
                <Volume2 size={16} />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.55 }}>{scene.caption}</p>
          </div>
        </div>
      </div>

      {/* 4 Comprehension Questions */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#0f766e' }}>✓ Sequence Check</div>
        <h3 style={{ fontSize: '21px', fontWeight: 800, marginBottom: '14px' }}>Check Riya’s Saturday Order</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
          {STORY_QUESTIONS.map((q) => {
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
                          speech.speak(rightOpt ? q.explanation : 'Look at Riya’s Saturday timeline above and try again!');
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
                    {isCorrect ? q.explanation : 'Tap the timeline stops above to check the order!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Story Block Drop Simulation</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
