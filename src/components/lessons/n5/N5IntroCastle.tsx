import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, KeyRound, Lock, LockOpen, Play, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface N5IntroCastleProps {
  onNextPhase: () => void;
}

const CASTLE_DOORS = [
  {
    id: 'door-plant',
    problemTitle: 'Problem: A plant is dry.',
    problemEmoji: '🥀',
    solutionTitle: 'Water the plant.',
    solutionEmoji: '🚿',
    options: [
      { id: 'o1', label: '🚿 Water the plant with fresh water', isCorrect: true },
      { id: 'o2', label: '🎸 Play loud music to the pot', isCorrect: false },
      { id: 'o3', label: '🧊 Put the plant inside a freezer', isCorrect: false },
    ],
    explanation: 'Dry soil means the plant is thirsty—watering the plant gives its roots moisture to stand tall again!',
  },
  {
    id: 'door-pencil',
    problemTitle: 'Problem: A pencil breaks.',
    problemEmoji: '✏️',
    solutionTitle: 'Sharpen it or use another pencil.',
    solutionEmoji: '🖊️',
    options: [
      { id: 'o1', label: '🖍️ Sharpen it or use another pencil', isCorrect: true },
      { id: 'o2', label: '🍞 Put butter on the broken tip', isCorrect: false },
      { id: 'o3', label: '🙈 Hide your notebook under the chair', isCorrect: false },
    ],
    explanation: 'Sharpening the broken pencil (or picking another pencil) fixes the problem right away so you can keep writing!',
  },
];

const DISCOVER_CARDS = [
  {
    id: 'p1',
    problem: '☔ Problem: It starts raining while Maya is walking to school without a raincoat.',
    options: [
      { id: 's1', text: 'Open a spare umbrella or wait under a sheltered walkway', ok: true },
      { id: 's2', text: 'Put on swimming goggles and lie in a puddle', ok: false },
    ],
    feedback: 'Opening a spare umbrella or stepping under shelter keeps Maya dry and safe!',
  },
  {
    id: 'p2',
    problem: '🥛 Problem: Leo accidentally knocks over a glass of milk on the kitchen table.',
    options: [
      { id: 's1', text: 'Grab a clean cloth or paper towels and wipe it up', ok: true },
      { id: 's2', text: 'Pour more milk onto the floor', ok: false },
    ],
    feedback: 'Wiping it up with a cloth cleans the spill neatly before it drips!',
  },
];

