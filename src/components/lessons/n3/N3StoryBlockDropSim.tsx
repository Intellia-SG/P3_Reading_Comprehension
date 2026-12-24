import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Blocks, BookOpen, Building2, CheckCircle2, Flame, Lightbulb, RotateCcw, Sparkles, Star, Volume2, Zap } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { sfx } from '../../../utils/sfx';

interface N3StoryBlockDropSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface EventBlock {
  id: string;
  emoji: string;
  text: string;
  color: string;
  correctSlotIndex: number;
}

interface BlockDropRound {
  taskId: string;
  roundNum: number;
  title: string;
  subtitle: string;
  passage?: string[];
  slotLabels: string[];
  blocks: EventBlock[];
  hint: string;
  xpReward: number;
}

const BLOCK_ROUNDS: BlockDropRound[] = [
  {
    taskId: 'n3-r1',
    roundNum: 1,
    title: 'Round 1: 3 Daily Morning Blocks',
    subtitle: 'Stack these three daily school-morning blocks from First to Finally.',
    slotLabels: ['First', 'Next', 'Finally'],
    blocks: [
      { id: 'r1-b3', emoji: '🏫', text: 'Walk through the school gate with your backpack.', color: '#1b7f3b', correctSlotIndex: 2 },
      { id: 'r1-b1', emoji: '⏰', text: 'Wake up when the morning alarm rings.', color: '#6a3cf0', correctSlotIndex: 0 },
      { id: 'r1-b2', emoji: '👕', text: 'Put on your neat school uniform and shoes.', color: '#1f5fbf', correctSlotIndex: 1 },
    ],
    hint: 'You cannot walk into school before waking up and putting on your uniform!',
    xpReward: 50,
  },
  {
    taskId: 'n3-r2',
    roundNum: 2,
    title: 'Round 2: 4 Events from an Indoor Picnic',
    subtitle: 'Read the short passage below, then drop the 4 blocks in exact order!',
    passage: [
      'A sudden afternoon shower began pattering outside the window.',
      'Next, Mia spread a checkered blanket right across the living room rug.',
      'Then, Dad poured chilled mango juice into four cheerful cups.',
      'Finally, the family cheered as they played Snakes and Ladders indoors.',
    ],
    slotLabels: ['First', 'Next', 'Then', 'Finally'],
    blocks: [
      { id: 'r2-b3', emoji: '🥭', text: 'Dad poured mango juice into four cups.', color: '#b45309', correctSlotIndex: 2 },
      { id: 'r2-b1', emoji: '🌧️', text: 'Afternoon rain began pattering outside.', color: '#6a3cf0', correctSlotIndex: 0 },
      { id: 'r2-b4', emoji: '🎲', text: 'The family played Snakes and Ladders indoors.', color: '#1b7f3b', correctSlotIndex: 3 },
      { id: 'r2-b2', emoji: '🧺', text: 'Mia spread a checkered blanket on the rug.', color: '#1f5fbf', correctSlotIndex: 1 },
    ],
    hint: 'Look at the signal words: rain came FIRST, blanket NEXT, mango juice THEN, and board game FINALLY!',
    xpReward: 75,
  },
  {
    taskId: 'n3-r3',
    roundNum: 3,
    title: 'Round 3: 5 Mixed-Up Events — Leo’s Library Card',
    subtitle: 'Master Challenge! Stack all 5 story blocks into the Vertical Timeline Tower.',
    passage: [
      'First, Leo reached the library counter holding three dinosaur books.',
      'Next, he patted his pockets and realised his library card was missing!',
      'Then, Leo hurried back to retrace his steps along the hallway.',
      'After that, he spotted the blue card peeking out under a wooden bench.',
      'Finally, Leo smiled as the librarian scanned all three books.',
    ],
    slotLabels: ['First', 'Next', 'Then', 'After That', 'Finally'],
    blocks: [
      { id: 'r3-b4', emoji: '🪑', text: 'He spotted the blue card under a wooden bench.', color: '#be185d', correctSlotIndex: 3 },
      { id: 'r3-b2', emoji: '😮', text: 'He realised his library card was missing.', color: '#1f5fbf', correctSlotIndex: 1 },
      { id: 'r3-b5', emoji: '📚', text: 'The librarian scanned all three dinosaur books.', color: '#1b7f3b', correctSlotIndex: 4 },
      { id: 'r3-b1', emoji: '🦕', text: 'Leo reached the counter holding three books.', color: '#6a3cf0', correctSlotIndex: 0 },
      { id: 'r3-b3', emoji: '🔎', text: 'Leo hurried back to retrace his steps.', color: '#b45309', correctSlotIndex: 2 },
    ],
    hint: 'Leo had to notice his card was missing BEFORE retracing his steps, and find it BEFORE scanning the books!',
    xpReward: 100,
  },
];

