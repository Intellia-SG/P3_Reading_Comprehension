import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Eye, FileText, HelpCircle, Lightbulb, Lock, RotateCcw, Search, Sparkles, Star, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { XRayLensBadgeSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface CS1XRayDetectiveSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

type DetectiveTool = 'highlighter' | 'xray';

interface SentenceClue {
  id: string;
  text: string;
  clueTag?: string;
  clueRole: 'literal' | 'inferential' | 'neutral';
}

interface CaseQuestion {
  stepTitle: string;
  prompt: string;
  requiredTool: DetectiveTool;
  targetClueIds: string[];
  cluePrompt: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  hint: string;
  evidenceFeedback: string;
}

interface InvestigationCase {
  taskId: string;
  level: number;
  title: string;
  badge: string;
  passageTitle: string;
  sentences: SentenceClue[];
  steps: CaseQuestion[];
}

const CASES: InvestigationCase[] = [
  {
    taskId: 'cs1-l1',
    level: 1,
    title: 'Level 1 · Direct Evidence Case',
    badge: 'CASE #1 · LITERAL',
    passageTitle: 'The Missing Sketchbook',
    sentences: [
      {
        id: 'l1-s1',
        text: 'After art class ended, Sara hurried towards the school canteen for recess.',
        clueRole: 'neutral',
      },
      {
        id: 'l1-s2',
        text: 'Sara left her green sketchbook beside the drinking fountain near the art room.',
        clueTag: 'DIRECT ANSWER FOUND',
        clueRole: 'literal',
      },
      {
        id: 'l1-s3',
        text: 'Her friend Amir spotted the bright green cover right away and returned it to her.',
        clueRole: 'neutral',
      },
    ],
    steps: [
      {
        stepTitle: 'Find the Answer Written Directly in the Passage',
        prompt: 'Where did Sara leave her green sketchbook?',
        requiredTool: 'highlighter',
        targetClueIds: ['l1-s2'],
        cluePrompt: 'Equip the Highlighter Lens and tap the sentence that states where Sara left her sketchbook!',
        options: [
          { id: 'c', text: 'Inside Amir’s blue school bag', isCorrect: false },
          { id: 'b', text: 'Under a wooden table in the canteen', isCorrect: false },
          { id: 'a', text: 'Beside the drinking fountain near the art room', isCorrect: true },
        ],
        hint: 'Look for a literal answer—use the yellow Highlighter Lens and check the middle sentence!',
        evidenceFeedback: 'Exact match! The sentence states directly: "beside the drinking fountain near the art room."',
      },
    ],
  },
  {
    taskId: 'cs1-l2',
    level: 2,
    title: 'Level 2 · Two-Clue Inference Case',
    badge: 'CASE #2 · INFERENTIAL',
    passageTitle: 'Who Ate the Muffin?',
    sentences: [
      {
        id: 'l2-s1',
        text: 'Mum placed a freshly baked blueberry muffin on a low kitchen plate before answering the doorbell.',
        clueRole: 'neutral',
      },
      {
        id: 'l2-s2',
        text: 'When she returned, tiny blueberry crumbs trailed all the way down to Max’s cosy dog bed.',
        clueTag: 'CLUE #1: CRUMB TRAIL TO DOG BED',
        clueRole: 'inferential',
      },
      {
        id: 'l2-s3',
        text: 'Sitting beside the bed, Max wagged his tail and licked purple jam from his furry whiskers.',
        clueTag: 'CLUE #2: JAM ON WHISKERS',
        clueRole: 'inferential',
      },
    ],
    steps: [
      {
        stepTitle: 'Combine Two Clues to Infer the Answer',
        prompt: 'Who ate Mum’s blueberry muffin?',
        requiredTool: 'xray',
        targetClueIds: ['l2-s2', 'l2-s3'],
        cluePrompt: 'Switch on X-Ray Goggles and scan/tap BOTH hidden clue sentences (2 clues needed)!',
        options: [
          { id: 'a', text: 'Max, the family dog', isCorrect: true },
          { id: 'b', text: 'The postman who rang the doorbell', isCorrect: false },
          { id: 'c', text: 'Mum ate it while opening the door', isCorrect: false },
        ],
        hint: 'The passage never says "Max ate the muffin"—use X-Ray Goggles to collect the crumb trail + whiskers clues!',
        evidenceFeedback: 'Brilliant detective inference! Combining Clue #1 (crumbs to Max’s bed) and Clue #2 (jam on whiskers) proves Max ate it!',
      },
    ],
  },
  {
    taskId: 'cs1-l3',
    level: 3,
    title: 'Level 3 · Master Multi-Clue Mystery',
    badge: 'CASE #3 · MASTER MYSTERY',
    passageTitle: 'The Dark Living Room Mystery',
    sentences: [
      {
        id: 'l3-s1',
        text: 'Dad promised Leo they would leave for the library at exactly 3:00 PM after school.',
        clueTag: 'LITERAL TIME FACT',
        clueRole: 'literal',
      },
      {
        id: 'l3-s2',
        text: 'Earlier, Leo’s sister tiptoed inside holding silver star balloons behind her back.',
        clueTag: 'CLUE #1: SILVER BALLOONS',
        clueRole: 'inferential',
      },
      {
        id: 'l3-s3',
        text: 'Mum quietly hid a chocolate cake topped with nine glowing candles near the sofa.',
        clueTag: 'CLUE #2: CAKE & 9 CANDLES',
        clueRole: 'inferential',
      },
      {
        id: 'l3-s4',
        text: 'When Leo turned his key in the dark hallway, everyone whispered, “Shhh! Here he comes!”',
        clueTag: 'CLUE #3: WHISPERS IN THE DARK',
        clueRole: 'inferential',
      },
    ],
    steps: [
      {
        stepTitle: 'Part A · Check a Literal Fact First',
        prompt: 'What time did Dad say they would leave for the library?',
        requiredTool: 'highlighter',
        targetClueIds: ['l3-s1'],
        cluePrompt: 'Equip the Highlighter Lens and tap the exact sentence stating the departure time!',
        options: [
          { id: 'b', text: 'At 9:00 AM', isCorrect: false },
          { id: 'c', text: 'After dinner at night', isCorrect: false },
          { id: 'a', text: 'At exactly 3:00 PM', isCorrect: true },
        ],
        hint: 'Use the Highlighter Lens on Sentence 1 to find the printed time.',
        evidenceFeedback: 'Nice Literal highlight! Dad’s exact time ("3:00 PM") is written right in the first sentence.',
      },
      {
        stepTitle: 'Part B · Solve the Mystery Using Multiple Clues',
        prompt: 'Why was the living room dark and quiet when Leo unlocked the door?',
        requiredTool: 'xray',
        targetClueIds: ['l3-s2', 'l3-s3', 'l3-s4'],
        cluePrompt: 'Equip X-Ray Goggles and scan/tap ALL 3 hidden clues before solving the mystery!',
        options: [
          { id: 'c', text: 'The family was hiding from a spider.', isCorrect: false },
          { id: 'a', text: 'His family was throwing Leo a surprise birthday party!', isCorrect: true },
          { id: 'b', text: 'Everyone forgot the electricity bill and went to sleep.', isCorrect: false },
        ],
        hint: 'Use X-Ray Goggles to collect all 3 clues: balloons + 9-candle cake + whispering "Shhh!" in the dark.',
        evidenceFeedback: 'Master Detective! Balloons + cake with 9 candles + hiding in the dark = a surprise birthday party for Leo!',
      },
    ],
  },
];

export const CS1XRayDetectiveSim: React.FC<CS1XRayDetectiveSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [caseIdx, setCaseIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [tool, setTool] = useState<DetectiveTool>('highlighter');
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [lensPos, setLensPos] = useState<{ x: number; y: number } | null>(null);
  const [pickedOptionId, setPickedOptionId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const activeCase = CASES[caseIdx];
  const activeStep = activeCase.steps[stepIdx];
  const allCluesCollected = activeStep.targetClueIds.every((id) => collectedIds.includes(id));

  const switchCase = (nextIdx: number) => {
    setCaseIdx(nextIdx);
    setStepIdx(0);
    setCollectedIds([]);
    setPickedOptionId(null);
    setShowHint(false);
    setFeedback(null);
    setTool(CASES[nextIdx].steps[0].requiredTool);
  };

  const handleSentenceTap = (sentence: SentenceClue) => {
    if (tool !== activeStep.requiredTool) {
      const msg =
        activeStep.requiredTool === 'highlighter'
          ? 'Wait, Detective! This is a Literal question—switch to the 🔎 Highlighter Lens first!'
          : 'This mystery needs hidden clues—equip your 🥽 X-Ray Goggles to scan the passage!';
      setFeedback({ ok: false, text: msg });
      speech.speak(msg);
      return;
    }

    if (activeStep.targetClueIds.includes(sentence.id)) {
      if (!collectedIds.includes(sentence.id)) {
        const nextCollected = [...collectedIds, sentence.id];
        setCollectedIds(nextCollected);
        const foundDone = activeStep.targetClueIds.every((id) => nextCollected.includes(id));
        const msg = foundDone
          ? 'All evidence collected! Now choose the supported answer below.'
          : `Clue collected (${nextCollected.length}/${activeStep.targetClueIds.length})! Keep scanning the passage!`;
        setFeedback({ ok: true, text: msg });
      }
    } else {
      setFeedback({
        ok: false,
        text:
          tool === 'highlighter'
            ? 'That sentence does not directly answer the question. Scan another line with your Highlighter Lens!'
            : 'No hidden clue for this mystery there—move your X-Ray Goggles to another sentence!',
      });
    }
  };

  const handleAnswerPick = (optionId: string, isCorrect: boolean) => {
    setPickedOptionId(optionId);
    if (!allCluesCollected) {
      const msg = 'Collect the required passage evidence first using your detective tool above!';
      setFeedback({ ok: false, text: msg });
      speech.speak(msg);
      return;
    }

    if (isCorrect) {
      setFeedback({ ok: true, text: activeStep.evidenceFeedback });
      speech.speak(activeStep.evidenceFeedback);

      if (stepIdx < activeCase.steps.length - 1) {
        // Advance cleanly to next part of master case after short button or immediate step button; let's reveal Next Part button or auto-advance cleanly
      } else {
        onTaskSolved(activeCase.taskId);
      }
    } else {
      const msg = 'Check your collected clues carefully—one clue proves another answer is stronger!';
      setFeedback({ ok: false, text: msg });
      speech.speak(msg);
    }
  };

  const currentCaseStepSolved =
    allCluesCollected &&
    pickedOptionId !== null &&
    activeStep.options.some((o) => o.id === pickedOptionId && o.isCorrect);

  return (
    <div className="sim-card animate-pop" style={{ maxWidth: '960px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#1f5fbf', background: '#dbeafe' }}>
            <Sparkles size={12} />
            <span>PHASE 3 · SIMULATION — X-RAY DETECTIVE DESK</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>X-Ray Detective</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={() => setShowHint((h) => !h)}>
            <HelpCircle size={15} />
            <span>{showHint ? 'Hide Hint' : 'Detective Hint'}</span>
          </button>

          <button
            type="button"
            className="btn-listen"
            onClick={() => speech.speak(`${activeStep.prompt}. ${activeStep.cluePrompt}`)}
          >
            <Volume2 size={16} />
            <span>Listen</span>
          </button>
        </div>
      </div>

      {/* Level Selector Tabs + Stars */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {CASES.map((c, idx) => {
            const solved = completedTaskIds.includes(c.taskId);
            const active = idx === caseIdx;
            return (
              <button
                key={c.taskId}
                type="button"
                onClick={() => switchCase(idx)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '12px',
                  border: active ? '2px solid #1f5fbf' : '1.5px solid var(--color-line)',
                  background: active ? '#dbeafe' : solved ? '#dcfce7' : '#ffffff',
                  color: active ? '#1e3a8a' : solved ? '#166534' : 'var(--color-ink)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                }}
              >
                {solved ? '✓ ' : ''}Level {c.level}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#fef9c3', padding: '6px 12px', borderRadius: '999px', border: '1.5px solid #fde047' }}>
          <Star size={15} fill="#eab308" color="#ca8a04" />
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '13px', color: '#854d0e' }}>
            Detective Stars: {completedTaskIds.length}/{CASES.length}
          </span>
        </div>
      </div>

      {/* Interactive Detective Tool Bar */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          background: '#0f172a',
          color: '#ffffff',
          borderRadius: '18px',
          padding: '14px 18px',
          marginBottom: '16px',
          border: tool === 'xray' ? '2.5px solid #22d3ee' : '2.5px solid #facc15',
          transition: 'border-color 0.25s ease',
        }}
      >
        {tool === 'xray' && <div className="gm-xray-sweep" aria-hidden="true" />}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 2 }}>
          <XRayLensBadgeSvg tool={tool} />
          <div>
            <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#93c5fd', letterSpacing: '0.05em' }}>
              {activeCase.badge} · {activeStep.stepTitle.toUpperCase()}
            </div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 800, marginTop: '2px' }}>
              <HelpCircle size={18} color="#93c5fd" style={{ verticalAlign: '-3px', marginRight: '6px' }} />{activeStep.prompt}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              sfx.pop();
              setTool('highlighter');
              setFeedback(null);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 14px',
              borderRadius: '12px',
              border: tool === 'highlighter' ? '2.5px solid #fde047' : '1.5px solid rgba(255,255,255,0.25)',
              background: tool === 'highlighter' ? '#fef08a' : 'rgba(255,255,255,0.1)',
              color: tool === 'highlighter' ? '#713f12' : '#ffffff',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '13.5px',
              cursor: 'pointer',
            }}
          >
            <Search size={15} />
            <span>Highlighter Lens (Literal)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.pop();
              setTool('xray');
              setFeedback(null);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 14px',
              borderRadius: '12px',
              border: tool === 'xray' ? '2.5px solid #22d3ee' : '1.5px solid rgba(255,255,255,0.25)',
              background: tool === 'xray' ? '#cffafe' : 'rgba(255,255,255,0.1)',
              color: tool === 'xray' ? '#164e63' : '#ffffff',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '13.5px',
              cursor: 'pointer',
            }}
          >
            <Eye size={15} />
            <span>X-Ray Goggles (Inferential)</span>
          </button>
        </div>
      </div>

      {/* Detective Desk: Passage Scanner + Clue Tray */}
      <div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setLensPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }}
        onMouseLeave={() => setLensPos(null)}
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '20px',
          padding: '20px',
          border: tool === 'xray' ? '3px solid #22d3ee' : '3px solid #facc15',
          background: tool === 'xray' ? 'linear-gradient(135deg, #090d24 0%, #172554 100%)' : '#fffbeb',
          color: tool === 'xray' ? '#e2e8f0' : '#1e293b',
          cursor: 'crosshair',
          marginBottom: '16px',
          transition: 'all 0.28s ease',
        }}
      >
        {/* Moving Magnifying / X-Ray Spotlight Beam */}
        {lensPos && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: `${lensPos.x - 65}px`,
              top: `${lensPos.y - 65}px`,
              width: '130px',
              height: '130px',
              borderRadius: '50%',
              pointerEvents: 'none',
              border: tool === 'xray' ? '2px solid rgba(34, 211, 238, 0.7)' : '2px solid rgba(234, 179, 8, 0.65)',
              background:
                tool === 'xray'
                  ? 'radial-gradient(circle, rgba(34,211,238,0.22) 0%, rgba(34,211,238,0) 70%)'
                  : 'radial-gradient(circle, rgba(250,204,21,0.26) 0%, rgba(250,204,21,0) 70%)',
            }}
          />
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px', position: 'relative' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '17px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><FileText size={16} />{activeCase.passageTitle}</span>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '12px',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: '999px',
              background: tool === 'xray' ? '#164e63' : '#fef08a',
              color: tool === 'xray' ? '#67e8f9' : '#713f12',
            }}
          >
            Clues Collected: {collectedIds.filter((id) => activeStep.targetClueIds.includes(id)).length}/{activeStep.targetClueIds.length}
          </span>
        </div>

        <p style={{ margin: '0 0 12px', fontSize: '13.5px', fontWeight: 700, opacity: 0.9, position: 'relative' }}>
          {activeStep.cluePrompt}
        </p>

        <div style={{ display: 'grid', gap: '10px', position: 'relative' }}>
          {activeCase.sentences.map((s) => {
            const collected = collectedIds.includes(s.id);
            const showXrayReveal = tool === 'xray' && s.clueRole === 'inferential' && s.clueTag;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSentenceTap(s)}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  borderRadius: '14px',
                  border: collected
                    ? tool === 'xray'
                      ? '2.5px solid #22d3ee'
                      : '2.5px solid #eab308'
                    : tool === 'xray'
                    ? '1.5px solid rgba(148,163,184,0.35)'
                    : '1.5px solid #fde68a',
                  background: collected
                    ? tool === 'xray'
                      ? 'rgba(34,211,238,0.22)'
                      : '#fef08a'
                    : tool === 'xray'
                    ? 'rgba(255,255,255,0.06)'
                    : '#ffffff',
                  color: collected && tool === 'highlighter' ? '#713f12' : tool === 'xray' ? '#f8fafc' : '#0f172a',
                  fontSize: '15.5px',
                  lineHeight: 1.6,
                  fontWeight: collected ? 800 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                }}
              >
                <div>{s.text}</div>
                {(collected || showXrayReveal) && s.clueTag && (
                  <div
                    style={{
                      marginTop: '6px',
                      display: 'inline-block',
                      fontSize: '11.5px',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: tool === 'xray' ? '#0891b2' : '#ca8a04',
                      color: '#ffffff',
                    }}
                  >
                    {collected ? `✓ ${s.clueTag}` : `🥽 X-Ray Signal: Tap to Collect Clue`}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Answer Options Locked Until Clues Collected */}
      <div
        style={{
          background: '#f8fafc',
          border: '2px solid #cbd5e1',
          borderRadius: '18px',
          padding: '16px',
          marginBottom: '16px',
        }}
      >
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', marginBottom: '10px', color: '#0f172a' }}>
          {allCluesCollected
            ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><CheckCircle2 size={16} color="#16a34a" />Evidence Ready! Select the Supported Answer:</span>
            : <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Lock size={15} />Collect the passage clue(s) above first to unlock your answer check:</span>}
        </div>

        <div style={{ display: 'grid', gap: '9px' }}>
          {activeStep.options.map((opt) => {
            const selected = pickedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleAnswerPick(opt.id, opt.isCorrect)}
                style={{
                  textAlign: 'left',
                  padding: '11px 14px',
                  borderRadius: '12px',
                  border: selected
                    ? opt.isCorrect && allCluesCollected
                      ? '2.5px solid #16a34a'
                      : '2.5px solid #dc2626'
                    : '1.5px solid #cbd5e1',
                  background: selected
                    ? opt.isCorrect && allCluesCollected
                      ? '#dcfce7'
                      : '#fee2e2'
                    : '#ffffff',
                  fontWeight: 700,
                  fontSize: '14.5px',
                  cursor: 'pointer',
                }}
              >
                {opt.text}
              </button>
            );
          })}
        </div>

        {showHint && (
          <div style={{ marginTop: '10px', padding: '10px 12px', borderRadius: '10px', background: '#e0f2fe', color: '#0369a1', fontWeight: 700, fontSize: '13.5px' }}>
            <Lightbulb size={15} style={{ verticalAlign: '-2px', marginRight: '5px' }} />Hint: {activeStep.hint}
          </div>
        )}

        {feedback && (
          <div
            className="animate-pop"
            style={{
              marginTop: '10px',
              padding: '11px 13px',
              borderRadius: '12px',
              background: feedback.ok ? '#dcfce7' : '#fef3c7',
              color: feedback.ok ? '#166534' : '#92400e',
              fontWeight: 700,
              fontSize: '14px',
            }}
          >
            {feedback.ok ? <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> : <Search size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />}
            {feedback.text}
          </div>
        )}

        {currentCaseStepSolved && stepIdx < activeCase.steps.length - 1 && (
          <div style={{ marginTop: '12px' }}>
            <button
              type="button"
              className="btn-main"
              onClick={() => {
                const nextStep = stepIdx + 1;
                setStepIdx(nextStep);
                setCollectedIds([]);
                setPickedOptionId(null);
                setFeedback(null);
                setTool(activeCase.steps[nextStep].requiredTool);
              }}
            >
              <span>Continue to Part B of Mystery</span>
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>

      {/* Case / Lesson Completion Banner */}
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
                <span>X-RAY DETECTIVE BADGE EARNED!</span>
              </div>
              <h3 style={{ margin: '2px 0 4px', fontSize: '20px', fontWeight: 800 }}>
                All 3 Detective Cases Solved!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155', fontWeight: 600 }}>
                You mastered both the Literal Highlighter Lens and the Inferential X-Ray Goggles!
              </p>
            </div>
          </div>

          <button type="button" className="btn-outline" onClick={() => switchCase(0)}>
            <RotateCcw size={15} />
            <span>Replay Cases</span>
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
