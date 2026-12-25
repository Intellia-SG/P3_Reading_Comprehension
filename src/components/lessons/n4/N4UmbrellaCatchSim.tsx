import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, ChevronLeft, ChevronRight, Cloud, Droplets, Flame, Pause, Play, RotateCcw, Sparkles, Star, Umbrella, Zap } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { UmbrellaHeroSvg, UmbrellaSkyBackdrop } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface N4UmbrellaCatchSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface DropDef {
  id: string;
  text: string;
  emoji: string;
  isSupportingDetail: boolean;
  whySupports: string;
}

interface UmbrellaOption {
  id: string;
  text: string;
  isCorrectMainIdea: boolean;
  wrongReason: string;
}

interface CatchRound {
  taskId: string;
  roundNum: number;
  topic: string;
  speedPxPerSec: number;
  umbrellas: UmbrellaOption[];
  raindrops: DropDef[];
}

const CATCH_ROUNDS: CatchRound[] = [
  {
    taskId: 'n4-r1',
    roundNum: 1,
    topic: 'Bees',
    speedPxPerSec: 34,
    umbrellas: [
      { id: 'u1-c', text: 'Bees live only in water.', isCorrectMainIdea: false, wrongReason: 'Bees fly in the air and live in hives, not underwater!' },
      { id: 'u1-b', text: 'Bees are colourful toys.', isCorrectMainIdea: false, wrongReason: 'Bees are living insects, not plastic toys!' },
      { id: 'u1-a', text: 'Bees are important insects.', isCorrectMainIdea: true, wrongReason: '' },
    ],
    raindrops: [
      { id: 'b1', text: 'Bees help pollinate flowers.', emoji: '🌸', isSupportingDetail: true, whySupports: 'Pollinating flowers helps fruit and plants grow!' },
      { id: 'b2', text: 'Bees produce honey.', emoji: '🍯', isSupportingDetail: true, whySupports: 'Producing honey shows why bees are helpful!' },
      { id: 'b3', text: 'Bees live in colonies.', emoji: '🐝', isSupportingDetail: true, whySupports: 'Living together in colonies helps bees build hives and work!' },
      { id: 'b4', text: 'Cars have four rubber tyres.', emoji: '🚗', isSupportingDetail: false, whySupports: 'That detail is about cars, not bees!' },
    ],
  },
  {
    taskId: 'n4-r2',
    roundNum: 2,
    topic: 'Healthy Eating',
    speedPxPerSec: 44,
    umbrellas: [
      { id: 'u2-a', text: 'Healthy eating keeps our body strong.', isCorrectMainIdea: true, wrongReason: '' },
      { id: 'u2-c', text: 'People should never drink water.', isCorrectMainIdea: false, wrongReason: 'Drinking clean water is super important for health!' },
      { id: 'u2-b', text: 'All healthy food must be blue.', isCorrectMainIdea: false, wrongReason: 'Healthy fruits and vegetables come in every colour!' },
    ],
    raindrops: [
      { id: 'h1', text: 'Fruits & veggies give vitamins.', emoji: '🥦', isSupportingDetail: true, whySupports: 'Vitamins help keep your body healthy and strong!' },
      { id: 'h2', text: 'Water keeps our body fresh.', emoji: '💧', isSupportingDetail: true, whySupports: 'Water helps our body work well all day!' },
      { id: 'h3', text: 'Whole grains give energy.', emoji: '🥣', isSupportingDetail: true, whySupports: 'Energy from healthy grains helps us learn and play!' },
      { id: 'h4', text: 'Eating only candy every meal.', emoji: '🍭', isSupportingDetail: false, whySupports: 'Too much candy does not keep our body strong!' },
    ],
  },
  {
    taskId: 'n4-r3',
    roundNum: 3,
    topic: 'Protecting the Environment',
    speedPxPerSec: 54,
    umbrellas: [
      { id: 'u3-b', text: 'Throwing litter in rivers helps fish.', isCorrectMainIdea: false, wrongReason: 'Litter harms fish and pollutes clean water!' },
      { id: 'u3-a', text: 'Small actions help protect our Earth.', isCorrectMainIdea: true, wrongReason: '' },
      { id: 'u3-c', text: 'Trees grow best without sunlight.', isCorrectMainIdea: false, wrongReason: 'Green trees need sunlight to survive and make clean air!' },
    ],
    raindrops: [
      { id: 'e1', text: 'Recycling paper saves trees.', emoji: '♻️', isSupportingDetail: true, whySupports: 'Saving trees directly helps protect our Earth!' },
      { id: 'e2', text: 'Turning off lights saves energy.', emoji: '💡', isSupportingDetail: true, whySupports: 'Saving electricity protects Earth’s resources!' },
      { id: 'e3', text: 'Planting trees cleans the air.', emoji: '🌳', isSupportingDetail: true, whySupports: 'Trees give fresh oxygen and shelter wildlife!' },
      { id: 'e4', text: 'Leaving taps running all day.', emoji: '🚰', isSupportingDetail: false, whySupports: 'Wasting water hurts the environment instead of protecting it!' },
    ],
  },
];

