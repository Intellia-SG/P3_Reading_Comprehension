import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, Coins, Landmark, Lightbulb, Lock, LockOpen, Search, Sparkles, Star, Volume2, Zap } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { FactVaultBannerSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface NF1FactVaultExplorerSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface ExploreObject {
  id: string;
  emoji: string;
  label: string;
  flippedFact: string;
}

interface FactToken {
  id: string;
  text: string;
  emoji: string;
  isRealFromPassage: boolean;
  wrongReason: string;
}

interface ChamberDef {
  taskId: string;
  chamberNum: number;
  name: string;
  heading: string;
  passage: string;
  exploreObjects: ExploreObject[];
  factTokens: FactToken[];
  miniFactCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  hint: string;
}

const CHAMBERS: ChamberDef[] = [
  {
    taskId: 'nf1-r1',
    chamberNum: 1,
    name: 'Chamber 1 · Marine Animals',
    heading: 'Clever Swimmers of the Sea',
    passage:
      'Dolphins are ocean mammals that breathe air through a blowhole at the water surface. Sea turtles glide smoothly with wide flippers and protect their bodies with hard shells. Meanwhile, octopuses use eight flexible arms and three hearts as they swim near ocean rocks.',
    exploreObjects: [
      { id: 'dol', emoji: '🐬', label: 'Dolphin Card', flippedFact: 'Info Card: Dolphins breathe air through a blowhole and communicate with whistles!' },
      { id: 'tur', emoji: '🐢', label: 'Sea Turtle Card', flippedFact: 'Info Card: Sea turtles are reptiles with flippers and sturdy shells.' },
      { id: 'oct', emoji: '🐙', label: 'Octopus Card', flippedFact: 'Info Card: An octopus has 8 arms and 3 hearts!' },
    ],
    factTokens: [
      { id: 'f1', emoji: '🐬', text: 'Dolphins breathe air through a blowhole.', isRealFromPassage: true, wrongReason: '' },
      { id: 'f2', emoji: '🐢', text: 'Sea turtles swim using wide flippers.', isRealFromPassage: true, wrongReason: '' },
      { id: 'f3', emoji: '🐙', text: 'Octopuses have eight arms and three hearts.', isRealFromPassage: true, wrongReason: '' },
      { id: 'f4', emoji: '🎩', text: 'Octopuses wear top hats to dinner.', isRealFromPassage: false, wrongReason: 'Vault Shield! That is silly fiction—not a real fact from the passage!' },
    ],
    miniFactCheck: {
      question: 'Vault Unlock Check: Which statement about dolphins is TRUE?',
      options: ['Dolphins live in desert trees.', 'Dolphins have eight arms.', 'Dolphins breathe air at the surface through a blowhole.'],
      correctIndex: 2,
      explanation: 'Correct! Chamber 1 Unlocked—dolphins are mammals that breathe air through a blowhole!',
    },
    hint: 'Flip the 3 animal cards above first, then collect ONLY the 3 real facts stated in the passage!',
  },
  {
    taskId: 'nf1-r2',
    chamberNum: 2,
    name: 'Chamber 2 · Ocean Habitats',
    heading: 'Homes Beneath the Waves',
    passage:
      'Warm, sunlit coral reefs are built by tiny living animals called corals and give shelter to colourful reef fish. Nearby, underwater seagrass meadows form calm nurseries where young fish and sea turtles rest safely.',
    exploreObjects: [
      { id: 'cor', emoji: '🪸', label: 'Coral Reef Card', flippedFact: 'Info Card: Corals are tiny animals whose skeletons build colourful reefs.' },
      { id: 'sea', emoji: '🌿', label: 'Seagrass Meadow Card', flippedFact: 'Info Card: Seagrass meadows shelter baby fish and young sea turtles.' },
    ],
    factTokens: [
      { id: 'h1', emoji: '🪸', text: 'Corals are tiny living animals.', isRealFromPassage: true, wrongReason: '' },
      { id: 'h2', emoji: '🐠', text: 'Coral reefs shelter colourful reef fish.', isRealFromPassage: true, wrongReason: '' },
      { id: 'h3', emoji: '🌿', text: 'Seagrass meadows act as calm nurseries.', isRealFromPassage: true, wrongReason: '' },
      { id: 'h4', emoji: '🛋️', text: 'Sea turtles sleep on velvet living-room sofas.', isRealFromPassage: false, wrongReason: 'Vault Shield! Underwater habitats do not have living-room sofas!' },
    ],
    miniFactCheck: {
      question: 'Vault Unlock Check: What builds a coral reef?',
      options: ['Falling snowflakes', 'Tiny living marine animals called corals', 'Plastic LEGO bricks'],
      correctIndex: 1,
      explanation: 'Chamber 2 Unlocked! Coral reefs are built by tiny living coral animals.',
    },
    hint: 'Look for the 3 true facts about corals, reef fish, and seagrass meadows.',
  },
  {
    taskId: 'nf1-r3',
    chamberNum: 3,
    name: 'Chamber 3 · Ocean Food & Survival',
    heading: 'Finding Food & Staying Safe',
    passage:
      'Adult green sea turtles graze on seagrass and algae. Clownfish stay safe inside stinging sea anemones thanks to a protective mucus layer on their skin. Octopuses change skin colour to blend in with rocks while hunting crabs.',
    exploreObjects: [
      { id: 'clo', emoji: '🐠', label: 'Clownfish Shield', flippedFact: 'Info Card: Special skin mucus protects clownfish from anemone stings!' },
      { id: 'cam', emoji: '🦀', label: 'Octopus Hunt', flippedFact: 'Info Card: Octopuses change colour to hide near rocks and catch crabs.' },
    ],
    factTokens: [
      { id: 's1', emoji: '🌿', text: 'Green sea turtles graze on seagrass and algae.', isRealFromPassage: true, wrongReason: '' },
      { id: 's2', emoji: '🐠', text: 'Clownfish have protective mucus on their skin.', isRealFromPassage: true, wrongReason: '' },
      { id: 's3', emoji: '🐙', text: 'Octopuses blend in with rocks while hunting crabs.', isRealFromPassage: true, wrongReason: '' },
      { id: 's4', emoji: '🍕', text: 'Clownfish order pepperoni pizza every Friday.', isRealFromPassage: false, wrongReason: 'Vault Shield! Clownfish eat plankton and food scraps, not pizza!' },
    ],
    miniFactCheck: {
      question: 'Final Vault Check: How do clownfish stay safe inside stinging sea anemones?',
      options: [
        'They have a protective layer of mucus on their skin.',
        'They wear metal diving helmets.',
        'They swim out into the desert.',
      ],
      correctIndex: 0,
      explanation: 'Chamber 3 Unlocked! Protective skin mucus lets clownfish live safely among anemones!',
    },
    hint: 'Collect the 3 real survival & food facts and leave the pizza card out!',
  },
];

export const NF1FactVaultExplorerSim: React.FC<NF1FactVaultExplorerSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [chamberIdx, setChamberIdx] = useState(0);
  const [flippedObjIds, setFlippedObjIds] = useState<string[]>([]);
  const [vaultTokenIds, setVaultTokenIds] = useState<string[]>([]);
  const [checkPick, setCheckPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const chamber = CHAMBERS[chamberIdx];
  const realTokens = chamber.factTokens.filter((t) => t.isRealFromPassage);
  const vaultFull = realTokens.every((t) => vaultTokenIds.includes(t.id));

  const switchChamber = (idx: number) => {
    setChamberIdx(idx);
    setFlippedObjIds([]);
    setVaultTokenIds([]);
    setCheckPick(null);
    setShowHint(false);
    setFeedback(null);
  };

  const chambersUnlocked = CHAMBERS.filter((c) => completedTaskIds.includes(c.taskId)).length;

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Underwater Research Vault HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: 'linear-gradient(135deg, #0f766e, #1f5fbf)', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <Landmark size={16} />FACT VAULT BUILDER: EXPLORER MODE
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#0f766e', background: '#ccfbf1' }}>
            {chamber.name}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="progress-summary-pill" style={{ background: '#fef3c7', color: '#92400e' }}>
            <Star size={15} fill="#f59e0b" color="#f59e0b" />
            <span>{chambersUnlocked} / 3 Vaults</span>
          </span>
          <span className="progress-summary-pill" style={{ background: '#ecfdf5', color: '#14532d' }}>
            <Zap size={15} fill="#16a34a" color="#16a34a" />
            <span>Score: {score}</span>
          </span>
          <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 12px', fontSize: '13.5px' }} onClick={() => setShowHint((h) => !h)}>
            <Lightbulb size={15} />
            <span>Hint</span>
          </button>
        </div>
      </div>

      {/* Chamber Selector */}
      <FactVaultBannerSvg progressPct={Math.round((chambersUnlocked / 3) * 100)} />
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {CHAMBERS.map((c, idx) => {
          const done = completedTaskIds.includes(c.taskId);
          const active = idx === chamberIdx;
          return (
            <button
              key={c.taskId}
              type="button"
              className="nav-pill-btn"
              style={{
                background: active ? '#0f766e' : done ? 'var(--color-success-bg)' : undefined,
                borderColor: active ? '#0f766e' : done ? 'var(--color-success-border)' : undefined,
                color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
              }}
              onClick={() => switchChamber(idx)}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>{done ? <LockOpen size={14} /> : <Lock size={14} />}Chamber {c.chamberNum}</span>
            </button>
          );
        })}
      </div>

      {showHint && (
        <div className="cream-clue-box animate-pop" style={{ margin: 0, padding: '12px 14px' }}>
          <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Lightbulb size={15} />Pip’s Hint:</strong> {chamber.hint}
        </div>
      )}

      {/* Chamber Factual Passage + Flip Info Cards */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#0f766e', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <BookOpen size={13} />HEADING
            </span>
            <h3 style={{ fontSize: '20px', fontWeight: 800 }}>{chamber.heading}</h3>
          </div>
          <button type="button" className="btn-listen" onClick={() => speech.speak(`${chamber.heading}. ${chamber.passage}`)}>
            <Volume2 size={15} />
            <span>Read Passage</span>
          </button>
        </div>

        <p style={{ margin: '0 0 14px', fontSize: '17px', lineHeight: 1.58 }}>{chamber.passage}</p>

        {/* Flip Cards */}
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#78350f', marginBottom: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Search size={14} />Tap Objects to Flip Information Cards:
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
          {chamber.exploreObjects.map((obj) => {
            const flipped = flippedObjIds.includes(obj.id);
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => {
                  if (!flipped) setFlippedObjIds((p) => [...p, obj.id]);
                  speech.speak(obj.flippedFact);
                }}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  borderRadius: '14px',
                  border: flipped ? '2px solid #0f766e' : '1.5px solid #e2d5b5',
                  background: flipped ? '#f0fdfa' : '#ffffff',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '14.5px' }}>
                  <span style={{ fontSize: '24px' }}>{obj.emoji}</span>
                  <span>{obj.label}</span>
                </div>
                <div style={{ marginTop: '6px', fontSize: '13.5px', color: flipped ? '#0f766e' : 'var(--color-muted)' }}>
                  {flipped ? obj.flippedFact : 'Tap to flip & inspect fact!'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collect Fact Tokens -> Discovery Vault */}
      <div className="sim-split-grid">
        {/* Left: Fact Token Tray */}
        <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '7px' }}><Coins size={19} color="#d97706" />Collect 3 Real Facts from the Passage</h3>
          <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)' }}>
            Tap only true facts supported by this chamber’s passage to place them into the Discovery Vault!
          </p>

          {chamber.factTokens.map((tok) => {
            const inVault = vaultTokenIds.includes(tok.id);
            return (
              <button
                key={tok.id}
                type="button"
                disabled={inVault}
                className={`btn-option ${inVault ? 'btn-option--correct' : ''}`}
                onClick={() => {
                  if (tok.isRealFromPassage) {
                    sfx.correct();
                    setVaultTokenIds((p) => [...p, tok.id]);
                    setScore((s) => s + 25);
                    setFeedback({ ok: true, msg: `🪙 Fact Token Collected: "${tok.text}"` });
                    speech.speak(`Fact collected! ${tok.text}`);
                  } else {
                    sfx.wrong();
                    setFeedback({ ok: false, msg: tok.wrongReason });
                    speech.speak(tok.wrongReason);
                  }
                }}
              >
                <span>
                  {tok.emoji} {tok.text}
                </span>
                {inVault && <CheckCircle2 size={18} />}
              </button>
            );
          })}

          {feedback && (
            <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ marginTop: '4px' }}>
              {feedback.msg}
            </div>
          )}
        </div>

        {/* Right: Discovery Vault + Mini Fact-Check */}
        <div
          className="sim-card"
          style={{
            background: vaultFull ? 'linear-gradient(180deg, #ecfdf5 0%, #f0fdfa 100%)' : 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
            border: vaultFull ? '2.5px solid #1b7f3b' : '2.5px solid #0f766e',
            color: vaultFull ? '#1b1238' : '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              {vaultFull ? <LockOpen size={20} color="#1b7f3b" /> : <Lock size={20} color="#ffc83d" />}
              <span>Discovery Vault ({vaultTokenIds.length}/3)</span>
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[0, 1, 2].map((slot) => {
              const tid = vaultTokenIds[slot];
              const tok = chamber.factTokens.find((x) => x.id === tid);
              return (
                <div
                  key={slot}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '12px',
                    border: tok ? '2px solid #1b7f3b' : '1.5px dashed rgba(255,255,255,0.35)',
                    background: tok ? '#ffffff' : 'rgba(255,255,255,0.08)',
                    fontSize: '14.5px',
                    fontWeight: 700,
                    color: tok ? '#1b1238' : '#cbd5e1',
                  }}
                >
                  {tok ? `✓ ${tok.emoji} ${tok.text}` : `Vault Slot ${slot + 1} — Waiting for real fact token`}
                </div>
              );
            })}
          </div>

          {vaultFull && (
            <div className="animate-pop" style={{ background: '#ffffff', borderRadius: '16px', padding: '14px', border: '1.5px solid #86efac' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#0f766e', marginBottom: '6px' }}>
                🔓 MINI FACT-CHECK CHALLENGE
              </div>
              <p style={{ margin: '0 0 10px', fontWeight: 800, fontSize: '15.5px' }}>{chamber.miniFactCheck.question}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {chamber.miniFactCheck.options.map((opt, idx) => {
                  const isPicked = checkPick === idx;
                  const isRight = idx === chamber.miniFactCheck.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`btn-option ${
                        checkPick !== null && isPicked ? (isRight ? 'btn-option--correct' : 'btn-option--wrong') : ''
                      }`}
                      style={{ padding: '8px 12px', fontSize: '14.5px' }}
                      onClick={() => {
                        setCheckPick(idx);
                        if (isRight) {
                          setScore((s) => s + 50);
                          onTaskSolved(chamber.taskId);
                          speech.speak(chamber.miniFactCheck.explanation);
                        } else {
                          speech.speak('Check the facts inside your Discovery Vault and try again!');
                        }
                      }}
                    >
                      <span>{opt}</span>
                      {checkPick !== null && isPicked && isRight && <CheckCircle2 size={16} />}
                    </button>
                  );
                })}
              </div>

              {checkPick === chamber.miniFactCheck.correctIndex && chamberIdx < CHAMBERS.length - 1 && (
                <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn-main" onClick={() => switchChamber(chamberIdx + 1)}>
                    <span>Unlock Chamber {chamberIdx + 2}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Completion Celebration */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '22px',
            background: 'linear-gradient(135deg, #f0fdfa 0%, #ecfdf5 55%, #fffbeb 100%)',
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
                <span>UNDERWATER RESEARCH VAULT COMPLETE · SCORE {score}!</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Amazing Discovery! You mastered “Informational Passages”!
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