export const N5IntroCastle: React.FC<N5IntroCastleProps> = ({ onNextPhase }) => {
  const [unlockedDoors, setUnlockedDoors] = useState<string[]>([]);
  const [activeDoorId, setActiveDoorId] = useState<string>('door-plant');
  const [doorFeedback, setDoorFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [cardPicks, setCardPicks] = useState<Record<string, string>>({});

  const activeDoor = CASTLE_DOORS.find((d) => d.id === activeDoorId) ?? CASTLE_DOORS[0];

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#be185d', background: '#fce7f3' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE PROBLEM-SOLVING ADVENTURE</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>The Animated Puzzle Castle</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Problem-Solving Adventure! A Problem is something that goes wrong. A Solution is the action taken to fix the problem. For example, if a plant is dry, the solution is to water the plant. If a pencil breaks, sharpen it or use another pencil! Unlock the puzzle castle doors below!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Definitions */}
      <div className="concept-chips-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', marginTop: 0 }}>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #b45309' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>⚠️</div>
          <h3 style={{ fontSize: '17px', fontWeight: 800 }}>Problem</h3>
          <p style={{ margin: '4px 0 0', fontSize: '15px', color: 'var(--color-muted)' }}>
            Something that <strong>goes wrong</strong> or makes a difficulty for a character.
          </p>
        </div>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #1b7f3b' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>🗝️</div>
          <h3 style={{ fontSize: '17px', fontWeight: 800 }}>Solution</h3>
          <p style={{ margin: '4px 0 0', fontSize: '15px', color: 'var(--color-muted)' }}>
            The <strong>action taken to fix</strong> the problem and make things better.
          </p>
        </div>
      </div>

      {/* Animated Puzzle Castle with Locked Doors */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #6a3cf0',
          background: 'linear-gradient(180deg, #312e81 0%, #4c1d95 55%, #ede9fe 55%, #f5f3ff 100%)',
          padding: '20px',
          margin: '18px 0',
          boxShadow: '0 18px 36px -14px rgba(42, 15, 99, 0.35)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <span style={{ background: '#ffc83d', color: '#1b1238', borderRadius: '999px', padding: '4px 14px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            🏰 PUZZLE CASTLE · UNLOCK BOTH EVERYDAY DOORS
          </span>
          <span style={{ color: '#fef08a', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800 }}>
            Unlocked: {unlockedDoors.length} / {CASTLE_DOORS.length} Doors
          </span>
        </div>

        {/* Two Castle Doors */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '16px' }}>
          {CASTLE_DOORS.map((door) => {
            const unlocked = unlockedDoors.includes(door.id);
            const active = activeDoorId === door.id;
            return (
              <button
                key={door.id}
                type="button"
                onClick={() => {
                  setActiveDoorId(door.id);
                  setDoorFeedback(null);
                  speech.speak(door.problemTitle);
                }}
                style={{
                  textAlign: 'left',
                  borderRadius: '24px 24px 12px 12px',
                  border: active ? '3px solid #ffc83d' : unlocked ? '2.5px solid #1b7f3b' : '2px solid #c9b8ff',
                  background: unlocked ? '#ecfdf5' : '#fff9ee',
                  padding: '16px',
                  boxShadow: '0 10px 22px rgba(27, 18, 56, 0.2)',
                  transition: 'transform 0.18s ease',
                  transform: active ? 'translateY(-3px)' : undefined,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '30px' }}>{door.problemEmoji}</span>
                  {unlocked ? <LockOpen size={22} color="#1b7f3b" /> : <Lock size={22} color="#b45309" />}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15.5px', fontWeight: 800, color: '#1b1238' }}>
                  {door.problemTitle}
                </div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, color: unlocked ? '#1b7f3b' : '#be185d', marginTop: '4px' }}>
                  {unlocked ? `✓ Solved: ${door.solutionEmoji} ${door.solutionTitle}` : '🔒 Locked — Tap to pick solution key'}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Door Key Selector */}
        <div style={{ background: '#ffffff', borderRadius: '18px', padding: '16px', border: '2px solid #c9b8ff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#2a0f63' }}>
            <KeyRound size={18} color="#be185d" />
            <span>Choose the Solution Key for: {activeDoor.problemTitle}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {activeDoor.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="btn-option"
                onClick={() => {
                  if (opt.isCorrect) {
                    if (!unlockedDoors.includes(activeDoor.id)) {
                      setUnlockedDoors((prev) => [...prev, activeDoor.id]);
                    }
                    setDoorFeedback({ ok: true, msg: `🔓 Door Unlocked! ${activeDoor.explanation}` });
                    speech.speak(`Door unlocked! ${activeDoor.explanation}`);
                  } else {
                    setDoorFeedback({ ok: false, msg: 'Boing! That silly key does not fix the problem—try the real solution!' });
                    speech.speak('Boing! That key does not fix the problem. Try another!');
                  }
                }}
              >
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          {doorFeedback && (
            <div className={`feedback-banner ${doorFeedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
              {doorFeedback.msg}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Activity: Match Problem Cards */}
      <div style={{ background: '#f7f4ff', border: '2px solid #d9cffb', borderRadius: '20px', padding: '18px 20px', marginBottom: '20px' }}>
        <div className="eyebrow-pill" style={{ color: '#be185d', background: '#fce7f3' }}>🎯 Problem Card Match</div>
        <h3 style={{ fontSize: '19px', fontWeight: 800, marginBottom: '12px' }}>
          Discover the Best Solution for Each Problem Card
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '14px' }}>
          {DISCOVER_CARDS.map((card) => {
            const pick = cardPicks[card.id];
            const pickedOpt = card.options.find((o) => o.id === pick);
            return (
              <div key={card.id} style={{ background: '#ffffff', borderRadius: '16px', padding: '14px', border: '1.5px solid var(--color-line)' }}>
                <p style={{ margin: '0 0 10px', fontWeight: 800, fontSize: '15.5px' }}>{card.problem}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {card.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`btn-option ${pick === opt.id ? (opt.ok ? 'btn-option--correct' : 'btn-option--wrong') : ''}`}
                      style={{ padding: '9px 12px', fontSize: '14.5px' }}
                      onClick={() => {
                        setCardPicks((prev) => ({ ...prev, [card.id]: opt.id }));
                        speech.speak(opt.ok ? card.feedback : 'Oops! That would make the problem worse—try the helpful solution!');
                      }}
                    >
                      <span>{opt.text}</span>
                      {pick === opt.id && opt.ok && <CheckCircle2 size={16} />}
                    </button>
                  ))}
                </div>
                {pickedOpt && (
                  <div className={`feedback-banner ${pickedOpt.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ fontSize: '13.5px', padding: '8px 10px' }}>
                    {pickedOpt.ok ? card.feedback : 'Not quite! Pick the action that truly fixes the problem.'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Story (“The Broken Birdhouse”)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
