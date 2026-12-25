import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { CartoonStoryFrame } from '../../illustrations/CartoonStoryFrame';

interface NF4PaperBoatInfoProps {
  onNextPhase: () => void;
}

interface BoatStepScene {
  id: number;
  badge: string;
  title: string;
  instructionText: string;
  narration: string;
}

const BOAT_SCENES: BoatStepScene[] = [
  {
    id: 1,
    badge: 'STEP 1 · COLLECT MATERIAL',
    title: '1. Collect Rectangular Blue Paper',
    instructionText: 'Collect one flat, rectangular sheet of bright blue paper and place it neatly on a smooth table.',
    narration: 'Step one... Collect one flat, rectangular sheet of bright blue paper... and place it neatly on a smooth table.',
  },
  {
    id: 2,
    badge: 'STEP 2 · FIRST',
    title: '2. Fold the Paper in Half',
    instructionText: 'First, fold the rectangular blue paper neatly in half from top to bottom and press the crease.',
    narration: 'Step two... First, fold the rectangular blue paper neatly in half from top to bottom... and press the crease flat.',
  },
  {
    id: 3,
    badge: 'STEP 3 · NEXT',
    title: '3. Fold Corners Towards the Centre',
    instructionText: 'Next, fold the top two corners inward towards the centre so they meet at a pointed triangle peak.',
    narration: 'Step three... Next, fold the top two corners inward towards the centre... so they meet at a pointed triangle peak.',
  },
  {
    id: 4,
    badge: 'STEP 4 · THEN',
    title: '4. Fold Bottom Edges Upwards',
    instructionText: 'Then, fold the bottom paper strips upwards on both the front and back sides to look like a tidy paper hat.',
    narration: 'Step four... Then, fold the bottom paper strips upwards on both the front and back... so it looks like a paper hat.',
  },
  {
    id: 5,
    badge: 'STEP 5 · FINALLY',
    title: '5. Open the Boat & Place in Water',
    instructionText: 'Finally, open the middle pocket gently, fold the bottom tips up, pull the sides apart, and place your blue boat in water!',
    narration: 'Step five... Finally, gently open the middle pocket, pull the sides apart... and place your bright blue boat gently in water!',
  },
];

const DESCRIPTION_PASSAGE =
  'Your finished paper boat is bright sky-blue with crisp, neat folds. A tall triangular sail rises from the centre of its sturdy hollow hull. Because the folded paper is lightweight, the little blue boat floats calmly and bobs softly on cool water ripples.';

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. What material is needed?',
    options: ['A rectangular sheet of blue paper', 'Metal scissors and heavy glue', 'Cardboard and wooden sticks'],
    correctIndex: 0,
    explanation: 'Step 1 tells us you need one rectangular sheet of bright blue paper.',
  },
  {
    id: 'q2',
    question: '2. What happens first?',
    options: ['The bottom edges are folded upwards.', 'The paper is folded in half.', 'The boat is placed in water.'],
    correctIndex: 1,
    explanation: 'After collecting the paper, the first folding step is folding the paper neatly in half.',
  },
  {
    id: 'q3',
    question: '3. What should we fold next (after folding in half)?',
    options: ['Cut off the corners.', 'Crumple the paper into a ball.', 'Fold the top two corners towards the centre.'],
    correctIndex: 2,
    explanation: 'Next (Step 3), fold the top two corners towards the centre to form a triangle peak.',
  },
  {
    id: 'q4',
    question: '4. What does the finished boat look like?',
    options: [
      'A round green ball made of clay',
      'A heavy wooden ship with three motors',
      'A bright blue lightweight boat with crisp folds and a tall triangular sail',
    ],
    correctIndex: 2,
    explanation: 'The description passage explains it is bright blue, lightweight, with crisp folds and a tall triangular sail!',
  },
];

export const NF4PaperBoatInfo: React.FC<NF4PaperBoatInfoProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = BOAT_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = BOAT_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < BOAT_SCENES.length - 1) {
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
          <span style={{ fontSize: '26px' }}>⛵</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>Let’s Make a Paper Boat</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#0f766e', background: '#ccfbf1' }}>
            5 Step-by-Step Instructions + Description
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
            <span>{isPlayingAll ? 'Pause Steps' : 'Play All Steps'}</span>
          </button>
          <button type="button" className="btn-listen" onClick={() => playFrom(sceneIdx, false)}>
            <Volume2 size={15} />
            <span>Read Step {sceneIdx + 1}</span>
          </button>
        </div>
      </div>

      {/* Step-by-Step Folding Reader */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <span style={{ background: '#0f766e', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            {scene.badge}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === 0} onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}>
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === BOAT_SCENES.length - 1} onClick={() => setSceneIdx((i) => Math.min(BOAT_SCENES.length - 1, i + 1))}>
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} onClick={() => setSceneIdx(0)}>
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop">
          <CartoonStoryFrame lessonId="nf4" sceneId={scene.id} badge={scene.badge} title={scene.title} accentColor="#0284c7" height={300} onClick={() => speech.speak(scene.narration)} />
          <div style={{ marginTop: '14px', background: '#ffffff', borderRadius: '18px', border: '2px solid #0f766e', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800 }}>{scene.title}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read instruction aloud">
                <Volume2 size={16} />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.55 }}>{scene.instructionText}</p>
          </div>
        </div>

        <div className="scene-tab-strip">
          {BOAT_SCENES.map((sc, idx) => (
            <button key={sc.id} type="button" className={`scene-tab-btn ${idx === sceneIdx ? 'scene-tab-btn--active' : ''}`} onClick={() => setSceneIdx(idx)}>
              Step {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Descriptive Passage About the Finished Paper Boat */}
      <div className="surface-card" style={{ padding: '20px', background: '#f0f9ff', border: '2px solid #7dd3fc' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
          <span style={{ background: '#1f5fbf', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
            🎨 DESCRIPTION PASSAGE · THE FINISHED PAPER BOAT
          </span>
          <button type="button" className="btn-listen" onClick={() => speech.speak(DESCRIPTION_PASSAGE)}>
            <Volume2 size={15} />
            <span>Read Description</span>
          </button>
        </div>
        <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6 }}>{DESCRIPTION_PASSAGE}</p>
      </div>

      {/* 4 Comprehension Questions */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>✓ Instructions &amp; Description Check</div>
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
                          speech.speak(rightOpt ? q.explanation : 'Check the 5 boat steps and description above and try again!');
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
                    {isCorrect ? q.explanation : 'Check the steps above!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Robo-Chef Follow-Along Simulation</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
