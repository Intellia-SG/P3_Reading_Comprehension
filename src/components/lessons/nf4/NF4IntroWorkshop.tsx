import React, { useState } from 'react';
import { ArrowRight, Bot, CheckCircle2, Play, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface NF4IntroWorkshopProps {
  onNextPhase: () => void;
}

const MIXED_STEPS = [
  {
    id: 'm1',
    text: 'Finally, float the finished boat gently in a bowl of water.',
    isFirst: false,
    reason: 'Look at the word "Finally"—that happens at the very END!',
  },
  {
    id: 'm2',
    text: 'First, place a flat sheet of blue paper on the table.',
    isFirst: true,
    reason: 'Spot on! "First" starts the instructions by getting the flat paper ready on the table!',
  },
  {
    id: 'm3',
    text: 'Next, fold the paper neatly in half.',
    isFirst: false,
    reason: '"Next" happens AFTER the first step—you need paper on the table before folding!',
  },
  {
    id: 'm4',
    text: 'Then, fold the top corners toward the middle.',
    isFirst: false,
    reason: '"Then" is a middle step after folding in half!',
  },
];

export const NF4IntroWorkshop: React.FC<NF4IntroWorkshopProps> = ({ onNextPhase }) => {
  const [pickedStepId, setPickedStepId] = useState<string | null>(null);

  const pickedStep = MIXED_STEPS.find((s) => s.id === pickedStepId);

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE HOW-TO WORKSHOP</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Instructions vs. Descriptions</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the How-To Workshop! Instructions tell us what to do step by step using words like First, Next, Then, and Finally. Descriptions tell us what something looks like or what it is like!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Playful Robot Workshop Banner */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #0f766e',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #0f766e 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '16px' }}>
          <div
            className="stage-bob"
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '18px',
              background: '#fef3c7',
              border: '3px solid #ffc83d',
              display: 'grid',
              placeItems: 'center',
              fontSize: '38px',
            }}
          >
            🤖
          </div>
          <div style={{ flex: 1, minWidth: '220px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.14)', padding: '3px 12px', borderRadius: '999px', fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#fde68a' }}>
              <Bot size={14} />
              <span>ROBO-CHEF’S WORKSHOP</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '16.5px', fontWeight: 700 }}>
              “Beep-boop! Help me know the difference between an <strong>Instruction</strong> (what my robot hands must DO) and a <strong>Description</strong> (what the finished object LOOKS like)!”
            </p>
          </div>
        </div>

        {/* Side-by-side Examples */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
          <div style={{ background: '#ffffff', color: '#1b1238', borderRadius: '18px', padding: '16px', border: '2.5px solid #38bdf8' }}>
            <span style={{ display: 'inline-block', background: '#0284c7', color: '#fff', borderRadius: '999px', padding: '3px 11px', fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, marginBottom: '6px' }}>
              📋 INSTRUCTIONS (What to Do)
            </span>
            <p style={{ margin: '0 0 8px', fontSize: '15px', color: 'var(--color-muted)' }}>
              Tell us <strong>step by step</strong> what action to take using sequence words:
            </p>
            <div style={{ background: '#f0f9ff', borderRadius: '12px', padding: '10px 12px', fontSize: '14.5px', fontWeight: 700 }}>
              “<strong>First</strong>, fold the blue paper in half. <strong>Next</strong>, fold both corners toward the centre.”
            </div>
          </div>

          <div style={{ background: '#fff9ee', color: '#1b1238', borderRadius: '18px', padding: '16px', border: '2.5px solid #fcd34d' }}>
            <span style={{ display: 'inline-block', background: '#b45309', color: '#fff', borderRadius: '999px', padding: '3px 11px', fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, marginBottom: '6px' }}>
              🎨 DESCRIPTIONS (How It Looks)
            </span>
            <p style={{ margin: '0 0 8px', fontSize: '15px', color: 'var(--color-muted)' }}>
              Tell us what something <strong>looks like, feels like, or is like</strong>:
            </p>
            <div style={{ background: '#ffffff', borderRadius: '12px', padding: '10px 12px', fontSize: '14.5px', fontWeight: 700, border: '1px solid #f3e6c8' }}>
              “The finished paper boat is <strong>bright blue</strong>, <strong>lightweight</strong>, and has a <strong>tall triangular sail</strong>.”
            </div>
          </div>
        </div>
      </div>

      {/* Sequence Words */}
      <div className="cream-clue-box" style={{ marginBottom: '20px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#78350f', marginBottom: '6px', textTransform: 'uppercase' }}>
          🔑 Sequence Words Used in Instructions
        </div>
        {['First', 'Next', 'Then', 'Finally'].map((w) => (
          <span key={w} className="clue-pill">
            {w}
          </span>
        ))}
      </div>

      {/* Interactive Activity: Tap the Correct First Step */}
      <div style={{ background: '#f0fdfa', border: '2px solid #99f6e4', borderRadius: '20px', padding: '18px 20px', marginBottom: '20px' }}>
        <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>🎯 Workshop Challenge</div>
        <h3 style={{ fontSize: '19.5px', fontWeight: 800, marginBottom: '10px' }}>
          These instructions got mixed up! Tap the correct FIRST step:
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {MIXED_STEPS.map((st) => {
            const isPicked = pickedStepId === st.id;
            return (
              <button
                key={st.id}
                type="button"
                className={`btn-option ${isPicked ? (st.isFirst ? 'btn-option--correct' : 'btn-option--wrong') : ''}`}
                onClick={() => {
                  setPickedStepId(st.id);
                  speech.speak(st.reason);
                }}
              >
                <span>{st.text}</span>
                {isPicked && st.isFirst && <CheckCircle2 size={18} />}
              </button>
            );
          })}
        </div>

        {pickedStep && (
          <div className={`feedback-banner ${pickedStep.isFirst ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
            {pickedStep.reason}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Read “Let’s Make a Paper Boat”</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
