import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Clapperboard, Film, Lightbulb, RotateCcw, ScrollText, Sparkles, Star, Theater, Video, Volume2, Zap } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { StageCurtainsOverlay } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface N1StageBuilderSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface StagePiece {
  id: string;
  label: string;
  emoji: string;
  slotType: 'background' | 'actor' | 'prop';
  isTarget: boolean;
  wrongHint: string;
}

interface DirectorRound {
  taskId: string;
  roundNum: number;
  difficulty: string;
  title: string;
  passage: string[];
  targetBgColor: string;
  targetBgLabel: string;
  pieces: StagePiece[];
  requiredIds: string[];
  followUpQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  xpReward: number;
}

const ROUNDS: DirectorRound[] = [
  {
    taskId: 'n1-r1',
    roundNum: 1,
    difficulty: 'Round 1 · Warm-Up',
    title: 'Direct the Opening Park Scene',
    passage: [
      'One sunny morning, Maya carried her red picnic basket to Greenhill Park.',
      'She spread a bright yellow blanket under a shady oak tree.',
      'Suddenly, a cheeky blue bird hopped onto her basket.',
      'Maya smiled and tossed the bird a tiny crumb.',
    ],
    targetBgColor: 'linear-gradient(180deg, #BAE6FD 0%, #E0F2FE 55%, #86EFAC 55%, #4ADE80 100%)',
    targetBgLabel: '🌳 Greenhill Park',
    pieces: [
      { id: 'bg-park', label: 'Greenhill Park', emoji: '🌳', slotType: 'background', isTarget: true, wrongHint: '' },
      { id: 'bg-snow', label: 'Snowy Mountain', emoji: '🏔️', slotType: 'background', isTarget: false, wrongHint: 'Check Sentence 1—did Maya go to a Snowy Mountain or Greenhill Park?' },
      { id: 'act-maya', label: 'Maya', emoji: '👧', slotType: 'actor', isTarget: true, wrongHint: '' },
      { id: 'act-bird', label: 'Blue Bird', emoji: '🐦', slotType: 'actor', isTarget: true, wrongHint: '' },
      { id: 'prop-basket', label: 'Picnic Basket', emoji: '🧺', slotType: 'prop', isTarget: true, wrongHint: '' },
      { id: 'prop-rocket', label: 'Space Rocket', emoji: '🚀', slotType: 'prop', isTarget: false, wrongHint: 'Look at the passage—there is no rocket in Greenhill Park!' },
    ],
    requiredIds: ['bg-park', 'act-maya', 'act-bird', 'prop-basket'],
    followUpQuestion: {
      prompt: 'Action Check! What did Maya toss to the blue bird?',
      options: ['A tiny crumb', 'A snowcone', 'A soccer ball'],
      correctIndex: 0,
      explanation: 'Sentence 4 tells us Maya smiled and tossed the bird a tiny crumb.',
    },
    xpReward: 50,
  },
  {
    taskId: 'n1-r2',
    roundNum: 2,
    difficulty: 'Round 2 · Medium',
    title: 'Direct the Rainbow Pond Scene',
    passage: [
      'On Saturday afternoon, Sam sailed his wooden toy boat at Rainbow Pond.',
      'A sudden gust of wind pushed the little boat toward the tall reeds.',
      'Sam reached out carefully with a long green net.',
      'Soon, a friendly frog jumped onto the boat’s deck!',
    ],
    targetBgColor: 'linear-gradient(180deg, #FEF9C3 0%, #DBEAFE 52%, #38BDF8 52%, #0284C7 100%)',
    targetBgLabel: '🏞️ Rainbow Pond',
    pieces: [
      { id: 'bg-pond', label: 'Rainbow Pond', emoji: '🏞️', slotType: 'background', isTarget: true, wrongHint: '' },
      { id: 'bg-desert', label: 'Sandy Desert', emoji: '🏜️', slotType: 'background', isTarget: false, wrongHint: 'Check Sentence 1—Sam sailed his boat at Rainbow Pond, not a desert!' },
      { id: 'act-sam', label: 'Sam', emoji: '👦', slotType: 'actor', isTarget: true, wrongHint: '' },
      { id: 'act-frog', label: 'Friendly Frog', emoji: '🐸', slotType: 'actor', isTarget: true, wrongHint: '' },
      { id: 'act-penguin', label: 'Penguin', emoji: '🐧', slotType: 'actor', isTarget: false, wrongHint: 'Read Sentence 4 carefully—was it a penguin or a friendly frog?' },
      { id: 'prop-boat', label: 'Wooden Toy Boat', emoji: '⛵', slotType: 'prop', isTarget: true, wrongHint: '' },
      { id: 'prop-net', label: 'Long Green Net', emoji: '🥅', slotType: 'prop', isTarget: true, wrongHint: '' },
    ],
    requiredIds: ['bg-pond', 'act-sam', 'act-frog', 'prop-boat', 'prop-net'],
    followUpQuestion: {
      prompt: 'Action Check! Why did Sam’s toy boat move toward the tall reeds?',
      options: [
        'A sudden gust of wind pushed it.',
        'The frog rowed it with oars.',
        'The pond dried up completely.',
      ],
      correctIndex: 0,
      explanation: 'Sentence 2 explains that a sudden gust of wind pushed the little boat toward the reeds.',
    },
    xpReward: 60,
  },
  {
    taskId: 'n1-r3',
    roundNum: 3,
    difficulty: 'Round 3 · Director Challenge',
    title: 'Direct the Cozy Library Finale',
    passage: [
      'At dusk, Lina hurried into the Cozy Library with her missing library book.',
      'Outside, silver stars began to twinkle in the dark blue sky.',
      'Kindly Librarian Mr Tan stamped her card with a golden star.',
      'Lina tucked her bookmark inside and waved goodbye happily.',
    ],
    targetBgColor: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 42%, #FEF3C7 42%, #FDE68A 100%)',
    targetBgLabel: '🏛️ Cozy Library at Dusk',
    pieces: [
      { id: 'bg-lib', label: 'Cozy Library', emoji: '🏛️', slotType: 'background', isTarget: true, wrongHint: '' },
      { id: 'bg-beach', label: 'Sunny Beach', emoji: '🏖️', slotType: 'background', isTarget: false, wrongHint: 'Check Sentence 1—Lina hurried into the Cozy Library at dusk!' },
      { id: 'act-lina', label: 'Lina', emoji: '👧', slotType: 'actor', isTarget: true, wrongHint: '' },
      { id: 'act-mrtan', label: 'Librarian Mr Tan', emoji: '👨‍🏫', slotType: 'actor', isTarget: true, wrongHint: '' },
      { id: 'act-pirate', label: 'Pirate Captain', emoji: '🏴‍☠️', slotType: 'actor', isTarget: false, wrongHint: 'There is no pirate in the library—check Sentence 3 for Mr Tan!' },
      { id: 'prop-book', label: 'Library Book', emoji: '📕', slotType: 'prop', isTarget: true, wrongHint: '' },
      { id: 'prop-star', label: 'Golden Star Stamp', emoji: '⭐', slotType: 'prop', isTarget: true, wrongHint: '' },
      { id: 'prop-drum', label: 'Loud Drum', emoji: '🥁', slotType: 'prop', isTarget: false, wrongHint: 'Libraries are quiet! Check Sentences 1 and 3 for the book and golden star.' },
    ],
    requiredIds: ['bg-lib', 'act-lina', 'act-mrtan', 'prop-book', 'prop-star'],
    followUpQuestion: {
      prompt: 'Director Finale Check! What did Mr Tan put on Lina’s card?',
      options: ['A golden star stamp', 'A red sticker frog', 'A library fine'],
      correctIndex: 0,
      explanation: 'Sentence 3 tells us Librarian Mr Tan stamped her card with a golden star!',
    },
    xpReward: 90,
  },
];