interface ActiveFallingDrop {
  instanceId: string;
  def: DropDef;
  xPercent: number;
  yPx: number;
}

export const N4UmbrellaCatchSim: React.FC<N4UmbrellaCatchSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedUmbrellaId, setSelectedUmbrellaId] = useState<string | null>(null);
  const [playerX, setPlayerX] = useState(50); // 10..90%
  const [caughtIds, setCaughtIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [paused, setPaused] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [fallingDrops, setFallingDrops] = useState<ActiveFallingDrop[]>([]);

  const skyRef = useRef<HTMLDivElement | null>(null);
  const spawnCounterRef = useRef(0);
  const playerXRef = useRef(playerX);
  playerXRef.current = playerX;
  const dropsRef = useRef<ActiveFallingDrop[]>([]);
  const caughtIdsRef = useRef<string[]>([]);
  caughtIdsRef.current = caughtIds;

  const round = CATCH_ROUNDS[roundIdx];
  const targetDrops = round.raindrops.filter((d) => d.isSupportingDetail);
  const activeUmbrella = round.umbrellas.find((u) => u.id === selectedUmbrellaId);
  const hasValidUmbrella = Boolean(activeUmbrella?.isCorrectMainIdea);
  const roundDone = targetDrops.every((d) => caughtIds.includes(d.id));

  const switchRound = (idx: number) => {
    setRoundIdx(idx);
    setSelectedUmbrellaId(null);
    caughtIdsRef.current = [];
    setCaughtIds([]);
    setCombo(0);
    setPaused(false);
    setFeedback(null);
    dropsRef.current = [];
    setFallingDrops([]);
    setPlayerX(50);
  };

  // Spawn & animate falling raindrops cleanly when a valid umbrella is active
  useEffect(() => {
    if (!hasValidUmbrella || paused || roundDone) return;

    const spawnDrop = () => {
      const remainingTargets = round.raindrops.filter(
        (d) => !caughtIdsRef.current.includes(d.id)
      );
      if (remainingTargets.length === 0) return;
      if (dropsRef.current.length >= 3) return;
      const pick = remainingTargets[spawnCounterRef.current % remainingTargets.length];
      spawnCounterRef.current += 1;

      const nextDrops: ActiveFallingDrop[] = [
        ...dropsRef.current,
        {
          instanceId: `${pick.id}-${Date.now()}-${Math.random()}`,
          def: pick,
          xPercent: 18 + ((spawnCounterRef.current * 29) % 64),
          yPx: 14,
        },
      ];
      dropsRef.current = nextDrops;
      setFallingDrops(nextDrops);
    };

    spawnDrop();
    const spawnTimer = window.setInterval(spawnDrop, 1850);

    let lastTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const nextList: ActiveFallingDrop[] = [];
      const caughtNow: DropDef[] = [];

      for (const item of dropsRef.current) {
        const nextY = item.yPx + round.speedPxPerSec * dt;
        const withinCatchZone = nextY >= 250 && nextY <= 315;
        const xClose = Math.abs(item.xPercent - playerXRef.current) <= 15;

        if (withinCatchZone && xClose) {
          caughtNow.push(item.def);
          continue;
        }
        if (nextY < 350) {
          nextList.push({ ...item, yPx: nextY });
        }
      }

      dropsRef.current = nextList;
      setFallingDrops(nextList);

      for (const def of caughtNow) {
        handleCatchDrop(def);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.clearInterval(spawnTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [hasValidUmbrella, paused, roundDone, round.taskId, round.speedPxPerSec]);

  // Keyboard Left/Right support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!hasValidUmbrella || roundDone) return;
      if (e.key === 'ArrowLeft') setPlayerX((x) => Math.max(12, x - 9));
      if (e.key === 'ArrowRight') setPlayerX((x) => Math.min(88, x + 9));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hasValidUmbrella, roundDone]);

  const handleCatchDrop = (def: DropDef) => {
    if (def.isSupportingDetail) {
      if (!caughtIdsRef.current.includes(def.id)) {
        const next = [...caughtIdsRef.current, def.id];
        caughtIdsRef.current = next;
        setCaughtIds(next);
        if (next.length === targetDrops.length) {
          sfx.fanfare();
          onTaskSolved(round.taskId);
          speech.speak(`Round ${round.roundNum} complete! Every detail supports: ${activeUmbrella?.text}`);
        } else {
          sfx.combo(combo + 1);
          speech.speak(`Caught! ${def.whySupports}`);
        }
      }
      setCombo((c) => c + 1);
      setScore((s) => s + 25 + combo * 10);
      setFeedback({ ok: true, msg: `✨ Caught "${def.text}"! ${def.whySupports}` });
    } else {
      sfx.wrong();
      setCombo(0);
      setFeedback({ ok: false, msg: `Wrong raindrop! ${def.whySupports}` });
      speech.speak(def.whySupports);
    }
  };

  const starsCount = CATCH_ROUNDS.filter((r) => completedTaskIds.includes(r.taskId)).length;

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Arcade HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: 'linear-gradient(135deg, #b45309, #6a3cf0)', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <Umbrella size={16} />UMBRELLA CATCH
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
            Round {round.roundNum}/3 · Topic: {round.topic}
          </span>
          {combo >= 2 && (
            <span className="progress-summary-pill" style={{ background: '#fef3c7', color: '#b45309' }}>
              <Flame size={15} />
              <span>{combo}x Combo!</span>
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="progress-summary-pill" style={{ background: '#fef3c7', color: '#92400e' }}>
            <Star size={15} fill="#f59e0b" color="#f59e0b" />
            <span>{starsCount} / 3 Stars</span>
          </span>
          <span className="progress-summary-pill" style={{ background: '#ecfdf5', color: '#14532d' }}>
            <Zap size={15} fill="#16a34a" color="#16a34a" />
            <span>Score: {score}</span>
          </span>
        </div>
      </div>

      {/* Round Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {CATCH_ROUNDS.map((r, idx) => {
            const done = completedTaskIds.includes(r.taskId);
            const active = idx === roundIdx;
            return (
              <button
                key={r.taskId}
                type="button"
                className="nav-pill-btn"
                style={{
                  background: active ? '#6a3cf0' : done ? 'var(--color-success-bg)' : undefined,
                  borderColor: active ? '#6a3cf0' : done ? 'var(--color-success-border)' : undefined,
                  color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
                }}
                onClick={() => switchRound(idx)}
              >
                {done ? `✓ Round ${r.roundNum}: ${r.topic}` : `Round ${r.roundNum}: ${r.topic}`}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {hasValidUmbrella && !roundDone && (
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 12px', fontSize: '13.5px' }} onClick={() => setPaused((p) => !p)}>
              {paused ? <Play size={14} /> : <Pause size={14} />}
              <span>{paused ? 'Resume' : 'Pause'}</span>
            </button>
          )}
          <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 12px', fontSize: '13.5px' }} onClick={() => switchRound(roundIdx)}>
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Step 1: Choose Main Idea Umbrella */}
      <div className="surface-card" style={{ padding: '16px 18px' }}>
        <h3 style={{ fontSize: '17.5px', fontWeight: 800, marginBottom: '10px' }}>
          Step 1: Pick the TRUE Main Idea Umbrella for “{round.topic}”
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
          {round.umbrellas.map((umb) => {
            const isPicked = selectedUmbrellaId === umb.id;
            return (
              <button
                key={umb.id}
                type="button"
                className={`btn-option ${
                  isPicked ? (umb.isCorrectMainIdea ? 'btn-option--correct' : 'btn-option--wrong') : ''
                }`}
                onClick={() => {
                  setSelectedUmbrellaId(umb.id);
                  if (umb.isCorrectMainIdea) {
                    setFeedback({ ok: true, msg: `Great choice! Now move left & right (or tap raindrops) to catch ${targetDrops.length} details supporting "${umb.text}"!` });
                    speech.speak(`Correct Main Idea! ${umb.text}. Now catch the supporting details!`);
                  } else {
                    setFeedback({ ok: false, msg: `Wrong umbrella! ${umb.wrongReason}` });
                    speech.speak(umb.wrongReason);
                  }
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <Umbrella size={18} />
                  <span>{umb.text}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Arcade Catcher Sky */}
      <div
        ref={skyRef}
        onClick={(e) => {
          if (!hasValidUmbrella || roundDone || !skyRef.current) return;
          const rect = skyRef.current.getBoundingClientRect();
          const relX = ((e.clientX - rect.left) / rect.width) * 100;
          setPlayerX(Math.max(12, Math.min(88, relX)));
        }}
        style={{
          position: 'relative',
          height: '390px',
          borderRadius: '22px',
          border: '3px solid #0284c7',
          background: '#7dd3fc',
          overflow: 'hidden',
          userSelect: 'none',
          cursor: hasValidUmbrella ? 'pointer' : 'default',
          boxShadow: '0 16px 32px -16px rgba(2, 132, 199, 0.45)',
        }}
      >
        <UmbrellaSkyBackdrop isPlaying={hasValidUmbrella && !paused && !roundDone} />
        {/* Top Sky Info */}
        <div style={{ position: 'absolute', top: '12px', left: '14px', right: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 3, pointerEvents: 'none' }}>
          <span style={{ background: 'rgba(255,255,255,0.92)', padding: '5px 12px', borderRadius: '999px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#1b1238', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            {hasValidUmbrella ? <><Umbrella size={14} color="#6a3cf0" />Holding: {activeUmbrella?.text}</> : <><Cloud size={14} color="#0284c7" />Pick the true Main Idea umbrella above to start catching!</>}
          </span>
          <span style={{ background: '#1b1238', color: '#fff', padding: '5px 12px', borderRadius: '999px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
            Caught: {caughtIds.length} / {targetDrops.length}
          </span>
        </div>

        {/* Falling Raindrops */}
        {fallingDrops.map((item) => (
          <button
            key={item.instanceId}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const next = dropsRef.current.filter((x) => x.instanceId !== item.instanceId);
              dropsRef.current = next;
              setFallingDrops(next);
              handleCatchDrop(item.def);
            }}
            style={{
              position: 'absolute',
              left: `${item.xPercent}%`,
              top: `${item.yPx}px`,
              transform: 'translateX(-50%)',
              zIndex: 4,
              background: '#ffffff',
              border: '2px solid #0284c7',
              borderRadius: '16px 16px 16px 4px',
              padding: '7px 12px',
              fontFamily: 'var(--font-heading)',
              fontSize: '13px',
              fontWeight: 800,
              color: '#1b1238',
              boxShadow: '0 8px 16px rgba(2, 132, 199, 0.22)',
              whiteSpace: 'nowrap',
            }}
            title="Move umbrella under this drop or tap directly to test!"
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Droplets size={14} color="#0284c7" />{item.def.emoji} {item.def.text}</span>
          </button>
        ))}

        {/* Cute Illustrated Pip Owl Character with Colorful Umbrella */}
        <div
          style={{
            position: 'absolute',
            left: `${playerX}%`,
            bottom: '18px',
            transform: 'translateX(-50%)',
            transition: 'left 0.14s ease-out',
            textAlign: 'center',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          <UmbrellaHeroSvg active={hasValidUmbrella} tilt={(playerX - 50) * 0.22} />
        </div>

        {/* Mobile / Button Move Controls */}
        {hasValidUmbrella && !roundDone && (
          <div style={{ position: 'absolute', bottom: '8px', left: '12px', right: '12px', display: 'flex', justifyContent: 'space-between', zIndex: 5 }}>
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '36px', padding: '4px 12px', background: 'rgba(255,255,255,0.92)' }}
              onClick={(e) => {
                e.stopPropagation();
                setPlayerX((x) => Math.max(12, x - 12));
              }}
            >
              <ChevronLeft size={18} />
              <span>Move Left</span>
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '36px', padding: '4px 12px', background: 'rgba(255,255,255,0.92)' }}
              onClick={(e) => {
                e.stopPropagation();
                setPlayerX((x) => Math.min(88, x + 12));
              }}
            >
              <span>Move Right</span>
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Feedback + Collected Supporting Details Tray */}
      {feedback && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ marginTop: 0 }}>
          {feedback.msg}
        </div>
      )}

      <div className="surface-card" style={{ padding: '16px 18px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#6a3cf0', marginBottom: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Droplets size={15} />Supporting Details Collected Under This Umbrella ({caughtIds.length}/{targetDrops.length})
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {caughtIds.map((id) => {
            const def = round.raindrops.find((r) => r.id === id);
            return (
              <span key={id} className="clue-pill" style={{ background: '#ecfdf5', borderColor: '#86efac', color: '#14532d', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <CheckCircle2 size={14} />{def?.emoji} {def?.text}
              </span>
            );
          })}
          {caughtIds.length === 0 && (
            <span style={{ fontSize: '14.5px', color: 'var(--color-muted)' }}>
              Catch raindrops (or tap falling drops) that prove the Main Idea!
            </span>
          )}
        </div>

        {roundDone && roundIdx < CATCH_ROUNDS.length - 1 && (
          <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" className="btn-main" onClick={() => switchRound(roundIdx + 1)}>
              <span>Next: Round {roundIdx + 2} ({CATCH_ROUNDS[roundIdx + 1].topic})</span>
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>

      {/* Final Umbrella Celebration */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '22px',
            background: 'linear-gradient(135deg, #f3efff 0%, #ecfdf5 55%, #fffbeb 100%)',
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
                <span>UMBRELLA MASTER · ALL 3 ROUNDS COMPLETE · SCORE {score}!</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Fantastic Catching! You mastered “Identifying the Main Idea”!
              </h3>
              <p style={{ margin: '4px 0 0', fontSize: '15px', color: 'var(--color-muted)' }}>
                You now know how supporting-detail raindrops explain and sit cleanly under the big Main Idea umbrella!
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
