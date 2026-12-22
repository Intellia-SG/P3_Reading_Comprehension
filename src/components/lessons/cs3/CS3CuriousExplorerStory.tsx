import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS3CuriousExplorerStoryProps {
  onNextPhase: () => void;
}

interface ExplorerScene {
  id: number;
  vocabWord: string;
  meaning: string;
  clueWords: string;
  badge: string;
  title: string;
  beforeWord: string;
  afterWord: string;
  narration: string;
}

const EXPLORER_SCENES: ExplorerScene[] = [
  {
    id: 1,
    vocabWord: 'cheerful',
    meaning: 'Bright, happy, and full of joyful energy',
    clueWords: 'whistled a happy tune and sang brightly all morning',
    badge: 'SCENE 1 · VOCAB WORD: CHEERFUL',
    title: '1. Nina Meets a Cheerful Bird',
    beforeWord: 'Early one sunny morning, Nina packed her explorer backpack and met a ',
    afterWord: ' bluebird on the garden gate. The little bird whistled a happy tune and hopped joyfully from branch to branch!',
    narration: 'Scene one... Cheerful... Early one sunny morning, Nina packed her explorer backpack and met a cheerful bluebird on the garden gate. The little bird whistled a happy tune and hopped joyfully from branch to branch!',
  },
  {
    id: 2,
    vocabWord: 'enormous',
    meaning: 'Extremely huge or very large in size',
    clueWords: 'roots stretched wider than a school bus and branches touched high clouds',
    badge: 'SCENE 2 · VOCAB WORD: ENORMOUS',
    title: '2. The Enormous Banyan Tree',
    beforeWord: 'Walking deeper along the forest path, Nina gasped at an ',
    afterWord: ' banyan tree! Its giant trunk stretched wider than a school bus, and its towering branches reached high towards the clouds.',
    narration: 'Scene two... Enormous... Walking deeper along the forest path, Nina gasped at an enormous banyan tree! Its giant trunk stretched wider than a school bus, and its towering branches reached high towards the clouds.',
  },
  {
    id: 3,
    vocabWord: 'tiny',
    meaning: 'Very small in size',
    clueWords: 'no bigger than a grain of rice on one leaf',
    badge: 'SCENE 3 · VOCAB WORD: TINY',
    title: '3. A Tiny Bug on a Leaf',
    beforeWord: 'Peeking through her magnifying glass at a green leaf, Nina spotted a ',
    afterWord: ' spotted beetle no bigger than a single grain of rice! She smiled quietly so she would not startle it.',
    narration: 'Scene three... Tiny... Peeking through her magnifying glass at a green leaf, Nina spotted a tiny spotted beetle no bigger than a single grain of rice!',
  },
  {
    id: 4,
    vocabWord: 'exhausted',
    meaning: 'Extremely tired and out of energy',
    clueWords: 'after hiking thirty steep steps, yawned deeply, and flopped onto a log to rest',
    badge: 'SCENE 4 · VOCAB WORD: EXHAUSTED',
    title: '4. Exhausted After the Long Walk',
    beforeWord: 'After hiking thirty steep hill steps for a long time, Nina felt completely ',
    afterWord: '. She yawned deeply, wiped her forehead, and flopped onto a cool mossy log to catch her breath.',
    narration: 'Scene four... Exhausted... After hiking thirty steep hill steps for a long time, Nina felt completely exhausted. She yawned deeply and flopped onto a mossy log to catch her breath.',
  },
  {
    id: 5,
    vocabWord: 'discover',
    meaning: 'To find something hidden or see it for the first time',
    clueWords: 'brushed aside thick green vines and found a hidden sparkling waterfall',
    badge: 'SCENE 5 · VOCAB WORD: DISCOVER',
    title: '5. A Secret to Discover',
    beforeWord: 'Resting near the rocks, Nina brushed aside thick green vines to ',
    afterWord: ' a hidden sparkling waterfall that no other hiker on the main path had ever seen before!',
    narration: 'Scene five... Discover... Resting near the rocks, Nina brushed aside thick green vines to discover a hidden sparkling waterfall that no other hiker had ever seen before!',
  },
];

