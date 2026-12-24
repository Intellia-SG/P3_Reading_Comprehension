import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { CartoonStoryFrame } from '../../illustrations/CartoonStoryFrame';
import { AnimatedEmotionAvatar, EmotionId } from './AnimatedEmotionAvatar';

interface N6MiaSchoolStoryProps {
  onNextPhase: () => void;
}

interface MiaScene {
  id: number;
  badge: string;
  title: string;
  miaEmotion: EmotionId;
  caption: string;
  dialogue: { speaker: string; line: string };
  narration: string;
}

const MIA_SCENES: MiaScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · OUTSIDE CLASS 3B',
    title: 'Nervous Outside the Classroom',
    miaEmotion: 'nervous',
    caption:
      'On Monday morning, Mia stood outside her brand-new classroom clutching her purple backpack. Her heart fluttered fast because she did not know any classmates yet.',
    dialogue: { speaker: 'Mia', line: '“Oh dear... What if nobody wants to play with me at recess?”' },
    narration:
      'Scene one... On Monday morning, Mia stood outside her new classroom clutching her purple backpack... Her heart fluttered because she did not know anyone yet... Oh dear, Mia whispered nervously, what if nobody wants to play with me?',
  },
  {
    id: 2,
    badge: 'SCENE 2 · A WARM HELLO',
    title: 'Meeting a Friendly Classmate',
    miaEmotion: 'surprised',
    caption:
      'Suddenly, a cheerful girl named Priya walked over with a welcoming grin and pointed to an empty seat beside her desk.',
    dialogue: { speaker: 'Priya', line: '“Hi! I’m Priya! Would you like to sit next to me today?”' },
    narration:
      'Scene two... Suddenly, a friendly classmate named Priya smiled warmly... Hi, I am Priya! Would you like to sit next to me today?... Mia felt surprised and relieved!',
  },
  {
    id: 3,
    badge: 'SCENE 3 · ART DESK',
    title: 'Sitting Together & Drawing Pictures',
    miaEmotion: 'relieved',
    caption:
      'Mia let out a soft sigh of relief. Soon, Mia and Priya were giggling as they shared bright crayons and drew a silver rocket ship together.',
    dialogue: { speaker: 'Mia', line: '“Thank you for sharing your crayons, Priya! Look at our rocket!”' },
    narration:
      'Scene three... Mia let out a soft sigh of relief... Soon, Mia and Priya sat together drawing a colourful rocket ship and giggling!',
  },
  {
    id: 4,
    badge: 'SCENE 4 · CLASSROOM ACTIVITY',
    title: 'Participating in Class',
    miaEmotion: 'excited',
    caption:
      'When Mrs Lim asked who wanted to show their welcome poster, Mia raised her hand bravely and explained how they drew the rocket!',
    dialogue: { speaker: 'Mrs Lim', line: '“Wonderful teamwork and clear speaking, Mia!”' },
    narration:
      'Scene four... During the classroom activity, Mia raised her hand bravely and shared her drawing! Mrs Lim beamed, Wonderful teamwork and clear speaking, Mia!',
  },
  {
    id: 5,
    badge: 'SCENE 5 · HOME TIME',
    title: 'Happy and Confident',
    miaEmotion: 'happy',
    caption:
      'By three o’clock, Mia skipped out of the school gate beaming from ear to ear. She felt happy, proud, and confident about coming back tomorrow!',
    dialogue: { speaker: 'Mia', line: '“School is awesome! I can’t wait for tomorrow!”' },
    narration:
      'Scene five... By three o’clock, Mia skipped out of school beaming from ear to ear, feeling happy and confident about tomorrow!',
  },
];