export const N3StoryBlockDropSim: React.FC<N3StoryBlockDropSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [lockedSlots, setLockedSlots] = useState<Record<number, string>>({});
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [shakeSlotIdx, setShakeSlotIdx] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const round = BLOCK_ROUNDS[roundIdx];
  const lockedIds = Object.values(lockedSlots);
  const unplacedBlocks = round.blocks.filter((b) => !lockedIds.includes(b.id));
  const roundComplete = lockedIds.length === round.slotLabels.length;

  const starsEarned = BLOCK_ROUNDS.filter((r) => completedTaskIds.includes(r.taskId)).length;
  const totalXp = BLOCK_ROUNDS.reduce((sum, r) => sum + (completedTaskIds.includes(r.taskId) ? r.xpReward : 0), 0);

  const switchRound = (idx: number) => {
    setRoundIdx(idx);
    setLockedSlots({});
    setSelectedBlockId(null);
    setCombo(0);
    setFeedback(null);
    setShowHint(false);
  };

  const tryDropBlock = (slotIdx: number, blockId: string) => {
    if (lockedSlots[slotIdx]) return;
    const block = round.blocks.find((b) => b.id === blockId);
    if (!block) return;

    if (block.correctSlotIndex === slotIdx) {
      const nextLocked = { ...lockedSlots, [slotIdx]: block.id };
      const nextCombo = combo + 1;
      setLockedSlots(nextLocked);
      setSelectedBlockId(null);
      setCombo(nextCombo);

      if (Object.keys(nextLocked).length === round.slotLabels.length) {
        onTaskSolved(round.taskId);
        const msg = `Sequence Complete! +${round.xpReward} XP! Every block locked into the timeline tower!`;
        setFeedback({ ok: true, msg });
        speech.speak(msg);
      } else {
        const msg = `Locked into "${round.slotLabels[slotIdx]}"! ${nextCombo >= 2 ? `${nextCombo}x Combo!` : 'Great start!'}`;
        setFeedback({ ok: true, msg });
        speech.speak(`Locked into ${round.slotLabels[slotIdx]}!`);
      }
    } else {
      setCombo(0);
      setShakeSlotIdx(slotIdx);
      window.setTimeout(() => setShakeSlotIdx(null), 380);

      const directionHint =
        block.correctSlotIndex < slotIdx
          ? `Think earlier! "${block.text}" happens BEFORE "${round.slotLabels[slotIdx]}". Try placing it higher up!`
          : `Think later! "${block.text}" happens AFTER "${round.slotLabels[slotIdx]}". Try placing it lower down!`;

      setFeedback({ ok: false, msg: directionHint });
      speech.speak(directionHint);
    }
  };

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Block Drop HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: 'linear-gradient(135deg, #0f766e, #6a3cf0)', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}><Blocks size={16} />STORY BLOCK DROP</span>
          </span>
          {combo >= 2 && (
            <span className="progress-summary-pill animate-pop" style={{ background: '#fef3c7', color: '#b45309' }}>
              <Flame size={15} />
              <span>{combo}x Combo!</span>
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="progress-summary-pill" style={{ background: '#fef3c7', color: '#92400e' }}>
            <Star size={15} fill="#f59e0b" color="#f59e0b" />
            <span>{starsEarned} / 3 Stars</span>
          </span>
          <span className="progress-summary-pill" style={{ background: '#ecfdf5', color: '#14532d' }}>
            <Zap size={15} fill="#16a34a" color="#16a34a" />
            <span>{totalXp} XP</span>
          </span>
        </div>
      </div>

      {/* Round Pills */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {BLOCK_ROUNDS.map((r, idx) => {
            const done = completedTaskIds.includes(r.taskId);
            const active = idx === roundIdx;
            return (
              <button
                key={r.taskId}
                type="button"
                className="nav-pill-btn"
                style={{
                  background: active ? '#0f766e' : done ? 'var(--color-success-bg)' : undefined,
                  borderColor: active ? '#0f766e' : done ? 'var(--color-success-border)' : undefined,
                  color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
                }}
                onClick={() => switchRound(idx)}
              >
                {done ? `✓ Round ${r.roundNum}` : `Round ${r.roundNum} (${r.slotLabels.length} Blocks)`}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 12px', fontSize: '13.5px' }} onClick={() => setShowHint((h) => !h)}>
            <Lightbulb size={15} />
            <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
          </button>
          <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 12px', fontSize: '13.5px' }} onClick={() => switchRound(roundIdx)}>
            <RotateCcw size={15} />
            <span>Replay Round</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="cream-clue-box animate-pop" style={{ margin: 0, padding: '12px 14px' }}>
          <strong><Lightbulb size={15} style={{ verticalAlign: '-2px', marginRight: '5px' }} />Pip’s Hint:</strong> {round.hint}
        </div>
      )}

      {/* Optional Passage Card for Rounds 2 & 3 */}
      {round.passage && (
        <div className="reading-paper-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#78350f', textTransform: 'uppercase' }}>
              <BookOpen size={14} style={{ verticalAlign: '-2px', marginRight: '5px' }} />Story Passage — {round.title}
            </span>
            <button type="button" className="btn-listen" onClick={() => speech.speak(round.passage!.join(' '))}>
              <Volume2 size={15} />
              <span>Read Passage</span>
            </button>
          </div>
          {round.passage.map((line, i) => (
            <p key={i} style={{ margin: '2px 0', fontSize: '16px' }}>
              {line}
            </p>
          ))}
        </div>
      )}

      {/* Block Tray + Vertical Timeline Tower */}
      <div className="sim-split-grid">
        {/* Left: Colourful Event Blocks Tray */}
        <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '18.5px', fontWeight: 800 }}>{round.title}</h3>
          <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)' }}>
            {round.subtitle} Drag a block into the tower—or tap a block, then tap its matching slot!
          </p>

          {unplacedBlocks.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {unplacedBlocks.map((block) => {
                const active = selectedBlockId === block.id;
                return (
                  <div
                    key={block.id}
                    role="button"
                    tabIndex={0}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', block.id);
                      setSelectedBlockId(block.id);
                    }}
                    onClick={() => {
                      sfx.pop();
                      setSelectedBlockId(active ? null : block.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedBlockId(active ? null : block.id);
                    }}
                    className={`director-sticker ${active ? 'director-sticker--active' : ''}`}
                    style={{
                      width: '100%',
                      borderLeft: `6px solid ${block.color}`,
                      padding: '12px 14px',
                      justifyContent: 'flex-start',
                    }}
                  >
                    <span style={{ fontSize: '26px', flexShrink: 0 }}>{block.emoji}</span>
                    <span style={{ fontSize: '15px', fontWeight: 700, textAlign: 'left' }}>{block.text}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="feedback-banner feedback-banner--success animate-pop" style={{ marginTop: 0 }}>
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><CheckCircle2 size={17} />All blocks locked into the tower!</strong>
              {roundIdx < BLOCK_ROUNDS.length - 1 && (
                <div style={{ marginTop: '10px' }}>
                  <button type="button" className="btn-main" onClick={() => switchRound(roundIdx + 1)}>
                    <span>Next: Round {roundIdx + 2}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
          )}

          {feedback && (
            <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
              {feedback.msg}
            </div>
          )}
        </div>

        {/* Right: Vertical Timeline Tower */}
        <div
          className="sim-card"
          style={{
            background: roundComplete
              ? 'linear-gradient(180deg, #ecfdf5 0%, #f3efff 100%)'
              : 'linear-gradient(180deg, #1e1b4b 0%, #312e81 100%)',
            border: roundComplete ? '3px solid #1b7f3b' : '3px solid #2a0f63',
            transition: 'all 0.35s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 800, color: roundComplete ? '#14532d' : '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
              <Building2 size={17} />Vertical Timeline Tower
            </span>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: roundComplete ? '#1b7f3b' : '#fde68a', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              {roundComplete ? <><Sparkles size={14} />TOWER LIT UP!</> : `${lockedIds.length} / ${round.slotLabels.length} Locked`}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {round.slotLabels.map((label, idx) => {
              const lockedId = lockedSlots[idx];
              const lockedBlock = round.blocks.find((b) => b.id === lockedId);
              const shaking = shakeSlotIdx === idx;
              return (
                <div
                  key={label}
                  className={`${shaking ? 'gm-shake' : ''} ${lockedBlock ? 'gm-brick-snap' : ''}`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const id = e.dataTransfer.getData('text/plain') || selectedBlockId;
                    if (id) tryDropBlock(idx, id);
                  }}
                  onClick={() => {
                    if (selectedBlockId && !lockedBlock) {
                      tryDropBlock(idx, selectedBlockId);
                    }
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    minHeight: '64px',
                    padding: '10px 14px',
                    borderRadius: '14px',
                    border: lockedBlock
                      ? `2.5px solid ${lockedBlock.color}`
                      : '2px dashed rgba(201, 184, 255, 0.55)',
                    background: lockedBlock ? '#ffffff' : 'rgba(255, 255, 255, 0.1)',
                    borderBottomWidth: lockedBlock ? '5px' : '2px',
                    boxShadow: lockedBlock ? '0 0 18px rgba(134, 239, 172, 0.5)' : undefined,
                    cursor: selectedBlockId && !lockedBlock ? 'pointer' : 'default',
                  }}
                >
                  <span
                    style={{
                      minWidth: '88px',
                      textAlign: 'center',
                      background: lockedBlock ? lockedBlock.color : '#ffc83d',
                      color: lockedBlock ? '#ffffff' : '#1b1238',
                      borderRadius: '999px',
                      padding: '4px 10px',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '12.5px',
                      fontWeight: 800,
                    }}
                  >
                    {idx + 1}. {label}
                  </span>

                  {lockedBlock ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
                      <span style={{ fontSize: '22px' }}>{lockedBlock.emoji}</span>
                      <span style={{ fontWeight: 700, fontSize: '14.5px', color: '#1b1238' }}>{lockedBlock.text}</span>
                    </div>
                  ) : (
                    <span style={{ fontSize: '13.5px', color: '#e0e7ff' }}>
                      {selectedBlockId ? 'Tap here to drop selected block!' : 'Drop event block here'}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lesson Completion Banner */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '22px',
            background: 'linear-gradient(135deg, #ecfdf5 0%, #fffbeb 100%)',
            border: '2.5px solid var(--color-success-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: '1 1 300px' }}>
            <PipMascot size={68} mood="celebrate" />
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#1b7f3b' }}>
                <Award size={17} />
                <span>SEQUENCE MASTER · 3/3 STARS · 225 XP!</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Awesome Stacking! You completed “Understanding Events and Sequences”!
              </h3>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn-outline" onClick={onReturnToTopic}>
              <ArrowLeft size={16} />
              <span>Return to Lesson List</span>
            </button>
            {hasNextLesson && (
              <button type="button" className="btn-main" onClick={onNextLesson}>
                <Sparkles size={16} />
                <span>Next: {nextLessonTitle}</span>
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
