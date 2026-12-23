import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS7OldTreeStoryProps {
  onNextPhase: () => void;
}

interface TreeScene {
  id: number;
  badge: string;
  title: string;
  text: string;
  evidenceNote: string;
  narration: string;
}

const TREE_SCENES: TreeScene[] = [
  {
    id: 1,
    badge: 'SCENE 1 · APPROACH',
    title: '1. Two Friends Approach an Old Tree',
    text: 'During a peaceful park walk, best friends Maya and Liam approached an enormous old oak tree whose thick bark stood tall beside the quiet trail.',
    evidenceNote: 'Setting Evidence: An old oak tree beside the quiet park trail.',
    narration: 'Scene one... During a peaceful park walk, best friends Maya and Liam approached an enormous old oak tree whose thick bark stood tall beside the quiet trail.',
  },
  {
    id: 2,
    badge: 'SCENE 2 · TINY HOLES',
    title: '2. Tiny Holes in the Trunk',
    text: 'Looking closely at the rough brown trunk, they noticed three neat round holes tucked safely above the lower branches.',
    evidenceNote: 'Wildlife Clue: Round holes in tree bark often serve as animal shelters!',
    narration: 'Scene two... Looking closely at the rough brown trunk, they noticed three neat round holes tucked safely above the lower branches.',
  },
  {
    id: 3,
    badge: 'SCENE 3 · BIRDSONG',
    title: '3. They Hear Birds Singing',
    text: 'Suddenly, cheerful chirping echoed from high in the leafy canopy! Listening quietly, they heard tiny sparrows singing together above their heads.',
    evidenceNote: 'Evidence Proof: "they heard tiny sparrows singing together above their heads."',
    narration: 'Scene three... Suddenly, cheerful chirping echoed from high in the leafy canopy! They heard tiny sparrows singing together above their heads.',
  },
  {
    id: 4,
    badge: 'SCENE 4 · SQUIRREL VISITOR',
    title: '4. A Squirrel Enters a Hole',
    text: 'A moment later, a fluffy brown squirrel carrying an acorn darted briskly up the trunk and slipped straight inside the largest round hole!',
    evidenceNote: 'Direct Proof: A squirrel literally entered a hole in the tree with food!',
    narration: 'Scene four... A fluffy brown squirrel carrying an acorn darted up the trunk and slipped straight inside the largest round hole!',
  },
  {
    id: 5,
    badge: 'SCENE 5 · WILDLIFE HOME',
    title: '5. Home to Many Creatures',
    text: 'Maya smiled and whispered to Liam, “This old tree is more than just wood and leaves—it gives food, shade, and safe homes to many forest creatures!”',
    evidenceNote: 'Importance Proof: It provides food, shade, and safe homes to many creatures.',
    narration: 'Scene five... Maya whispered to Liam, This old tree gives food, shade, and safe homes to many forest creatures!',
  },
];

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. What shows that animals live in the tree?',
    options: [
      'Round holes in the trunk, singing sparrows, and a squirrel carrying an acorn inside a hole.',
      'The park bench beside the path.',
      'Maya wearing yellow trainers.',
    ],
    correctIndex: 0,
    explanation: 'All three details provide strong text evidence that wildlife lives right inside the tree!',
  },
  {
    id: 'q2',
    question: '2. Which sentence proves that birds are nearby?',
    options: [
      '"Listening quietly, they heard tiny sparrows singing together above their heads."',
      '"Maya and Liam walked along the quiet trail."',
      '"The squirrel carried an acorn."',
    ],
    correctIndex: 0,
    explanation: 'Hearing tiny sparrows singing above directly proves birds are nearby!',
  },
  {
    id: 'q3',
    question: '3. What evidence shows that the tree is important?',
    options: [
      '"It gives food, shade, and safe homes to many forest creatures!"',
      '"The bark was rough and brown."',
      '"It was afternoon in the park."',
    ],
    correctIndex: 0,
    explanation: 'Providing food, shade, and safe homes proves the old tree is vital for wildlife!',
  },
];

export const CS7OldTreeStory: React.FC<CS7OldTreeStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = TREE_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = TREE_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < TREE_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderTreeSvg = (id: number) => (
    <svg viewBox="0 0 600 220" className="w-full" style={{ borderRadius: '18px', border: '2px solid #99f6e4', background: '#ecfeff' }}>
      <rect width="600" height="165" fill="#bae6fd" />
      <rect y="165" width="600" height="55" fill="#86efac" />

      {/* Big Old Oak Tree */}
      <rect x="260" y="75" width="84" height="100" rx="10" fill="#78350f" />
      <ellipse cx="302" cy="64" rx="135" ry="52" fill="#15803d" />

      {/* Holes in trunk */}
      {id >= 2 && (
        <g>
          <circle cx="290" cy="112" r="10" fill="#291206" />
          <circle cx="320" cy="134" r="12" fill="#291206" />
          <circle cx="286" cy="148" r="8" fill="#291206" />
        </g>
      )}

      {/* Singing birds */}
      {id >= 3 && (
        <text x="365" y="54" fontSize="24">🐦🎶</text>
      )}

      {/* Squirrel */}
      {id >= 4 && (
        <g transform="translate(335, 134)">
          <g className="stage-bob">
            <text x="0" y="6" fontSize="24">🐿️</text>
          </g>
        </g>
      )}

      {/* Two Friends on Left */}
      <circle cx="115" cy="132" r="17" fill="#fed7aa" />
      <rect x="100" y="149" width="30" height="36" rx="9" fill="#0f766e" />
      <circle cx="160" cy="135" r="16" fill="#fed7aa" />
      <rect x="146" y="151" width="28" height="34" rx="9" fill="#2563eb" />

      {id === 5 && (
        <text x="300" y="205" textAnchor="middle" fill="#065f46" fontWeight="800" fontSize="14">
          🌿 A Safe Home for Birds, Squirrels &amp; Forest Wildlife!
        </text>
      )}
    </svg>
  );

  return (
    <div className="story-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
            <span>PHASE 2 · STORY — FINDING SUPPORTING EVIDENCE</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>🌳 The Secret of the Old Tree</h2>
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
        {TREE_SCENES.map((s, idx) => (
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

      {/* Scene Display */}
      <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '18px', border: '2px solid #e2e8f0', marginBottom: '18px' }}>
        {renderTreeSvg(scene.id)}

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
            {scene.badge}
          </span>
          <h3 style={{ margin: '0 0 8px', fontSize: '21px', fontWeight: 800 }}>{scene.title}</h3>
          <p style={{ margin: '0 0 12px', fontSize: '16.5px', lineHeight: 1.75, color: '#0f172a' }}>{scene.text}</p>

          <div
            style={{
              padding: '10px 13px',
              borderRadius: '12px',
              background: '#fef9c3',
              border: '1.5px solid #fde047',
              fontSize: '13.5px',
              fontWeight: 700,
              color: '#713f12',
            }}
          >
            🖍️ {scene.evidenceNote}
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
            disabled={sceneIdx === TREE_SCENES.length - 1}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.min(TREE_SCENES.length - 1, i + 1));
            }}
          >
            <span>Next Scene</span>
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      {/* 3 Evidence Checkpoints */}
      <div style={{ background: '#f0fdfa', border: '2px solid #99f6e4', borderRadius: '18px', padding: '18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#0f766e', marginBottom: '6px' }}>
          ✓ EVIDENCE PROOF CHECKPOINT
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: '19px', fontWeight: 800 }}>Pick the Proof From the Passage!</h3>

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
                      'Look back at the yellow evidence bars—try again!'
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
          <span>Start Evidence Highlighter Hunt</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
