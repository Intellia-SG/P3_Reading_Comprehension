import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Award, CheckCircle2, DoorOpen, KeyRound, Lightbulb, Lock, LockOpen, ScrollText, Search, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { EscapeDoorSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface N5LockKeyEscapeSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface RoomDef {
  taskId: string;
  roomNum: number;
  roomName: string;
  themeBg: string;
  borderColor: string;
  passage: string;
  hiddenClue: { emoji: string; label: string; text: string };
  problemQuestion: string;
  problemOptions: { id: string; text: string; isCorrect: boolean }[];
  keys: { id: string; label: string; emoji: string; isCorrect: boolean; funnyFail: string }[];
  // 4x3 grid maze: 1 = path, 0 = wall, start = [0,0], door = [2,3]
  mazeGrid: number[][];
  whyWorks: string;
  hint: string;
}

const ESCAPE_ROOMS: RoomDef[] = [
  {
    taskId: 'n5-r1',
    roomNum: 1,
    roomName: 'Room 1 · Sunny Courtyard',
    themeBg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
    borderColor: '#d97706',
    passage:
      'After chasing balls across the warm grass for twenty minutes, little puppy Milo sat down panting beside an empty water bowl.',
    hiddenClue: {
      emoji: '🥣',
      label: 'Tap Hidden Clue: Empty Bowl',
      text: 'Clue found! Milo’s tongue is out and his blue bowl is bone-dry.',
    },
    problemQuestion: 'What is the Problem Lock inside Room 1?',
    problemOptions: [
      { id: 'p1', text: 'The puppy is hot and thirsty with an empty bowl.', isCorrect: true },
      { id: 'p2', text: 'The puppy forgot how to bark.', isCorrect: false },
    ],
    keys: [
      { id: 'k1', label: 'Fresh Water Bowl', emoji: '💧', isCorrect: true, funnyFail: '' },
      { id: 'k2', label: 'Toy Skateboard', emoji: '🛹', isCorrect: false, funnyFail: 'Boing! A skateboard zooms away—Milo still needs a drink!' },
      { id: 'k3', label: 'Winter Wool Scarf', emoji: '🧣', isCorrect: false, funnyFail: 'Silly! A warm wool scarf makes a panting puppy even hotter!' },
    ],
    mazeGrid: [
      [1, 1, 0, 0],
      [0, 1, 1, 0],
      [0, 0, 1, 1],
    ],
    whyWorks: 'Pouring cool fresh water into Milo’s bowl directly cools him down and quenches his thirst!',
    hint: 'Step 1: Spot why Milo is panting. Step 2: Pick the Fresh Water Bowl key. Step 3: Walk the key through the maze to the Door!',
  },
  {
    taskId: 'n5-r2',
    roomNum: 2,
    roomName: 'Room 2 · Cosy Reading Hall',
    themeBg: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)',
    borderColor: '#1f5fbf',
    passage:
      'When it was time to return library books, Maya unzipped her bag and gasped—her borrowed adventure book was missing! She remembered reading on the window bench earlier.',
    hiddenClue: {
      emoji: '🪑',
      label: 'Tap Hidden Clue: Window Bench',
      text: 'Clue found! Under the window cushion peeks the corner of a bright green book cover!',
    },
    problemQuestion: 'What is the Problem Lock inside Room 2?',
    problemOptions: [
      { id: 'p1', text: 'Maya lost her borrowed library book before return time.', isCorrect: true },
      { id: 'p2', text: 'The library ran out of bookshelves.', isCorrect: false },
    ],
    keys: [
      { id: 'k1', label: 'Check Window Bench & Lost-and-Found', emoji: '🔎', isCorrect: true, funnyFail: '' },
      { id: 'k2', label: 'Bake a Chocolate Cake', emoji: '🎂', isCorrect: false, funnyFail: 'Yum, cake! But baking will not find Maya’s missing library book!' },
      { id: 'k3', label: 'Hide Under the Desk', emoji: '🙈', isCorrect: false, funnyFail: 'Whoops! Hiding under a desk leaves the book still missing!' },
    ],
    mazeGrid: [
      [1, 0, 0, 0],
      [1, 1, 1, 0],
      [0, 0, 1, 1],
    ],
    whyWorks: 'Retracing her steps to the window bench and checking Lost-and-Found locates the missing book safely!',
    hint: 'Use the hidden clue about the window bench to pick the right detective key!',
  },
  {
    taskId: 'n5-r3',
    roomNum: 3,
    roomName: 'Room 3 · Glass Greenhouse',
    themeBg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
    borderColor: '#0f766e',
    passage:
      'Leo watered his fern every day, yet its leaves turned pale and droopy inside a dark cupboard away from any window.',
    hiddenClue: {
      emoji: '🪟',
      label: 'Tap Hidden Clue: Sunny Window',
      text: 'Clue found! Plants need bright sunlight on their leaves to make food!',
    },
    problemQuestion: 'What is the Problem Lock inside Room 3?',
    problemOptions: [
      { id: 'p1', text: 'The plant is stuck in the dark and not getting sunlight.', isCorrect: true },
      { id: 'p2', text: 'The cupboard is painted green.', isCorrect: false },
    ],
    keys: [
      { id: 'k1', label: 'Move Plant to Sunny Window', emoji: '☀️', isCorrect: true, funnyFail: '' },
      { id: 'k2', label: 'Put Sunglasses on the Leaves', emoji: '🕶️', isCorrect: false, funnyFail: 'Haha! Cool shades block light—this plant needs MORE sunshine!' },
      { id: 'k3', label: 'Lock Cupboard Tighter', emoji: '🔒', isCorrect: false, funnyFail: 'Uh-oh! Locking the dark cupboard keeps all sunlight out!' },
    ],
    mazeGrid: [
      [1, 1, 1, 0],
      [0, 0, 1, 1],
      [0, 0, 0, 1],
    ],
    whyWorks: 'Moving the plant onto a sunny windowsill lets its green leaves absorb sunlight to make food and perk right up!',
    hint: 'The fern already gets water—what else does a green plant need from a window?',
  },
];

