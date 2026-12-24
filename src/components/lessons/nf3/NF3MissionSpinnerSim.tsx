import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BarChart3, BookOpen, Compass, Flame, Megaphone, Package, Pause, Play, RotateCcw, Sparkles, Theater, Timer, Volume2, Zap } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { PurposePortalSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface NF3MissionSpinnerSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

type PurposeType = 'inform' | 'entertain' | 'persuade';

interface SnippetCard {
  id: string;
  level: 1 | 2 | 3;
  emoji?: string;
  text: string;
  purpose: PurposeType;
  hint: string;
}

const SNIPPETS: SnippetCard[] = [
  // Level 1: Simple examples with pictures (4)
  { id: 's1', level: 1, emoji: '🐘', text: 'Elephants are the largest land animals and use their trunks to drink water.', purpose: 'inform', hint: 'This gives real facts about elephants—that means INFORM!' },
  { id: 's2', level: 1, emoji: '🐸', text: 'Freddy Frog wore tiny polka-dot boots and hopped across the moonlit pond!', purpose: 'entertain', hint: 'A frog wearing boots is a funny story—that means ENTERTAIN!' },
  { id: 's3', level: 1, emoji: '🥗', text: 'Eat fresh rainbow veggies every day to power up your body!', purpose: 'persuade', hint: 'It encourages you to do something healthy—that means PERSUADE!' },
  { id: 's4', level: 1, emoji: '🦈', text: 'Most sharks have several rows of sharp teeth and live in saltwater oceans.', purpose: 'inform', hint: 'This teaches true science facts about sharks—INFORM!' },

  // Level 2: Short text snippets without picture clues (4)
  { id: 's5', level: 2, text: 'Professor Squirrel accidentally baked a giant acorn pie bigger than his treehouse!', purpose: 'entertain', hint: 'A silly fictional character baking a giant pie is meant to ENTERTAIN!' },
  { id: 's6', level: 2, text: 'Join the Saturday Beach Clean-Up! Bring a friend and help save sea turtles today!', purpose: 'persuade', hint: '"Join... help save today!" tries to convince readers to take action—PERSUADE!' },
  { id: 's7', level: 2, text: 'Butterflies taste sweet flower nectar using tiny sensors on their feet.', purpose: 'inform', hint: 'This teaches a real biology fact about butterflies—INFORM!' },
  { id: 's8', level: 2, text: 'Every student should read for twenty minutes daily—visit our library and borrow a book now!', purpose: 'persuade', hint: 'Words like "should" and "borrow a book now!" persuade readers!' },

  // Level 3: Mixed examples with more challenging wording (4) => 12 total!
  { id: 's9', level: 3, text: 'Switch off unused classroom fans before recess to conserve energy and protect Earth’s future!', purpose: 'persuade', hint: 'It urges readers to save energy for a better future—PERSUADE!' },
  { id: 's10', level: 3, text: 'Rainbows form when sunlight bends and reflects inside millions of tiny raindrops in the air.', purpose: 'inform', hint: 'Explaining how rainbows form in nature is real science—INFORM!' },
  { id: 's11', level: 3, text: 'As the wizard’s broomstick sneezed sparks, three teacups began dancing a waltz across the shelf!', purpose: 'entertain', hint: 'Dancing teacups and magic broomsticks are imaginative storytelling—ENTERTAIN!' },
  { id: 's12', level: 3, text: 'Adopt a shelter puppy this weekend—give a gentle friend a loving forever home!', purpose: 'persuade', hint: 'Encouraging people to adopt a puppy is a persuasive call to action—PERSUADE!' },
];

const PORTALS: { id: PurposeType; label: string; emoji: string; color: string; glow: string }[] = [
  { id: 'inform', label: 'INFORM', emoji: '📘', color: '#0284c7', glow: '0 0 22px rgba(2,132,199,0.5)' },
  { id: 'entertain', label: 'ENTERTAIN', emoji: '🎭', color: '#be185d', glow: '0 0 22px rgba(190,24,93,0.5)' },
  { id: 'persuade', label: 'PERSUADE', emoji: '📣', color: '#b45309', glow: '0 0 22px rgba(180,83,9,0.5)' },
];

export const NF3MissionSpinnerSim: React.FC<NF3MissionSpinnerSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [level, setLevel] = useState<1 | 2 | 3>(1);
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [beltPos, setBeltPos] = useState(8); // 8..82%
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [sortedCounts, setSortedCounts] = useState<Record<PurposeType, number>>({ inform: 0, entertain: 0, persuade: 0 });
  const [mistakes, setMistakes] = useState(0);
  const [glowPortal, setGlowPortal] = useState<PurposeType | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const levelSnippets = SNIPPETS.filter((s) => s.level === level);
  const activeSnippet = levelSnippets[snippetIdx];
  const levelTaskId = `nf3-r${level}`;
  const allLevelsDone = [1, 2, 3].every((l) => completedTaskIds.includes(`nf3-r${l}`)) || (level === 3 && !activeSnippet);

  // Conveyor belt motion + timer
  useEffect(() => {
    if (paused || !activeSnippet) return;

    const speedPerTick = level === 1 ? 0.55 : level === 2 ? 0.8 : 1.05;
    const beltTimer = window.setInterval(() => {
      setBeltPos((p) => (p >= 82 ? 8 : p + speedPerTick));
    }, 60);

    const clock = window.setInterval(() => {
      setElapsedSec((t) => t + 1);
    }, 1000);

    return () => {
      window.clearInterval(beltTimer);
      window.clearInterval(clock);
    };
  }, [paused, level, activeSnippet]);

  const switchLevel = (lvl: 1 | 2 | 3) => {
    setLevel(lvl);
    setSnippetIdx(0);
    setBeltPos(8);
    setPaused(false);
    setFeedback(null);
  };

  const handleSort = (chosenPortal: PurposeType) => {
    if (!activeSnippet) return;

    if (chosenPortal === activeSnippet.purpose) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setScore((s) => s + 25 + combo * 5);
      setSortedCounts((prev) => ({ ...prev, [chosenPortal]: prev[chosenPortal] + 1 }));
      setGlowPortal(chosenPortal);
      window.setTimeout(() => setGlowPortal(null), 500);
      setPaused(false);
      setBeltPos(8);

      const nextIdx = snippetIdx + 1;
      if (nextIdx >= levelSnippets.length) {
        sfx.fanfare();
        onTaskSolved(levelTaskId);
        const msg = `🎉 Level ${level} Cleared! Ready for ${level < 3 ? `Level ${level + 1}` : 'your Mission Report'}!`;
        setFeedback({ ok: true, msg });
        speech.speak(`Level ${level} cleared!`);
        if (level < 3) {
          setLevel((l) => (l + 1) as 1 | 2 | 3);
          setSnippetIdx(0);
        } else {
          setSnippetIdx(nextIdx); // triggers end report
        }
      } else {
        sfx.combo(nextCombo);
        setSnippetIdx(nextIdx);
        setFeedback({ ok: true, msg: `✨ Portal ${chosenPortal.toUpperCase()}! ${nextCombo >= 2 ? `${nextCombo}x Combo!` : 'Fast sorting!'}` });
      }
    } else {
      sfx.wrong();
      setCombo(0);
      setMistakes((m) => m + 1);
      setPaused(true);
      setFeedback({ ok: false, msg: `⏸️ Conveyor Paused! ${activeSnippet.hint}` });
      speech.speak(activeSnippet.hint);
    }
  };

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Arcade HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: 'linear-gradient(135deg, #1f5fbf, #be185d)', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <Compass size={16} />AUTHOR’S MISSION SPINNER
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#1f5fbf', background: '#dbeafe' }}>
            Level {level} / 3 {level === 1 ? '(Pictures)' : level === 2 ? '(Text Only)' : '(Fast Mixed)'}
          </span>
          {combo >= 2 && (
            <span className="progress-summary-pill" style={{ background: '#fef3c7', color: '#b45309' }}>
              <Flame size={15} />
              <span>{combo}x Combo!</span>
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="progress-summary-pill">
            <Timer size={15} />
            <span>{elapsedSec}s</span>
          </span>
          <span className="progress-summary-pill" style={{ background: '#ecfdf5', color: '#14532d' }}>
            <Zap size={15} fill="#16a34a" color="#16a34a" />
            <span>Score: {score}</span>
          </span>
        </div>
      </div>

      {/* Level Switcher */}
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {([1, 2, 3] as const).map((lvl) => {
            const done = completedTaskIds.includes(`nf3-r${lvl}`);
            const active = level === lvl;
            return (
              <button
                key={lvl}
                type="button"
                className="nav-pill-btn"
                style={{
                  background: active ? '#1f5fbf' : done ? 'var(--color-success-bg)' : undefined,
                  borderColor: active ? '#1f5fbf' : done ? 'var(--color-success-border)' : undefined,
                  color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
                }}
                onClick={() => switchLevel(lvl)}
              >
                {done ? `✓ Level ${lvl}` : `Level ${lvl}`}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 12px', fontSize: '13.5px' }} onClick={() => setPaused((p) => !p)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
            <span>{paused ? 'Resume Belt' : 'Pause Belt'}</span>
          </button>
          <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 12px', fontSize: '13.5px' }} onClick={() => switchLevel(level)}>
            <RotateCcw size={14} />
            <span>Restart Level</span>
          </button>
        </div>
      </div>

      {/* Conveyor Belt + 3 Portals */}
      {activeSnippet ? (
        <div
          style={{
            borderRadius: '24px',
            border: '3px solid #1e293b',
            background: 'linear-gradient(180deg, #0f172a 0%, #1e1b4b 100%)',
            padding: '20px',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          {/* Moving Conveyor Track */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700, color: '#cbd5e1', marginBottom: '8px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Package size={15} />Card {snippetIdx + 1} of {levelSnippets.length} — Drag or tap a portal below!</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>{paused ? <><Pause size={13} />PAUSED</> : <><Zap size={13} />MOVING</>}</span>
            </div>

            <div
              style={{
                position: 'relative',
                minHeight: '138px',
                borderRadius: '18px',
                background: 'repeating-linear-gradient(90deg, #334155 0px, #334155 24px, #1e293b 24px, #1e293b 48px)',
                border: '2px solid #475569',
                padding: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', activeSnippet.id)}
                style={{
                  transform: `translateX(${(beltPos - 45) * 0.45}%)`,
                  transition: 'transform 0.08s linear',
                  maxWidth: '520px',
                  width: '100%',
                  background: '#fff9ee',
                  color: '#1b1238',
                  borderRadius: '18px',
                  border: '3px solid #ffc83d',
                  padding: '14px 18px',
                  boxShadow: '0 12px 26px rgba(0,0,0,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'grab',
                }}
              >
                {activeSnippet.emoji && <span style={{ fontSize: '34px', flexShrink: 0 }}>{activeSnippet.emoji}</span>}
                <p style={{ margin: 0, fontSize: '16.5px', fontWeight: 700, flex: 1 }}>“{activeSnippet.text}”</p>
                <button
                  type="button"
                  className="para-speak-btn"
                  onClick={() => speech.speak(activeSnippet.text)}
                  title="Read snippet aloud"
                >
                  <Volume2 size={15} />
                </button>
              </div>
            </div>
            <div className={`gm-conveyor-track ${paused ? 'gm-conveyor-track--paused' : ''}`} style={{ marginTop: '8px' }} aria-hidden="true" />
          </div>

          {/* 3 Glowing Spinning Vortex Drop/Tap Portals */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
            {PORTALS.map((portal) => {
              const glowing = glowPortal === portal.id;
              return (
                <button
                  key={portal.id}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleSort(portal.id);
                  }}
                  onClick={() => handleSort(portal.id)}
                  style={{
                    padding: '16px 14px',
                    borderRadius: '20px',
                    border: `3px solid ${glowing ? '#4ade80' : portal.color}`,
                    background: glowing ? 'rgba(34, 197, 94, 0.25)' : 'rgba(255,255,255,0.08)',
                    boxShadow: glowing ? '0 0 28px rgba(74, 222, 128, 0.7)' : portal.glow,
                    color: '#ffffff',
                    textAlign: 'center',
                    transition: 'all 0.18s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <PurposePortalSvg color={glowing ? '#4ade80' : portal.color} emoji={portal.emoji} label={portal.label} />
                  <div style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '4px' }}>Drop or Tap Portal</div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="surface-card animate-pop" style={{ padding: '22px', background: '#f0f9ff', border: '2.5px solid #38bdf8' }}>
          <h3 style={{ fontSize: '21px', fontWeight: 800, marginBottom: '10px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><BarChart3 size={22} color="#1f5fbf" />End-of-Game Mission Report</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px' }}>
            <div className="concept-chip-card"><strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><BookOpen size={15} color="#0284c7" />Inform Sorted:</strong> {sortedCounts.inform}</div>
            <div className="concept-chip-card"><strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Theater size={15} color="#be185d" />Entertain Sorted:</strong> {sortedCounts.entertain}</div>
            <div className="concept-chip-card"><strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Megaphone size={15} color="#b45309" />Persuade Sorted:</strong> {sortedCounts.persuade}</div>
            <div className="concept-chip-card"><strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Zap size={15} color="#16a34a" />Total Score:</strong> {score} ({mistakes} hints used)</div>
          </div>
        </div>
      )}

      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ marginTop: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <span>{feedback.msg}</span>
          {paused && activeSnippet && (
            <button type="button" className="btn-outline" style={{ minHeight: '34px', padding: '4px 12px', fontSize: '13px', background: '#fff' }} onClick={() => setPaused(false)}>
              <Play size={13} />
              <span>Resume Conveyor</span>
            </button>
          )}
        </div>
      )}

      {(lessonCompleted || allLevelsDone) && (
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
                <span>MISSION COMPLETE · AUTHOR PURPOSE MASTER!</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Awesome Sorting! You completed “Identifying the Purpose of a Text”!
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
