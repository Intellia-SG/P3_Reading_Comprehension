import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { CartoonStoryFrame } from '../../illustrations/CartoonStoryFrame';

interface CS5FloodedPlaygroundStoryProps {
  onNextPhase: () => void;
}

interface FloodScene {
  id: number;
  badge: string;
  title: string;
  causeLabel: string;
  effectLabel: string;
  text: string;
  narration: string;
}

const FLOOD_SCENES: FloodScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · STORM BUILDING',
    title: '1. Dark Clouds Gather Above the School',
    causeLabel: 'CAUSE: Warm wet air rises fast',
    effectLabel: 'EFFECT: Thick dark clouds cover the school sky',
    text: 'On Wednesday afternoon, thick dark grey clouds rolled slowly across the sky and gathered above Oakwood Primary School. A cool breeze warned everyone that a storm was coming.',
    narration: 'Scene one... On Wednesday afternoon, thick dark grey clouds gathered above Oakwood Primary School. A cool breeze warned everyone that heavy rain was on the way.',
  },
  {
    id: 2,
    badge: 'SCENE 2 · HEAVY RAIN',
    title: '2. Heavy Rain Falls',
    causeLabel: 'CAUSE: Dark rainclouds grow full and heavy',
    effectLabel: 'EFFECT: Heavy rain pours down onto the field',
    text: 'Soon, heavy rain poured loudly onto the school roof and basketball court. Fallen leaves slid across the ground and packed tightly over the metal playground drain.',
    narration: 'Scene two... Soon, heavy rain poured down loudly onto the school roof and field. Fallen leaves slid across the ground and covered the metal drain.',
  },
  {
    id: 3,
    badge: 'SCENE 3 · FLOODED GROUND',
    title: '3. Water Collects on the Playground',
    causeLabel: 'CAUSE: Heavy rain + leaves blocking the drain',
    effectLabel: 'EFFECT: Deep puddles collect across the playground',
    text: 'Because wet leaves blocked the drain grate, rainwater could not escape. As a result, wide muddy puddles collected all over the school playground and around the swings!',
    narration: 'Scene three... Because wet leaves blocked the drain grate, rainwater could not escape. As a result, wide muddy puddles collected all over the playground!',
  },
  {
    id: 4,
    badge: 'SCENE 4 · NO FOOTBALL',
    title: '4. Students Cannot Play Football',
    causeLabel: 'CAUSE: The playground was flooded and slippery',
    effectLabel: 'EFFECT: Students could not play football safely',
    text: 'When recess began, the students sighed because they could not play football on the slippery, flooded field. Instead, their teacher led fun indoor games in the school hall.',
    narration: 'Scene four... Because the playground was flooded and slippery, the students could not play football safely. They played indoor games in the school hall instead.',
  },
  {
    id: 5,
    badge: 'SCENE 5 · WATER DRAINS AWAY',
    title: '5. The Rain Stops &amp; Water Drains Away',
    causeLabel: 'CAUSE: Rain stopped &amp; caretaker cleared the drain',
    effectLabel: 'EFFECT: Water drained away smoothly',
    text: 'After the rain finally stopped, the kind caretaker raked the wet leaves off the drain grate. Because the drain was clear again, all the water swirled away smoothly and the sun began drying the field!',
    narration: 'Scene five... After the rain stopped, the caretaker cleared the leaves off the drain grate. Because the drain was clear again, all the water drained away smoothly!',
  },
];

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. Why did water collect on the playground?',
    options: [
      'Because heavy rain fell and wet leaves blocked the drain grate.',
      'Because students poured water bottles onto the grass.',
      'Because the school turned on a swimming pool.',
    ],
    correctIndex: 0,
    explanation: 'Cause: Heavy rain + blocked drain prevented rainwater from flowing out!',
  },
  {
    id: 'q2',
    question: '2. What happened to the playground?',
    options: [
      'It filled up with thick winter snow.',
      'It turned completely dry and dusty.',
      'Wide muddy puddles collected and flooded it.',
    ],
    correctIndex: 2,
    explanation: 'Effect: Water collected in wide muddy puddles across the playground and swings!',
  },
  {
    id: 'q3',
    question: '3. Why could students not play football?',
    options: [
      'Because the football rolled onto the roof.',
      'Because the flooded playground was too wet and slippery to play safely.',
      'Because nobody liked football.',
    ],
    correctIndex: 1,
    explanation: 'Cause: The wet, slippery, flooded ground made outdoor football unsafe!',
  },
];

export const CS5FloodedPlaygroundStory: React.FC<CS5FloodedPlaygroundStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = FLOOD_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = FLOOD_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < FLOOD_SCENES.length - 1) {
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
            <span>PHASE 2 · STORY — CAUSE &amp; EFFECT NARRATIVE</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>🌧️ The Flooded Playground</h2>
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
        {FLOOD_SCENES.map((s, idx) => (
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
              color: sceneIdx === idx ? '#1e40af' : 'var(--color-ink)',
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

      {/* Scene Card */}
      <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '18px', border: '2px solid #e2e8f0', marginBottom: '18px' }}>
        <CartoonStoryFrame lessonId="cs5" sceneId={scene.id} badge={scene.badge} title={scene.title} accentColor="#1f5fbf" height={300} onClick={() => speech.speak(scene.narration)} />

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
          <h3 style={{ margin: '0 0 8px', fontSize: '21px', fontWeight: 800 }}>{scene.title.replace('&amp;', '&')}</h3>
          <p style={{ margin: '0 0 12px', fontSize: '16.5px', lineHeight: 1.75, color: '#0f172a' }}>{scene.text}</p>

          {/* Highlighted Cause -> Effect Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
            <div style={{ padding: '10px 12px', borderRadius: '12px', background: '#dbeafe', border: '1.5px solid #2563eb', fontSize: '13.5px', fontWeight: 700, color: '#1e3a8a' }}>
              🟦 {scene.causeLabel.replace('&amp;', '&')}
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '12px', background: '#ffedd5', border: '1.5px solid #ea580c', fontSize: '13.5px', fontWeight: 700, color: '#9a3412' }}>
              🟧 {scene.effectLabel.replace('&amp;', '&')}
            </div>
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
            disabled={sceneIdx === FLOOD_SCENES.length - 1}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.min(FLOOD_SCENES.length - 1, i + 1));
            }}
          >
            <span>Next Scene</span>
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      {/* 3 Cause & Effect Comprehension Questions */}
      <div style={{ background: '#eff6ff', border: '2px solid #93c5fd', borderRadius: '18px', padding: '18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#1e40af', marginBottom: '6px' }}>
          ✓ CAUSE &amp; EFFECT CHECKPOINT
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: '19px', fontWeight: 800 }}>Check Why Each Event Happened!</h3>

        <div style={{ display: 'grid', gap: '12px' }}>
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
                      'Look back at the blue Cause and orange Effect bars—try again!'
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
          <span>Start Domino Chain Reaction</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
