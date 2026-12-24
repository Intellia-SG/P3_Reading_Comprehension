import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, Compass, Gem, Lightbulb, Map, MapPin, RotateCcw, Sparkles, Star, Trophy, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { sfx } from '../../../utils/sfx';

interface CS2WhWheelRaceSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

type WhCat = 'WHO' | 'WHAT' | 'WHERE' | 'WHEN' | 'WHY' | 'HOW';

interface WheelQuestion {
  cat: WhCat;
  question: string;
  options: string[];
  correctIndex: number;
  clue: string;
}

interface IslandBoard {
  taskId: string;
  num: number;
  title: string;
  islandEmoji: string;
  themeBg: string;
  accent: string;
  passage: string;
  questions: WheelQuestion[];
}

const SLICE_CONFIG: { cat: WhCat; color: string; angle: number }[] = [
  { cat: 'WHO', color: '#2563eb', angle: 30 },
  { cat: 'WHAT', color: '#7c3aed', angle: 90 },
  { cat: 'WHERE', color: '#0f766e', angle: 150 },
  { cat: 'WHEN', color: '#d97706', angle: 210 },
  { cat: 'WHY', color: '#e11d48', angle: 270 },
  { cat: 'HOW', color: '#0284c7', angle: 330 },
];

const BOARDS: IslandBoard[] = [
  {
    taskId: 'cs2-b1',
    num: 1,
    title: 'Board 1 · Zoo Adventure',
    islandEmoji: '🐼',
    themeBg: 'linear-gradient(135deg, #064e3b 0%, #0f766e 60%, #0284c7 100%)',
    accent: '#0f766e',
    passage:
      'On Saturday morning, Sam and Ava sailed across River Bay on a blue ferry to Emerald Zoo. Near the bamboo hall, they spotted a giant panda munching juicy shoots. Both children cheered excitedly because the playful panda waved its furry paw at them!',
    questions: [
      { cat: 'WHO', question: 'Who sailed across River Bay to Emerald Zoo?', options: ['Sam and Ava', 'Tom and his dog', 'Coach Dan'], correctIndex: 0, clue: 'WHO asks for people—look at Sentence 1!' },
      { cat: 'WHAT', question: 'What was the giant panda eating?', options: ['Juicy bamboo shoots', 'Cheese sandwiches', 'Chocolate biscuits'], correctIndex: 0, clue: 'WHAT asks for a thing—check Sentence 2!' },
      { cat: 'WHERE', question: 'Where did they spot the giant panda?', options: ['Near the bamboo hall', 'Inside the library', 'Beside the swimming pool'], correctIndex: 0, clue: 'WHERE asks for a place—look near the bamboo hall!' },
      { cat: 'WHEN', question: 'When did Sam and Ava go to Emerald Zoo?', options: ['On Saturday morning', 'On Tuesday night', 'At midnight'], correctIndex: 0, clue: 'WHEN asks for a time—check the very first words!' },
      { cat: 'WHY', question: 'Why did both children cheer excitedly?', options: ['Because the panda waved its furry paw at them', 'Because they missed the ferry', 'Because it started hailing'], correctIndex: 0, clue: 'WHY looks for "because" in Sentence 3!' },
      { cat: 'HOW', question: 'How did Sam and Ava cross River Bay?', options: ['On a blue ferry', 'In a hot air balloon', 'On roller skates'], correctIndex: 0, clue: 'HOW explains their method of transport!' },
    ],
  },
  {
    taskId: 'cs2-b2',
    num: 2,
    title: 'Board 2 · School Picnic',
    islandEmoji: '🍉',
    themeBg: 'linear-gradient(135deg, #9a3412 0%, #d97706 60%, #15803d 100%)',
    accent: '#d97706',
    passage:
      'Last Friday at ten o’clock, Class 3B rode a yellow school bus to Sandy Cove Park for a class picnic. Beside the wooden hut, Miss Tan shared slices of cold watermelon. Everyone laughed aloud because a tiny orange crab scuttled quickly past their picnic mat!',
    questions: [
      { cat: 'WHO', question: 'Who shared cold watermelon slices with the class?', options: ['Miss Tan', 'A zookeeper', 'Grandpa Lee'], correctIndex: 0, clue: 'WHO asks for the person sharing watermelon in Sentence 2!' },
      { cat: 'WHAT', question: 'What scuttled quickly past their picnic mat?', options: ['A tiny orange crab', 'A giant elephant', 'A red helicopter'], correctIndex: 0, clue: 'WHAT asks for what moved past their mat!' },
      { cat: 'WHERE', question: 'Where did Class 3B share the watermelon?', options: ['Beside the wooden hut at Sandy Cove Park', 'In the science lab', 'At the train station'], correctIndex: 0, clue: 'WHERE looks for a place—check Sentence 2!' },
      { cat: 'WHEN', question: 'When did Class 3B go on their picnic?', options: ['Last Friday at ten o’clock', 'On Sunday midnight', 'Every Monday after dinner'], correctIndex: 0, clue: 'WHEN asks for a day and clock time!' },
      { cat: 'WHY', question: 'Why did everyone laugh aloud?', options: ['Because a tiny orange crab scuttled past their mat', 'Because they dropped their homework', 'Because the bus broke down'], correctIndex: 0, clue: 'WHY looks for the reason after "because"!' },
      { cat: 'HOW', question: 'How did Class 3B travel to Sandy Cove Park?', options: ['By riding a yellow school bus', 'By swimming across the sea', 'By taking an airplane'], correctIndex: 0, clue: 'HOW tells us how they travelled there!' },
    ],
  },
  {
    taskId: 'cs2-b3',
    num: 3,
    title: 'Board 3 · Birthday Celebration',
    islandEmoji: '🎂',
    themeBg: 'linear-gradient(135deg, #312e81 0%, #6d28d9 60%, #db2777 100%)',
    accent: '#7c3aed',
    passage:
      'In the evening, Noah rode his blue bicycle to Grandma’s bakery kitchen for Grandpa’s birthday party. Around the round oak table, Grandma placed a glowing strawberry cake. Everyone whispered softly at first because Grandpa was taking a short nap upstairs!',
    questions: [
      { cat: 'WHO', question: 'Who placed a glowing strawberry cake on the table?', options: ['Grandma', 'Noah’s teacher', 'A postman'], correctIndex: 0, clue: 'WHO asks for the person placing the cake!' },
      { cat: 'WHAT', question: 'What kind of cake was placed on the round oak table?', options: ['A glowing strawberry cake', 'A salty cheese pie', 'A plain biscuit'], correctIndex: 0, clue: 'WHAT asks about the birthday cake in Sentence 2!' },
      { cat: 'WHERE', question: 'Where did Grandma place the cake?', options: ['Around the round oak table in her kitchen', 'Under a park slide', 'Inside a school locker'], correctIndex: 0, clue: 'WHERE asks for the location!' },
      { cat: 'WHEN', question: 'When did Noah arrive for the birthday party?', options: ['In the evening', 'Early at sunrise', 'At Tuesday lunchtime'], correctIndex: 0, clue: 'WHEN asks for the time of day!' },
      { cat: 'WHY', question: 'Why did everyone whisper softly at first?', options: ['Because Grandpa was taking a short nap upstairs', 'Because they forgot the words to the song', 'Because the kitchen was too noisy outside'], correctIndex: 0, clue: 'WHY points to Grandpa napping upstairs!' },
      { cat: 'HOW', question: 'How did Noah travel to Grandma’s kitchen?', options: ['He rode his blue bicycle', 'He flew in a rocket', 'He sailed on a ferry'], correctIndex: 0, clue: 'HOW tells us how Noah got there!' },
    ],
  },
];

