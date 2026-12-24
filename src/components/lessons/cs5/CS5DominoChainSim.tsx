import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Lightbulb, Play, RotateCcw, Sparkles, Square, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { DominoChainHeaderSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface CS5DominoChainSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface DominoPair {
  id: string;
  causeEmoji: string;
  causeText: string;
  effectEmoji: string;
  effectText: string;
  whyExplain: string;
}

interface ChallengeBoard {
  taskId: string;
  num: number;
  title: string;
  emoji: string;
  accent: string;
  pairs: DominoPair[];
  effectOrder: string[]; // shuffled IDs for display
}

const BOARDS: ChallengeBoard[] = [
  {
    taskId: 'cs5-b1',
    num: 1,
    title: 'Board 1 · Weather and Nature',
    emoji: '🌧️',
    accent: '#1f5fbf',
    pairs: [
      { id: 'w1', causeEmoji: '🌱', causeText: 'The plant did not receive water.', effectEmoji: '🥀', effectText: 'The plant started to wilt.', whyExplain: 'Without water, leaves droop and wilt!' },
      { id: 'w2', causeEmoji: '⛈️', causeText: 'Heavy rain fell all morning.', effectEmoji: '💧', effectText: 'Wide puddles filled the field.', whyExplain: 'Heavy rain leaves standing puddles on the ground!' },
      { id: 'w3', causeEmoji: '💨', causeText: 'A fierce wind blew across the park.', effectEmoji: '🍂', effectText: 'Dry leaves swirled everywhere.', whyExplain: 'Strong gusts sweep loose dry leaves through the air!' },
    ],
    effectOrder: ['w3', 'w1', 'w2'],
  },
  {
    taskId: 'cs5-b2',
    num: 2,
    title: 'Board 2 · School &amp; Everyday Activities',
    emoji: '🏫',
    accent: '#7c3aed',
    pairs: [
      { id: 's1', causeEmoji: '📚', causeText: 'Amir practised spelling every night.', effectEmoji: '🌟', effectText: 'He earned full marks on the quiz.', whyExplain: 'Practising regularly leads to strong quiz results!' },
      { id: 's2', causeEmoji: '🥣', causeText: 'Maya forgot to pack her lunchbox.', effectEmoji: '😋', effectText: 'She bought noodles at the canteen.', whyExplain: 'Forgetting lunch makes her get food at the canteen!' },
      { id: 's3', causeEmoji: '🧹', causeText: 'Class 3B cleaned the art room fast.', effectEmoji: '😊', effectText: 'They got five extra story minutes.', whyExplain: 'Tidying quickly gave the class extra reading time!' },
    ],
    effectOrder: ['s2', 's3', 's1'],
  },
  {
    taskId: 'cs5-b3',
    num: 3,
    title: 'Board 3 · Animals &amp; Environments',
    emoji: '🐻',
    accent: '#0f766e',
    pairs: [
      { id: 'a1', causeEmoji: '❄️', causeText: 'Winter snow froze the bear’s forest.', effectEmoji: '😴', effectText: 'The bear hibernated in its warm cave.', whyExplain: 'Cold winter weather triggers bears to sleep safely in caves!' },
      { id: 'a2', causeEmoji: '🐠', causeText: 'Coral reefs give tiny fish safe hiding spots.', effectEmoji: '🛡️', effectText: 'Baby fish stay safe from predators.', whyExplain: 'Shelter inside coral reefs protects small fish!' },
      { id: 'a3', causeEmoji: '🌵', causeText: 'Deserts have very little rain.', effectEmoji: '🐪', effectText: 'Camels store energy for long dry trips.', whyExplain: 'Dry desert habitats shape how camels survive!' },
    ],
    effectOrder: ['a3', 'a1', 'a2'],
  },
];

export const CS5DominoChainSim: React.FC<CS5DominoChainSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [boardIdx, setBoardIdx] = useState(0);
  const [selectedCauseId, setSelectedCauseId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [chainStep, setChainStep] = useState<number>(-1); // -1 idle, 0..2 cascading, 3 done
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const board = BOARDS[boardIdx];
  const allMatched = matchedIds.length === board.pairs.length;

  const switchBoard = (idx: number) => {
    setBoardIdx(idx);
    setSelectedCauseId(null);
    setMatchedIds([]);
    setChainStep(-1);
    setFeedback(null);
  };

  const handleMatchAttempt = (effectId: string) => {
    if (!selectedCauseId) {
      setFeedback({ ok: false, text: 'Tap a Blue CAUSE domino on the left first!' });
      return;
    }
    if (matchedIds.includes(effectId)) return;

    if (selectedCauseId === effectId) {
      const pair = board.pairs.find((p) => p.id === effectId)!;
      const next = [...matchedIds, effectId];
      setMatchedIds(next);
      setSelectedCauseId(null);
      const msg =
        next.length === board.pairs.length
          ? 'All domino pairs connected! Now tap the FIRST domino button to launch the Chain Reaction!'
          : `Connected! ${pair.whyExplain}`;
      setFeedback({ ok: true, text: msg });
      speech.speak(msg);
    } else {
      setFeedback({
        ok: false,
        text: 'Oops—those two dominoes do not link! Ask: "Does this cause really make that effect happen?"',
      });
      speech.speak('Oops, those two do not match. Try checking what really happens because of that cause!');
    }
  };

  const launchChainReaction = () => {
    if (!allMatched || chainStep >= 0) return;
    setChainStep(0);
    speech.speak('Domino chain reaction started! Watch every cause knock over its effect!');

    setTimeout(() => setChainStep(1), 500);
    setTimeout(() => setChainStep(2), 1000);
    setTimeout(() => {
      setChainStep(3);
      onTaskSolved(board.taskId);
      setFeedback({
        ok: true,
        text: `Chain Reaction Complete! Every Cause cleanly knocked over its Effect on ${board.title.replace('&amp;', '&')}!`,
      });
    }, 1500);
  };

  return (
    <div className="sim-card animate-pop" style={{ maxWidth: '960px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: board.accent, background: '#eff6ff' }}>
            <Sparkles size={12} />
            <span>PHASE 3 · SIMULATION — PHYSICS DOMINO PUZZLE</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Domino Chain Reaction</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Connect each Blue Cause domino to its matching Orange Effect domino. When all three pairs are linked, launch the chain reaction!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* 3 Challenge Board Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {BOARDS.map((b, idx) => {
          const solved = completedTaskIds.includes(b.taskId);
          const active = idx === boardIdx;
          return (
            <button
              key={b.taskId}
              type="button"
              onClick={() => switchBoard(idx)}
              style={{
                padding: '9px 14px',
                borderRadius: '12px',
                border: active ? `2.5px solid ${b.accent}` : '1.5px solid var(--color-line)',
                background: active ? '#eff6ff' : solved ? '#dcfce7' : '#ffffff',
                color: active ? b.accent : solved ? '#166534' : 'var(--color-ink)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13.5px',
                cursor: 'pointer',
              }}
            >
              {solved ? '✓ ' : `${b.emoji} `}{b.title.replace('&amp;', '&')}
            </button>
          );
        })}
      </div>

      {/* Interactive Domino Playground */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #1e293b',
          background: '#0f172a',
          color: '#ffffff',
          padding: '20px',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <DominoChainHeaderSvg toppled={chainStep >= 2} />
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '14px', color: '#93c5fd' }}>
              MATCHED PATHWAYS: {matchedIds.length}/{board.pairs.length}
            </div>
          </div>

          {allMatched && chainStep < 3 && (
            <button
              type="button"
              className="btn-main gm-brick-3d"
              onClick={() => {
                sfx.domino(0);
                window.setTimeout(() => sfx.domino(2), 180);
                window.setTimeout(() => sfx.domino(4), 360);
                launchChainReaction();
              }}
              style={{ background: '#ea580c', borderColor: '#c2410c', color: '#fff' }}
            >
              <Play size={16} />
              <span>Tap First Domino · Launch Chain!</span>
            </button>
          )}
        </div>

        {/* Two Columns: Blue Causes | Orange Effects */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          <div style={{ display: 'grid', gap: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#60a5fa', letterSpacing: '0.05em', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Square size={12} fill="#3b82f6" color="#60a5fa" />BLUE TILES: CAUSES (WHY)
            </div>
            {board.pairs.map((p, idx) => {
              const matched = matchedIds.includes(p.id);
              const selected = selectedCauseId === p.id;
              const fallen = chainStep >= idx && chainStep >= 0;
              return (
                <button
                  key={p.id}
                  type="button"
                  draggable={!matched}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', p.id);
                    setSelectedCauseId(p.id);
                  }}
                  onClick={() => {
                    if (!matched) setSelectedCauseId(p.id);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '13px 14px',
                    borderRadius: '14px',
                    border: matched ? '2.5px solid #4ade80' : selected ? '2.5px solid #fde047' : '2px solid #3b82f6',
                    background: matched ? '#1e3a8a' : selected ? '#2563eb' : 'rgba(59,130,246,0.2)',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '14.5px',
                    cursor: matched ? 'default' : 'pointer',
                    transform: fallen ? 'rotate(10deg) translateX(8px)' : 'none',
                    transition: 'transform 0.35s ease, border-color 0.2s ease',
                  }}
                >
                  {matched ? '🔗 ' : `${p.causeEmoji} `}{p.causeText}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gap: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#fb923c', letterSpacing: '0.05em', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Square size={12} fill="#f97316" color="#fb923c" />ORANGE TILES: EFFECTS (RESULT)
            </div>
            {board.effectOrder.map((eid) => {
              const p = board.pairs.find((item) => item.id === eid)!;
              const matched = matchedIds.includes(p.id);
              const origIdx = board.pairs.findIndex((item) => item.id === eid);
              const fallen = chainStep >= origIdx && chainStep >= 0;
              return (
                <button
                  key={p.id}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const causeId = e.dataTransfer.getData('text/plain');
                    if (causeId) setSelectedCauseId(causeId);
                    if (causeId === p.id) {
                      sfx.snap();
                      const next = matchedIds.includes(p.id) ? matchedIds : [...matchedIds, p.id];
                      setMatchedIds(next);
                      setSelectedCauseId(null);
                      setFeedback({ ok: true, text: p.whyExplain });
                    } else if (causeId) {
                      sfx.wrong();
                      setFeedback({ ok: false, text: 'Not a match—check whether that Cause produces this Effect!' });
                    }
                  }}
                  onClick={() => handleMatchAttempt(p.id)}
                  style={{
                    textAlign: 'left',
                    padding: '13px 14px',
                    borderRadius: '14px',
                    border: matched ? '2.5px solid #4ade80' : '2px solid #f97316',
                    background: matched ? '#9a3412' : 'rgba(249,115,22,0.2)',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '14.5px',
                    cursor: matched ? 'default' : 'pointer',
                    transform: fallen ? 'rotate(12deg) translateX(10px)' : 'none',
                    transition: 'transform 0.35s ease',
                  }}
                >
                  {matched ? '✓ ' : `${p.effectEmoji} `}{p.effectText}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chain Reaction Summary Strip */}
        {chainStep === 3 && (
          <div
            className="animate-pop"
            style={{
              marginTop: '16px',
              padding: '12px 15px',
              borderRadius: '14px',
              background: '#166534',
              color: '#dcfce7',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '15px',
              textAlign: 'center',
            }}
          >
            <Sparkles size={16} style={{ verticalAlign: '-2px', marginRight: '6px' }} />DOMINO CHAIN COMPLETE! Cause 1 → Effect 1 → Cause 2 → Effect 2 → Cause 3 → Effect 3!
          </div>
        )}
      </div>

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
          {feedback.ok ? <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> : <Lightbulb size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />}
          {feedback.text}
        </div>
      )}

      {/* Full Completion Banner */}
      {lessonCompleted && (
        <div
          className="animate-pop"
          style={{
            borderRadius: '20px',
            border: '2.5px solid #16a34a',
            background: 'linear-gradient(135deg, #f0fdf4 0%, #dbeafe 100%)',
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
                <span>DOMINO MASTER BADGE EARNED!</span>
              </div>
              <h3 style={{ margin: '2px 0 4px', fontSize: '20px', fontWeight: 800 }}>
                All 3 Chain Reaction Boards Complete!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155', fontWeight: 600 }}>
                You connected Causes and Effects across Weather, School, and Animal Habitats!
              </p>
            </div>
          </div>

          <button type="button" className="btn-outline" onClick={() => switchBoard(0)}>
            <RotateCcw size={15} />
            <span>Replay Boards</span>
          </button>
        </div>
      )}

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
