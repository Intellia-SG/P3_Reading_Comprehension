import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, FolderOpen, Lock, Pin, RotateCcw, Search, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { CaseClosedStampSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface CS6CaseClosedSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface ClueCard {
  id: string;
  emoji: string;
  label: string;
}

interface ConclusionBadge {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

interface Investigation {
  taskId: string;
  num: number;
  title: string;
  emoji: string;
  passage: string;
  clues: ClueCard[];
  conclusions: ConclusionBadge[];
}

const INVESTIGATIONS: Investigation[] = [
  {
    taskId: 'cs6-i1',
    num: 1,
    title: 'Case 1 · The Empty Lunchbox',
    emoji: '🍱',
    passage:
      'Sara returned to her desk and saw her lunchbox completely empty. Golden sandwich crumbs led directly to her little brother Sam, who sat smiling with a crumb on his chin.',
    clues: [
      { id: 'c1', emoji: '🍱', label: 'Empty lunchbox' },
      { id: 'c2', emoji: '🍞', label: 'Crumbs trail to Sam' },
      { id: 'c3', emoji: '😋', label: 'Sam smiling with crumb on chin' },
    ],
    conclusions: [
      { id: 'b1', text: 'Sam ate Sara’s sandwich.', isCorrect: true, feedback: 'CASE CLOSED! All three clues (empty box + crumb trail + smiling Sam) support this conclusion!' },
      { id: 'b2', text: 'Sara forgot to pack any lunch today.', isCorrect: false, feedback: 'Not supported! The crumb trail proves there WAS a sandwich before someone ate it.' },
      { id: 'b3', text: 'A dog jumped through the window.', isCorrect: false, feedback: 'Not supported! The crumbs lead straight to smiling Sam—not to a dog or window.' },
    ],
  },
  {
    taskId: 'cs6-i2',
    num: 2,
    title: 'Case 2 · The Missing Umbrella',
    emoji: '☂️',
    passage:
      'Maya looked at the umbrella stand by the front door and noticed Dad’s big black umbrella was gone. Outside, rain tapped heavily on the roof, and Dad’s work shoes were missing too.',
    clues: [
      { id: 'u1', emoji: '🕳️', label: 'Dad’s umbrella missing' },
      { id: 'u2', emoji: '🌧️', label: 'Heavy rain tapping outside' },
      { id: 'u3', emoji: '👞', label: 'Dad’s work shoes gone' },
    ],
    conclusions: [
      { id: 'ub1', text: 'Dad left for work in the rain and took the umbrella.', isCorrect: true, feedback: 'CASE CLOSED! Missing shoes + heavy rain + missing umbrella all fit together cleanly!' },
      { id: 'ub2', text: 'Dad is still asleep upstairs.', isCorrect: false, feedback: 'Not supported! His missing work shoes show he already left the house.' },
      { id: 'ub3', text: 'It is sunny and dry outdoors.', isCorrect: false, feedback: 'Not supported! The passage states rain is tapping heavily on the roof.' },
    ],
  },
  {
    taskId: 'cs6-i3',
    num: 3,
    title: 'Case 3 · The Wet Garden',
    emoji: '🌷',
    passage:
      'At breakfast, Leo gazed at the sunny backyard. Every flower leaf sparkled with water droplets, dark soil looked freshly soaked, and the coiled garden hose lay stretched across the grass beside an open tap.',
    clues: [
      { id: 'g1', emoji: '💧', label: 'Leaves sparkling with droplets' },
      { id: 'g2', emoji: '🪴', label: 'Soil freshly soaked' },
      { id: 'g3', emoji: '🚿', label: 'Hose stretched by open tap' },
    ],
    conclusions: [
      { id: 'gb1', text: 'Someone recently watered the garden using the hose.', isCorrect: true, feedback: 'CASE CLOSED! Sunny sky + soaked soil + hose by an open tap prove the garden was watered with the hose!' },
      { id: 'gb2', text: 'A giant snowstorm froze the yard.', isCorrect: false, feedback: 'Not supported! Fresh water droplets and sunshine do not match a snowstorm.' },
      { id: 'gb3', text: 'Nobody has touched the garden in a month.', isCorrect: false, feedback: 'Not supported! The freshly soaked soil and open tap prove someone used it very recently!' },
    ],
  },
];

export const CS6CaseClosedSim: React.FC<CS6CaseClosedSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [caseIdx, setCaseIdx] = useState(0);
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [pickedBadgeId, setPickedBadgeId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const activeCase = INVESTIGATIONS[caseIdx];
  const allPinned = pinnedIds.length === activeCase.clues.length;

  const switchCase = (idx: number) => {
    setCaseIdx(idx);
    setPinnedIds([]);
    setPickedBadgeId(null);
    setFeedback(null);
  };

  const pinEvidence = (clueId: string) => {
    if (!pinnedIds.includes(clueId)) {
      const next = [...pinnedIds, clueId];
      setPinnedIds(next);
      if (next.length === activeCase.clues.length) {
        speech.speak('All evidence strings connected! Now pick the Conclusion Badge supported by ALL clues.');
      }
    }
  };

  const pickConclusion = (badge: ConclusionBadge) => {
    if (!allPinned) {
      setFeedback({ ok: false, text: 'Pin all 3 clue cards onto the Evidence Board first!' });
      return;
    }
    setPickedBadgeId(badge.id);
    setFeedback({ ok: badge.isCorrect, text: badge.feedback });
    speech.speak(badge.feedback);
    if (badge.isCorrect) {
      onTaskSolved(activeCase.taskId);
    }
  };

  return (
    <div className="sim-card animate-pop" style={{ maxWidth: '960px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#b45309', background: '#fef3c7' }}>
            <Sparkles size={12} />
            <span>PHASE 3 · SIMULATION — DETECTIVE EVIDENCE BOARD</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>CASE CLOSED! (Conclusion Court)</h2>
        </div>

        <button type="button" className="btn-listen" onClick={() => speech.speak(activeCase.passage)}>
          <Volume2 size={16} />
          <span>Read Case File</span>
        </button>
      </div>

      {/* 3 Investigation Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {INVESTIGATIONS.map((inv, idx) => {
          const solved = completedTaskIds.includes(inv.taskId);
          const active = idx === caseIdx;
          return (
            <button
              key={inv.taskId}
              type="button"
              onClick={() => switchCase(idx)}
              style={{
                padding: '9px 14px',
                borderRadius: '12px',
                border: active ? '2.5px solid #b45309' : '1.5px solid var(--color-line)',
                background: active ? '#fef3c7' : solved ? '#dcfce7' : '#ffffff',
                color: active ? '#92400e' : solved ? '#166534' : 'var(--color-ink)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13.5px',
                cursor: 'pointer',
              }}
            >
              {solved ? '✓ ' : `${inv.emoji} `}{inv.title}
            </button>
          );
        })}
      </div>

      {/* Corkboard Evidence Investigation Stage */}
      <div
        style={{
          borderRadius: '22px',
          border: '6px solid #78350f',
          background: 'linear-gradient(135deg, #d97706 0%, #b45309 55%, #92400e 100%)',
          padding: '20px',
          marginBottom: '18px',
        }}
      >
        {/* Case Passage Sheet */}
        <div
          style={{
            background: '#fffbeb',
            color: '#451a03',
            borderRadius: '16px',
            padding: '15px 18px',
            marginBottom: '14px',
            boxShadow: '0 6px 14px rgba(0,0,0,0.18)',
          }}
        >
          <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#b45309', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <FolderOpen size={14} />CASE FILE · {activeCase.title.toUpperCase()}
          </div>
          <p style={{ margin: 0, fontSize: '16px', lineHeight: 1.7, fontWeight: 600 }}>{activeCase.passage}</p>
        </div>

        {/* Draggable / Tappable Clue Cards */}
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#fef3c7', marginBottom: '8px' }}>
          Step 1: Drag or Tap All 3 Clue Cards to Pin Them With Red Detective Strings ({pinnedIds.length}/3):
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '10px' }}>
          {activeCase.clues.map((c) => {
            const pinned = pinnedIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                draggable={!pinned}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', c.id)}
                onClick={() => {
                  sfx.snap();
                  pinEvidence(c.id);
                }}
                style={{
                  background: pinned ? '#fef08a' : '#ffffff',
                  color: '#451a03',
                  borderRadius: '13px',
                  border: pinned ? '3px solid #dc2626' : '2px dashed #92400e',
                  padding: '14px 12px',
                  cursor: pinned ? 'default' : 'pointer',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '14px',
                }}
              >
                <div style={{ fontSize: '24px', marginBottom: '4px' }}>{c.emoji}</div>
                {pinned ? <Pin size={14} color="#dc2626" style={{ verticalAlign: '-2px', marginRight: '5px' }} /> : null}{c.label}
              </button>
            );
          })}
        </div>

        {/* Red String Connectors */}
        {pinnedIds.length > 0 && (
          <svg viewBox="0 0 600 38" className="w-full" style={{ display: 'block', marginTop: '4px' }} aria-hidden="true">
            {pinnedIds.includes(activeCase.clues[0].id) && <line x1="100" y1="2" x2="300" y2="34" stroke="#ef4444" strokeWidth="4" />}
            {pinnedIds.includes(activeCase.clues[1].id) && <line x1="300" y1="2" x2="300" y2="34" stroke="#ef4444" strokeWidth="4" />}
            {pinnedIds.includes(activeCase.clues[2].id) && <line x1="500" y1="2" x2="300" y2="34" stroke="#ef4444" strokeWidth="4" />}
            <circle cx="300" cy="34" r="6" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
          </svg>
        )}

        {/* Dropzone / Conclusion Court Badges */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const cid = e.dataTransfer.getData('text/plain');
            if (cid) pinEvidence(cid);
          }}
          style={{
            marginTop: '8px',
            background: '#ffffff',
            borderRadius: '16px',
            padding: '16px',
            color: '#0f172a',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px' }}>
              {allPinned
                ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><CheckCircle2 size={16} color="#16a34a" />Step 2: Select the Conclusion Badge Supported by ALL 3 Clues!</span>
                : <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Lock size={15} />Pin all 3 clue cards above (or drag them here) to unlock the Conclusion Badges!</span>}
            </div>
            {pickedBadgeId && activeCase.conclusions.find((b) => b.id === pickedBadgeId)?.isCorrect && (
              <CaseClosedStampSvg />
            )}
          </div>

          <div style={{ display: 'grid', gap: '9px' }}>
            {activeCase.conclusions.map((badge) => {
              const selected = pickedBadgeId === badge.id;
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => pickConclusion(badge)}
                  style={{
                    textAlign: 'left',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    border: selected
                      ? badge.isCorrect
                        ? '2.5px solid #16a34a'
                        : '2.5px solid #dc2626'
                      : '1.5px solid #cbd5e1',
                    background: selected
                      ? badge.isCorrect
                        ? '#dcfce7'
                        : '#fee2e2'
                      : '#f8fafc',
                    fontWeight: 700,
                    fontSize: '14.5px',
                    opacity: allPinned ? 1 : 0.6,
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}><Award size={17} color="#b45309" />{badge.text}</span>
                </button>
              );
            })}
          </div>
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
          {feedback.ok ? <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> : <Search size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />}
          {feedback.text}
        </div>
      )}

      {/* CASE CLOSED Completion Badge */}
      {lessonCompleted && (
        <div
          className="animate-pop"
          style={{
            borderRadius: '20px',
            border: '2.5px solid #16a34a',
            background: 'linear-gradient(135deg, #f0fdf4 0%, #fef3c7 100%)',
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
                <span>CASE CLOSED · CONCLUSION DETECTIVE BADGE EARNED!</span>
              </div>
              <h3 style={{ margin: '2px 0 4px', fontSize: '20px', fontWeight: 800 }}>
                All 3 Investigations Solved!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155', fontWeight: 600 }}>
                You combined every piece of evidence across The Empty Lunchbox, The Missing Umbrella, and The Wet Garden!
              </p>
            </div>
          </div>

          <button type="button" className="btn-outline" onClick={() => switchCase(0)}>
            <RotateCcw size={15} />
            <span>Replay Cases</span>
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
