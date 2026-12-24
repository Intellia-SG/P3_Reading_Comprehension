import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Clock, Highlighter, RotateCcw, Search, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { sfx } from '../../../utils/sfx';

interface CS7HighlighterHuntSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface HuntLevel {
  taskId: string;
  level: number;
  title: string;
  badge: string;
  claim: string;
  sentences: { id: string; text: string; isProof: boolean }[];
  hint: string;
  explanation: string;
}

const HUNT_LEVELS: HuntLevel[] = [
  {
    taskId: 'cs7-l1',
    level: 1,
    title: 'Level 1 · Directly Stated Evidence',
    badge: 'LEVEL 1 · RIGHT THERE PROOF',
    claim: 'CLAIM: The library closes at five o’clock on Fridays.',
    sentences: [
      { id: '1a', text: 'Maple Town Library sits across from the sunny community park.', isProof: false },
      { id: '1b', text: 'Every afternoon, young readers borrow picture books and comics from the wooden shelves.', isProof: false },
      { id: '1c', text: 'A bright blue sign near the front desk states clearly that the library closes at five o’clock on Fridays.', isProof: true },
      { id: '1d', text: 'Librarian Mrs. Tan always helps children find animal encyclopaedias.', isProof: false },
      { id: '1e', text: 'Many students enjoy reading quietly on soft green beanbags.', isProof: false },
    ],
    hint: 'Scan for the sentence mentioning Friday and a clock time!',
    explanation: 'EVIDENCE STAMPED! Sentence 3 states directly that the library closes at five o’clock on Fridays.',
  },
  {
    taskId: 'cs7-l2',
    level: 2,
    title: 'Level 2 · Evidence With Related Words',
    badge: 'LEVEL 2 · RELATED-WORD CLUES',
    claim: 'CLAIM: The hiker was very thirsty during the mountain climb.',
    sentences: [
      { id: '2a', text: 'Early on Saturday, Samir laced up his sturdy boots and began climbing Green Ridge.', isProof: false },
      { id: '2b', text: 'Tall pine trees shaded the curving rocky trail below.', isProof: false },
      { id: '2c', text: 'Under the blazing noon sun, his throat felt parched so he drained his entire water bottle in one long gulp.', isProof: true },
      { id: '2d', text: 'A colourful butterfly floated lazily beside his shoulder.', isProof: false },
      { id: '2e', text: 'At the peak, Samir took photographs of the shining city far away.', isProof: false },
    ],
    hint: 'Notice the passage does not use the word "thirsty"—look for related words like "parched" and drinking water!',
    explanation: 'EVIDENCE STAMPED! "Parched" and draining his entire water bottle prove Samir was very thirsty!',
  },
  {
    taskId: 'cs7-l3',
    level: 3,
    title: 'Level 3 · Strongest Supporting Sentence',
    badge: 'LEVEL 3 · STRONGEST PROOF',
    claim: 'CLAIM: Nina truly cared about helping stray animals.',
    sentences: [
      { id: '3a', text: 'Nina owned a bright red notebook with a cute kitten sticker on the cover.', isProof: false },
      { id: '3b', text: 'On her walk home from school, she often spotted neighbourhood cats resting near fences.', isProof: false },
      { id: '3c', text: 'Every weekend, Nina volunteered two hours at the animal shelter feeding rescued puppies and cleaning their warm beds.', isProof: true },
      { id: '3d', text: 'Her older brother liked playing football with his classmates at the field.', isProof: false },
      { id: '3e', text: 'Last Tuesday, Nina read a short poem about rabbits during English class.', isProof: false },
    ],
    hint: 'Look past stickers and poems—which sentence shows REAL action helping animals?',
    explanation: 'EVIDENCE STAMPED! Volunteering every weekend to feed rescued puppies and clean their beds is the strongest proof!',
  },
];