export const N1StageBuilderSim: React.FC<N1StageBuilderSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [sparkleKey, setSparkleKey] = useState<number>(0);
  const [shakeStage, setShakeStage] = useState(false);
  const [hintBanner, setHintBanner] = useState<string | null>(null);
  const [pickedQ, setPickedQ] = useState<number | null>(null);

  const round = ROUNDS[roundIdx];
  const sceneBuilt = round.requiredIds.every((id) => placedIds.includes(id));
  const roundQuestionSolved = pickedQ === round.followUpQuestion.correctIndex || completedTaskIds.includes(round.taskId);

  const starsCount = ROUNDS.filter((r) => completedTaskIds.includes(r.taskId)).length;
  const totalXp = ROUNDS.reduce((sum, r) => sum + (completedTaskIds.includes(r.taskId) ? r.xpReward : 0), 0);

  const resetRoundState = (nextIdx: number) => {
    setRoundIdx(nextIdx);
    setPlacedIds([]);
    setSelectedPieceId(null);
    setHintBanner(null);
    setPickedQ(null);
  };

  const tryPlacePiece = (pieceId: string) => {
    const piece = round.pieces.find((p) => p.id === pieceId);
    if (!piece) return;

    if (placedIds.includes(piece.id)) return;

    if (piece.isTarget) {
      setPlacedIds((prev) => [...prev, piece.id]);
      setSelectedPieceId(null);
      setHintBanner(null);
      setSparkleKey((k) => k + 1);
      speech.speak(`Nice placement! ${piece.label} snapped onto the stage.`);
    } else {
      setShakeStage(true);
      window.setTimeout(() => setShakeStage(false), 380);
      setHintBanner(piece.wrongHint || 'Look closely at the 4-sentence passage—that piece does not belong in this scene!');
      setSelectedPieceId(null);
      speech.speak(piece.wrongHint || 'Try another piece from the passage!');
    }
  };

  const activeBackground = round.pieces.find((p) => p.slotType === 'background' && placedIds.includes(p.id));
  const placedActorsAndProps = round.pieces.filter((p) => p.slotType !== 'background' && placedIds.includes(p.id));
  const remainingPieces = round.pieces.filter((p) => !placedIds.includes(p.id));

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Director HUD */}
      <div
        className="surface-card"
        style={{
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span
            style={{
              background: 'linear-gradient(135deg, #2a0f63, #6a3cf0)',
              color: '#ffffff',
              borderRadius: '12px',
              padding: '6px 12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--font-heading)',
              fontSize: '13.5px',
              fontWeight: 800,
            }}
          >
            <Clapperboard size={16} />
            <span>STORY STAGE BUILDER</span>
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
            {round.difficulty}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="progress-summary-pill" style={{ background: '#fef3c7', color: '#92400e' }}>
            <Star size={15} fill="#f59e0b" color="#f59e0b" />
            <span>{starsCount} / 3 Stars</span>
          </span>
          <span className="progress-summary-pill" style={{ background: '#ecfdf5', color: '#14532d' }}>
            <Zap size={15} fill="#16a34a" color="#16a34a" />
            <span>{totalXp} XP</span>
          </span>
        </div>
      </div>

      {/* Round Switcher Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {ROUNDS.map((r, idx) => {
          const solved = completedTaskIds.includes(r.taskId);
          const active = idx === roundIdx;
          return (
            <button
              key={r.taskId}
              type="button"
              className="nav-pill-btn"
              style={{
                background: active ? '#6a3cf0' : solved ? 'var(--color-success-bg)' : '#ffffff',
                borderColor: active ? '#6a3cf0' : solved ? 'var(--color-success-border)' : undefined,
                color: active ? '#ffffff' : solved ? 'var(--color-success)' : undefined,
              }}
              onClick={() => resetRoundState(idx)}
            >
              {solved ? `✓ Round ${r.roundNum}` : `Round ${r.roundNum}`}
            </button>
          );
        })}
      </div>

      {/* Short 4-Sentence Passage Card */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#78350f', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <ScrollText size={14} />Director’s Script — {round.title}
          </span>
          <button
            type="button"
            className="btn-listen"
            onClick={() => speech.speak(`${round.title}. ${round.passage.join(' ')}`)}
          >
            <Volume2 size={15} />
            <span>Read Script</span>
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {round.passage.map((line, i) => (
            <p key={i} style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.55 }}>
              <strong>{i + 1}.</strong> {line}
            </p>
          ))}
        </div>
      </div>

      {/* Movie Stage + Sticker Tray */}
      <div className="sim-split-grid">
        {/* Left: Empty / Active Movie Stage */}
        <div className="sim-card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '8px' }}><Film size={20} color="#6a3cf0" />Movie Production Stage</h3>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-muted)' }}>
              {placedIds.length} / {round.requiredIds.length} Placed
            </span>
          </div>

          <div
            className={`movie-stage-dropzone ${shakeStage ? 'shake-hint' : ''}`}
            style={{
              background: activeBackground ? round.targetBgColor : undefined,
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData('text/plain') || selectedPieceId;
              if (id) tryPlacePiece(id);
            }}
            onClick={() => {
              if (selectedPieceId) tryPlacePiece(selectedPieceId);
            }}
          >
            <StageCurtainsOverlay active={true} />
            {/* Stage Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 3, paddingTop: '22px' }}>
              <span
                style={{
                  background: 'rgba(27, 18, 56, 0.78)',
                  color: '#ffffff',
                  borderRadius: '999px',
                  padding: '4px 12px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '12px',
                  fontWeight: 800,
                }}
              >
                {activeBackground ? round.targetBgLabel : <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Video size={14} />Background: Drop a setting tile</span>}
              </span>

              {sparkleKey > 0 && (
                <span key={sparkleKey} className="sparkle-burst" style={{ display: 'inline-flex', gap: '4px', color: '#facc15' }}>
                  <Sparkles size={22} /><Star size={22} fill="#facc15" /><Sparkles size={22} />
                </span>
              )}
            </div>

            {/* Stage Characters & Props */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                minHeight: '165px',
                zIndex: 2,
              }}
            >
              {placedActorsAndProps.length === 0 && !activeBackground && (
                <div style={{ textAlign: 'center', color: '#e0e7ff', maxWidth: '280px' }}>
                  <Clapperboard size={38} color="#c9b8ff" style={{ marginBottom: '8px' }} />
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 700 }}>
                    {selectedPieceId
                      ? 'Tap anywhere on this stage to snap your piece!'
                      : 'Drag stickers from the tray (or tap a sticker, then tap this stage)!'}
                  </div>
                </div>
              )}

              {placedActorsAndProps.map((piece) => (
                <div
                  key={piece.id}
                  className="stage-bob gm-brick-snap"
                  style={{
                    background: 'rgba(255, 255, 255, 0.96)',
                    border: '2.5px solid #6a3cf0',
                    borderBottomWidth: '5px',
                    borderRadius: '18px',
                    padding: '10px 16px',
                    textAlign: 'center',
                    boxShadow: '0 10px 20px rgba(27, 18, 56, 0.25)',
                  }}
                >
                  <div style={{ fontSize: '38px', lineHeight: 1.1 }}>{piece.emoji}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#1b1238', marginTop: '4px' }}>
                    {piece.label}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', zIndex: 2 }}>
              {sceneBuilt ? (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#1b7f3b',
                    color: '#ffffff',
                    borderRadius: '999px',
                    padding: '5px 14px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '13px',
                    fontWeight: 800,
                  }}
                >
                  <Sparkles size={14} />
                  <span>Scene Built! Now answer the Director’s Question →</span>
                </span>
              ) : (
                <span style={{ fontSize: '12.5px', fontWeight: 700, color: activeBackground ? '#1b1238' : '#c9b8ff' }}>
                  Drop matching Background, Characters &amp; Objects onto the stage
                </span>
              )}
            </div>
          </div>

          {hintBanner && (
            <div className="feedback-banner feedback-banner--retry animate-pop" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lightbulb size={18} />
              <span>{hintBanner}</span>
            </div>
          )}
        </div>

        {/* Right: Director Sticker Tray OR Post-Build Question */}
        <div className="sim-card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {!sceneBuilt ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '8px' }}><Theater size={20} color="#6a3cf0" />Director’s Prop &amp; Sticker Tray</h3>
                <button
                  type="button"
                  className="btn-outline"
                  style={{ minHeight: '34px', padding: '4px 10px', fontSize: '12.5px' }}
                  onClick={() => resetRoundState(roundIdx)}
                >
                  <RotateCcw size={13} />
                  <span>Reset</span>
                </button>
              </div>
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)' }}>
                Drag a matching tile onto the stage—or tap a tile below and tap the stage! Watch out for decoy tiles that are not in the script.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {remainingPieces.map((piece) => {
                  const active = selectedPieceId === piece.id;
                  return (
                    <div
                      key={piece.id}
                      role="button"
                      tabIndex={0}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', piece.id);
                        setSelectedPieceId(piece.id);
                        sfx.pop();
                      }}
                      onClick={() => setSelectedPieceId(active ? null : piece.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedPieceId(active ? null : piece.id);
                        }
                      }}
                      className={`director-sticker ${active ? 'director-sticker--active' : ''}`}
                    >
                      <span style={{ fontSize: '22px' }}>{piece.emoji}</span>
                      <div>
                        <div>{piece.label}</div>
                        <div style={{ fontSize: '11px', color: 'var(--color-muted)', textTransform: 'uppercase' }}>
                          {piece.slotType}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="animate-pop">
              <div className="eyebrow-pill" style={{ background: '#ecfdf5', color: '#1b7f3b' }}>
                ✓ Scene Complete! Final Question
              </div>
              <h3 style={{ fontSize: '19px', fontWeight: 800, marginBottom: '12px' }}>
                {round.followUpQuestion.prompt}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {round.followUpQuestion.options.map((opt, idx) => {
                  const isPicked = pickedQ === idx;
                  const isRight = idx === round.followUpQuestion.correctIndex;
                  let cls = 'btn-option';
                  if (pickedQ !== null && isPicked && isRight) cls += ' btn-option--correct';
                  else if (pickedQ !== null && isPicked && !isRight) cls += ' btn-option--wrong';

                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => {
                        setPickedQ(idx);
                        if (isRight) {
                          onTaskSolved(round.taskId);
                          speech.speak(`Action! ${round.followUpQuestion.explanation}`);
                        } else {
                          speech.speak('Check the 4-sentence script above and try again!');
                        }
                      }}
                    >
                      <span>{opt}</span>
                      {pickedQ !== null && isPicked && isRight && <CheckCircle2 size={18} />}
                    </button>
                  );
                })}
              </div>

              {pickedQ !== null && (
                <div
                  className={`feedback-banner ${
                    pickedQ === round.followUpQuestion.correctIndex ? 'feedback-banner--success' : 'feedback-banner--retry'
                  }`}
                >
                  {pickedQ === round.followUpQuestion.correctIndex ? (
                    <>
                      <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Clapperboard size={15} />Cut &amp; Print! (+{round.xpReward} XP)</strong> {round.followUpQuestion.explanation}
                    </>
                  ) : (
                    <>
                      <strong>Not quite!</strong> Re-read the 4 sentences above to spot the exact detail.
                    </>
                  )}
                </div>
              )}

              {roundQuestionSolved && roundIdx < ROUNDS.length - 1 && (
                <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn-main"
                    onClick={() => resetRoundState(roundIdx + 1)}
                  >
                    <span>Next: Round {roundIdx + 2}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Final Animated Completed Lesson Card */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '24px',
            background: 'linear-gradient(135deg, #ecfdf5 0%, #f3efff 50%, #fffbeb 100%)',
            border: '2.5px solid var(--color-success-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '18px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 320px' }}>
            <div className="stage-bob">
              <PipMascot size={70} mood="celebrate" />
            </div>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#1b7f3b' }}>
                <Award size={17} />
                <span>DIRECTOR’S CUT COMPLETE · 3/3 STARS · 200 XP!</span>
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800 }}>
                Bravo, Story Director! You completed “Short Stories and Passages”!
              </h3>
              <p style={{ margin: '4px 0 0', fontSize: '15.5px', color: 'var(--color-muted)' }}>
                You directed all 3 animated movie scenes from Beginning to Ending!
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
