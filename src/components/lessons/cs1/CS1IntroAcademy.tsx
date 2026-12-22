import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, Search, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS1IntroAcademyProps {
  onNextPhase: () => void;
}

type ToolType = 'literal' | 'inferential';

interface AcademyQuestion {
  id: string;
  question: string;
  correctTool: ToolType;
  clueShown: string;
  explanation: string;
}

const ACADEMY_QUESTIONS: AcademyQuestion[] = [
  {
    id: 'aq1',
    question: 'What colour was Maya’s scarf?',
    correctTool: 'literal',
    clueShown: 'Printed directly on the page: "red scarf"',
    explanation: 'Spot on! Use the Literal Detective Lens because "red scarf" is written right on the page!',
  },
  {
    id: 'aq2',
    question: 'How was the weather in the park?',
    correctTool: 'inferential',
    clueShown: 'Clues combined: "shivered" + "icy wind" + "cold hands"',
    explanation: 'Brilliant X-Ray thinking! The text never uses the word "freezing", so we combine clues to infer cold, windy weather!',
  },
  {
    id: 'aq3',
    question: 'Why did Maya blow onto her hands?',
    correctTool: 'inferential',
    clueShown: 'Clues combined: "cold hands" + people warm cold fingers with warm breath',
    explanation: 'Nice X-Ray scan! You used passage clues plus what you already know to figure out her hands felt freezing!',
  },
];

