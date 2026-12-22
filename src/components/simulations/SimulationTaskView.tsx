import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  ClassifySimTask,
  ClueEquationSimTask,
  EvidenceHighlightSimTask,
  HotspotSimTask,
  MatchSimTask,
  OrderSimTask,
  PredictSimTask,
  SentenceBuildSimTask,
  SimulationTask,
  ChoiceSimTask,
} from '../../types/curriculum';
import { speech } from '../../utils/speech';
import { SceneIllustration } from '../illustrations/SceneIllustration';
import { HotspotSceneBoard } from './HotspotSceneBoard';
import { PaperBoatSimulator } from './PaperBoatSimulator';

interface SimulationTaskViewProps {
  task: SimulationTask;
  accentColor: string;
  alreadySolved: boolean;
  onTaskSolved: () => void;
}

const MATCH_PALETTE = ['#6a3cf0', '#0f766e', '#1f5fbf', '#b45309', '#be185d'];

export const SimulationTaskView: React.FC<SimulationTaskViewProps> = ({
  task,
  accentColor,
  alreadySolved,
  onTaskSolved,
}) => {
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    setFeedback(
      alreadySolved
        ? { ok: true, msg: `Completed! ${task.explanation}` }
        : null
    );
  }, [task.id, alreadySolved, task.explanation]);

  const markSolved = (customMsg?: string) => {
    const msg = customMsg ?? task.explanation;
    setFeedback({ ok: true, msg });
    speech.speak(`Well done! ${msg}`);
    onTaskSolved();
  };

  const markRetry = (msg: string) => {
    setFeedback({ ok: false, msg });
    speech.speak(msg);
  };

  switch (task.kind) {
    case 'order':
      return (
        <OrderTaskRunner
          task={task}
          accentColor={accentColor}
          feedback={feedback}
          onSuccess={() => markSolved()}
          onRetry={markRetry}
          onClearFeedback={() => setFeedback(null)}
        />
      );

    case 'classify':
      return (
        <ClassifyTaskRunner
          task={task}
          accentColor={accentColor}
          feedback={feedback}
          onSuccess={() => markSolved()}
          onRetry={markRetry}
          onClearFeedback={() => setFeedback(null)}
        />
      );

    case 'match':
      return (
        <MatchTaskRunner
          task={task}
          accentColor={accentColor}
          feedback={feedback}
          onSuccess={() => markSolved()}
          onRetry={markRetry}
        />
      );

    case 'hotspot':
      return (
        <HotspotTaskRunner
          task={task}
          accentColor={accentColor}
          feedback={feedback}
          onSuccess={() => markSolved()}
          onRetry={markRetry}
        />
      );

    case 'evidence-highlight':
      return (
        <EvidenceHighlightRunner
          task={task}
          accentColor={accentColor}
          feedback={feedback}
          onSuccess={() => markSolved()}
          onRetry={markRetry}
        />
      );

    case 'sentence-build':
      return (
        <SentenceBuildRunner
          task={task}
          accentColor={accentColor}
          feedback={feedback}
          onSuccess={() => markSolved()}
          onRetry={markRetry}
          onClearFeedback={() => setFeedback(null)}
        />
      );

    case 'predict':
      return (
        <PredictTaskRunner
          task={task}
          feedback={feedback}
          onSuccess={(m) => markSolved(m)}
          onRetry={markRetry}
        />
      );

    case 'clue-equation':
      return (
        <ClueEquationRunner
          task={task}
          accentColor={accentColor}
          feedback={feedback}
          onSuccess={() => markSolved()}
          onRetry={markRetry}
        />
      );

    case 'boat-builder':
      return <PaperBoatSimulator task={task} onSolved={() => markSolved()} />;

    case 'choice':
      return (
        <ChoiceTaskRunner
          task={task}
          feedback={feedback}
          onSuccess={(m) => markSolved(m)}
          onRetry={markRetry}
        />
      );
  }
};

