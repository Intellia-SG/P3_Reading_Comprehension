import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Blocks, BookOpen, CheckCircle2, HardHat, Home, Lightbulb, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { FactTempleSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface NF2FactBridgeSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface BridgeBrick {
  id: string;
  text: string;
  emoji: string;
  isRelevant: boolean;
  reasonIfYes: string;
  funnyCollapseMsg: string;
}

interface BridgeChallenge {
  taskId: string;
  num: number;
  title: string;
  passage: string;
  mainFactRoof: string;
  bricks: BridgeBrick[];
  hint: string;
}

const BRIDGE_CHALLENGES: BridgeChallenge[] = [
  {
    taskId: 'nf2-r1',
    num: 1,
    title: 'Challenge 1 · What Plants Need to Grow',
    passage:
      'Green plants depend on three important things to stay healthy. Roots drink water and minerals from soil. Green leaves absorb sunlight and air to cook food inside the plant.',
    mainFactRoof: 'Plants need water, soil, and sunlight to grow.',
    bricks: [
      { id: 'c1-1', emoji: '💧', text: 'Roots drink water from soil.', isRelevant: true, reasonIfYes: 'Explains how plants get water and soil nutrients.', funnyCollapseMsg: '' },
      { id: 'c1-2', emoji: '☀️', text: 'Leaves collect sunlight to make food.', isRelevant: true, reasonIfYes: 'Explains why plants need sunlight.', funnyCollapseMsg: '' },
      { id: 'c1-3', emoji: '🌱', text: 'Soil holds the plant steady and gives minerals.', isRelevant: true, reasonIfYes: 'Explains why soil supports plant growth.', funnyCollapseMsg: '' },
      { id: 'c1-4', emoji: '🎸', text: 'Guitars have six metal strings.', isRelevant: false, reasonIfYes: '', funnyCollapseMsg: 'CRASH! A guitar brick slid off the bridge—it does not explain how plants grow!' },
    ],
    hint: 'Pick the 3 bricks that talk about roots, water, soil, or sunlight!',
  },
  {
    taskId: 'nf2-r2',
    num: 2,
    title: 'Challenge 2 · How Bees Help Nature',
    passage:
      'Busy honeybees do vital work for gardens and orchards. As bees sip flower nectar, yellow pollen sticks to their furry bodies and moves from flower to flower so fruits and seeds can grow. Bees also produce golden honey inside tidy wax combs.',
    mainFactRoof: 'Honeybees are helpful pollinators that support nature.',
    bricks: [
      { id: 'c2-1', emoji: '🌸', text: 'Bees carry pollen between flowers.', isRelevant: true, reasonIfYes: 'Shows how bees pollinate plants.', funnyCollapseMsg: '' },
      { id: 'c2-2', emoji: '🍎', text: 'Pollination helps fruits and seeds grow.', isRelevant: true, reasonIfYes: 'Shows why bee visits matter to orchards.', funnyCollapseMsg: '' },
      { id: 'c2-3', emoji: '🍯', text: 'Bees produce honey inside wax combs.', isRelevant: true, reasonIfYes: 'Gives a supporting detail about what bees make.', funnyCollapseMsg: '' },
      { id: 'c2-4', emoji: '🦈', text: 'Great white sharks swim in the ocean.', isRelevant: false, reasonIfYes: '', funnyCollapseMsg: 'WOBBLE! Sharks are real, yet that brick belongs to Ocean Animals—not Honeybees!' },
      { id: 'c2-5', emoji: '✈️', text: 'Airplanes carry passengers above clouds.', isRelevant: false, reasonIfYes: '', funnyCollapseMsg: 'THUD! Airplanes fly, but they are not supporting details about bees!' },
    ],
    hint: 'Watch out for true facts on the WRONG topic (sharks and airplanes)! Pick only the 3 bee bricks.',
  },
  {
    taskId: 'nf2-r3',
    num: 3,
    title: 'Challenge 3 · How Animals Survive in Habitats',
    passage:
      'Wild animals have special body features and habits that help them survive. Polar bears grow thick white fur and blubber to stay warm on Arctic ice. Ducks use webbed feet like paddles to glide across ponds. Chameleons change skin colour to hide from predators, while camels store fat in humps for desert journeys.',
    mainFactRoof: 'Animals have special features that help them survive in their habitats.',
    bricks: [
      { id: 'c3-1', emoji: '🐻‍❄️', text: 'Polar bears have thick fur to keep warm on ice.', isRelevant: true, reasonIfYes: 'Shows a cold-habitat survival feature.', funnyCollapseMsg: '' },
      { id: 'c3-2', emoji: '🦆', text: 'Ducks use webbed feet to paddle across water.', isRelevant: true, reasonIfYes: 'Shows a pond-habitat survival feature.', funnyCollapseMsg: '' },
      { id: 'c3-3', emoji: '🦎', text: 'Chameleons change colour to hide from predators.', isRelevant: true, reasonIfYes: 'Shows camouflage for safety.', funnyCollapseMsg: '' },
      { id: 'c3-4', emoji: '🐪', text: 'Camels store fat in humps for long desert trips.', isRelevant: true, reasonIfYes: 'Shows a desert-habitat adaptation.', funnyCollapseMsg: '' },
      { id: 'c3-5', emoji: '🧁', text: 'Cupcakes taste sweet with vanilla icing.', isRelevant: false, reasonIfYes: '', funnyCollapseMsg: 'BOING! Cupcakes made the bridge wobble—they do not help wild animals survive!' },
      { id: 'c3-6', emoji: '🖍️', text: 'Crayons are made of coloured wax.', isRelevant: false, reasonIfYes: '', funnyCollapseMsg: 'TUMBLE! Wax crayons rolled off the pillar—check the animal survival passage!' },
    ],
    hint: 'There are 4 animal-survival bricks here (polar bear, duck, chameleon, camel)!',
  },
];

export const NF2FactBridgeSim: React.FC<NF2FactBridgeSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [stackedIds, setStackedIds] = useState<string[]>([]);
  const [selectedBrickId, setSelectedBrickId] = useState<string | null>(null);
  const [wobbleState, setWobbleState] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const ch = BRIDGE_CHALLENGES[challengeIdx];
  const requiredBricks = ch.bricks.filter((b) => b.isRelevant);
  const stable = requiredBricks.every((b) => stackedIds.includes(b.id));
  const stabilityPct = Math.round((stackedIds.length / requiredBricks.length) * 100);

  const switchChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setStackedIds([]);
    setSelectedBrickId(null);
    setWobbleState(false);
    setShowHint(false);
    setFeedback(null);
  };

  const tryPlaceBrick = (brickId: string) => {
    const brick = ch.bricks.find((b) => b.id === brickId);
    if (!brick || stackedIds.includes(brick.id)) return;

    if (brick.isRelevant) {
      const next = [...stackedIds, brick.id];
      setStackedIds(next);
      setSelectedBrickId(null);
      if (next.length === requiredBricks.length) {
        onTaskSolved(ch.taskId);
        const msg = `🌉 Bridge 100% Stable! All supporting details hold up "${ch.mainFactRoof}"!`;
        setFeedback({ ok: true, msg });
        speech.speak(`Bridge 100 percent stable! Every supporting detail supports the main fact.`);
      } else {
        setFeedback({ ok: true, msg: `✨ Brick Snapped! ${brick.reasonIfYes}` });
        speech.speak(`Nice! ${brick.reasonIfYes}`);
      }
    } else {
      setWobbleState(true);
      setSelectedBrickId(null);
      window.setTimeout(() => setWobbleState(false), 550);
      setFeedback({ ok: false, msg: brick.funnyCollapseMsg });
      speech.speak(brick.funnyCollapseMsg);
    }
  };

  const unplacedBricks = ch.bricks.filter((b) => !stackedIds.includes(b.id));
  const leftPillar = stackedIds.filter((_, idx) => idx % 2 === 0);
  const rightPillar = stackedIds.filter((_, idx) => idx % 2 === 1);

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Block-Bridge HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: 'linear-gradient(135deg, #1b7f3b, #b45309)', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <HardHat size={16} />
            <span>FACT VAULT BUILDER: BLOCK-BRIDGE MODE</span>
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#1b7f3b', background: '#ecfdf5' }}>
            Stability: {stabilityPct}%
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {BRIDGE_CHALLENGES.map((item, idx) => {
            const done = completedTaskIds.includes(item.taskId);
            const active = idx === challengeIdx;
            return (
              <button
                key={item.taskId}
                type="button"
                className="nav-pill-btn"
                style={{
                  background: active ? '#1b7f3b' : done ? 'var(--color-success-bg)' : undefined,
                  borderColor: active ? '#1b7f3b' : done ? 'var(--color-success-border)' : undefined,
                  color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
                }}
                onClick={() => switchChallenge(idx)}
              >
                {done ? `✓ Bridge ${item.num}` : `Bridge ${item.num}`}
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
          <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Lightbulb size={15} />Pip’s Hint:</strong> {ch.hint}
        </div>
      )}

      {/* Passage */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#78350f', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <BookOpen size={14} />{ch.title}
          </span>
          <button type="button" className="btn-listen" onClick={() => speech.speak(`${ch.mainFactRoof}. ${ch.passage}`)}>
            <Volume2 size={15} />
            <span>Read Passage</span>
          </button>
        </div>
        <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.55 }}>{ch.passage}</p>
      </div>

      {/* Construction Bridge + Brick Tray */}
      <div className="sim-split-grid">
        {/* Left: Brick Palette */}
        <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '7px' }}><Blocks size={19} color="#1b7f3b" />Supporting-Detail Bricks</h3>
            <button type="button" className="btn-outline" style={{ minHeight: '34px', padding: '3px 10px', fontSize: '12.5px' }} onClick={() => switchChallenge(challengeIdx)}>
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          </div>
          <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)' }}>
            Drag relevant bricks onto the Bridge Zone—or tap a brick, then tap the Bridge Zone!
          </p>

          {unplacedBricks.map((brick) => {
            const active = selectedBrickId === brick.id;
            return (
              <div
                key={brick.id}
                role="button"
                tabIndex={0}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', brick.id);
                  setSelectedBrickId(brick.id);
                }}
                onClick={() => setSelectedBrickId(active ? null : brick.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedBrickId(active ? null : brick.id);
                }}
                className={`director-sticker ${active ? 'director-sticker--active' : ''}`}
                style={{ width: '100%', justifyContent: 'flex-start' }}
              >
                <span style={{ fontSize: '22px' }}>{brick.emoji}</span>
                <span style={{ fontSize: '14.5px', fontWeight: 700, textAlign: 'left' }}>{brick.text}</span>
              </div>
            );
          })}

          {feedback && (
            <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ marginTop: '4px' }}>
              {feedback.msg}
            </div>
          )}
        </div>

        {/* Right: Bridge Roof & Pillars Dropzone */}
        <div
          className={`sim-card ${wobbleState ? 'gm-wobble' : ''}`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain') || selectedBrickId;
            if (id) {
              sfx.snap();
              tryPlaceBrick(id);
            }
          }}
          onClick={() => {
            if (selectedBrickId) {
              sfx.snap();
              tryPlaceBrick(selectedBrickId);
            }
          }}
          style={{
            background: stable
              ? 'linear-gradient(180deg, #ecfdf5 0%, #d1fae5 100%)'
              : 'linear-gradient(180deg, #e0f2fe 0%, #fef9c3 100%)',
            border: stable ? '3px solid #1b7f3b' : '3px dashed #b45309',
            cursor: selectedBrickId ? 'pointer' : 'default',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '280px',
            gap: '12px',
          }}
        >
          <FactTempleSvg
            roofText={ch.mainFactRoof}
            placedCount={stackedIds.length}
            targetCount={requiredBricks.length}
            wobbling={wobbleState}
          />
          {/* Main Fact Roof */}
          <div
            style={{
              background: 'linear-gradient(135deg, #1b7f3b, #0f766e)',
              color: '#ffffff',
              borderRadius: '20px 20px 8px 8px',
              padding: '14px 16px',
              textAlign: 'center',
              border: '3px solid #14532d',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#bbf7d0', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Home size={13} />MAIN FACT ROOF ({stackedIds.length}/{requiredBricks.length} BRICKS)
            </div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '17.5px', fontWeight: 800, marginTop: '2px' }}>
              “{ch.mainFactRoof}”
            </div>
          </div>

          {/* Two Support Pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '16px 0' }}>
            {[leftPillar, rightPillar].map((pillarIds, pIdx) => (
              <div
                key={pIdx}
                style={{
                  border: '2px dashed #d97706',
                  borderRadius: '14px',
                  padding: '10px',
                  minHeight: '115px',
                  background: 'rgba(255,255,255,0.68)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '11.5px', fontWeight: 800, color: '#92400e', textAlign: 'center' }}>
                  {pIdx === 0 ? 'LEFT PILLAR' : 'RIGHT PILLAR'}
                </div>
                {pillarIds.map((bid) => {
                  const b = ch.bricks.find((x) => x.id === bid);
                  return (
                    <div
                      key={bid}
                      className="animate-pop"
                      style={{
                        background: '#ffffff',
                        border: '2px solid #1b7f3b',
                        boxShadow: '0 0 12px rgba(34, 197, 94, 0.35)',
                        borderRadius: '10px',
                        padding: '7px 9px',
                        fontSize: '13px',
                        fontWeight: 700,
                      }}
                    >
                      {b?.emoji} {b?.text}
                    </div>
                  );
                })}
                {pillarIds.length === 0 && (
                  <div style={{ fontSize: '12.5px', color: 'var(--color-muted)', textAlign: 'center', marginTop: '14px' }}>
                    Drop brick here
                  </div>
                )}
              </div>
            ))}
          </div>

          {stable && (
            <div className="animate-pop" style={{ background: '#ffffff', border: '2px solid #86efac', borderRadius: '14px', padding: '12px' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#1b7f3b', marginBottom: '6px' }}>
                <CheckCircle2 size={14} style={{ verticalAlign: '-2px', marginRight: '5px' }} />Why Each Supporting Detail Belongs:
              </div>
              {requiredBricks.map((rb) => (
                <div key={rb.id} style={{ fontSize: '13.5px', marginBottom: '3px' }}>
                  • <strong>{rb.text}</strong> — {rb.reasonIfYes}
                </div>
              ))}

              {challengeIdx < BRIDGE_CHALLENGES.length - 1 && (
                <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn-main" onClick={(e) => { e.stopPropagation(); switchChallenge(challengeIdx + 1); }}>
                    <span>Next: Bridge {challengeIdx + 2}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Completion Card */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '22px',
            background: 'linear-gradient(135deg, #ecfdf5 0%, #fffbeb 100%)',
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
                <span>MASTER FACT ENGINEER · ALL 3 BRIDGES STABLE!</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Solid Engineering! You completed “Facts and Supporting Details”!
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