export const N5LockKeyEscapeSim: React.FC<N5LockKeyEscapeSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [roomIdx, setRoomIdx] = useState(0);
  const [clueRevealed, setClueRevealed] = useState(false);
  const [problemSolved, setProblemSolved] = useState(false);
  const [selectedKeyId, setSelectedKeyId] = useState<string | null>(null);
  const [keyPos, setKeyPos] = useState<[number, number]>([0, 0]);
  const [doorUnlocked, setDoorUnlocked] = useState(false);
  const [funnyShakeId, setFunnyShakeId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  const room = ESCAPE_ROOMS[roomIdx];
  const chosenKey = room.keys.find((k) => k.id === selectedKeyId && k.isCorrect);

  const resetRoom = (idx: number) => {
    setRoomIdx(idx);
    setClueRevealed(false);
    setProblemSolved(false);
    setSelectedKeyId(null);
    setKeyPos([0, 0]);
    setDoorUnlocked(false);
    setFeedback(null);
    setShowHint(false);
  };

  const tryMoveKey = (nr: number, nc: number) => {
    if (!chosenKey || doorUnlocked) return;
    if (nr < 0 || nr >= room.mazeGrid.length || nc < 0 || nc >= room.mazeGrid[0].length) return;
    if (room.mazeGrid[nr][nc] !== 1) {
      setFeedback({ ok: false, msg: 'Bonk! That is a maze wall—follow the lit golden pathway!' });
      return;
    }
    const dist = Math.abs(nr - keyPos[0]) + Math.abs(nc - keyPos[1]);
    if (dist !== 1) return;

    setKeyPos([nr, nc]);
    if (nr === 2 && nc === 3) {
      setDoorUnlocked(true);
      onTaskSolved(room.taskId);
      setFeedback({ ok: true, msg: `🎉 Door Unlocked! ${room.whyWorks}` });
      speech.speak(`Door unlocked! ${room.whyWorks}`);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!chosenKey || doorUnlocked) return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        tryMoveKey(keyPos[0] - 1, keyPos[1]);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        tryMoveKey(keyPos[0] + 1, keyPos[1]);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        tryMoveKey(keyPos[0], keyPos[1] - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        tryMoveKey(keyPos[0], keyPos[1] + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Escape Room HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: 'linear-gradient(135deg, #be185d, #6a3cf0)', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <KeyRound size={16} />LOCK &amp; KEY ESCAPE
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#be185d', background: '#fce7f3' }}>
            {room.roomName}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {ESCAPE_ROOMS.map((r, idx) => {
            const done = completedTaskIds.includes(r.taskId);
            const active = idx === roomIdx;
            return (
              <button
                key={r.taskId}
                type="button"
                className="nav-pill-btn"
                style={{
                  background: active ? '#be185d' : done ? 'var(--color-success-bg)' : undefined,
                  borderColor: active ? '#be185d' : done ? 'var(--color-success-border)' : undefined,
                  color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
                }}
                onClick={() => resetRoom(idx)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>{done ? <LockOpen size={14} /> : <Lock size={14} />}Room {r.roomNum}</span>
              </button>
            );
          })}
          <button type="button" className="btn-outline" style={{ minHeight: '38px', padding: '4px 12px', fontSize: '13.5px' }} onClick={() => setShowHint((h) => !h)}>
            <Lightbulb size={15} />
            <span>Hint</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="cream-clue-box animate-pop" style={{ margin: 0, padding: '12px 14px' }}>
          <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Lightbulb size={15} />Pip’s Hint:</strong> {room.hint}
        </div>
      )}

      {/* Room Environment */}
      <div
        style={{
          borderRadius: '24px',
          border: `3px solid ${room.borderColor}`,
          background: room.themeBg,
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {/* Passage + Hidden Clue */}
        <div style={{ background: 'rgba(255,255,255,0.92)', borderRadius: '18px', padding: '16px', border: '1.5px solid var(--color-line)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: room.borderColor, textTransform: 'uppercase' }}>
              <ScrollText size={14} style={{ verticalAlign: '-2px', marginRight: '5px' }} />Escape Clue Passage
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button type="button" className="btn-listen" onClick={() => speech.speak(room.passage)}>
                <Volume2 size={14} />
                <span>Read</span>
              </button>
              <button
                type="button"
                className="btn-outline"
                style={{ minHeight: '36px', padding: '4px 12px', fontSize: '13px', background: clueRevealed ? '#fef3c7' : '#fff' }}
                onClick={() => {
                  setClueRevealed(true);
                  speech.speak(room.hiddenClue.text);
                }}
              >
                <Search size={14} />
                <span>{room.hiddenClue.label}</span>
              </button>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '17.5px', fontWeight: 700 }}>{room.passage}</p>

          {clueRevealed && (
            <div className="cream-clue-box animate-pop" style={{ margin: '10px 0 0', padding: '10px 12px', fontSize: '15px' }}>
              <strong>{room.hiddenClue.emoji} {room.hiddenClue.text}</strong>
            </div>
          )}
        </div>

        {/* Step 1: Identify Problem Lock | Step 2: Select Solution Key | Step 3: Maze */}
        <div className="sim-split-grid">
          {/* Left: Problem Lock + Solution Key Picker */}
          <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                {problemSolved ? <LockOpen size={20} color="#1b7f3b" /> : <Lock size={20} color="#be185d" />}
                <h3 style={{ fontSize: '17px', fontWeight: 800 }}>Step 1: {room.problemQuestion}</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {room.problemOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={problemSolved}
                    className={`btn-option ${problemSolved && opt.isCorrect ? 'btn-option--correct' : ''}`}
                    onClick={() => {
                      if (opt.isCorrect) {
                        sfx.correct();
                        setProblemSolved(true);
                        setFeedback({ ok: true, msg: 'Problem Lock cracked! Now select the right Solution Key below.' });
                        speech.speak('Problem identified! Now pick the matching solution key.');
                      } else {
                        sfx.wrong();
                        setFeedback({ ok: false, msg: 'Look again at the passage—what actually went wrong?' });
                        speech.speak('Look again at what went wrong in the passage.');
                      }
                    }}
                  >
                    <span>{opt.text}</span>
                    {problemSolved && opt.isCorrect && <CheckCircle2 size={17} />}
                  </button>
                ))}
              </div>
            </div>

            {problemSolved && (
              <div className="animate-pop">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <KeyRound size={20} color="#b45309" />
                  <h3 style={{ fontSize: '17px', fontWeight: 800 }}>Step 2: Pick (or Drag) the Solution Key!</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {room.keys.map((k) => {
                    const isSelected = selectedKeyId === k.id;
                    const shaking = funnyShakeId === k.id;
                    return (
                      <button
                        key={k.id}
                        type="button"
                        draggable={k.isCorrect}
                        onDragStart={(e) => e.dataTransfer.setData('text/plain', k.id)}
                        className={`btn-option ${shaking ? 'shake-hint' : ''} ${isSelected ? 'btn-option--correct' : ''}`}
                        onClick={() => {
                          if (k.isCorrect) {
                            sfx.snap();
                            setSelectedKeyId(k.id);
                            setFeedback({ ok: true, msg: `🗝️ Key selected! Now move "${k.label}" through the maze on the right to unlock the door!` });
                            speech.speak(`Great key! Now move it through the maze to unlock the door.`);
                          } else {
                            sfx.wobble();
                            setFunnyShakeId(k.id);
                            window.setTimeout(() => setFunnyShakeId(null), 400);
                            setFeedback({ ok: false, msg: k.funnyFail });
                            speech.speak(k.funnyFail);
                          }
                        }}
                      >
                        <span>
                          {k.emoji} {k.label}
                        </span>
                        {isSelected && <CheckCircle2 size={17} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {feedback && (
              <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ marginTop: 0 }}>
                {feedback.msg}
              </div>
            )}
          </div>

          {/* Right: Maze Door Unlocker */}
          <div
            className="sim-card"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const kid = e.dataTransfer.getData('text/plain');
              const k = room.keys.find((x) => x.id === kid);
              if (k?.isCorrect) {
                setSelectedKeyId(k.id);
                setFeedback({ ok: true, msg: 'Key dropped into maze start! Tap adjacent path tiles or arrows to unlock the door!' });
              }
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '17.5px', fontWeight: 800 }}>Step 3: Key Maze to the Exit Door</h3>
              <span style={{ fontSize: '13px', fontWeight: 800, color: doorUnlocked ? '#1b7f3b' : '#5d5878', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {doorUnlocked ? <><LockOpen size={14} />UNLOCKED!</> : chosenKey ? <><DoorOpen size={14} />Guide key to Exit</> : <><Lock size={14} />Locked</>}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', background: 'linear-gradient(180deg, #f8fafc 0%, #ede9fe 100%)', borderRadius: '16px', padding: '10px' }}>
              <EscapeDoorSvg unlocked={doorUnlocked} problemLocked={problemSolved} shaking={Boolean(funnyShakeId)} />
            </div>

            {/* 3x4 Maze Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', background: '#1e1b4b', padding: '14px', borderRadius: '18px' }}>
              {room.mazeGrid.map((row, r) =>
                row.map((cell, c) => {
                  const isKeyHere = chosenKey && keyPos[0] === r && keyPos[1] === c;
                  const isDoor = r === 2 && c === 3;
                  const isPath = cell === 1;
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      disabled={!isPath || !chosenKey || doorUnlocked}
                      onClick={() => tryMoveKey(r, c)}
                      style={{
                        height: '58px',
                        borderRadius: '12px',
                        border: isKeyHere
                          ? '3px solid #ffc83d'
                          : isDoor
                          ? '2.5px solid #34d399'
                          : isPath
                          ? '1.5px solid #a5b4fc'
                          : 'none',
                        background: isDoor
                          ? doorUnlocked
                            ? '#22c55e'
                            : '#0f766e'
                          : isPath
                          ? '#eef2ff'
                          : '#312e81',
                        fontSize: '24px',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      {isKeyHere ? chosenKey.emoji : isDoor ? (doorUnlocked ? '🔓' : '🚪') : isPath ? '·' : '🧱'}
                    </button>
                  );
                })
              )}
            </div>

            {/* Directional Controls for Mobile & Desktop */}
            {chosenKey && !doorUnlocked && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <button type="button" className="btn-outline" style={{ minHeight: '38px', padding: '4px 12px' }} onClick={() => tryMoveKey(keyPos[0], keyPos[1] - 1)}>
                  <ArrowLeft size={16} />
                </button>
                <button type="button" className="btn-outline" style={{ minHeight: '38px', padding: '4px 12px' }} onClick={() => tryMoveKey(keyPos[0] - 1, keyPos[1])}>
                  <ArrowUp size={16} />
                </button>
                <button type="button" className="btn-outline" style={{ minHeight: '38px', padding: '4px 12px' }} onClick={() => tryMoveKey(keyPos[0] + 1, keyPos[1])}>
                  <ArrowDown size={16} />
                </button>
                <button type="button" className="btn-outline" style={{ minHeight: '38px', padding: '4px 12px' }} onClick={() => tryMoveKey(keyPos[0], keyPos[1] + 1)}>
                  <ArrowRight size={16} />
                </button>
              </div>
            )}

            {doorUnlocked && roomIdx < ESCAPE_ROOMS.length - 1 && (
              <button type="button" className="btn-main" onClick={() => resetRoom(roomIdx + 1)}>
                <span>Enter Next Room (Room {roomIdx + 2})</span>
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Problem Solver Badge Completion */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '22px',
            background: 'linear-gradient(135deg, #fdf2f8 0%, #ecfdf5 55%, #fffbeb 100%)',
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
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>BADGE EARNED: <KeyRound size={15} /> PROBLEM SOLVER</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Escape Complete! You solved all 3 Problem &amp; Solution Rooms!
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
