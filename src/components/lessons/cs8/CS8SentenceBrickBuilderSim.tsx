import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Blocks, CheckCircle2, Hammer, HelpCircle, Lightbulb, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { sfx } from '../../../utils/sfx';

interface CS8SentenceBrickBuilderSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface BrickLevel {
  taskId: string;
  num: number;
  title: string;
  question: string;
  hint: string;
  bricks: string[]; // shuffled order
  correctOrder: string[];
  explanation: string;
}

const LEVELS: BrickLevel[] = [
  {
    taskId: 'cs8-b1',
    num: 1,
    title: 'Workshop 1 · When Did They Arrive?',
    question: 'When did Maya and her classmates arrive at the Science Museum?',
    hint: 'Start with the capital-letter subject: "Maya and her classmates"',
    bricks: ['in the morning.', 'at ten o’clock', 'Maya and her classmates', 'arrived at the museum'],
    correctOrder: ['Maya and her classmates', 'arrived at the museum', 'at ten o’clock', 'in the morning.'],
    explanation: 'Solid construction! Capital letter → Subject → Verb → Time detail → Full stop (.)!',
  },
  {
    taskId: 'cs8-b2',
    num: 2,
    title: 'Workshop 2 · What Did Maya See?',
    question: 'What did Maya see inside the Great Hall?',
    hint: 'Mirror the question first: "Maya saw..."',
    bricks: ['in the Great Hall.', 'Maya', 'a towering dinosaur skeleton', 'saw'],
    correctOrder: ['Maya', 'saw', 'a towering dinosaur skeleton', 'in the Great Hall.'],
    explanation: 'Great bricklaying! Every brick snaps cleanly into a complete statement.',
  },
  {
    taskId: 'cs8-b3',
    num: 3,
    title: 'Workshop 3 · Why Was Robo-Spark Special?',
    question: 'Why was Robo-Spark Maya’s favourite exhibit?',
    hint: 'Mirror the question first, then connect the reason using "because".',
    bricks: ['answer science riddles.', 'because it could', 'Robo-Spark was', 'Maya’s favourite exhibit', 'wave and'],
    correctOrder: ['Robo-Spark was', 'Maya’s favourite exhibit', 'because it could', 'wave and', 'answer science riddles.'],
    explanation: 'Master Sentence Architect! You built a full Why-answer with "because" and a full stop!',
  },
];

export const CS8SentenceBrickBuilderSim: React.FC<CS8SentenceBrickBuilderSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [placed, setPlaced] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const active = LEVELS[levelIdx];
  const remaining = active.bricks.filter((b) => !placed.includes(b));

  const switchLevel = (idx: number) => {
    setLevelIdx(idx);
    setPlaced([]);
    setFeedback(null);
  };

  const addBrick = (brick: string) => {
    if (placed.includes(brick)) return;
    const next = [...placed, brick];
    setPlaced(next);
    setFeedback(null);

    if (next.length === active.correctOrder.length) {
      const ok = next.every((val, i) => val === active.correctOrder[i]);
      if (ok) {
        setFeedback({ ok: true, text: active.explanation });
        speech.speak(active.correctOrder.join(' ') + '. ' + active.explanation);
        onTaskSolved(active.taskId);
      } else {
        setFeedback({ ok: false, text: `Almost! Reset and check the order. Hint: ${active.hint}` });
        speech.speak(`Not quite in order. Hint: ${active.hint}`);
      }
    }
  };

  return (
    <div className="sim-card animate-pop" style={{ maxWidth: '960px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#6a3cf0', background: '#ede9fe' }}>
            <Sparkles size={12} />
            <span>PHASE 3 · SIMULATION — SENTENCE CONSTRUCTION WORKSHOP</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Sentence Brick Builder</h2>
        </div>

        <button type="button" className="btn-listen" onClick={() => speech.speak(active.question)}>
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* 3 Workshop Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {LEVELS.map((lv, idx) => {
          const solved = completedTaskIds.includes(lv.taskId);
          const isCurr = idx === levelIdx;
          return (
            <button
              key={lv.taskId}
              type="button"
              onClick={() => switchLevel(idx)}
              style={{
                padding: '9px 14px',
                borderRadius: '12px',
                border: isCurr ? '2.5px solid #6a3cf0' : '1.5px solid var(--color-line)',
                background: isCurr ? '#ede9fe' : solved ? '#dcfce7' : '#ffffff',
                color: isCurr ? '#5b21b6' : solved ? '#166534' : 'var(--color-ink)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13.5px',
                cursor: 'pointer',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>{solved ? <CheckCircle2 size={14} /> : <Blocks size={14} />}Workshop {lv.num}</span>
            </button>
          );
        })}
      </div>

      {/* Construction Beam Stage */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #4c1d95',
          background: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 60%, #6d28d9 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '16px',
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 800, color: '#ddd6fe', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <Hammer size={14} />{active.title.toUpperCase()}
        </div>
        <h3 style={{ margin: '0 0 14px', fontSize: '19.5px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '7px' }}>
          <HelpCircle size={20} color="#fde047" /><span>{active.question}</span>
        </h3>

        {/* Built Sentence Beam */}
        <div
          style={{
            minHeight: '74px',
            borderRadius: '16px',
            border: '3px dashed #fde047',
            background: 'rgba(255,255,255,0.12)',
            padding: '12px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          {placed.length === 0 ? (
            <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#fde68a' }}>
              Tap the word bricks below in order to construct your complete sentence here!
            </span>
          ) : (
            placed.map((b) => (
              <button
                key={b}
                type="button"
                className="gm-brick-3d gm-brick-snap"
                onClick={() => {
                  sfx.pop();
                  setPlaced((prev) => prev.filter((item) => item !== b));
                  setFeedback(null);
                }}
                style={{
                  border: '2px solid #16a34a',
                  borderBottomWidth: '5px',
                  background: '#dcfce7',
                  color: '#166534',
                }}
              >
                {b}
              </button>
            ))
          )}
        </div>

        {/* Available Bricks Tray */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#e9d5ff', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Blocks size={15} />Word Bricks Tray (Tap to snap into place):
          </span>
          <button
            type="button"
            onClick={() => {
              setPlaced([]);
              setFeedback(null);
            }}
            style={{
              padding: '5px 11px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.35)',
              background: 'rgba(255,255,255,0.1)',
              color: '#ffffff',
              fontSize: '12.5px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={13} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
            Reset Bricks
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
          {remaining.map((brick) => (
            <button
              key={brick}
              type="button"
              onClick={() => {
                sfx.snap();
                addBrick(brick);
              }}
              className="gm-brick-3d"
              style={{
                background: 'linear-gradient(180deg, #ffffff 0%, #ede9fe 100%)',
                color: '#2e1065',
                borderColor: '#7c3aed',
              }}
            >
              <Blocks size={16} color="#7c3aed" />
              <span>{brick}</span>
            </button>
          ))}
        </div>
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
                <span>SENTENCE ARCHITECT BADGE EARNED!</span>
              </div>
              <h3 style={{ margin: '2px 0 4px', fontSize: '20px', fontWeight: 800 }}>
                All 18 Lessons &amp; 3 Sentence Workshops Complete!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155', fontWeight: 600 }}>
                You built complete, grammatically sound answers with capital letters, verbs, and full stops!
              </p>
            </div>
          </div>

          <button type="button" className="btn-outline" onClick={() => switchLevel(0)}>
            <RotateCcw size={15} />
            <span>Replay Workshop</span>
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
