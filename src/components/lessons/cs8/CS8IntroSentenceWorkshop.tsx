import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS8IntroSentenceWorkshopProps {
  onNextPhase: () => void;
}

const UPGRADE_PAIRS = [
  {
    id: 'u1',
    question: 'When did the class arrive at the museum?',
    incomplete: 'At ten o’clock.',
    complete: 'Class 3E arrived at the Science Museum at ten o’clock.',
    why: 'Starts with a capital letter, repeats the subject & verb ("Class 3E arrived"), and ends with a full stop!',
  },
  {
    id: 'u2',
    question: 'What did Maya see in the Great Hall?',
    incomplete: 'A dinosaur.',
    complete: 'Maya saw a towering dinosaur skeleton in the Great Hall.',
    why: 'Includes the doing word (verb) "saw" and tells the full thought clearly.',
  },
  {
    id: 'u3',
    question: 'Why was Robo-Spark Maya’s favourite exhibit?',
    incomplete: 'Because it told riddles.',
    complete: 'Robo-Spark was Maya’s favourite exhibit because it could answer science riddles.',
    why: 'Mirrors the question first before giving the reason after "because"!',
  },
];

export const CS8IntroSentenceWorkshop: React.FC<CS8IntroSentenceWorkshopProps> = ({ onNextPhase }) => {
  const [upgradedIds, setUpgradedIds] = useState<string[]>(['u1']);

  const toggleUpgrade = (pair: (typeof UPGRADE_PAIRS)[number]) => {
    if (!upgradedIds.includes(pair.id)) {
      setUpgradedIds((prev) => [...prev, pair.id]);
    }
    speech.speak(`Complete sentence: ${pair.complete}`);
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#6a3cf0', background: '#ede9fe' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE SENTENCE CONSTRUCTION WORKSHOP</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Answering in Complete Sentences</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Sentence Construction Workshop! Single-word answers are incomplete. Start with a capital letter, mirror words from the question, include a verb, and finish with a full stop!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* 4 Building Brick Rules */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '10px', marginBottom: '18px' }}>
        {[
          { badge: 'BRICK 1', color: '#2563eb', bg: '#dbeafe', title: 'Capital Letter', desc: 'Always start the first word big.' },
          { badge: 'BRICK 2', color: '#7c3aed', bg: '#ede9fe', title: 'Subject', desc: 'Mirror WHO or WHAT from the question.' },
          { badge: 'BRICK 3', color: '#0f766e', bg: '#ccfbf1', title: 'Verb + Answer', desc: 'Add the doing word and exact detail.' },
          { badge: 'BRICK 4', color: '#ea580c', bg: '#ffedd5', title: 'Full Stop (.)', desc: 'Finish cleanly with punctuation.' },
        ].map((b) => (
          <div
            key={b.badge}
            style={{
              borderRadius: '16px',
              border: `2px solid ${b.color}`,
              background: b.bg,
              padding: '13px',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 800, color: b.color }}>{b.badge}</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15.5px', color: '#0f172a', margin: '2px 0' }}>
              {b.title}
            </div>
            <div style={{ fontSize: '13px', color: '#334155', fontWeight: 600 }}>{b.desc}</div>
          </div>
        ))}
      </div>

      {/* Interactive Upgrade Bench */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #5b21b6',
          background: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 60%, #6d28d9 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '18px',
        }}
      >
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#ddd6fe', marginBottom: '6px' }}>
          🏗️ WORKSHOP UPGRADE BENCH · TAP EACH FRAGMENT TO BUILD A COMPLETE SENTENCE ({upgradedIds.length}/3)
        </div>

        <div style={{ display: 'grid', gap: '12px', marginTop: '12px' }}>
          {UPGRADE_PAIRS.map((pair) => {
            const upgraded = upgradedIds.includes(pair.id);
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => toggleUpgrade(pair)}
                style={{
                  textAlign: 'left',
                  background: '#ffffff',
                  color: '#0f172a',
                  borderRadius: '16px',
                  border: upgraded ? '2.5px solid #16a34a' : '2px dashed #c4b5fd',
                  padding: '15px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#5b21b6', marginBottom: '4px' }}>
                  ❓ {pair.question}
                </div>
                <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#b91c1c', marginBottom: upgraded ? '8px' : 0 }}>
                  ❌ Incomplete: &ldquo;{pair.incomplete}&rdquo;
                </div>
                {upgraded ? (
                  <div className="animate-pop">
                    <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#166534', marginBottom: '4px' }}>
                      <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                      Complete: &ldquo;{pair.complete}&rdquo;
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}>
                      💡 {pair.why}
                    </div>
                  </div>
                ) : (
                  <div style={{ marginTop: '6px', fontSize: '12.5px', fontWeight: 800, color: '#6d28d9' }}>
                    Tap to upgrade this fragment →
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Go to Story: A Visit to the Science Museum</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
