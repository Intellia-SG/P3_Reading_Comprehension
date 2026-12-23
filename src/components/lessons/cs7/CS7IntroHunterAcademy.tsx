import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Highlighter, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS7IntroHunterAcademyProps {
  onNextPhase: () => void;
}

const DEMO_SENTENCES = [
  {
    id: 's1',
    text: 'After dinner, Leo walked upstairs with his mother carrying a storybook.',
    isEvidence: false,
    feedback: 'That tells us who was walking upstairs, not whether Leo felt afraid of the dark.',
  },
  {
    id: 's2',
    text: 'Leo held his mother’s hand tightly and switched on every light before entering the room.',
    isEvidence: true,
    feedback: 'Bingo! Holding her hand tightly and turning on every light directly proves Leo felt afraid of the dark!',
  },
  {
    id: 's3',
    text: 'A neat row of blue comic books sat on Leo’s wooden shelf.',
    isEvidence: false,
    feedback: 'That describes the bookshelf, not Leo’s fear of the dark.',
  },
];

export const CS7IntroHunterAcademy: React.FC<CS7IntroHunterAcademyProps> = ({ onNextPhase }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const picked = DEMO_SENTENCES.find((s) => s.id === selectedId);

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE EVIDENCE HUNTER ACADEMY</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Proving Answers with Text Evidence</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Evidence Hunter Academy! Evidence is information from a passage that proves or supports an answer. Read the question, search for clues, highlight the exact sentence, and check that it matches!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* 4 Evidence Hunter Steps */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '10px', marginBottom: '18px' }}>
        {[
          { num: '1', title: 'Read the Question', desc: 'Check carefully what you need to prove.' },
          { num: '2', title: 'Search for Clues', desc: 'Scan for keywords or matching actions.' },
          { num: '3', title: 'Highlight the Sentence', desc: 'Pick the exact sentence that proves it.' },
          { num: '4', title: 'Check the Match', desc: 'Make sure the proof really answers the question!' },
        ].map((step) => (
          <div
            key={step.num}
            style={{
              borderRadius: '16px',
              border: '2px solid #99f6e4',
              background: '#f0fdfa',
              padding: '13px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '14.5px', color: '#0f766e', marginBottom: '4px' }}>
              STEP {step.num}: {step.title}
            </div>
            <div style={{ fontSize: '13px', color: '#334155', fontWeight: 600 }}>{step.desc}</div>
          </div>
        ))}
      </div>

      {/* Interactive Virtual Highlighter Academy Demo */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #0f766e',
          background: 'linear-gradient(135deg, #064e3b 0%, #0f766e 60%, #0284c7 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#a7f3d0' }}>
          <Highlighter size={16} />
          <span>LIBRARY ACADEMY PRACTICE · USE YOUR VIRTUAL HIGHLIGHTER</span>
        </div>

        <h3 style={{ margin: '0 0 14px', fontSize: '20px', fontWeight: 800 }}>
          Question: &ldquo;Was Leo afraid of the dark?&rdquo; — Tap the supporting sentence!
        </h3>

        <div style={{ display: 'grid', gap: '10px' }}>
          {DEMO_SENTENCES.map((s) => {
            const active = selectedId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedId(s.id);
                  speech.speak(s.feedback);
                }}
                style={{
                  textAlign: 'left',
                  padding: '13px 16px',
                  borderRadius: '14px',
                  border: active
                    ? s.isEvidence
                      ? '3px solid #facc15'
                      : '2.5px solid #fca5a5'
                    : '1.5px solid rgba(255,255,255,0.28)',
                  background: active
                    ? s.isEvidence
                      ? '#fef08a'
                      : '#fee2e2'
                    : '#ffffff',
                  color: active ? (s.isEvidence ? '#713f12' : '#991b1b') : '#0f172a',
                  fontSize: '15.5px',
                  lineHeight: 1.65,
                  fontWeight: active && s.isEvidence ? 800 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                }}
              >
                {active && s.isEvidence ? '🖍️ ' : ''}{s.text}
              </button>
            );
          })}
        </div>

        {picked && (
          <div
            className="animate-pop"
            style={{
              marginTop: '14px',
              padding: '12px 14px',
              borderRadius: '12px',
              background: picked.isEvidence ? '#dcfce7' : '#fef3c7',
              color: picked.isEvidence ? '#166534' : '#92400e',
              fontWeight: 700,
              fontSize: '14px',
            }}
          >
            {picked.isEvidence ? <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> : '🔎 '}
            {picked.feedback}
          </div>
        )}
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Go to Story: The Secret of the Old Tree</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