/* ---------- 1. ORDER TASK (Drag & Drop + Tap to Place) ---------- */
const OrderTaskRunner: React.FC<{
  task: OrderSimTask;
  accentColor: string;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: () => void;
  onRetry: (msg: string) => void;
  onClearFeedback: () => void;
}> = ({ task, accentColor, feedback, onSuccess, onRetry, onClearFeedback }) => {
  const [slots, setSlots] = useState<(string | null)[]>(() => task.slotLabels.map(() => null));
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  useEffect(() => {
    setSlots(task.slotLabels.map(() => null));
    setSelectedItemId(null);
  }, [task.id, task.slotLabels]);

  const unplacedItems = task.items.filter((it) => !slots.includes(it.id));

  const placeInSlot = (slotIdx: number, itemId: string) => {
    onClearFeedback();
    setSlots((prev) => {
      const next = prev.map((id) => (id === itemId ? null : id));
      next[slotIdx] = itemId;
      return next;
    });
    setSelectedItemId(null);
  };

  const handleCheck = () => {
    if (slots.some((s) => s === null)) {
      onRetry('Place all cards into the numbered slots first!');
      return;
    }
    const isMatch = slots.every((id, idx) => id === task.correctOrder[idx]);
    if (isMatch) {
      onSuccess();
    } else {
      onRetry('Not quite in the right order yet! Check the clue words or tap a slot to rearrange.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)' }}>
        Tip: Drag a card into a numbered slot, OR tap a card and then tap a slot!
      </p>

      {/* Unplaced Cards Tray */}
      {unplacedItems.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {unplacedItems.map((item) => {
            const active = selectedItemId === item.id;
            return (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.id);
                  setSelectedItemId(item.id);
                }}
                onClick={() => setSelectedItemId(active ? null : item.id)}
                className={`drag-item-card ${active ? 'drag-item-card--active' : ''}`}
                style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                {item.emoji && <span style={{ fontSize: '22px' }}>{item.emoji}</span>}
                <span style={{ fontWeight: 700, fontSize: '16px' }}>{item.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Numbered Target Slots */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {task.slotLabels.map((label, idx) => {
          const placedId = slots[idx];
          const placedItem = task.items.find((it) => it.id === placedId);
          return (
            <div
              key={label}
              className={`drag-slot ${placedItem ? 'drag-slot--filled' : ''}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const droppedId = e.dataTransfer.getData('text/plain') || selectedItemId;
                if (droppedId) placeInSlot(idx, droppedId);
              }}
              onClick={() => {
                if (selectedItemId) {
                  placeInSlot(idx, selectedItemId);
                } else if (placedId) {
                  setSlots((prev) => prev.map((id, i) => (i === idx ? null : id)));
                  onClearFeedback();
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  background: accentColor,
                  color: '#ffffff',
                  borderRadius: '999px',
                  padding: '4px 12px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '12.5px',
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {label}
              </span>
              {placedItem ? (
                <span style={{ flex: 1, fontWeight: 700, fontSize: '15.5px' }}>
                  {placedItem.emoji} {placedItem.label}
                </span>
              ) : (
                <span style={{ flex: 1, color: 'var(--color-muted)', fontSize: '14.5px' }}>
                  {selectedItemId ? 'Tap here to place selected card' : 'Drop or tap card here'}
                </span>
              )}
              {placedItem && (
                <span style={{ fontSize: '12px', color: 'var(--color-muted)', fontWeight: 700 }}>Tap to remove</span>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button type="button" className="btn-main" onClick={handleCheck}>
          <span>Check Order</span>
        </button>
        <button
          type="button"
          className="btn-outline"
          onClick={() => {
            setSlots(task.slotLabels.map(() => null));
            setSelectedItemId(null);
            onClearFeedback();
          }}
        >
          <RotateCcw size={15} />
          <span>Reset</span>
        </button>
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};

/* ---------- 2. CLASSIFY / SORT TASK ---------- */
const ClassifyTaskRunner: React.FC<{
  task: ClassifySimTask;
  accentColor: string;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: () => void;
  onRetry: (msg: string) => void;
  onClearFeedback: () => void;
}> = ({ task, feedback, onSuccess, onRetry, onClearFeedback }) => {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  useEffect(() => {
    setAssignments({});
    setSelectedCardId(null);
  }, [task.id]);

  const unassignedCards = task.cards.filter((c) => !assignments[c.id]);

  const assignCard = (cardId: string, bucketId: string) => {
    onClearFeedback();
    setAssignments((prev) => ({ ...prev, [cardId]: bucketId }));
    setSelectedCardId(null);
  };

  const handleCheck = () => {
    if (Object.keys(assignments).length < task.cards.length) {
      onRetry('Sort all the cards into the buckets first!');
      return;
    }
    const allCorrect = task.cards.every((c) => assignments[c.id] === c.correctBucketId);
    if (allCorrect) {
      onSuccess();
    } else {
      onRetry('Some cards are in the wrong bucket! Tap a placed card to move it back and try again.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)' }}>
        Tap or drag each card below into the matching category box.
      </p>

      {unassignedCards.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {unassignedCards.map((card) => {
            const active = selectedCardId === card.id;
            return (
              <div
                key={card.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', card.id);
                  setSelectedCardId(card.id);
                }}
                onClick={() => setSelectedCardId(active ? null : card.id)}
                className={`drag-item-card ${active ? 'drag-item-card--active' : ''}`}
                style={{ flex: '1 1 230px', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                {card.emoji && <span style={{ fontSize: '20px' }}>{card.emoji}</span>}
                <span style={{ fontSize: '15.5px', fontWeight: 700 }}>{card.text}</span>
              </div>
            );
          })}
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fit, minmax(200px, 1fr))`,
          gap: '12px',
        }}
      >
        {task.buckets.map((bucket) => {
          const placed = task.cards.filter((c) => assignments[c.id] === bucket.id);
          return (
            <div
              key={bucket.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData('text/plain') || selectedCardId;
                if (id) assignCard(id, bucket.id);
              }}
              onClick={() => {
                if (selectedCardId) assignCard(selectedCardId, bucket.id);
              }}
              style={{
                border: `2px dashed ${bucket.color ?? '#6a3cf0'}`,
                background: '#faf9ff',
                borderRadius: '16px',
                padding: '14px',
                minHeight: '130px',
                cursor: selectedCardId ? 'pointer' : 'default',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '15px',
                  fontWeight: 800,
                  color: bucket.color ?? '#2a0f63',
                  marginBottom: '8px',
                }}
              >
                {bucket.label}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {placed.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAssignments((prev) => {
                        const copy = { ...prev };
                        delete copy[c.id];
                        return copy;
                      });
                      onClearFeedback();
                    }}
                    style={{
                      textAlign: 'left',
                      background: '#ffffff',
                      border: '1.5px solid var(--color-line)',
                      borderRadius: '10px',
                      padding: '8px 10px',
                      fontSize: '14px',
                      fontWeight: 700,
                      color: 'var(--color-ink)',
                    }}
                    title="Tap to move card out"
                  >
                    {c.emoji} {c.text}
                  </button>
                ))}
                {placed.length === 0 && (
                  <span style={{ fontSize: '13.5px', color: 'var(--color-muted)' }}>
                    {selectedCardId ? 'Tap here to place card' : 'Drop cards here'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button type="button" className="btn-main" onClick={handleCheck}>
          <span>Check Sorting</span>
        </button>
        <button
          type="button"
          className="btn-outline"
          onClick={() => {
            setAssignments({});
            setSelectedCardId(null);
            onClearFeedback();
          }}
        >
          <RotateCcw size={15} />
          <span>Reset</span>
        </button>
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};

/* ---------- 3. PAIR MATCHING TASK ---------- */
const MatchTaskRunner: React.FC<{
  task: MatchSimTask;
  accentColor: string;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: () => void;
  onRetry: (msg: string) => void;
}> = ({ task, accentColor, feedback, onSuccess, onRetry }) => {
  const [shuffledRight] = useState(() => {
    const arr = [...task.pairs];
    // deterministic rotation so right column isn't identically aligned
    return arr.length > 1 ? [...arr.slice(1), arr[0]] : arr;
  });
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  useEffect(() => {
    setSelectedLeftId(null);
    setMatchedIds([]);
  }, [task.id]);

  const handleRightClick = (rightPairId: string) => {
    if (!selectedLeftId) {
      onRetry('First tap an item on the left column, then tap its match on the right!');
      return;
    }
    if (selectedLeftId === rightPairId) {
      const next = [...matchedIds, rightPairId];
      setMatchedIds(next);
      setSelectedLeftId(null);
      if (next.length === task.pairs.length) {
        onSuccess();
      } else {
        speech.speak('Nice match!');
      }
    } else {
      setSelectedLeftId(null);
      onRetry('Not a match yet—read both cards carefully and try another pair!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '14px',
        }}
      >
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: 'var(--color-muted)' }}>
            {task.leftHeader}
          </div>
          {task.pairs.map((p, idx) => {
            const isMatched = matchedIds.includes(p.id);
            const isSelected = selectedLeftId === p.id;
            const pairColor = MATCH_PALETTE[idx % MATCH_PALETTE.length];
            return (
              <button
                key={p.id}
                type="button"
                disabled={isMatched}
                className="btn-option"
                style={{
                  borderColor: isMatched ? pairColor : isSelected ? accentColor : undefined,
                  background: isMatched ? '#f0fdf4' : isSelected ? 'var(--color-lavender-soft)' : undefined,
                }}
                onClick={() => setSelectedLeftId(p.id)}
              >
                <span>
                  {p.leftEmoji} {p.left}
                </span>
                {isMatched && (
                  <span
                    style={{
                      background: pairColor,
                      color: '#fff',
                      borderRadius: '999px',
                      padding: '2px 8px',
                      fontSize: '11.5px',
                      fontWeight: 800,
                    }}
                  >
                    #{idx + 1} ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: 'var(--color-muted)' }}>
            {task.rightHeader}
          </div>
          {shuffledRight.map((p) => {
            const origIdx = task.pairs.findIndex((x) => x.id === p.id);
            const isMatched = matchedIds.includes(p.id);
            const pairColor = MATCH_PALETTE[origIdx % MATCH_PALETTE.length];
            return (
              <button
                key={p.id}
                type="button"
                disabled={isMatched}
                className="btn-option"
                style={{
                  borderColor: isMatched ? pairColor : undefined,
                  background: isMatched ? '#f0fdf4' : undefined,
                }}
                onClick={() => handleRightClick(p.id)}
              >
                <span>
                  {task.showArrows ? '→ ' : ''}
                  {p.rightEmoji} {p.right}
                </span>
                {isMatched && (
                  <span
                    style={{
                      background: pairColor,
                      color: '#fff',
                      borderRadius: '999px',
                      padding: '2px 8px',
                      fontSize: '11.5px',
                      fontWeight: 800,
                    }}
                  >
                    #{origIdx + 1} ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};

/* ---------- 4. HOTSPOT SCENE EXPLORER ---------- */
const HotspotTaskRunner: React.FC<{
  task: HotspotSimTask;
  accentColor: string;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: () => void;
  onRetry: (msg: string) => void;
}> = ({ task, feedback, onSuccess, onRetry }) => {
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  useEffect(() => {
    setVisitedIds([]);
    setActiveId(null);
    setPickedOption(null);
  }, [task.id]);

  const activeHotspot = task.hotspots.find((h) => h.id === activeId);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <HotspotSceneBoard
        sceneType={task.sceneType}
        hotspots={task.hotspots}
        visitedIds={visitedIds}
        activeId={activeId}
        onSelectHotspot={(id) => {
          setActiveId(id);
          if (!visitedIds.includes(id)) {
            setVisitedIds((prev) => [...prev, id]);
          }
          const found = task.hotspots.find((h) => h.id === id);
          if (found) speech.speak(`${found.label}. ${found.detail}`);
        }}
      />

      <div
        className="cream-clue-box"
        style={{ margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}
      >
        {activeHotspot ? (
          <div>
            <strong>
              {activeHotspot.emoji} {activeHotspot.label}:{' '}
            </strong>
            <span>{activeHotspot.detail}</span>
          </div>
        ) : (
          <span>👆 Tap the pins on the picture above to discover clues ({visitedIds.length}/{task.hotspots.length} explored).</span>
        )}
      </div>

      {task.followUpQuestion && (
        <div style={{ background: '#f8fafc', border: '1.5px solid var(--color-line)', borderRadius: '16px', padding: '16px' }}>
          <h4 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '10px' }}>
            {task.followUpQuestion.prompt}
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {task.followUpQuestion.options.map((opt, idx) => {
              const isRight = idx === task.followUpQuestion!.correctIndex;
              const isPicked = pickedOption === idx;
              let cls = 'btn-option';
              if (pickedOption !== null && isPicked && isRight) cls += ' btn-option--correct';
              else if (pickedOption !== null && isPicked && !isRight) cls += ' btn-option--wrong';
              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  onClick={() => {
                    setPickedOption(idx);
                    if (isRight) onSuccess();
                    else onRetry('Look closely at the pins you explored above and try again!');
                  }}
                >
                  <span>{opt}</span>
                  {pickedOption !== null && isPicked && isRight && <CheckCircle2 size={18} />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};

/* ---------- 5. EVIDENCE HIGHLIGHT IN PASSAGE ---------- */
const EvidenceHighlightRunner: React.FC<{
  task: EvidenceHighlightSimTask;
  accentColor: string;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: () => void;
  onRetry: (msg: string) => void;
}> = ({ task, feedback, onSuccess, onRetry }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedId(null);
  }, [task.id]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="reading-paper-card">
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#78350f', marginBottom: '6px' }}>
          📖 {task.passageTitle}
        </div>
        <h4 style={{ fontSize: '17.5px', fontWeight: 800, marginBottom: '12px' }}>{task.question}</h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {task.sentences.map((sent, idx) => {
            const isSelected = selectedId === sent.id;
            const isCorrectPick = isSelected && sent.isEvidence;
            const isWrongPick = isSelected && !sent.isEvidence;
            return (
              <button
                key={sent.id}
                type="button"
                className={`btn-option ${isCorrectPick ? 'btn-option--correct' : isWrongPick ? 'btn-option--wrong' : ''}`}
                style={{
                  background: isCorrectPick ? '#fef08a' : undefined,
                  borderColor: isCorrectPick ? '#ca8a04' : undefined,
                }}
                onClick={() => {
                  setSelectedId(sent.id);
                  if (sent.isEvidence) onSuccess();
                  else onRetry('That sentence does not prove the answer yet—tap the sentence with the exact proof!');
                }}
              >
                <span>
                  <strong>S{idx + 1}:</strong> {sent.text}
                </span>
                {isCorrectPick && <span>🖍️ Proof!</span>}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};

/* ---------- 6. SENTENCE BUILDER (WORD TILES) ---------- */
const SentenceBuildRunner: React.FC<{
  task: SentenceBuildSimTask;
  accentColor: string;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: () => void;
  onRetry: (msg: string) => void;
  onClearFeedback: () => void;
}> = ({ task, feedback, onSuccess, onRetry, onClearFeedback }) => {
  const [chosenIndices, setChosenIndices] = useState<number[]>([]);

  useEffect(() => {
    setChosenIndices([]);
  }, [task.id]);

  const builtSentence = chosenIndices.map((idx) => task.wordTiles[idx]).join(' ');

  const handleCheck = () => {
    if (chosenIndices.length < task.wordTiles.length) {
      onRetry('Use all the word cards to complete the sentence!');
      return;
    }
    if (builtSentence.trim() === task.correctSentence.trim()) {
      onSuccess();
    } else {
      onRetry('Check the word order! Start with the subject and mirror the question.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="cream-clue-box" style={{ margin: 0 }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#78350f' }}>
          WH-QUESTION TO ANSWER
        </div>
        <div style={{ fontSize: '18px', fontWeight: 800, marginTop: '4px' }}>{task.question}</div>
        {task.starterHint && (
          <div style={{ fontSize: '14px', color: 'var(--color-muted)', marginTop: '4px' }}>💡 {task.starterHint}</div>
        )}
      </div>

      {/* Sentence Tray */}
      <div
        className={`drag-slot ${chosenIndices.length > 0 ? 'drag-slot--filled' : ''}`}
        style={{ minHeight: '72px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}
      >
        {chosenIndices.length === 0 ? (
          <span style={{ color: 'var(--color-muted)', fontSize: '15px' }}>
            Tap the word cards below in order to build your complete sentence here...
          </span>
        ) : (
          chosenIndices.map((tileIdx, pos) => (
            <button
              key={`${tileIdx}-${pos}`}
              type="button"
              className="word-tile"
              style={{ background: 'var(--color-lavender-soft)', borderColor: 'var(--color-royal)' }}
              onClick={() => {
                setChosenIndices((prev) => prev.filter((_, i) => i !== pos));
                onClearFeedback();
              }}
              title="Tap to remove word"
            >
              {task.wordTiles[tileIdx]}
            </button>
          ))
        )}
      </div>

      {/* Word Bank */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {task.wordTiles.map((tile, idx) => {
          const used = chosenIndices.includes(idx);
          return (
            <button
              key={`${tile}-${idx}`}
              type="button"
              disabled={used}
              className={`word-tile ${used ? 'word-tile--used' : ''}`}
              onClick={() => {
                setChosenIndices((prev) => [...prev, idx]);
                onClearFeedback();
              }}
            >
              {tile}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button type="button" className="btn-main" onClick={handleCheck}>
          <span>Check Sentence</span>
        </button>
        <button
          type="button"
          className="btn-outline"
          onClick={() => {
            setChosenIndices([]);
            onClearFeedback();
          }}
        >
          <RotateCcw size={15} />
          <span>Clear</span>
        </button>
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};

/* ---------- 7. PAUSE & PREDICT STUDIO ---------- */
const PredictTaskRunner: React.FC<{
  task: PredictSimTask;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: (msg: string) => void;
  onRetry: (msg: string) => void;
}> = ({ task, feedback, onSuccess, onRetry }) => {
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setPickedId(null);
    setRevealed(false);
  }, [task.id]);

  const pickedOpt = task.options.find((o) => o.id === pickedId);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="reading-paper-card">
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#be185d', marginBottom: '6px' }}>
          ⏸️ STORY PAUSED — EXAMINE THE CLUES
        </div>
        <p style={{ margin: '0 0 10px', fontSize: '17px' }}>{task.storySnippet}</p>
        <div>
          <strong style={{ fontSize: '14px', color: '#78350f' }}>Key Clues: </strong>
          {task.cluesHighlighted.map((c) => (
            <span key={c} className="clue-pill">
              🔍 {c}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {task.options.map((opt) => {
          const isSelected = pickedId === opt.id;
          let cls = 'btn-option';
          if (isSelected && opt.isCorrect) cls += ' btn-option--correct';
          else if (isSelected && !opt.isCorrect) cls += ' btn-option--wrong';

          return (
            <button
              key={opt.id}
              type="button"
              className={cls}
              onClick={() => {
                setPickedId(opt.id);
                if (opt.isCorrect) {
                  onSuccess(opt.feedback);
                } else {
                  onRetry(opt.feedback);
                }
              }}
            >
              <div>
                <div>{opt.label}</div>
                {isSelected && (
                  <div style={{ fontSize: '13.5px', fontWeight: 400, marginTop: '3px', opacity: 0.9 }}>
                    {opt.outcomePreview}
                  </div>
                )}
              </div>
              {isSelected && opt.isCorrect && <CheckCircle2 size={20} />}
            </button>
          );
        })}
      </div>

      {pickedOpt?.isCorrect && !revealed && (
        <button type="button" className="btn-main" onClick={() => setRevealed(true)}>
          <span>Reveal Next Scene</span>
          <ArrowRight size={18} />
        </button>
      )}

      {revealed && (
        <div className="surface-card animate-pop" style={{ padding: '14px', background: '#ecfdf5', borderColor: '#86efac' }}>
          <div style={{ maxWidth: '420px', marginBottom: '10px' }}>
            <SceneIllustration illustrationId={task.revealIllustrationId} />
          </div>
          <p style={{ margin: 0, fontWeight: 700, color: '#14532d' }}>{task.revealText}</p>
        </div>
      )}

      {feedback && !revealed && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};

/* ---------- 8. CLUE + KNOWLEDGE = CONCLUSION EQUATION ---------- */
const ClueEquationRunner: React.FC<{
  task: ClueEquationSimTask;
  accentColor: string;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: () => void;
  onRetry: (msg: string) => void;
}> = ({ task, feedback, onSuccess, onRetry }) => {
  const [pickedId, setPickedId] = useState<string | null>(null);

  useEffect(() => {
    setPickedId(null);
  }, [task.id]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: '10px',
          alignItems: 'stretch',
        }}
      >
        <div className="concept-chip-card" style={{ background: '#eff6ff', borderColor: '#bfdbfe' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#1f5fbf' }}>
            🔎 PASSAGE CLUE
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '15px', fontWeight: 700 }}>{task.clueText}</p>
        </div>

        <div className="concept-chip-card" style={{ background: '#f5f3ff', borderColor: '#ddd6fe' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#6a3cf0' }}>
            🧠 + WHAT I KNOW
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '15px', fontWeight: 700 }}>{task.knowledgeText}</p>
        </div>
      </div>

      <h4 style={{ fontSize: '17px', fontWeight: 800 }}>= Choose the True Conclusion / Inference:</h4>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {task.options.map((opt) => {
          const isPicked = pickedId === opt.id;
          let cls = 'btn-option';
          if (isPicked && opt.isCorrect) cls += ' btn-option--correct';
          else if (isPicked && !opt.isCorrect) cls += ' btn-option--wrong';

          return (
            <button
              key={opt.id}
              type="button"
              className={cls}
              onClick={() => {
                setPickedId(opt.id);
                if (opt.isCorrect) onSuccess();
                else onRetry('Check both the Passage Clue and What I Know—does your choice match both?');
              }}
            >
              <span>{opt.text}</span>
              {isPicked && opt.isCorrect && <CheckCircle2 size={18} />}
            </button>
          );
        })}
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};

/* ---------- 9. VISUAL CHOICE / CONTEXT / SOLUTION TESTER ---------- */
const ChoiceTaskRunner: React.FC<{
  task: ChoiceSimTask;
  feedback: { ok: boolean; msg: string } | null;
  onSuccess: (msg: string) => void;
  onRetry: (msg: string) => void;
}> = ({ task, feedback, onSuccess, onRetry }) => {
  const [pickedId, setPickedId] = useState<string | null>(null);

  useEffect(() => {
    setPickedId(null);
  }, [task.id]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {task.illustrationId && (
        <div style={{ maxWidth: '460px' }}>
          <SceneIllustration illustrationId={task.illustrationId} />
        </div>
      )}

      {task.contextBoxText && (
        <div className="reading-paper-card">
          {task.contextBoxTitle && (
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#78350f', marginBottom: '6px' }}>
              📖 {task.contextBoxTitle}
            </div>
          )}
          <p style={{ margin: 0, fontSize: '17px' }}>
            {task.highlightedWord
              ? task.contextBoxText.split(new RegExp(`(${task.highlightedWord})`, 'gi')).map((part, i) =>
                  part.toLowerCase() === task.highlightedWord?.toLowerCase() ? (
                    <span key={i} className="vocab-highlight">
                      {part}
                    </span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                )
              : task.contextBoxText}
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {task.options.map((opt) => {
          const isPicked = pickedId === opt.id;
          let cls = 'btn-option';
          if (isPicked && opt.isCorrect) cls += ' btn-option--correct';
          else if (isPicked && !opt.isCorrect) cls += ' btn-option--wrong';

          return (
            <button
              key={opt.id}
              type="button"
              className={cls}
              onClick={() => {
                setPickedId(opt.id);
                if (opt.isCorrect) onSuccess(opt.outcomeNote ?? task.explanation);
                else onRetry(opt.outcomeNote ?? 'Not quite! Read the clues again and pick the best answer.');
              }}
            >
              <span>
                {opt.emoji ? `${opt.emoji} ` : ''}
                {opt.label}
              </span>
              {isPicked && opt.isCorrect && <CheckCircle2 size={18} />}
            </button>
          );
        })}
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};