export const CS2WhWheelRaceSim: React.FC<CS2WhWheelRaceSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [boardIdx, setBoardIdx] = useState(0);
  const [wheelDeg, setWheelDeg] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [activeCat, setActiveCat] = useState<WhCat | null>(null);
  const [solvedCats, setSolvedCats] = useState<WhCat[]>([]);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const board = BOARDS[boardIdx];
  const currentQuestion = activeCat ? board.questions.find((q) => q.cat === activeCat) : null;
  const gemsCollected = solvedCats.length;
  const boardWon = gemsCollected === 6;

  const switchBoard = (idx: number) => {
    setBoardIdx(idx);
    setActiveCat(null);
    setSolvedCats([]);
    setPickedOption(null);
    setFeedback(null);
    setSpinning(false);
  };

  const handleSpinWheel = () => {
    if (spinning || boardWon) return;
    const remaining = SLICE_CONFIG.filter((s) => !solvedCats.includes(s.cat));
    if (remaining.length === 0) return;

    const targetSlice = remaining[Math.floor(Math.random() * remaining.length)];
    // Spin at least 2 full turns + align slice under top needle (270deg / top center = 0 offset adjustment)
    const targetMod = (360 - targetSlice.angle) % 360;
    const currentMod = wheelDeg % 360;
    const delta = ((targetMod - currentMod + 360) % 360) + 720;

    setSpinning(true);
    setPickedOption(null);
    setFeedback(null);
    setWheelDeg((d) => d + delta);

    setTimeout(() => {
      setSpinning(false);
      setActiveCat(targetSlice.cat);
      const q = board.questions.find((item) => item.cat === targetSlice.cat);
      if (q) speech.speak(`${q.cat} question! ${q.question}`);
    }, 950);
  };

  const handleAnswer = (idx: number) => {
    if (!currentQuestion) return;
    setPickedOption(idx);

    if (idx === currentQuestion.correctIndex) {
      if (!solvedCats.includes(currentQuestion.cat)) {
        const nextSolved = [...solvedCats, currentQuestion.cat];
        setSolvedCats(nextSolved);
        const msg =
          nextSolved.length === 6
            ? `Treasure Unlocked! You reached the Finish Chest on ${board.title}!`
            : `Great answer! Your avatar leaps forward to Treasure Space ${nextSolved.length}/6! Spin again!`;
        setFeedback({ ok: true, text: msg });
        speech.speak(msg);
        if (nextSolved.length === 6) {
          onTaskSolved(board.taskId);
        }
      }
    } else {
      const clueMsg = `Not quite! ${currentQuestion.clue}`;
      setFeedback({ ok: false, text: clueMsg });
      speech.speak(clueMsg);
    }
  };

  return (
    <div className="sim-card animate-pop" style={{ maxWidth: '960px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: board.accent, background: '#f0fdfa' }}>
            <Sparkles size={12} />
            <span>PHASE 3 · SIMULATION — TREASURE ISLAND RACE</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>WH-Wheel Trivia Race</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() => speech.speak(board.passage)}
        >
          <Volume2 size={16} />
          <span>Read Passage</span>
        </button>
      </div>

      {/* 3 Island Board Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {BOARDS.map((b, idx) => {
          const solved = completedTaskIds.includes(b.taskId);
          const active = idx === boardIdx;
          return (
            <button
              key={b.taskId}
              type="button"
              onClick={() => {
                sfx.pop();
                switchBoard(idx);
              }}
              style={{
                padding: '9px 14px',
                borderRadius: '12px',
                border: active ? `2px solid ${b.accent}` : '1.5px solid var(--color-line)',
                background: active ? '#f0fdfa' : solved ? '#dcfce7' : '#ffffff',
                color: active ? b.accent : solved ? '#166534' : 'var(--color-ink)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13.5px',
                cursor: 'pointer',
              }}
            >
              {solved ? '🏆 ' : `${b.islandEmoji} `}{b.title}
            </button>
          );
        })}
      </div>

      {/* Treasure Island Board Path */}
      <div
        style={{
          borderRadius: '22px',
          background: board.themeBg,
          color: '#ffffff',
          padding: '18px',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Map size={17} />ISLAND TRAIL PROGRESS: {gemsCollected}/6 WH-GEMS COLLECTED
          </div>
          <div style={{ fontSize: '13px', fontWeight: 700, opacity: 0.92 }}>
            Spin the Wheel → Answer → Race to the Treasure Chest!
          </div>
        </div>

        {/* 7 Stepping Stones: Start (0) -> 6 Spaces (6 = Chest) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', alignItems: 'center' }}>
          {[0, 1, 2, 3, 4, 5, 6].map((step) => {
            const avatarHere = gemsCollected === step;
            const passed = gemsCollected > step;
            const isFinish = step === 6;
            return (
              <div
                key={step}
                style={{
                  borderRadius: '14px',
                  padding: '10px 4px',
                  textAlign: 'center',
                  border: avatarHere ? '2.5px solid #fde047' : '1.5px solid rgba(255,255,255,0.28)',
                  background: passed || avatarHere ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.08)',
                }}
              >
                <div
                  className={avatarHere ? 'gm-float-slow' : isFinish ? 'gm-sparkle' : undefined}
                  style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '28px' }}
                >
                  {avatarHere ? <Compass size={24} color="#fde047" /> : isFinish ? <Gem size={22} color="#67e8f9" /> : passed ? <Star size={20} fill="#fde047" color="#fde047" /> : <MapPin size={18} color="#e2e8f0" />}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', fontWeight: 800 }}>
                  {step === 0 ? 'START' : isFinish ? 'CHEST' : `STEP ${step}`}
                </div>
              </div>
            );
          })}
        </div>

        {/* Themed Island Passage */}
        <div
          style={{
            marginTop: '14px',
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: '16px',
            padding: '14px 16px',
            fontSize: '15.5px',
            lineHeight: 1.7,
            fontWeight: 500,
          }}
        >
          <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginRight: '6px' }}><BookOpen size={15} color={board.accent} />Island Story Clue:</strong> {board.passage}
        </div>
      </div>

      {/* Wheel + Active Question Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '18px', alignItems: 'start', marginBottom: '18px' }}>
        {/* Animated Spinning Wheel Column */}
        <div
          style={{
            background: '#f8fafc',
            borderRadius: '20px',
            border: '2px solid #cbd5e1',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '14px', color: '#334155' }}>
            🎡 SPIN THE WH-QUESTION WHEEL
          </div>

          <div style={{ position: 'relative', width: '220px', height: '220px' }}>
            {/* Top Pointer Triangle */}
            <div
              style={{
                position: 'absolute',
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 5,
                fontSize: '22px',
                lineHeight: 1,
              }}
            >
              🔻
            </div>

            <svg
              viewBox="0 0 200 200"
              width="220"
              height="220"
              style={{
                transform: `rotate(${wheelDeg}deg)`,
                transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {SLICE_CONFIG.map((s, idx) => {
                const startRad = ((idx * 60 - 90) * Math.PI) / 180;
                const endRad = (((idx + 1) * 60 - 90) * Math.PI) / 180;
                const x1 = 100 + 92 * Math.cos(startRad);
                const y1 = 100 + 92 * Math.sin(startRad);
                const x2 = 100 + 92 * Math.cos(endRad);
                const y2 = 100 + 92 * Math.sin(endRad);
                const midRad = (((idx * 60 + 30) - 90) * Math.PI) / 180;
                const tx = 100 + 58 * Math.cos(midRad);
                const ty = 100 + 58 * Math.sin(midRad);
                const solved = solvedCats.includes(s.cat);
                return (
                  <g key={s.cat}>
                    <path
                      d={`M100 100 L${x1} ${y1} A92 92 0 0 1 ${x2} ${y2} Z`}
                      fill={solved ? '#94a3b8' : s.color}
                      stroke="#ffffff"
                      strokeWidth="3"
                    />
                    <text
                      x={tx}
                      y={ty + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontWeight="800"
                      fontSize="12"
                    >
                      {solved ? '✓' : s.cat}
                    </text>
                  </g>
                );
              })}
              <circle cx="100" cy="100" r="22" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
              <text x="100" y="105" textAnchor="middle" fill="#1e293b" fontWeight="800" fontSize="13">
                WH
              </text>
            </svg>
          </div>

          <button
            type="button"
            className="btn-main"
            disabled={spinning || boardWon}
            onClick={handleSpinWheel}
          >
            <Trophy size={16} />
            <span>{boardWon ? 'Board Complete!' : spinning ? 'Spinning...' : 'Spin Question Wheel!'}</span>
          </button>
        </div>

        {/* Question Card Controlled by Wheel */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '20px',
            border: '2px solid #cbd5e1',
            padding: '18px',
            minHeight: '290px',
          }}
        >
          {!currentQuestion ? (
            <div style={{ textAlign: 'center', padding: '40px 14px', color: '#475569' }}>
              <div style={{ fontSize: '42px', marginBottom: '10px' }}>{board.islandEmoji}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '18px', color: '#0f172a', marginBottom: '6px' }}>
                Ready to Race?
              </div>
              <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.55 }}>
                Click <strong>Spin Question Wheel!</strong> on the left to randomly land on a WH-category (Who, What, Where, When, Why, or How)!
              </p>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '12px',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: '#dbeafe',
                    color: '#1e40af',
                  }}
                >
                  WHEEL LANDED ON: {currentQuestion.cat}
                </span>
              </div>

              <h3 style={{ margin: '0 0 12px', fontSize: '18.5px', fontWeight: 800 }}>
                {currentQuestion.question}
              </h3>

              <div style={{ display: 'grid', gap: '9px' }}>
                {currentQuestion.options.map((opt, idx) => {
                  const selected = pickedOption === idx;
                  const right = idx === currentQuestion.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswer(idx)}
                      style={{
                        textAlign: 'left',
                        padding: '11px 13px',
                        borderRadius: '12px',
                        border: selected
                          ? right
                            ? '2px solid #16a34a'
                            : '2px solid #dc2626'
                          : '1.5px solid #cbd5e1',
                        background: selected ? (right ? '#dcfce7' : '#fee2e2') : '#f8fafc',
                        fontWeight: 700,
                        fontSize: '14.5px',
                        cursor: 'pointer',
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {feedback && (
                <div
                  className="animate-pop"
                  style={{
                    marginTop: '12px',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    background: feedback.ok ? '#dcfce7' : '#fef3c7',
                    color: feedback.ok ? '#166534' : '#92400e',
                    fontWeight: 700,
                    fontSize: '13.5px',
                  }}
                >
                  {feedback.ok ? <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> : <Lightbulb size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />}
                  {feedback.text}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Finish Line & Full Lesson Completion Banner */}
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
                <span>TREASURE ISLAND CHAMPION!</span>
              </div>
              <h3 style={{ margin: '2px 0 4px', fontSize: '20px', fontWeight: 800 }}>
                All 3 WH-Wheel Islands Conquered!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155', fontWeight: 600 }}>
                You answered Who, What, Where, When, Why, and How across Zoo Adventure, School Picnic, and Birthday Celebration!
              </p>
            </div>
          </div>

          <button type="button" className="btn-outline" onClick={() => switchBoard(0)}>
            <RotateCcw size={15} />
            <span>Replay Boards</span>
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
