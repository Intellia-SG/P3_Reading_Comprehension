import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS5IntroDominoLabProps {
  onNextPhase: () => void;
}

interface LabDominoPair {
  id: string;
  causeEmoji: string;
  causeText: string;
  effectEmoji: string;
  effectText: string;
  linkWord: string;
  explanation: string;
}

const LAB_DOMINOES: LabDominoPair[] = [
  {
    id: 'd1',
    causeEmoji: '🌧️',
    causeText: 'It rained heavily.',
    effectEmoji: '💧',
    effectText: 'The playground became wet.',
    linkWord: 'SO',
    explanation: 'The heavy rain (Cause) made the playground wet (Effect)!',
  },
  {
    id: 'd2',
    causeEmoji: '☀️',
    causeText: 'The ice cream sat in hot sun.',
    effectEmoji: '🍦',
    effectText: 'It melted into a puddle.',
    linkWord: 'AS A RESULT',
    explanation: 'The hot sun (Cause) caused the ice cream to melt (Effect)!',
  },
  {
    id: 'd3',
    causeEmoji: '🌱',
    causeText: 'Maya watered the seed daily.',
    effectEmoji: '🌸',
    effectText: 'A bright flower bloomed!',
    linkWord: 'SO',
    explanation: 'Daily watering (Cause) helped the flower bloom (Effect)!',
  },
  {
    id: 'd4',
    causeEmoji: '⏰',
    causeText: 'Ben forgot to set his alarm.',
    effectEmoji: '🏃',
    effectText: 'He woke up late for school.',
    linkWord: 'BECAUSE',
    explanation: 'Forgetting the alarm (Cause) resulted in waking up late (Effect)!',
  },
];

export const CS5IntroDominoLab: React.FC<CS5IntroDominoLabProps> = ({ onNextPhase }) => {
  const [triggeredIds, setTriggeredIds] = useState<Record<string, boolean>>({ d1: true });
  const [activeId, setActiveId] = useState<string>('d1');

  const active = LAB_DOMINOES.find((d) => d.id === activeId) || LAB_DOMINOES[0];
  const triggeredCount = Object.keys(triggeredIds).length;

  const triggerDomino = (d: LabDominoPair) => {
    setActiveId(d.id);
    setTriggeredIds((prev) => ({ ...prev, [d.id]: true }));
    speech.speak(`Cause: ${d.causeText} ${d.linkWord}... Effect: ${d.effectText}`);
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#1f5fbf', background: '#dbeafe' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE DOMINO DISCOVERY LAB</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Cause &amp; Effect Dominoes</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Domino Discovery Lab! A Cause is why something happens. An Effect is what happens because of it—just like pushing one domino knocks over the next!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Blue = Cause & Orange = Effect Legend */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '12px', marginBottom: '18px' }}>
        <div
          style={{
            borderRadius: '18px',
            border: '2.5px solid #2563eb',
            background: '#dbeafe',
            padding: '15px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '16px', color: '#1d4ed8', marginBottom: '4px' }}>
            🟦 CAUSE = WHY Something Happens
          </div>
          <p style={{ margin: 0, fontSize: '14px', color: '#1e3a8a', fontWeight: 600 }}>
            Happens <strong>FIRST</strong> and pushes the next event into motion!
          </p>
        </div>

        <div
          style={{
            borderRadius: '18px',
            border: '2.5px solid #ea580c',
            background: '#ffedd5',
            padding: '15px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '16px', color: '#c2410c', marginBottom: '4px' }}>
            🟧 EFFECT = WHAT Happens Because of It
          </div>
          <p style={{ margin: 0, fontSize: '14px', color: '#7c2d12', fontWeight: 600 }}>
            Happens <strong>AFTER</strong> as the result of the cause!
          </p>
        </div>
      </div>

      {/* Colourful Physics Domino Lab Stage */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #1e3a8a',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 58%, #0f766e 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#93c5fd' }}>
            🧪 TAP A BLUE CAUSE DOMINO TO KNOCK OVER ITS ORANGE EFFECT!
          </div>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '12.5px',
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.16)',
              color: '#fde047',
            }}
          >
            Dominoes Tested: {triggeredCount}/{LAB_DOMINOES.length}
          </span>
        </div>

        {/* Selector Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {LAB_DOMINOES.map((d, idx) => {
            const isActive = d.id === activeId;
            const done = !!triggeredIds[d.id];
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => triggerDomino(d)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '12px',
                  border: isActive ? '2.5px solid #fde047' : '1.5px solid rgba(255,255,255,0.28)',
                  background: isActive ? '#fef08a' : 'rgba(255,255,255,0.12)',
                  color: isActive ? '#713f12' : '#ffffff',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                }}
              >
                {done ? '✓ ' : ''}{d.causeEmoji} Domino {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Animated Cause -> Arrow -> Effect Domino Stage */}
        <div
          style={{
            background: '#f8fafc',
            borderRadius: '18px',
            padding: '20px',
            color: '#0f172a',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '14px',
            alignItems: 'center',
          }}
        >
          {/* Blue Cause Domino */}
          <button
            type="button"
            onClick={() => triggerDomino(active)}
            style={{
              textAlign: 'center',
              borderRadius: '16px',
              border: '3px solid #2563eb',
              background: 'linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%)',
              color: '#ffffff',
              padding: '18px 14px',
              cursor: 'pointer',
              transform: 'rotate(-8deg)',
              boxShadow: '0 10px 22px rgba(37,99,235,0.32)',
              transition: 'transform 0.25s ease',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.06em', opacity: 0.9 }}>
              🟦 CAUSE (TAP!)
            </div>
            <div style={{ fontSize: '34px', margin: '6px 0' }}>{active.causeEmoji}</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 800 }}>
              {active.causeText}
            </div>
          </button>

          {/* Animated Arrow Link */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 14px',
                borderRadius: '999px',
                background: '#fef08a',
                color: '#713f12',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13px',
                marginBottom: '6px',
              }}
            >
              {active.linkWord}
            </div>
            <div style={{ fontSize: '34px', fontWeight: 900, color: '#1f5fbf' }}>➔</div>
            <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#475569' }}>pushes &amp; causes</div>
          </div>

          {/* Orange Effect Domino */}
          <div
            className="animate-pop"
            key={active.id}
            style={{
              textAlign: 'center',
              borderRadius: '16px',
              border: '3px solid #ea580c',
              background: 'linear-gradient(180deg, #fb923c 0%, #ea580c 100%)',
              color: '#ffffff',
              padding: '18px 14px',
              transform: 'rotate(8deg)',
              boxShadow: '0 10px 22px rgba(234,88,12,0.32)',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.06em', opacity: 0.95 }}>
              🟧 EFFECT (RESULT)
            </div>
            <div style={{ fontSize: '34px', margin: '6px 0' }}>{active.effectEmoji}</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 800 }}>
              {active.effectText}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: '12px',
            padding: '10px 14px',
            borderRadius: '12px',
            background: 'rgba(220,252,231,0.16)',
            border: '1px solid rgba(74,222,128,0.45)',
            fontSize: '14px',
            fontWeight: 700,
            color: '#dcfce7',
          }}
        >
          <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
          {active.explanation}
        </div>
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Go to Story: The Flooded Playground</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
