import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Bot, CheckCircle2, ClipboardList, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { RoboChefSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface NF4RoboChefSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface MissionStep {
  id: string;
  orderIndex: number;
  text: string;
  targetItemId: string;
  robotReaction: string;
}

interface MissionItem {
  id: string;
  label: string;
  emoji: string;
  funnyFail: string;
}

interface RoboMission {
  taskId: string;
  num: number;
  title: string;
  finalEmoji: string;
  finalDescription: string;
  steps: MissionStep[];
  items: MissionItem[];
  descQuestion: {
    prompt: string;
    options: { text: string; isDescription: boolean }[];
    explanation: string;
  };
}

const MISSIONS: RoboMission[] = [
  {
    taskId: 'nf4-r1',
    num: 1,
    title: 'Mission 1 · Make a Simple Sandwich',
    finalEmoji: '🥪',
    finalDescription: '“The finished sandwich is golden, crunchy, and layered with bright yellow cheese and crisp green lettuce!”',
    steps: [
      { id: 's1', orderIndex: 0, text: 'First, place two fresh bread slices onto the plate.', targetItemId: 'bread', robotReaction: '🤖 Robo-Chef: “Beep! Two soft bread slices placed neatly on the plate!”' },
      { id: 's2', orderIndex: 1, text: 'Next, lay a slice of golden cheese onto the bread.', targetItemId: 'cheese', robotReaction: '🤖 Robo-Chef: “Whirr! Adding yummy golden cheese!”' },
      { id: 's3', orderIndex: 2, text: 'Finally, add crisp green lettuce and close the sandwich!', targetItemId: 'lettuce', robotReaction: '🤖 Robo-Chef: “Ding! Crisp lettuce added—lunch is ready!”' },
    ],
    items: [
      { id: 'cheese', label: 'Cheese Slice', emoji: '🧀', funnyFail: '🤖 BEEP-BOOP! I tried putting cheese in before any bread—check the step!' },
      { id: 'shoe', label: 'Running Shoe', emoji: '👟', funnyFail: '🤖 YUCK! A squeaky running shoe does NOT belong in a sandwich!' },
      { id: 'bread', label: 'Bread Slices', emoji: '🍞', funnyFail: '🤖 Whoops! Look closely at the current step instruction!' },
      { id: 'lettuce', label: 'Crisp Lettuce', emoji: '🥬', funnyFail: '🤖 Wait! Check what the current step asks Robo-Chef to add first!' },
    ],
    descQuestion: {
      prompt: 'Which sentence is a DESCRIPTION of the finished sandwich (not an instruction)?',
      options: [
        { text: 'The sandwich is layered with bright yellow cheese and crisp green lettuce.', isDescription: true },
        { text: 'Next, lay a slice of golden cheese onto the bread.', isDescription: false },
      ],
      explanation: 'Describing the colours and crunchiness ("bright yellow", "crisp green") is a DESCRIPTION!',
    },
  },
  {
    taskId: 'nf4-r2',
    num: 2,
    title: 'Mission 2 · Prepare a Fruit Salad',
    finalEmoji: '🥗',
    finalDescription: '“The fruit salad is colourful, juicy, and bursting with sweet red strawberries and yellow banana rounds!”',
    steps: [
      { id: 'f1', orderIndex: 0, text: 'First, place a clean mixing bowl on the kitchen counter.', targetItemId: 'bowl', robotReaction: '🤖 Robo-Chef: “Clang! Shiny mixing bowl ready on the counter!”' },
      { id: 'f2', orderIndex: 1, text: 'Next, pour sweet sliced strawberries and banana into the bowl.', targetItemId: 'fruit', robotReaction: '🤖 Robo-Chef: “Splash! Juicy strawberries and bananas added!”' },
      { id: 'f3', orderIndex: 2, text: 'Finally, stir the colourful fruit gently with a spoon.', targetItemId: 'spoon', robotReaction: '🤖 Robo-Chef: “Swish-swish! Fruit salad stirred smoothly!”' },
    ],
    items: [
      { id: 'fruit', label: 'Strawberries & Banana', emoji: '🍓', funnyFail: '🤖 Oops! Look at the current step—we need the bowl or spoon right now!' },
      { id: 'hammer', label: 'Heavy Hammer', emoji: '🔨', funnyFail: '🤖 CLANK! If I smash fruit with a hammer, it becomes fruit mush!' },
      { id: 'bowl', label: 'Mixing Bowl', emoji: '🥣', funnyFail: '🤖 Whoops! Check what the current step says to use!' },
      { id: 'spoon', label: 'Stirring Spoon', emoji: '🥄', funnyFail: '🤖 Hold on! Check the active instruction step above!' },
    ],
    descQuestion: {
      prompt: 'Which sentence is a DESCRIPTION of the fruit salad?',
      options: [
        { text: 'The fruit salad is colourful, juicy, and sweet.', isDescription: true },
        { text: 'Finally, stir the fruit gently with a spoon.', isDescription: false },
      ],
      explanation: '"Colourful, juicy, and sweet" describes how the fruit salad looks and tastes!',
    },
  },
  {
    taskId: 'nf4-r3',
    num: 3,
    title: 'Mission 3 · Build a Colourful Paper Boat',
    finalEmoji: '⛵',
    finalDescription: '“The finished blue paper boat is crisp, lightweight, and bobs softly on top of the ripples!”',
    steps: [
      { id: 'b1', orderIndex: 0, text: 'First, fold the rectangular blue paper in half.', targetItemId: 'paper', robotReaction: '🤖 Robo-Chef: “Crease! Folded the blue paper neatly in half!”' },
      { id: 'b2', orderIndex: 1, text: 'Next, fold the top two corners toward the centre and fold bottom edges up.', targetItemId: 'folds', robotReaction: '🤖 Robo-Chef: “Zip-zap! Sharp triangle peak and paper hat folded!”' },
      { id: 'b3', orderIndex: 2, text: 'Finally, open the boat pocket and float it in water!', targetItemId: 'water', robotReaction: '🤖 Robo-Chef: “Hooray! The blue paper boat floats smoothly!”' },
    ],
    items: [
      { id: 'folds', label: 'Corner & Edge Folds', emoji: '🔺', funnyFail: '🤖 Beep! Check which step we are on before making those folds!' },
      { id: 'pizza', label: 'Pepperoni Pizza', emoji: '🍕', funnyFail: '🤖 Mamma Mia! A soggy pizza slice cannot sail like a paper boat!' },
      { id: 'paper', label: 'Blue Paper Sheet', emoji: '📄', funnyFail: '🤖 Check the active step—do we need paper, folds, or water right now?' },
      { id: 'water', label: 'Basin of Water', emoji: '🌊', funnyFail: '🤖 Splash! Do not drop water onto unfolded paper—check the active step!' },
    ],
    descQuestion: {
      prompt: 'Which sentence is a DESCRIPTION of the paper boat?',
      options: [
        { text: 'The blue paper boat is crisp, lightweight, and floats calmly.', isDescription: true },
        { text: 'First, fold the rectangular blue paper in half.', isDescription: false },
      ],
      explanation: 'Describing words ("crisp, lightweight") paint a picture of the boat!',
    },
  },
];

export const NF4RoboChefSim: React.FC<NF4RoboChefSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [missionIdx, setMissionIdx] = useState(0);
  const [orderedStepIds, setOrderedStepIds] = useState<string[]>([]);
  const [execStepIdx, setExecStepIdx] = useState(0);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [descPick, setDescPick] = useState<number | null>(null);
  const [robotBubble, setRobotBubble] = useState<string>('🤖 Robo-Chef: “Arrange my 3 instructions in order first, then hand me each object!”');
  const [shake, setShake] = useState(false);

  const mission = MISSIONS[missionIdx];
  const shuffledSteps = [...mission.steps].sort((a, b) => b.id.localeCompare(a.id)); // deterministic mixed order
  const orderDone = orderedStepIds.length === mission.steps.length;
  const allStepsExecuted = orderDone && execStepIdx >= mission.steps.length;
  const currentStep = mission.steps[execStepIdx];

  const switchMission = (idx: number) => {
    setMissionIdx(idx);
    setOrderedStepIds([]);
    setExecStepIdx(0);
    setSelectedItemId(null);
    setDescPick(null);
    setRobotBubble('🤖 Robo-Chef: “Arrange my 3 instructions in order first, then hand me each object!”');
  };

  const handlePickOrderedStep = (step: MissionStep) => {
    if (orderedStepIds.includes(step.id)) return;
    const expectedIndex = orderedStepIds.length;
    if (step.orderIndex === expectedIndex) {
      sfx.snap();
      const next = [...orderedStepIds, step.id];
      setOrderedStepIds(next);
      const msg = next.length === mission.steps.length
        ? '🤖 Robo-Chef: “Awesome order! Now drag or tap each object into my workspace to execute Step 1!”'
        : `✓ Step ${expectedIndex + 1} locked! Pick Step ${expectedIndex + 2} next.`;
      setRobotBubble(msg);
      speech.speak(next.length === mission.steps.length ? 'Great order! Now help me perform Step 1!' : step.text);
    } else {
      sfx.wrong();
      setShake(true);
      window.setTimeout(() => setShake(false), 380);
      const msg = `🤖 Beep-boop! Look for "${expectedIndex === 0 ? 'First' : expectedIndex === 1 ? 'Next' : 'Finally'}" to come next!`;
      setRobotBubble(msg);
      speech.speak(msg);
    }
  };

  const handleDropItemIntoWorkspace = (itemId: string) => {
    if (!orderDone || allStepsExecuted || !currentStep) return;
    const item = mission.items.find((i) => i.id === itemId);
    if (!item) return;

    if (item.id === currentStep.targetItemId) {
      if (execStepIdx + 1 >= mission.steps.length) sfx.fanfare();
      else sfx.correct();
      setRobotBubble(currentStep.robotReaction);
      speech.speak(currentStep.robotReaction);
      setSelectedItemId(null);
      setExecStepIdx((i) => i + 1);
    } else {
      sfx.wobble();
      setShake(true);
      window.setTimeout(() => setShake(false), 380);
      setRobotBubble(item.funnyFail);
      speech.speak(item.funnyFail);
      setSelectedItemId(null);
    }
  };

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: 'linear-gradient(135deg, #0f766e, #1f5fbf)', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <Bot size={16} />ROBO-CHEF FOLLOW-ALONG
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#0f766e', background: '#ccfbf1' }}>
            {mission.title}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {MISSIONS.map((m, idx) => {
            const done = completedTaskIds.includes(m.taskId);
            const active = idx === missionIdx;
            return (
              <button
                key={m.taskId}
                type="button"
                className="nav-pill-btn"
                style={{
                  background: active ? '#0f766e' : done ? 'var(--color-success-bg)' : undefined,
                  borderColor: active ? '#0f766e' : done ? 'var(--color-success-border)' : undefined,
                  color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
                }}
                onClick={() => switchMission(idx)}
              >
                {done ? `✓ Mission ${m.num}` : `Mission ${m.num}`}
              </button>
            );
          })}
          <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px', fontSize: '13px' }} onClick={() => switchMission(missionIdx)}>
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Robo-Chef Speech Banner */}
      <div className={`cream-clue-box ${shake ? 'shake-hint' : ''}`} style={{ margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '16.5px', fontWeight: 700, flex: 1 }}>{robotBubble}</span>
        <button type="button" className="btn-listen" onClick={() => speech.speak(currentStep ? currentStep.text : mission.finalDescription)}>
          <Volume2 size={15} />
          <span>Replay Voice</span>
        </button>
      </div>

      <div className="sim-split-grid">
        {/* Left Panel: Stage A Order Instructions -> Stage B Object Tray */}
        <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {!orderDone ? (
            <>
              <h3 style={{ fontSize: '18px', fontWeight: 800 }}>
                Part 1: Tap Instructions in Order ({orderedStepIds.length}/3)
              </h3>
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)' }}>
                Tap Step 1 (First), Step 2 (Next), and Step 3 (Finally) so Robo-Chef knows what to do!
              </p>
              {shuffledSteps.map((st) => {
                const placed = orderedStepIds.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    disabled={placed}
                    className={`btn-option ${placed ? 'btn-option--correct' : ''}`}
                    onClick={() => handlePickOrderedStep(st)}
                  >
                    <span>{st.text}</span>
                    {placed && <CheckCircle2 size={18} />}
                  </button>
                );
              })}
            </>
          ) : !allStepsExecuted && currentStep ? (
            <>
              <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
                Part 2: Execute Step {execStepIdx + 1} of 3
              </div>
              <div style={{ background: '#f0fdfa', border: '2px solid #0f766e', borderRadius: '14px', padding: '12px', fontSize: '16px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ClipboardList size={18} color="#0f766e" style={{ flexShrink: 0 }} /><span>{currentStep.text}</span>
              </div>
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)' }}>
                Drag the matching object into Robo-Chef’s workspace—or tap an object, then tap the workspace!
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {mission.items.map((item) => {
                  const active = selectedItemId === item.id;
                  return (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', item.id);
                        setSelectedItemId(item.id);
                      }}
                      onClick={() => setSelectedItemId(active ? null : item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedItemId(active ? null : item.id);
                      }}
                      className={`director-sticker ${active ? 'director-sticker--active' : ''}`}
                    >
                      <span style={{ fontSize: '24px' }}>{item.emoji}</span>
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="animate-pop">
              <div className="eyebrow-pill" style={{ background: '#ecfdf5', color: '#1b7f3b', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <CheckCircle2 size={13} />Creation Complete! Final Check
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '10px' }}>{mission.descQuestion.prompt}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {mission.descQuestion.options.map((opt, idx) => {
                  const isPicked = descPick === idx;
                  return (
                    <button
                      key={opt.text}
                      type="button"
                      className={`btn-option ${
                        descPick !== null && isPicked ? (opt.isDescription ? 'btn-option--correct' : 'btn-option--wrong') : ''
                      }`}
                      onClick={() => {
                        setDescPick(idx);
                        if (opt.isDescription) {
                          onTaskSolved(mission.taskId);
                          speech.speak(mission.descQuestion.explanation);
                        } else {
                          speech.speak('That sentence tells your hands what to do (an Instruction)! Pick the sentence describing how it looks.');
                        }
                      }}
                    >
                      <span>{opt.text}</span>
                      {descPick !== null && isPicked && opt.isDescription && <CheckCircle2 size={18} />}
                    </button>
                  );
                })}
              </div>

              {descPick !== null && (
                <div className={`feedback-banner ${mission.descQuestion.options[descPick].isDescription ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
                  {mission.descQuestion.options[descPick].isDescription
                    ? mission.descQuestion.explanation
                    : 'Oops! That sentence is an Instruction (what to do). Pick the Description!'}
                </div>
              )}

              {descPick !== null && mission.descQuestion.options[descPick].isDescription && missionIdx < MISSIONS.length - 1 && (
                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn-main" onClick={() => switchMission(missionIdx + 1)}>
                    <span>Next: Mission {missionIdx + 2}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Panel: Robo-Chef's Workspace */}
        <div
          className="sim-card"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain') || selectedItemId;
            if (id) handleDropItemIntoWorkspace(id);
          }}
          onClick={() => {
            if (selectedItemId) handleDropItemIntoWorkspace(selectedItemId);
          }}
          style={{
            background: allStepsExecuted
              ? 'linear-gradient(180deg, #ecfdf5 0%, #fff9ee 100%)'
              : 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
            border: allStepsExecuted ? '3px solid #1b7f3b' : '3px dashed #38bdf8',
            color: allStepsExecuted ? '#1b1238' : '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            minHeight: '280px',
            cursor: selectedItemId ? 'pointer' : 'default',
          }}
        >
          <RoboChefSvg
            mode={allStepsExecuted ? 'done' : shake ? 'oops' : execStepIdx > 0 ? 'happy' : 'idle'}
            creation={mission.num === 1 ? 'sandwich' : mission.num === 2 ? 'salad' : 'boat'}
          />
          <h3 style={{ fontSize: '19px', fontWeight: 800, marginTop: '10px', color: allStepsExecuted ? '#14532d' : '#ffffff' }}>
            {allStepsExecuted
              ? `Ta-da! Finished ${mission.title.split('·')[1] ?? 'Creation'}!`
              : orderDone
              ? `Robo-Chef’s Workspace (${execStepIdx}/3 Steps Done)`
              : 'Robo-Chef’s Workspace Waiting…'}
          </h3>
          <p style={{ margin: '8px 0 0', fontSize: '15px', maxWidth: '340px', color: allStepsExecuted ? '#1b1238' : '#cbd5e1' }}>
            {allStepsExecuted
              ? mission.finalDescription
              : selectedItemId
              ? 'Tap right here to hand this object to Robo-Chef!'
              : orderDone
              ? 'Drag or tap the correct object here to perform the active step!'
              : 'First arrange the 3 instructions in order on the left.'}
          </p>
        </div>
      </div>

      {/* Completion Banner */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '22px',
            background: 'linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 55%, #fffbeb 100%)',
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
                <span>NON-FICTION COMPLETE · ROBO-CHEF MASTER!</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Awesome Teamwork! You completed “Understanding Instructions and Descriptions”!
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
