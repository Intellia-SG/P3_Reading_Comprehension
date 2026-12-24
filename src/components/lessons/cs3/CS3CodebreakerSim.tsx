import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, HelpCircle, Lightbulb, Lock, RotateCcw, Search, Sparkles, Unlock, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { SecretVaultSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface CS3CodebreakerSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface CodePuzzle {
  id: string;
  beforeWord: string;
  unknownWord: string;
  afterWord: string;
  pictureClue?: string;
  contextClue: string;
  options: { word: string; isCorrect: boolean }[];
  hint: string;
  explanation: string;
}

interface CodeLevel {
  taskId: string;
  level: number;
  title: string;
  badge: string;
  puzzles: CodePuzzle[];
}

const LEVELS: CodeLevel[] = [
  {
    taskId: 'cs3-l1',
    level: 1,
    title: 'Level 1 · Picture Context Clues',
    badge: 'CHAMBER 1 · PICTURE + SENTENCE CLUES',
    puzzles: [
      {
        id: 'p1a',
        beforeWord: 'The ',
        unknownWord: 'famished',
        afterWord: ' puppy gobbled up the entire bowl of food.',
        pictureClue: '🐶 🥣 😋 (Empty food bowl gobbled up!)',
        contextClue: 'gobbled up the entire bowl of food',
        options: [
          { word: 'Hungry', isCorrect: true },
          { word: 'Sleepy', isCorrect: false },
          { word: 'Tiny', isCorrect: false },
        ],
        hint: 'Look at the picture & clue: Why would a puppy gobble up a whole bowl of food?',
        explanation: 'Unlocked! Because the puppy "gobbled up the entire bowl", "famished" means very HUNGRY!',
      },
      {
        id: 'p1b',
        beforeWord: 'Maya zipped up her ',
        unknownWord: 'cosy',
        afterWord: ' woollen scarf while icy snow fell outside.',
        pictureClue: '❄️ 🧣 😊 (Snug scarf on a snowy day!)',
        contextClue: 'woollen scarf while icy snow fell',
        options: [
          { word: 'Warm', isCorrect: true },
          { word: 'Broken', isCorrect: false },
          { word: 'Loud', isCorrect: false },
        ],
        hint: 'You wear woollen scarves in falling snow to stay comfortable and warm!',
        explanation: 'Code cracked! "Cosy" means comfortably WARM and snug!',
      },
    ],
  },
  {
    taskId: 'cs3-l2',
    level: 2,
    title: 'Level 2 · Sentence Clue Scanner',
    badge: 'CHAMBER 2 · SENTENCE CLUES ONLY',
    puzzles: [
      {
        id: 'p2a',
        beforeWord: 'The ',
        unknownWord: 'swift',
        afterWord: ' cheetah dashed across the grassy field faster than any other cat.',
        contextClue: 'dashed... faster than any other cat',
        options: [
          { word: 'Fast', isCorrect: true },
          { word: 'Lazy', isCorrect: false },
          { word: 'Heavy', isCorrect: false },
        ],
        hint: 'Scan the surrounding words: "dashed" and "faster than any other cat"!',
        explanation: 'Vault unlocked! "Faster than any other cat" proves "swift" means very FAST!',
      },
      {
        id: 'p2b',
        beforeWord: 'Please hold that ',
        unknownWord: 'delicate',
        afterWord: ' glass teapot with two hands so it will not crack!',
        contextClue: 'glass teapot... will not crack',
        options: [
          { word: 'Breakable', isCorrect: true },
          { word: 'Sticky', isCorrect: false },
          { word: 'Noisy', isCorrect: false },
        ],
        hint: 'Look at the warning at the end: "so it will not crack!"',
        explanation: 'Spot on! Something made of glass that can easily crack is BREAKABLE!',
      },
    ],
  },
  {
    taskId: 'cs3-l3',
    level: 3,
    title: 'Level 3 · Master Context Cipher',
    badge: 'CHAMBER 3 · CHALLENGING WORDS',
    puzzles: [
      {
        id: 'p3a',
        beforeWord: 'Leo felt ',
        unknownWord: 'reluctant',
        afterWord: ' to jump into the icy pool, so he kept one foot back on the dry tiles.',
        contextClue: 'kept one foot back on the dry tiles',
        options: [
          { word: 'Unwilling', isCorrect: true },
          { word: 'Thrilled', isCorrect: false },
          { word: 'Forgetful', isCorrect: false },
        ],
        hint: 'Think: if Leo keeps one foot back on the dry tiles instead of jumping right in, how does he feel?',
        explanation: 'Master Decode! Keeping one foot back shows Leo was UNWILLING or hesitant ("reluctant")!',
      },
      {
        id: 'p3b',
        beforeWord: 'After many weeks with no rain, the ',
        unknownWord: 'barren',
        afterWord: ' field had no green grass or blooming flowers left.',
        contextClue: 'no green grass or blooming flowers left',
        options: [
          { word: 'Empty', isCorrect: true },
          { word: 'Crowded', isCorrect: false },
          { word: 'Musical', isCorrect: false },
        ],
        hint: 'Weeks without rain left "no green grass or blooming flowers" in the field!',
        explanation: 'Cipher Cracked! A dry land with nothing growing in it is EMPTY and bare ("barren")!',
      },
    ],
  },
];

export const CS3CodebreakerSim: React.FC<CS3CodebreakerSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selectedTileWord, setSelectedTileWord] = useState<string | null>(null);
  const [replacedWord, setReplacedWord] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const activeLevel = LEVELS[levelIdx];
  const activePuzzle = activeLevel.puzzles[puzzleIdx];
  const unlockedThisPuzzle = replacedWord !== null;

  const switchLevel = (idx: number) => {
    setLevelIdx(idx);
    setPuzzleIdx(0);
    setSelectedTileWord(null);
    setReplacedWord(null);
    setShowHint(false);
    setFeedback(null);
  };

  const tryWordSubstitution = (word: string) => {
    const opt = activePuzzle.options.find((o) => o.word === word);
    if (!opt) return;

    if (opt.isCorrect) {
      setReplacedWord(opt.word);
      setSelectedTileWord(null);
      setFeedback({ ok: true, text: activePuzzle.explanation });
      speech.speak(activePuzzle.explanation);

      if (puzzleIdx === activeLevel.puzzles.length - 1) {
        onTaskSolved(activeLevel.taskId);
      }
    } else {
      const msg = `Wait! Read the clue "${activePuzzle.contextClue}" again—does "${opt.word}" fit the meaning of "${activePuzzle.unknownWord}"?`;
      setFeedback({ ok: false, text: msg });
      speech.speak(msg);
    }
  };

  return (
    <div className="sim-card animate-pop" style={{ maxWidth: '960px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#6a3cf0', background: '#ede9fe' }}>
            <Sparkles size={12} />
            <span>PHASE 3 · SIMULATION — SECRET CODE-BREAKING LAB</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Context Codebreaker</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={() => setShowHint((h) => !h)}>
            <HelpCircle size={15} />
            <span>{showHint ? 'Hide Clue Hint' : 'Clue Hint'}</span>
          </button>

          <button
            type="button"
            className="btn-listen"
            onClick={() =>
              speech.speak(`${activePuzzle.beforeWord}${activePuzzle.unknownWord}${activePuzzle.afterWord}`)
            }
          >
            <Volume2 size={16} />
            <span>Listen</span>
          </button>
        </div>
      </div>

      {/* 3 Level Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {LEVELS.map((lv, idx) => {
          const solved = completedTaskIds.includes(lv.taskId);
          const active = idx === levelIdx;
          return (
            <button
              key={lv.taskId}
              type="button"
              onClick={() => switchLevel(idx)}
              style={{
                padding: '9px 14px',
                borderRadius: '12px',
                border: active ? '2px solid #6a3cf0' : '1.5px solid var(--color-line)',
                background: active ? '#ede9fe' : solved ? '#dcfce7' : '#ffffff',
                color: active ? '#5b21b6' : solved ? '#166534' : 'var(--color-ink)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13.5px',
                cursor: 'pointer',
              }}
            >
              {solved ? '✓ ' : ''}Level {lv.level}
            </button>
          );
        })}
      </div>

      {/* Secret Code-Breaking Laboratory Console */}
      <div
        style={{
          borderRadius: '22px',
          border: unlockedThisPuzzle ? '3px solid #22c55e' : '3px solid #5b21b6',
          background: 'linear-gradient(135deg, #0f172a 0%, #312e81 60%, #4c1d95 100%)',
          color: '#ffffff',
          padding: '20px',
          marginBottom: '18px',
          transition: 'border-color 0.3s ease',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <SecretVaultSvg unlocked={unlockedThisPuzzle} />
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#c4b5fd' }}>
              {activeLevel.badge} · CODE {puzzleIdx + 1}/{activeLevel.puzzles.length}
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 12px',
              borderRadius: '999px',
              background: unlockedThisPuzzle ? '#16a34a' : 'rgba(255,255,255,0.14)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '12.5px',
            }}
          >
            {unlockedThisPuzzle ? <Unlock size={14} /> : <Lock size={14} />}
            <span>{unlockedThisPuzzle ? 'SECRET CODE UNLOCKED!' : 'VAULT LOCKED'}</span>
          </div>
        </div>

        {/* Picture Clue for Level 1 */}
        {activePuzzle.pictureClue && (
          <div
            style={{
              display: 'inline-block',
              marginBottom: '12px',
              padding: '8px 14px',
              borderRadius: '12px',
              background: 'rgba(253, 224, 71, 0.18)',
              border: '1.5px solid #fde047',
              fontSize: '15px',
              fontWeight: 800,
              color: '#fef08a',
            }}
          >
            {activePuzzle.pictureClue}
          </div>
        )}

        {/* Glowing Drop Target Sentence */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const dropped = e.dataTransfer.getData('text/plain');
            if (dropped) {
              sfx.unlock();
              tryWordSubstitution(dropped);
            }
          }}
          onClick={() => {
            if (selectedTileWord && !unlockedThisPuzzle) {
              tryWordSubstitution(selectedTileWord);
            }
          }}
          style={{
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: '18px',
            padding: '20px',
            fontSize: '19px',
            lineHeight: 1.8,
            border: selectedTileWord && !unlockedThisPuzzle ? '3px dashed #7c3aed' : '2px solid #ddd6fe',
            marginBottom: '16px',
          }}
        >
          {activePuzzle.beforeWord}
          <span
            style={{
              display: 'inline-block',
              padding: '2px 11px',
              borderRadius: '10px',
              background: unlockedThisPuzzle ? '#dcfce7' : '#fef08a',
              border: unlockedThisPuzzle ? '2px solid #16a34a' : '2px solid #eab308',
              color: unlockedThisPuzzle ? '#166534' : '#713f12',
              fontWeight: 800,
              boxShadow: unlockedThisPuzzle ? '0 0 14px rgba(34,197,94,0.4)' : '0 0 14px rgba(250,204,21,0.55)',
            }}
          >
            {unlockedThisPuzzle ? `${replacedWord} (${activePuzzle.unknownWord})` : activePuzzle.unknownWord}
          </span>
          {activePuzzle.afterWord}

          <div style={{ marginTop: '12px', fontSize: '13.5px', fontWeight: 700, color: '#5b21b6' }}>
            <Search size={15} style={{ verticalAlign: '-2px', marginRight: '5px' }} />Context Clue Spotlight: <em>“{activePuzzle.contextClue}”</em>
          </div>
        </div>

        {/* Replacement Word Tiles (Drag OR Tap) */}
        <div>
          <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#e9d5ff', marginBottom: '10px' }}>
            Drag the closest replacement word onto the glowing box—or tap a tile, then tap Swap In!
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            {activePuzzle.options.map((opt) => {
              const chosen = selectedTileWord === opt.word;
              const disabled = unlockedThisPuzzle;
              return (
                <button
                  key={opt.word}
                  type="button"
                  draggable={!disabled}
                  disabled={disabled}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', opt.word);
                    setSelectedTileWord(opt.word);
                  }}
                  onClick={() => {
                    setSelectedTileWord(opt.word);
                    tryWordSubstitution(opt.word);
                  }}
                  className="director-sticker"
                  style={{
                    borderColor: chosen ? '#fde047' : undefined,
                    background: chosen ? '#fef9c3' : '#ffffff',
                    opacity: disabled ? 0.65 : 1,
                  }}
                >
                  <Lock size={15} />
                  <span>{opt.word}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {showHint && (
        <div style={{ marginBottom: '12px', padding: '11px 14px', borderRadius: '12px', background: '#e0f2fe', color: '#0369a1', fontWeight: 700, fontSize: '14px' }}>
          <Lightbulb size={15} style={{ verticalAlign: '-2px', marginRight: '5px' }} />Hint: {activePuzzle.hint}
        </div>
      )}

      {feedback && (
        <div
          className="animate-pop"
          style={{
            marginBottom: '16px',
            padding: '12px 15px',
            borderRadius: '14px',
            background: feedback.ok ? '#dcfce7' : '#fef3c7',
            color: feedback.ok ? '#166534' : '#92400e',
            fontWeight: 700,
            fontSize: '14.5px',
          }}
        >
          {feedback.ok ? <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> : <Search size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />}
          {feedback.text}
        </div>
      )}

      {/* Next Puzzle Inside Level */}
      {unlockedThisPuzzle && puzzleIdx < activeLevel.puzzles.length - 1 && (
        <div style={{ marginBottom: '18px' }}>
          <button
            type="button"
            className="btn-main"
            onClick={() => {
              setPuzzleIdx((p) => p + 1);
              setReplacedWord(null);
              setSelectedTileWord(null);
              setFeedback(null);
              setShowHint(false);
            }}
          >
            <span>Next Secret Code in Level {activeLevel.level}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}

      {/* Completion Badge Banner */}
      {lessonCompleted && (
        <div
          className="animate-pop"
          style={{
            borderRadius: '20px',
            border: '2.5px solid #16a34a',
            background: 'linear-gradient(135deg, #f0fdf4 0%, #ede9fe 100%)',
            padding: '20px',
            marginBottom: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <PipMascot mood="celebrate" size={62} />
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#15803d', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Award size={15} />
                <span>CONTEXT CODEBREAKER BADGE EARNED!</span>
              </div>
              <h3 style={{ margin: '2px 0 4px', fontSize: '20px', fontWeight: 800 }}>
                All 3 Secret Code Chambers Unlocked!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155', fontWeight: 600 }}>
                You unlocked unfamiliar words across picture clues, sentence scanners, and master ciphers!
              </p>
            </div>
          </div>

          <button type="button" className="btn-outline" onClick={() => switchLevel(0)}>
            <RotateCcw size={15} />
            <span>Replay Chambers</span>
          </button>
        </div>
      )}

      {/* Navigation Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <button type="button" className="btn-outline" onClick={onReturnToTopic}>
          <ArrowLeft size={16} />
          <span>Back to Comprehension Skills</span>
        </button>

        {hasNextLesson && (
          <button type="button" className="btn-main" onClick={onNextLesson}>
            <span>Next Lesson: {nextLessonTitle}</span>
            <ArrowRight size={17} />
          </button>
        )}
      </div>
    </div>
  );
};