const QUESTIONS = [
  {
    id: 'vq1',
    question: '1. Which word describes something very large?',
    options: ['Enormous', 'Tiny', 'Cheerful'],
    correctIndex: 0,
    explanation: 'Scene 2 tells us the banyan tree stretched wider than a school bus—so ENORMOUS means very large!',
  },
  {
    id: 'vq2',
    question: '2. How did Nina feel after walking for a long time?',
    options: ['Exhausted (very tired)', 'Hungry for ice cream', 'Angry at the bluebird'],
    correctIndex: 0,
    explanation: 'Scene 4 clues ("yawned deeply", "flopped onto a mossy log to catch her breath") tell us EXHAUSTED means very tired!',
  },
  {
    id: 'vq3',
    question: '3. What clues helped you understand the word "discover"?',
    options: [
      '"brushed aside thick green vines" + "a hidden sparkling waterfall that no one had seen before"',
      '"whistled a happy tune"',
      '"no bigger than a single grain of rice"',
    ],
    correctIndex: 0,
    explanation: 'Brushing aside vines to reveal something hidden shows that DISCOVER means finding something for the first time!',
  },
];

export const CS3CuriousExplorerStory: React.FC<CS3CuriousExplorerStoryProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = EXPLORER_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = EXPLORER_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < EXPLORER_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderExplorerSvg = (id: number) => (
    <svg viewBox="0 0 600 220" className="w-full" style={{ borderRadius: '18px', border: '2px solid #c4b5fd', background: '#ecfeff' }}>
      <rect width="600" height="165" fill={id === 5 ? '#dbeafe' : '#bae6fd'} />
      <rect y="165" width="600" height="55" fill="#86efac" />

      {/* Nina Character on Left */}
      <g transform="translate(135, 130)">
        <g className="stage-bob">
          <circle cx="0" cy="0" r="20" fill="#fed7aa" />
          <path d="M-22 -4 Q0 -26 22 -4 Z" fill="#92400e" />
          <rect x="-18" y="20" width="36" height="44" rx="10" fill="#7c3aed" />
        </g>
      </g>

      {id === 1 && (
        <g transform="translate(415, 108)">
          <g className="stage-bob">
            <ellipse cx="0" cy="0" rx="28" ry="20" fill="#3b82f6" />
            <circle cx="-22" cy="-10" r="13" fill="#60a5fa" />
            <polygon points="-34,-12 -46,-8 -34,-4" fill="#f59e0b" />
            <text x="18" y="-28" fontSize="22">🎵</text>
          </g>
        </g>
      )}

      {id === 2 && (
        <g>
          {/* Enormous Tree */}
          <rect x="355" y="72" width="110" height="102" rx="14" fill="#78350f" />
          <ellipse cx="410" cy="58" rx="145" ry="52" fill="#15803d" />
          <text x="410" y="64" textAnchor="middle" fill="#dcfce7" fontWeight="800" fontSize="15">
            🌳 ENORMOUS TREE!
          </text>
        </g>
      )}

      {id === 3 && (
        <g>
          {/* Magnifying Glass + Tiny Bug */}
          <ellipse cx="410" cy="128" rx="85" ry="30" fill="#22c55e" />
          <circle cx="410" cy="128" r="38" fill="#ffffff" opacity="0.4" stroke="#4f46e5" strokeWidth="6" />
          <circle cx="410" cy="128" r="7" fill="#dc2626" />
          <text x="410" y="80" textAnchor="middle" fill="#4f46e5" fontWeight="800" fontSize="13">
            🔎 TINY BEETLE (grain of rice size)
          </text>
        </g>
      )}

      {id === 4 && (
        <g>
          {/* Log + Exhausted zzz */}
          <rect x="320" y="148" width="160" height="28" rx="12" fill="#78350f" />
          <text x="200" y="92" fill="#5b21b6" fontWeight="800" fontSize="20">😮‍💨 Phew... Exhausted!</text>
        </g>
      )}

      {id === 5 && (
        <g>
          {/* Hidden Waterfall */}
          <rect x="350" y="55" width="175" height="115" rx="16" fill="#64748b" />
          <rect x="395" y="65" width="85" height="105" rx="10" fill="#38bdf8" />
          <text x="437" y="122" textAnchor="middle" fill="#ffffff" fontWeight="800" fontSize="15">
            ✨ Secret Waterfall!
          </text>
        </g>
      )}
    </svg>
  );

  return (
    <div className="story-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#6a3cf0', background: '#ede9fe' }}>
            <span>PHASE 2 · STORY — NINA’S ADVENTURE</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>🧭 The Curious Explorer</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-listen" onClick={() => playFrom(sceneIdx, false)}>
            <Volume2 size={16} />
            <span>Pronounce & Read</span>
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

      {/* 5 Vocab Scene Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        {EXPLORER_SCENES.map((s, idx) => (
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
              border: sceneIdx === idx ? '2px solid #6a3cf0' : '1.5px solid var(--color-line)',
              background: sceneIdx === idx ? '#ede9fe' : '#ffffff',
              color: sceneIdx === idx ? '#5b21b6' : 'var(--color-ink)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            {s.id}. {s.vocabWord}
          </button>
        ))}
      </div>

      {/* Scene Card */}
      <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '18px', border: '2px solid #e2e8f0', marginBottom: '18px' }}>
        {renderExplorerSvg(scene.id)}

        <div style={{ marginTop: '14px' }}>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-heading)',
              fontSize: '11.5px',
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: '999px',
              background: '#ede9fe',
              color: '#5b21b6',
              marginBottom: '6px',
            }}
          >
            {scene.badge}
          </span>
          <h3 style={{ margin: '0 0 8px', fontSize: '21px', fontWeight: 800 }}>{scene.title}</h3>
          <p style={{ margin: '0 0 12px', fontSize: '16.5px', lineHeight: 1.75, color: '#0f172a' }}>
            {scene.beforeWord}
            <mark
              style={{
                background: '#fef08a',
                color: '#713f12',
                padding: '2px 7px',
                borderRadius: '7px',
                fontWeight: 800,
              }}
            >
              {scene.vocabWord}
            </mark>
            {scene.afterWord}
          </p>

          <div
            style={{
              background: '#f5f3ff',
              border: '1.5px solid #c4b5fd',
              borderRadius: '12px',
              padding: '10px 13px',
              fontSize: '13.5px',
              fontWeight: 700,
              color: '#4c1d95',
            }}
          >
            🔎 <strong>Word Clue:</strong> “{scene.clueWords}” → <strong>{scene.vocabWord}</strong> means <em>{scene.meaning}</em>!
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
            <span>Pronounce Word</span>
          </button>

          <button
            type="button"
            className="btn-outline"
            disabled={sceneIdx === EXPLORER_SCENES.length - 1}
            onClick={() => {
              speech.stop();
              setSceneIdx((i) => Math.min(EXPLORER_SCENES.length - 1, i + 1));
            }}
          >
            <span>Next Scene</span>
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      {/* Vocabulary Context Checkpoints */}
      <div style={{ background: '#f5f3ff', border: '2px solid #c4b5fd', borderRadius: '18px', padding: '18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#5b21b6', marginBottom: '6px' }}>
          ✓ EXPLORER CONTEXT CHECKPOINT
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: '19px', fontWeight: 800 }}>Check Your Word Clues!</h3>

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
                      'Look back at Nina’s scenes and word clues—try another option!'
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
          <span>Enter Context Codebreaker Lab</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
