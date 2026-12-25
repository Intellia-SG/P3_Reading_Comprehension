import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, Lightbulb, Sparkles, Star, Users, Video, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { StageCurtainsOverlay } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface N2CastingStudioSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface CastOption {
  id: string;
  label: string;
  emoji: string;
  inPassage: boolean;
  isMainCharacter?: boolean;
  hintIfWrong: string;
}

interface BgOption {
  id: string;
  label: string;
  emoji: string;
  gradient: string;
  isCorrect: boolean;
  hintIfWrong: string;
}

interface CastingRound {
  taskId: string;
  roundNum: number;
  modeName: string;
  passage: string;
  characters: CastOption[];
  backgrounds: BgOption[];
  specialChallenge: {
    title: string;
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

const CASTING_ROUNDS: CastingRound[] = [
  {
    taskId: 'n2-r1',
    roundNum: 1,
    modeName: 'Round 1 · Casting Studio',
    passage: 'Lily and her brother played football near the school playground.',
    characters: [
      { id: 'lily', label: 'Lily', emoji: '👧', inPassage: true, hintIfWrong: '' },
      { id: 'brother', label: 'Her Brother', emoji: '👦', inPassage: true, hintIfWrong: '' },
      { id: 'pirate', label: 'Pirate Captain', emoji: '🏴‍☠️', inPassage: false, hintIfWrong: 'Pip’s Hint: Look closely—there is no pirate mentioned in the passage!' },
      { id: 'cat', label: 'Sleepy Cat', emoji: '🐱', inPassage: false, hintIfWrong: 'Pip’s Hint: Re-read the passage—no cat is playing football here!' },
    ],
    backgrounds: [
      {
        id: 'playground',
        label: 'School Playground',
        emoji: '🏫',
        gradient: 'linear-gradient(180deg, #DBEAFE 0%, #EFF6FF 55%, #86EFAC 55%, #4ADE80 100%)',
        isCorrect: true,
        hintIfWrong: '',
      },
      {
        id: 'ocean',
        label: 'Deep Ocean',
        emoji: '🌊',
        gradient: 'linear-gradient(180deg, #0284C7 0%, #0F766E 100%)',
        isCorrect: false,
        hintIfWrong: 'Pip’s Hint: Can you play football underwater? Check the last three words of the passage!',
      },
      {
        id: 'kitchen',
        label: 'Home Kitchen',
        emoji: '🍳',
        gradient: 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 100%)',
        isCorrect: false,
        hintIfWrong: 'Pip’s Hint: Look at where Lily and her brother played football—it says "near the school playground".',
      },
    ],
    specialChallenge: {
      title: 'Stage Placement Check',
      prompt: 'Both characters are on the School Playground! Which statement is true about this scene?',
      options: [
        'Characters: Football & school | Setting: Lily',
        'Characters: Lily & her brother | Setting: School playground',
      ],
      correctIndex: 1,
      explanation: 'Lily and her brother are the people (characters), and the school playground is the place (setting)!',
    },
  },
  {
    taskId: 'n2-r2',
    roundNum: 2,
    modeName: 'Round 2 · Main Character Spotlight',
    passage: 'At sunrise, brave Zara hiked up Emerald Hill with her dog Milo. Along the trail, a friendly ranger showed them the wooden lookout tower.',
    characters: [
      { id: 'zara', label: 'Zara', emoji: '🥾', inPassage: true, isMainCharacter: true, hintIfWrong: '' },
      { id: 'milo', label: 'Dog Milo', emoji: '🐕', inPassage: true, hintIfWrong: '' },
      { id: 'ranger', label: 'Friendly Ranger', emoji: '🧑‍🌾', inPassage: true, hintIfWrong: '' },
      { id: 'astronaut', label: 'Astronaut', emoji: '👩‍🚀', inPassage: false, hintIfWrong: 'Pip’s Hint: Nobody is in outer space—check Emerald Hill!' },
    ],
    backgrounds: [
      {
        id: 'hill',
        label: 'Emerald Hill Trail (Sunrise)',
        emoji: '⛰️',
        gradient: 'linear-gradient(180deg, #FDE68A 0%, #E0F2FE 50%, #6EE7B7 50%, #10B981 100%)',
        isCorrect: true,
        hintIfWrong: '',
      },
      {
        id: 'mall',
        label: 'Shopping Mall',
        emoji: '🛍️',
        gradient: 'linear-gradient(180deg, #FCE7F3 0%, #F3E8FF 100%)',
        isCorrect: false,
        hintIfWrong: 'Pip’s Hint: Zara is hiking up a hill on a trail—not inside a mall!',
      },
    ],
    specialChallenge: {
      title: '✨ Main Character Spotlight Round',
      prompt: 'Shine the Spotlight on the MAIN CHARACTER who leads this hike:',
      options: [
        'The wooden lookout tower (an object)',
        'Sunrise (the time setting)',
        'Zara (she leads the hike up Emerald Hill)',
      ],
      correctIndex: 2,
      explanation: 'Spotlight on Zara! She is the main character leading the hike, while Milo and the ranger support her.',
    },
  },
  {
    taskId: 'n2-r3',
    roundNum: 3,
    modeName: 'Round 3 · Setting Detective',
    passage: 'During a rainy afternoon, Amir and Grandma baked warm banana muffins in the cosy kitchen while thunder rumbled outside.',
    characters: [
      { id: 'amir', label: 'Amir', emoji: '👦', inPassage: true, hintIfWrong: '' },
      { id: 'grandma', label: 'Grandma', emoji: '👵', inPassage: true, hintIfWrong: '' },
      { id: 'shark', label: 'Blue Shark', emoji: '🦈', inPassage: false, hintIfWrong: 'Pip’s Hint: No shark is baking muffins in the kitchen!' },
      { id: 'clown', label: 'Circus Clown', emoji: '🤡', inPassage: false, hintIfWrong: 'Pip’s Hint: Only Amir and Grandma are in this passage.' },
    ],
    backgrounds: [
      {
        id: 'cosy-kitchen',
        label: 'Cosy Kitchen (Rainy Afternoon)',
        emoji: '🧁',
        gradient: 'linear-gradient(180deg, #FEF3C7 0%, #FFFBEB 55%, #FDBA74 55%, #FB923C 100%)',
        isCorrect: true,
        hintIfWrong: '',
      },
      {
        id: 'desert',
        label: 'Sunny Beach',
        emoji: '🏖️',
        gradient: 'linear-gradient(180deg, #BAE6FD 0%, #FDE68A 100%)',
        isCorrect: false,
        hintIfWrong: 'Pip’s Hint: Check the weather and room—it is a rainy afternoon inside the cosy kitchen!',
      },
    ],
    specialChallenge: {
      title: '🔎 Setting Detective Round',
      prompt: 'As Setting Detective, choose BOTH Where and When this story takes place:',
      options: [
        'Where: Cosy kitchen · When: Rainy afternoon',
        'Where: School playground · When: Morning',
        'Where: Sunny beach · When: Midnight',
      ],
      correctIndex: 0,
      explanation: 'Brilliant detective work! Setting includes BOTH place (cosy kitchen) and time (rainy afternoon).',
    },
  },
];

export const N2CastingStudioSim: React.FC<N2CastingStudioSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedCharIds, setSelectedCharIds] = useState<string[]>([]);
  const [placedCharIds, setPlacedCharIds] = useState<string[]>([]);
  const [selectedBgId, setSelectedBgId] = useState<string | null>(null);
  const [hintText, setHintText] = useState<string | null>(null);
  const [challengePick, setChallengePick] = useState<number | null>(null);

  const round = CASTING_ROUNDS[roundIdx];
  const targetChars = round.characters.filter((c) => c.inPassage);
  const allCharsSelected = targetChars.every((c) => selectedCharIds.includes(c.id));
  const bgCorrect = round.backgrounds.find((b) => b.id === selectedBgId)?.isCorrect ?? false;
  const allPlacedOnStage = targetChars.every((c) => placedCharIds.includes(c.id)) && bgCorrect;
  const activeBg = round.backgrounds.find((b) => b.id === selectedBgId && b.isCorrect);

  const switchRound = (idx: number) => {
    setRoundIdx(idx);
    setSelectedCharIds([]);
    setPlacedCharIds([]);
    setSelectedBgId(null);
    setHintText(null);
    setChallengePick(null);
  };

  const handleToggleChar = (c: CastOption) => {
    if (!c.inPassage) {
      setHintText(c.hintIfWrong);
      speech.speak(c.hintIfWrong);
      return;
    }
    setHintText(null);
    if (!selectedCharIds.includes(c.id)) {
      setSelectedCharIds((prev) => [...prev, c.id]);
      speech.speak(`Cast ${c.label}!`);
    }
  };

  const handleSelectBg = (bg: BgOption) => {
    if (!bg.isCorrect) {
      setHintText(bg.hintIfWrong);
      speech.speak(bg.hintIfWrong);
      return;
    }
    setHintText(null);
    setSelectedBgId(bg.id);
    speech.speak(`Setting selected: ${bg.label}!`);
  };

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Studio HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: '#1f5fbf', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Users size={16} />
            <span>CHARACTER CASTING STUDIO</span>
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#1f5fbf' }}>{round.modeName}</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {CASTING_ROUNDS.map((r, idx) => {
            const done = completedTaskIds.includes(r.taskId);
            const active = idx === roundIdx;
            return (
              <button
                key={r.taskId}
                type="button"
                className="nav-pill-btn"
                style={{
                  background: active ? '#1f5fbf' : done ? 'var(--color-success-bg)' : undefined,
                  borderColor: active ? '#1f5fbf' : done ? 'var(--color-success-border)' : undefined,
                  color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
                }}
                onClick={() => switchRound(idx)}
              >
                {done ? `✓ Round ${r.roundNum}` : `Round ${r.roundNum}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Passage */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#78350f', textTransform: 'uppercase' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><BookOpen size={14} />Read the Story Passage</span>
          </span>
          <button type="button" className="btn-listen" onClick={() => speech.speak(round.passage)}>
            <Volume2 size={15} />
            <span>Read Passage</span>
          </button>
        </div>
        <p style={{ margin: 0, fontSize: '19px', fontWeight: 700, color: '#1b1238' }}>“{round.passage}”</p>
      </div>

      <div className="sim-split-grid">
        {/* Left: Casting Controls (Step 1: Select Characters, Step 2: Select Setting) */}
        <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '8px' }}>
              1️⃣ Cast the Characters Mentioned ({selectedCharIds.length}/{targetChars.length})
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {round.characters.map((c) => {
                const picked = selectedCharIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`director-sticker ${picked ? 'director-sticker--active' : ''}`}
                    style={picked ? { borderColor: '#1b7f3b', background: '#ecfdf5' } : undefined}
                    onClick={() => handleToggleChar(c)}
                  >
                    <span style={{ fontSize: '20px' }}>{c.emoji}</span>
                    <span>{c.label}</span>
                    {picked && <CheckCircle2 size={15} color="#1b7f3b" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '8px' }}>
              2️⃣ Choose the Matching Setting Background
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {round.backgrounds.map((bg) => {
                const picked = selectedBgId === bg.id && bg.isCorrect;
                return (
                  <button
                    key={bg.id}
                    type="button"
                    className="nav-pill-btn"
                    style={picked ? { background: '#1f5fbf', borderColor: '#1f5fbf', color: '#ffffff' } : undefined}
                    onClick={() => handleSelectBg(bg)}
                  >
                    <span>{bg.emoji}</span>
                    <span>{bg.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {allCharsSelected && bgCorrect && !allPlacedOnStage && (
            <div style={{ background: '#eff6ff', border: '1.5px solid #bfdbfe', borderRadius: '14px', padding: '12px' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', fontWeight: 800, color: '#1f5fbf', marginBottom: '8px' }}>
                3️⃣ Place Your Cast Onto the {activeBg?.label} Stage!
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {targetChars.map((c) => {
                  const placed = placedCharIds.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={placed}
                      className="btn-outline"
                      style={{ minHeight: '38px', background: placed ? '#ecfdf5' : '#fff' }}
                      onClick={() => {
                        setPlacedCharIds((prev) => [...prev, c.id]);
                        sfx.snap();
                        speech.speak(`${c.label} stepped onto the stage!`);
                      }}
                    >
                      <span>{c.emoji} {placed ? `${c.label} On Stage ✓` : `Place ${c.label} →`}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {hintText && (
            <div className="feedback-banner feedback-banner--retry animate-pop" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lightbulb size={18} />
              <span>{hintText}</span>
            </div>
          )}
        </div>

        {/* Right: Live Stage + Round Special Challenge */}
        <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '20px',
              border: '3px solid #1f5fbf',
              minHeight: '230px',
              padding: '38px 16px 16px',
              background: activeBg ? activeBg.gradient : 'linear-gradient(180deg, #1e1b4b 0%, #312e81 100%)',
              transition: 'background 0.4s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 14px 28px -14px rgba(31, 95, 191, 0.38)',
            }}
          >
            <StageCurtainsOverlay active={true} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 3 }}>
              <span style={{ background: 'rgba(27,18,56,0.8)', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                {activeBg ? `${activeBg.emoji} ${activeBg.label}` : <><Video size={14} />Stage Setting Empty</>}
              </span>
              {allPlacedOnStage && <span className="sparkle-burst" style={{ display: 'inline-flex', gap: '4px', color: '#facc15' }}><Sparkles size={18} /><Star size={18} fill="#facc15" /></span>}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px', padding: '16px 0' }}>
              {placedCharIds.length === 0 ? (
                <span style={{ color: activeBg ? '#1b1238' : '#c9b8ff', fontWeight: 700, fontSize: '14.5px', textAlign: 'center' }}>
                  Cast your characters &amp; setting on the left, then place them on stage!
                </span>
              ) : (
                targetChars
                  .filter((c) => placedCharIds.includes(c.id))
                  .map((c) => (
                    <div
                      key={c.id}
                      className="stage-bob gm-brick-snap"
                      style={{
                        background: 'rgba(255,255,255,0.96)',
                        border: c.isMainCharacter && challengePick === round.specialChallenge.correctIndex ? '3px solid #f59e0b' : '2.5px solid #1f5fbf',
                        borderBottomWidth: '5px',
                        boxShadow: c.isMainCharacter && challengePick === round.specialChallenge.correctIndex ? '0 0 22px rgba(250, 204, 21, 0.85)' : '0 8px 18px rgba(0,0,0,0.16)',
                        borderRadius: '16px',
                        padding: '10px 14px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: '34px' }}>{c.emoji}</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>{c.label}</div>
                    </div>
                  ))
              )}
            </div>
          </div>

          {allPlacedOnStage && (
            <div className="animate-pop" style={{ background: '#f8fafc', border: '1.5px solid var(--color-line)', borderRadius: '16px', padding: '16px' }}>
              <div className="eyebrow-pill" style={{ color: '#1f5fbf' }}>{round.specialChallenge.title}</div>
              <h4 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '10px' }}>{round.specialChallenge.prompt}</h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {round.specialChallenge.options.map((opt, idx) => {
                  const isPicked = challengePick === idx;
                  const isRight = idx === round.specialChallenge.correctIndex;
                  let cls = 'btn-option';
                  if (challengePick !== null && isPicked && isRight) cls += ' btn-option--correct';
                  else if (challengePick !== null && isPicked && !isRight) cls += ' btn-option--wrong';
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => {
                        setChallengePick(idx);
                        if (isRight) {
                          onTaskSolved(round.taskId);
                          speech.speak(round.specialChallenge.explanation);
                        } else {
                          speech.speak('Think carefully about Characters versus Settings and try again!');
                        }
                      }}
                    >
                      <span>{opt}</span>
                      {challengePick !== null && isPicked && isRight && <CheckCircle2 size={18} />}
                    </button>
                  );
                })}
              </div>

              {challengePick !== null && (
                <div className={`feedback-banner ${challengePick === round.specialChallenge.correctIndex ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
                  {challengePick === round.specialChallenge.correctIndex
                    ? round.specialChallenge.explanation
                    : 'Not quite! Check the passage and try again.'}
                </div>
              )}

              {challengePick === round.specialChallenge.correctIndex && roundIdx < CASTING_ROUNDS.length - 1 && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                  <button type="button" className="btn-main" onClick={() => switchRound(roundIdx + 1)}>
                    <span>Next: Round {roundIdx + 2}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Story Director Completion Badge */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '22px',
            background: 'linear-gradient(135deg, #eff6ff 0%, #ecfdf5 55%, #fffbeb 100%)',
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
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>BADGE EARNED: <Award size={16} /> STORY DIRECTOR</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Amazing Casting! You completed “Identifying Characters and Settings”!
              </h3>
              <p style={{ margin: '4px 0 0', fontSize: '15px', color: 'var(--color-muted)' }}>
                You mastered Character Casting, Main Character Spotlight, and Setting Detective!
              </p>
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
