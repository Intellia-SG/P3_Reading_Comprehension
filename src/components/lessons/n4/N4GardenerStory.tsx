import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Umbrella, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { CartoonStoryFrame } from '../../illustrations/CartoonStoryFrame';

interface N4GardenerStoryProps {
  onNextPhase: () => void;
}

interface GardenerScene {
  id: number;
  badge: string;
  title: string;
  caption: string;
  samLine?: string;
  narration: string;
}

const SAM_SCENES: GardenerScene[] = [
  {
    id: 1,
    badge: 'SCENE 1',
    title: 'An Empty Patch of Soil',
    caption: 'Behind his house, a young boy named Sam noticed a quiet, empty patch of brown soil. Nothing was growing there yet.',
    samLine: '“Hmm! I can turn this bare soil into a bright flower garden!”',
    narration: 'Scene one... Behind his house, Sam discovered an empty patch of brown soil... Sam smiled, I can turn this bare soil into a bright flower garden!',
  },
  {
    id: 2,
    badge: 'SCENE 2',
    title: 'Planting Flower Seeds',
    caption: 'First, Sam loosened the soil gently with a small trowel and tucked tiny flower seeds neatly into warm rows.',
    samLine: '“Sleep tight in the soil, little seeds!”',
    narration: 'Scene two... Sam loosened the soil gently and planted tiny flower seeds into neat rows... Sleep tight in the soil, little seeds!',
  },
  {
    id: 3,
    badge: 'SCENE 3',
    title: 'Watering the Plants Every Day',
    caption: 'Every morning and evening, Sam carried his blue watering can and gave the thirsty soil a gentle shower of water.',
    samLine: '“Drink up, little seeds! Fresh water will help you grow.”',
    narration: 'Scene three... Every single day, Sam watered the garden carefully with his blue watering can... Drink up, little seeds!',
  },
  {
    id: 4,
    badge: 'SCENE 4',
    title: 'Small Plants Begin to Grow',
    caption: 'After several sunny days, tiny green shoots poked out of the soil and grew sturdy stems and bright green leaves!',
    samLine: '“Look! Little green leaves are sprouting everywhere!”',
    narration: 'Scene four... After some sunny days, small green plants began to grow upward toward the warm sunlight!',
  },
  {
    id: 5,
    badge: 'SCENE 5',
    title: 'Beautiful Flowers Attract Butterflies',
    caption: 'Soon, tall yellow sunflowers and pink blossoms opened wide! Colourful butterflies fluttered happily around Sam’s thriving garden.',
    samLine: '“Taking good care of plants really helps them grow!”',
    narration: 'Scene five... Beautiful flowers bloomed and attracted fluttering butterflies!... Sam beamed, Taking good care of plants really helps them grow!',
  },
];

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. What was Sam doing?',
    options: ['Playing video games inside', 'Taking care of a small garden by planting and watering seeds', 'Painting a wooden fence'],
    correctIndex: 1,
    explanation: 'Sam planted flower seeds and watered his small garden every day.',
  },
  {
    id: 'q2',
    question: '2. Why did he water the plants?',
    options: ['To help the seeds and plants grow healthy', 'To wash away the soil', 'To make mud puddles for jumping'],
    correctIndex: 0,
    explanation: 'Sam watered the plants every day so they could grow into strong flowers.',
  },
  {
    id: 'q3',
    question: '3. What happened after some days?',
    options: ['All the seeds vanished', 'Small plants grew and bloomed into flowers that attracted butterflies', 'Snow covered the yard'],
    correctIndex: 1,
    explanation: 'Small plants grew, bloomed into flowers, and attracted butterflies!',
  },
  {
    id: 'q4',
    question: '4. What is the story mostly about? (Main Idea)',
    options: ['Watering cans are blue.', 'Butterflies are yellow.', 'Caring for plants helps them grow.'],
    correctIndex: 2,
    explanation: 'Every scene supports the central Main Idea: Caring for plants helps them grow!',
  },
];

export const N4GardenerStory: React.FC<N4GardenerStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = SAM_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = SAM_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < SAM_SCENES.length - 1) {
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
          <span style={{ fontSize: '26px' }}>🌻</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>The Helpful Little Gardener</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#b45309', background: '#fef3c7' }}>
            5 Scenes · Sam’s Garden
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

      {/* Story Visual Reader */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <span style={{ background: '#b45309', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            Scene {sceneIdx + 1} of {SAM_SCENES.length}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === 0} onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}>
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === SAM_SCENES.length - 1} onClick={() => setSceneIdx((i) => Math.min(SAM_SCENES.length - 1, i + 1))}>
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} onClick={() => setSceneIdx(0)}>
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop">
          <CartoonStoryFrame lessonId="n4" sceneId={scene.id} badge={scene.badge} title={scene.title} accentColor="#b45309" height={300} onClick={() => speech.speak(scene.narration)} />
          <div style={{ marginTop: '14px', background: '#ffffff', borderRadius: '18px', border: '2px solid #b45309', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800 }}>{scene.title}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read scene aloud">
                <Volume2 size={16} />
              </button>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '17px', lineHeight: 1.55 }}>{scene.caption}</p>
            {scene.samLine && (
              <button
                type="button"
                onClick={() => speech.speak(scene.samLine!)}
                style={{ background: '#ecfdf5', border: '1.5px solid #86efac', borderRadius: '12px', padding: '7px 12px', fontSize: '14.5px', fontWeight: 700, color: '#14532d' }}
              >
                🧑‍🌾 <strong>Sam:</strong> {scene.samLine}
              </button>
            )}
          </div>
        </div>

        <div className="scene-tab-strip">
          {SAM_SCENES.map((sc, idx) => (
            <button key={sc.id} type="button" className={`scene-tab-btn ${idx === sceneIdx ? 'scene-tab-btn--active' : ''}`} onClick={() => setSceneIdx(idx)}>
              Scene {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Central Idea Banner */}
      <div className="surface-card" style={{ padding: '18px 20px', background: '#f3efff', border: '2px solid #c9b8ff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Umbrella size={32} color="#6a3cf0" />
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
              Central Main Idea of the Story
            </div>
            <div style={{ fontSize: '19px', fontWeight: 800, color: '#2a0f63' }}>
              “Caring for plants helps them grow.”
            </div>
          </div>
        </div>
        <button type="button" className="btn-listen" onClick={() => speech.speak('The central idea of this story is: Caring for plants helps them grow. Everything Sam did—planting seeds and watering daily—supports this main idea.')}>
          <Volume2 size={15} />
          <span>Explain Main Idea</span>
        </button>
      </div>

      {/* 4 Questions */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#b45309', background: '#fef3c7' }}>✓ Story &amp; Main Idea Check</div>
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
                          speech.speak(rightOpt ? q.explanation : 'Check Sam’s 5 garden scenes above and try again!');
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
                    {isCorrect ? q.explanation : 'Think about what the whole story is mostly about!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Umbrella Catch Game</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