export const CS1IntroAcademy: React.FC<CS1IntroAcademyProps> = ({ onNextPhase }) => {
  const [equippedTool, setEquippedTool] = useState<ToolType>('literal');
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const solvedCount = Object.keys(solvedMap).length;

  const handleCheckQuestion = (q: AcademyQuestion) => {
    if (equippedTool === q.correctTool) {
      setSolvedMap((prev) => ({ ...prev, [q.id]: true }));
      setFeedback({ ok: true, text: q.explanation });
      speech.speak(q.explanation);
    } else {
      const hintText =
        q.correctTool === 'literal'
          ? 'Try switching to the Literal Detective Lens! Those exact answer words are printed right in the passage.'
          : 'Switch on your Inferential X-Ray Goggles! You need to combine clues and think beyond the exact printed words.';
      setFeedback({ ok: false, text: hintText });
      speech.speak(hintText);
    }
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#1f5fbf', background: '#dbeafe' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE X-RAY READING ACADEMY</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Literal Lens vs. Inferential X-Ray Goggles</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the X-Ray Reading Academy! Good reading detectives use two special tools. The Literal Detective Lens finds answers printed directly on the page. The Inferential X-Ray Goggles help you combine clues and thinking to discover hidden meaning!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Detective Academy Header Stage */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #1e3a8a',
          background:
            equippedTool === 'inferential'
              ? 'linear-gradient(135deg, #0f172a 0%, #312e81 60%, #0e7490 100%)'
              : 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 60%, #0284c7 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '20px',
          transition: 'background 0.35s ease',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              className="stage-bob"
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '18px',
                background: equippedTool === 'literal' ? '#fde047' : '#22d3ee',
                color: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.28)',
              }}
            >
              {equippedTool === 'literal' ? '🔎' : '🥽'}
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#bfdbfe' }}>
                EQUIPPED DETECTIVE TOOL
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 800 }}>
                {equippedTool === 'literal'
                  ? 'Literal Detective Lens (Right There!)'
                  : 'Inferential X-Ray Goggles (Clues + Brain!)'}
              </div>
            </div>
          </div>

          {/* Tool Selector Buttons */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                setEquippedTool('literal');
                setFeedback(null);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 15px',
                borderRadius: '12px',
                border: equippedTool === 'literal' ? '2.5px solid #fde047' : '1.5px solid rgba(255,255,255,0.3)',
                background: equippedTool === 'literal' ? '#fef08a' : 'rgba(255,255,255,0.12)',
                color: equippedTool === 'literal' ? '#713f12' : '#ffffff',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13.5px',
                cursor: 'pointer',
              }}
            >
              <Search size={15} />
              <span>1. Literal Detective Lens</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEquippedTool('inferential');
                setFeedback(null);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 15px',
                borderRadius: '12px',
                border: equippedTool === 'inferential' ? '2.5px solid #22d3ee' : '1.5px solid rgba(255,255,255,0.3)',
                background: equippedTool === 'inferential' ? '#cffafe' : 'rgba(255,255,255,0.12)',
                color: equippedTool === 'inferential' ? '#164e63' : '#ffffff',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13.5px',
                cursor: 'pointer',
              }}
            >
              <Eye size={15} />
              <span>2. Inferential X-Ray Goggles</span>
            </button>
          </div>
        </div>

        {/* Two Detective Tool Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '16px' }}>
          <div
            style={{
              background: equippedTool === 'literal' ? '#fefce8' : 'rgba(255,255,255,0.1)',
              color: equippedTool === 'literal' ? '#713f12' : '#e0f2fe',
              borderRadius: '16px',
              padding: '14px',
              border: equippedTool === 'literal' ? '2px solid #facc15' : '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', marginBottom: '4px' }}>
              🔎 Tool 1: Literal Detective Lens
            </div>
            <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.5 }}>
              Literal answers are <strong>directly written</strong> in the passage. You can put your finger right on the exact words!
            </p>
          </div>

          <div
            style={{
              background: equippedTool === 'inferential' ? '#ecfeff' : 'rgba(255,255,255,0.1)',
              color: equippedTool === 'inferential' ? '#164e63' : '#e0f2fe',
              borderRadius: '16px',
              padding: '14px',
              border: equippedTool === 'inferential' ? '2px solid #22d3ee' : '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', marginBottom: '4px' }}>
              🥽 Tool 2: Inferential X-Ray Goggles
            </div>
            <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.5 }}>
              Inferential answers are discovered by <strong>combining clues</strong> in the text with what you already know!
            </p>
          </div>
        </div>

        {/* Live X-Ray / Highlight Sample Passage */}
        <div
          style={{
            background: equippedTool === 'inferential' ? '#090d24' : '#ffffff',
            color: equippedTool === 'inferential' ? '#e2e8f0' : '#1e293b',
            borderRadius: '16px',
            padding: '16px 18px',
            border: equippedTool === 'inferential' ? '2px solid #22d3ee' : '2px solid #fde047',
            transition: 'all 0.28s ease',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '11.5px',
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: '999px',
                background: equippedTool === 'literal' ? '#fef08a' : '#164e63',
                color: equippedTool === 'literal' ? '#854d0e' : '#67e8f9',
              }}
            >
              {equippedTool === 'literal' ? '🔎 LITERAL HIGHLIGHT VIEW' : '🥽 X-RAY CLUE SCANNER VIEW'}
            </span>
            <span style={{ fontSize: '12.5px', fontWeight: 700, opacity: 0.85 }}>
              Switch tools above to see what each tool reveals!
            </span>
          </div>

          <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.75 }}>
            Maya{' '}
            <mark
              style={{
                background: equippedTool === 'inferential' ? '#0e7490' : 'transparent',
                color: equippedTool === 'inferential' ? '#cffafe' : 'inherit',
                padding: equippedTool === 'inferential' ? '2px 6px' : 0,
                borderRadius: '6px',
                fontWeight: equippedTool === 'inferential' ? 800 : 400,
              }}
            >
              shivered
            </mark>{' '}
            as{' '}
            <mark
              style={{
                background: equippedTool === 'inferential' ? '#0e7490' : 'transparent',
                color: equippedTool === 'inferential' ? '#cffafe' : 'inherit',
                padding: equippedTool === 'inferential' ? '2px 6px' : 0,
                borderRadius: '6px',
                fontWeight: equippedTool === 'inferential' ? 800 : 400,
              }}
            >
              icy wind
            </mark>{' '}
            blew through the park. She pulled her{' '}
            <mark
              style={{
                background: equippedTool === 'literal' ? '#fef08a' : 'transparent',
                color: equippedTool === 'literal' ? '#713f12' : 'inherit',
                padding: equippedTool === 'literal' ? '2px 6px' : 0,
                borderRadius: '6px',
                fontWeight: equippedTool === 'literal' ? 800 : 400,
              }}
            >
              red scarf
            </mark>{' '}
            tightly around her neck and{' '}
            <mark
              style={{
                background: equippedTool === 'inferential' ? '#0e7490' : 'transparent',
                color: equippedTool === 'inferential' ? '#cffafe' : 'inherit',
                padding: equippedTool === 'inferential' ? '2px 6px' : 0,
                borderRadius: '6px',
                fontWeight: equippedTool === 'inferential' ? 800 : 400,
              }}
            >
              blew onto her cold hands
            </mark>
            .
          </p>

          <div
            style={{
              marginTop: '12px',
              padding: '10px 12px',
              borderRadius: '10px',
              background: equippedTool === 'literal' ? '#fefce8' : 'rgba(34,211,238,0.12)',
              fontSize: '13.5px',
              fontWeight: 700,
            }}
          >
            {equippedTool === 'literal' ? (
              <span>
                🔎 <strong>Literal Example:</strong> &ldquo;What colour was Maya&rsquo;s scarf?&rdquo; → <strong>Red!</strong> (Point right to the yellow highlight!)
              </span>
            ) : (
              <span>
                🥽 <strong>Inferential Example:</strong> &ldquo;How did Maya feel in the park?&rdquo; → <strong>Freezing cold!</strong> (X-Ray clues: shivered + icy wind + cold hands!)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Tool-Switching Challenge */}
      <div
        style={{
          background: '#f8fafc',
          border: '2px solid #cbd5e1',
          borderRadius: '18px',
          padding: '18px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#1f5fbf' }}>
              🎯 ACADEMY TEST · SWITCH TOOLS TO IDENTIFY EACH QUESTION
            </div>
            <p style={{ margin: '2px 0 0', fontSize: '14.5px', fontWeight: 700, color: '#1e293b' }}>
              Pick the matching tool above (🔎 Literal Lens or 🥽 X-Ray Goggles), then tap the question cards below!
            </p>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '13px',
              fontWeight: 800,
              padding: '5px 12px',
              borderRadius: '999px',
              background: '#dbeafe',
              color: '#1e40af',
            }}
          >
            Solved: {solvedCount}/{ACADEMY_QUESTIONS.length}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px' }}>
          {ACADEMY_QUESTIONS.map((q) => {
            const done = !!solvedMap[q.id];
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => handleCheckQuestion(q)}
                style={{
                  textAlign: 'left',
                  padding: '13px 14px',
                  borderRadius: '14px',
                  border: done ? '2px solid #16a34a' : '2px solid #cbd5e1',
                  background: done ? '#dcfce7' : '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.16s ease',
                }}
              >
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '14.5px', color: '#0f172a', marginBottom: '6px' }}>
                  {q.question}
                </div>
                {done ? (
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#166534' }}>
                    ✓ {q.correctTool === 'literal' ? '🔎 Literal Lens' : '🥽 X-Ray Goggles'} · {q.clueShown}
                  </div>
                ) : (
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#475569' }}>
                    Equipped: {equippedTool === 'literal' ? '🔎 Literal Lens' : '🥽 X-Ray Goggles'} (Tap to test)
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            className="animate-pop"
            style={{
              marginTop: '12px',
              padding: '12px 14px',
              borderRadius: '12px',
              background: feedback.ok ? '#dcfce7' : '#fef3c7',
              color: feedback.ok ? '#166534' : '#92400e',
              fontWeight: 700,
              fontSize: '14px',
            }}
          >
            {feedback.ok ? <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> : '💡 '}
            {feedback.text}
          </div>
        )}
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Go to Story: The Rainy Day Surprise</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
