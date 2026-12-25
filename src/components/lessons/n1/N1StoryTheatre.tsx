import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { CartoonStoryFrame } from '../../illustrations/CartoonStoryFrame';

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
    options: ['A grey cat', 'A postman', 'Riya (and her puppy Bruno)'],
    correctIndex: 2,
    explanation: 'The story follows Riya searching for her missing puppy Bruno!',
  },
  {
    id: 'q2',
    question: '2. Where was Riya playing?',
    options: ['At the beach', 'In the garden', 'Inside a library'],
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
      'She asked a squirrel on the roof.',
      'She followed his tiny footprints near the flowers to behind a flower pot.',
      'She waited until next morning.',
    ],
    correctIndex: 1,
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
          <CartoonStoryFrame lessonId="n1" sceneId={scene.id} badge={scene.badge} title={scene.title} accentColor="#6a3cf0" height={300} onClick={() => speech.speak(scene.narration)} />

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