const CHECKPOINTS = [
  {
    id: 'q1',
    question: '1. How did Mia feel before entering the classroom?',
    options: ['Nervous', 'Angry', 'Sleepy'],
    correctIndex: 0,
    explanation: 'In Scene 1, Mia clutched her backpack with a fluttering heart because she felt nervous.',
  },
  {
    id: 'q2',
    question: '2. Why was she nervous?',
    options: [
      'Because it was a brand-new school and she did not know any classmates yet.',
      'Because she lost her raincoat.',
      'Because she did not like drawing.',
    ],
    correctIndex: 0,
    explanation: 'Being in a new school without knowing anyone made Mia feel nervous.',
  },
  {
    id: 'q3',
    question: '3. What made her feel better?',
    options: [
      'Meeting friendly classmate Priya and drawing pictures together.',
      'Going straight home at 8:00 AM.',
      'Hiding behind the bookshelf.',
    ],
    correctIndex: 0,
    explanation: 'Priya’s friendly welcome and drawing together helped Mia feel relieved and comfortable!',
  },
  {
    id: 'q4',
    question: '4. How did she feel at the end?',
    options: ['Happy and confident', 'Worried and lonely', 'Frightened'],
    correctIndex: 0,
    explanation: 'By Scene 5, Mia skipped out smiling, feeling happy and confident!',
  },
];

export const N6MiaSchoolStory: React.FC<N6MiaSchoolStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = MIA_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = MIA_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < MIA_SCENES.length - 1) {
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
          <span style={{ fontSize: '26px' }}>🎒</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>Mia’s First Day at School</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0 }}>5 Scenes · Emotion Journey</span>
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

      {/* Visual Story Scene Card */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <span style={{ background: '#6a3cf0', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            Scene {sceneIdx + 1} of {MIA_SCENES.length} · {scene.badge}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === 0} onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}>
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === MIA_SCENES.length - 1} onClick={() => setSceneIdx((i) => Math.min(MIA_SCENES.length - 1, i + 1))}>
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} onClick={() => setSceneIdx(0)}>
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <CartoonStoryFrame
            lessonId="n6"
            sceneId={scene.id}
            badge={scene.badge}
            title={scene.title}
            accentColor="#6a3cf0"
            height={285}
            onClick={() => speech.speak(scene.narration)}
            extraOverlay={
              <div
                style={{
                  position: 'absolute',
                  right: '14px',
                  bottom: '14px',
                  zIndex: 4,
                  background: 'rgba(255,255,255,0.92)',
                  borderRadius: '999px',
                  padding: '6px',
                  boxShadow: '0 8px 20px rgba(27,18,56,0.28)',
                  border: '2.5px solid #6a3cf0',
                }}
              >
                <AnimatedEmotionAvatar emotion={scene.miaEmotion} size={96} />
              </div>
            }
          />

          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: '2px solid #6a3cf0',
              padding: '18px',
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase', background: '#f3efff', padding: '6px 12px', borderRadius: '999px' }}>
                Mia feels: {scene.miaEmotion}
              </div>
            </div>

          <div style={{ flex: 1, minWidth: '240px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>{scene.title}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read scene aloud">
                <Volume2 size={16} />
              </button>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: '17px', lineHeight: 1.55 }}>{scene.caption}</p>
            <button
              type="button"
              onClick={() => speech.speak(scene.dialogue.line)}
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
              💬 <strong>{scene.dialogue.speaker}:</strong> {scene.dialogue.line}
            </button>
          </div>
          </div>
        </div>

        <div className="scene-tab-strip">
          {MIA_SCENES.map((sc, idx) => (
            <button key={sc.id} type="button" className={`scene-tab-btn ${idx === sceneIdx ? 'scene-tab-btn--active' : ''}`} onClick={() => setSceneIdx(idx)}>
              Scene {idx + 1}: {sc.miaEmotion}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Emotion Checkpoints */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill">✓ Emotion Checkpoints</div>
        <h3 style={{ fontSize: '21px', fontWeight: 800, marginBottom: '14px' }}>Check Mia’s Feelings &amp; Reasons</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
          {CHECKPOINTS.map((q) => {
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
                          speech.speak(rightOpt ? q.explanation : 'Look back at Mia’s expressions across the 5 scenes and try again!');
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
                    {isCorrect ? q.explanation : 'Check Mia’s mood mask in that scene above!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Mood Mask Studio Simulation</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