export const CS7HighlighterHuntSim: React.FC<CS7HighlighterHuntSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [timerOn, setTimerOn] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  const [hits, setHits] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const active = HUNT_LEVELS[levelIdx];
  const solvedHere = pickedId !== null && active.sentences.some((s) => s.id === pickedId && s.isProof);

  useEffect(() => {
    if (!timerOn || solvedHere) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerOn, solvedHere]);

  const switchLevel = (idx: number) => {
    setLevelIdx(idx);
    setPickedId(null);
    setFeedback(null);
    setSecondsLeft(45);
  };

  const handleSentenceTap = (id: string, isProof: boolean) => {
    setPickedId(id);
    setTries((t) => t + 1);
    if (isProof) {
      setHits((h) => h + 1);
      setFeedback({ ok: true, text: active.explanation });
      speech.speak(active.explanation);
      onTaskSolved(active.taskId);
    } else {
      setFeedback({ ok: false, text: `Not that line—try scanning again! Hint: ${active.hint}` });
      speech.speak(`Not that line. Hint: ${active.hint}`);
    }
  };

  const accuracy = tries === 0 ? 100 : Math.round((hits / tries) * 100);

  return (
    <div className="sim-card animate-pop" style={{ maxWidth: '960px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
            <Sparkles size={12} />
            <span>PHASE 3 · SIMULATION — TAP-TO-PROVE HUNT</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Evidence Highlighter Hunt</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              sfx.tick();
              setTimerOn((t) => !t);
              setSecondsLeft(45);
            }}
            style={{
              borderColor: timerOn ? '#0f766e' : undefined,
              background: timerOn ? '#ccfbf1' : undefined,
              color: timerOn ? '#0f766e' : undefined,
            }}
          >
            <Clock size={15} />
            <span>{timerOn ? `Timer: ${secondsLeft}s (Optional)` : 'Enable Optional Timer'}</span>
          </button>

          <button type="button" className="btn-listen" onClick={() => speech.speak(active.claim)}>
            <Volume2 size={16} />
            <span>Read Claim</span>
          </button>
        </div>
      </div>

      {/* Level Tabs + Accuracy */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {HUNT_LEVELS.map((lv, idx) => {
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
                  border: isCurr ? '2.5px solid #0f766e' : '1.5px solid var(--color-line)',
                  background: isCurr ? '#ccfbf1' : solved ? '#dcfce7' : '#ffffff',
                  color: isCurr ? '#0f766e' : solved ? '#166534' : 'var(--color-ink)',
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

        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '13px',
            fontWeight: 800,
            padding: '5px 12px',
            borderRadius: '999px',
            background: '#fef9c3',
            color: '#713f12',
          }}
        >
          Accuracy: {accuracy}% · Stamps: {completedTaskIds.length}/3
        </span>
      </div>

      {/* Reading Investigation Screen */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #0f766e',
          background: '#0f172a',
          color: '#ffffff',
          padding: '20px',
          marginBottom: '16px',
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 800, color: '#5eead4', marginBottom: '6px' }}>
          {active.badge}
        </div>
        <div
          style={{
            background: '#fef08a',
            color: '#713f12',
            borderRadius: '14px',
            padding: '12px 15px',
            fontFamily: 'var(--font-heading)',
            fontSize: '17px',
            fontWeight: 800,
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Highlighter size={18} />
          <span>{active.claim}</span>
        </div>

        <div style={{ fontSize: '13px', fontWeight: 700, color: '#cbd5e1', marginBottom: '10px' }}>
          Scan the passage below and tap the exact sentence that proves the claim!
        </div>

        <div style={{ display: 'grid', gap: '9px' }}>
          {active.sentences.map((s) => {
            const picked = pickedId === s.id;
            const stamped = picked && s.isProof;
            return (
              <button
                key={s.id}
                type="button"
                className={stamped ? 'gm-highlighted-sweep' : picked ? 'gm-shake' : undefined}
                onClick={() => {
                  if (s.isProof) sfx.correct();
                  else sfx.wrong();
                  handleSentenceTap(s.id, s.isProof);
                }}
                style={{
                  textAlign: 'left',
                  padding: '13px 16px',
                  borderRadius: '14px',
                  border: stamped
                    ? '3px solid #4ade80'
                    : picked
                    ? '2.5px solid #f87171'
                    : '1.5px solid rgba(255,255,255,0.2)',
                  background: stamped
                    ? '#fef08a'
                    : picked
                    ? '#fee2e2'
                    : '#ffffff',
                  color: stamped ? '#713f12' : picked ? '#991b1b' : '#0f172a',
                  fontSize: '15.5px',
                  lineHeight: 1.65,
                  fontWeight: stamped ? 800 : 500,
                  cursor: 'pointer',
                  boxShadow: stamped ? '0 0 18px rgba(250,204,21,0.5)' : 'none',
                  transition: 'all 0.18s ease',
                }}
              >
                {stamped && (
                  <span
                    style={{
                      display: 'inline-block',
                      marginRight: '8px',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      background: '#16a34a',
                      color: '#ffffff',
                      fontSize: '11.5px',
                      fontWeight: 800,
                    }}
                  >
                    <CheckCircle2 size={12} style={{ verticalAlign: '-2px', marginRight: '4px' }} />PROVEN!
                  </span>
                )}
                {s.text}
              </button>
            );
          })}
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

      {/* Completion Badge */}
      {lessonCompleted && (
        <div
          className="animate-pop"
          style={{
            borderRadius: '20px',
            border: '2.5px solid #16a34a',
            background: 'linear-gradient(135deg, #f0fdf4 0%, #ccfbf1 100%)',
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
                <span>EVIDENCE HUNTER BADGE EARNED!</span>
              </div>
              <h3 style={{ margin: '2px 0 4px', fontSize: '20px', fontWeight: 800 }}>
                All 3 Evidence Hunt Levels Stamped!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155', fontWeight: 600 }}>
                You highlighted direct proof, related-word clues, and the strongest supporting sentence!
              </p>
            </div>
          </div>

          <button type="button" className="btn-outline" onClick={() => switchLevel(0)}>
            <RotateCcw size={15} />
            <span>Replay Hunt</span>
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
