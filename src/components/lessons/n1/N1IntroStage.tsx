import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Play, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';

interface N1IntroStageProps {
  onNextPhase: () => void;
}

const KEYWORDS = [
  { word: 'Story', meaning: 'A tale about characters and what happens to them.' },
  { word: 'Passage', meaning: 'A short piece of writing you read and understand.' },
  { word: 'Beginning', meaning: 'The start! Shows who is here and where they are.' },
  { word: 'Middle', meaning: 'The exciting events or problem that happens next.' },
  { word: 'Ending', meaning: 'How everything finishes and gets solved at last!' },
];

const MINI_STORY_FRAMES = [
  {
    id: 'beg',
    part: 'BEGINNING',
    title: '1. Sunny Yard Start',
    caption: 'Leo bounces his shiny red ball in the sunny yard.',
    bg: '#ecfdf5',
    border: '#6ee7b7',
    badgeColor: '#0f766e',
  },
  {
    id: 'mid',
    part: 'MIDDLE',
    title: '2. Ball in the Bush!',
    caption: 'Oops! The ball rolls deep under a leafy rose bush.',
    bg: '#fffbeb',
    border: '#fcd34d',
    badgeColor: '#b45309',
  },
  {
    id: 'end',
    part: 'ENDING',
    title: '3. Happy Rescue',
    caption: 'Leo reaches gently with a stick, grabs the ball, and cheers!',
    bg: '#f3efff',
    border: '#c9b8ff',
    badgeColor: '#6a3cf0',
  },
];

export const N1IntroStage: React.FC<N1IntroStageProps> = ({ onNextPhase }) => {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [bookOpened, setBookOpened] = useState(false);
  const [activeKeyword, setActiveKeyword] = useState(KEYWORDS[0]);
  const [pickedPicture, setPickedPicture] = useState<'beg' | 'mid' | 'end' | null>(null);

  useEffect(() => {
    const t1 = window.setTimeout(() => setCurtainOpen(true), 250);
    const t2 = window.setTimeout(() => setBookOpened(true), 700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const handleWelcomeNarration = () => {
    speech.speak(
      'Welcome to the Story Theatre! I am Pip, your reading companion. Today we enter the Story World! A story has characters, exciting events, and an ending. Every story is built in three parts: Beginning, Middle, and Ending.'
    );
  };

  const renderPictureSvg = (part: 'beg' | 'mid' | 'end') => {
    if (part === 'beg') {
      return (
        <svg viewBox="0 0 260 150" className="w-full" style={{ borderRadius: '12px' }}>
          <rect width="260" height="150" fill="#DBEAFE" />
          <circle cx="218" cy="34" r="18" fill="#FDE047" />
          <rect y="102" width="260" height="48" fill="#86EFAC" />
          {/* Leo */}
          <circle cx="88" cy="64" r="15" fill="#FDBA74" />
          <path d="M73 60 C73 46, 103 46, 103 60" fill="#2A0F63" />
          <rect x="74" y="79" width="28" height="32" rx="8" fill="#6A3CF0" />
          {/* Red Ball */}
          <circle cx="144" cy="96" r="14" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M132 96 Q144 84 156 96" stroke="#FCA5A5" strokeWidth="2" fill="none" />
        </svg>
      );
    }
    if (part === 'mid') {
      return (
        <svg viewBox="0 0 260 150" className="w-full" style={{ borderRadius: '12px' }}>
          <rect width="260" height="150" fill="#FEF3C7" />
          <rect y="102" width="260" height="48" fill="#86EFAC" />
          {/* Bush hiding ball */}
          <circle cx="176" cy="94" r="32" fill="#15803D" />
          <circle cx="206" cy="98" r="26" fill="#16A34A" />
          <circle cx="164" cy="108" r="11" fill="#EF4444" />
          {/* Surprised Leo */}
          <circle cx="72" cy="64" r="15" fill="#FDBA74" />
          <rect x="58" y="79" width="28" height="32" rx="8" fill="#6A3CF0" />
          <text x="102" y="54" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800" fill="#B45309">!?</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 260 150" className="w-full" style={{ borderRadius: '12px' }}>
        <rect width="260" height="150" fill="#EDE9FE" />
        <rect y="102" width="260" height="48" fill="#86EFAC" />
        <circle cx="118" cy="62" r="15" fill="#FDBA74" />
        <rect x="104" y="77" width="28" height="32" rx="8" fill="#6A3CF0" />
        <circle cx="164" cy="66" r="13" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
        <text x="194" y="56" fontSize="22">✨</text>
      </svg>
    );
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      {/* Header Row */}
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#6a3cf0' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — ENTER THE STORY WORLD</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Welcome to the Story Theatre</h2>
        </div>

        <button type="button" className="btn-listen" onClick={handleWelcomeNarration}>
          <Volume2 size={16} />
          <span>Listen to Pip</span>
        </button>
      </div>

      {/* Animated Theatre Stage with Curtains & Opening Storybook */}
      <div
        className={curtainOpen ? 'theatre-curtain-open' : ''}
        style={{
          position: 'relative',
          borderRadius: '22px',
          overflow: 'hidden',
          border: '3px solid #2a0f63',
          background: 'linear-gradient(180deg, #1e1240 0%, #3a2178 65%, #78350f 65%, #92400e 100%)',
          padding: '26px 20px 22px',
          marginBottom: '22px',
          minHeight: '295px',
          boxShadow: '0 18px 36px -14px rgba(42, 15, 99, 0.45)',
        }}
      >
        {/* Stage Spotlight */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 35%, rgba(255, 224, 130, 0.28), transparent 65%)',
            pointerEvents: 'none',
          }}
        />

        {/* Animated Velvet Curtains */}
        <div
          className="theatre-curtain-left"
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: '52%',
            background: 'linear-gradient(90deg, #7f1d1d 0%, #b91c1c 65%, #991b1b 100%)',
            zIndex: 4,
            pointerEvents: 'none',
            borderRight: '4px solid #fcd34d',
          }}
        />
        <div
          className="theatre-curtain-right"
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            width: '52%',
            background: 'linear-gradient(270deg, #7f1d1d 0%, #b91c1c 65%, #991b1b 100%)',
            zIndex: 4,
            pointerEvents: 'none',
            borderLeft: '4px solid #fcd34d',
          }}
        />

        {/* Top Valance */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '20px',
            background: 'linear-gradient(180deg, #991b1b, #7f1d1d)',
            borderBottom: '3px solid #fcd34d',
            zIndex: 5,
          }}
        />

        {/* Stage Content: Companion + Opening Storybook */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '18px',
            alignItems: 'center',
            marginTop: '10px',
            padding: '0 28px',
          }}
        >
          {/* Reading Companion */}
          <div
            style={{
              background: 'rgba(255, 249, 238, 0.96)',
              border: '2px solid #fcd34d',
              borderRadius: '18px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div className="stage-bob" style={{ flexShrink: 0 }}>
              <PipMascot size={66} mood="happy" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
                Your Reading Companion
              </div>
              <p style={{ margin: '4px 0 0', fontSize: '15.5px', fontWeight: 700, color: '#1b1238', lineHeight: 1.45 }}>
                “Welcome to our Story Theatre! Every story has characters, exciting events, and a satisfying ending!”
              </p>
            </div>
          </div>

          {/* Animated Opening Storybook */}
          <div
            className={bookOpened ? 'book-open-anim' : ''}
            style={{
              background: '#fff9ee',
              border: '3px solid #6a3cf0',
              borderRadius: '18px',
              padding: '14px 16px',
              boxShadow: '0 14px 28px rgba(0, 0, 0, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#2a0f63' }}>
                📖 Open Storybook
              </span>
              <button
                type="button"
                className="btn-listen"
                style={{ minHeight: '30px', padding: '3px 10px', fontSize: '12px' }}
                onClick={() => {
                  setBookOpened(false);
                  window.setTimeout(() => setBookOpened(true), 60);
                  speech.speak('A story opens in three clear parts: Beginning, Middle, and Ending!');
                }}
              >
                <BookOpen size={13} />
                <span>Replay Book</span>
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              <div style={{ background: '#ecfdf5', border: '1.5px solid #6ee7b7', borderRadius: '12px', padding: '9px', textAlign: 'center' }}>
                <div style={{ fontSize: '20px' }}>🌱</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#0f766e' }}>Beginning</div>
                <div style={{ fontSize: '11.5px', color: '#1b1238' }}>Who &amp; Where</div>
              </div>
              <div style={{ background: '#fffbeb', border: '1.5px solid #fcd34d', borderRadius: '12px', padding: '9px', textAlign: 'center' }}>
                <div style={{ fontSize: '20px' }}>⭐</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#b45309' }}>Middle</div>
                <div style={{ fontSize: '11.5px', color: '#1b1238' }}>Events &amp; Problem</div>
              </div>
              <div style={{ background: '#f3efff', border: '1.5px solid #c9b8ff', borderRadius: '12px', padding: '9px', textAlign: 'center' }}>
                <div style={{ fontSize: '20px' }}>🏁</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#6a3cf0' }}>Ending</div>
                <div style={{ fontSize: '11.5px', color: '#1b1238' }}>How It Ends</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Illustrated Short Story Example */}
      <div style={{ marginBottom: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          <h3 style={{ fontSize: '19px', fontWeight: 800 }}>Illustrated Example: Leo’s Red Ball</h3>
          <button
            type="button"
            className="btn-listen"
            onClick={() =>
              speech.speak(
                'Example story: Beginning: Leo bounces his shiny red ball in the sunny yard. Middle: The ball rolls deep under a leafy rose bush. Ending: Leo grabs the ball with a stick and cheers!'
              )
            }
          >
            <Volume2 size={15} />
            <span>Hear Example</span>
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {MINI_STORY_FRAMES.map((frame) => (
            <div
              key={frame.id}
              style={{
                background: frame.bg,
                border: `2px solid ${frame.border}`,
                borderRadius: '16px',
                padding: '12px',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  background: frame.badgeColor,
                  color: '#ffffff',
                  borderRadius: '999px',
                  padding: '2px 10px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  marginBottom: '8px',
                }}
              >
                {frame.part}
              </span>
              {renderPictureSvg(frame.id as 'beg' | 'mid' | 'end')}
              <p style={{ margin: '8px 0 0', fontSize: '14.5px', fontWeight: 700 }}>{frame.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Activity: Which Picture Shows the Beginning? */}
      <div
        style={{
          background: '#f7f4ff',
          border: '2px solid #d9cffb',
          borderRadius: '20px',
          padding: '18px 20px',
          marginBottom: '20px',
        }}
      >
        <div className="eyebrow-pill">🎯 Interactive Check</div>
        <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>
          Which picture shows the BEGINNING of the story?
        </h3>
        <p style={{ margin: '0 0 14px', fontSize: '15.5px', color: 'var(--color-muted)' }}>
          Tap the picture that introduces who is in the story and where they start!
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
          {[
            { id: 'mid' as const, label: 'Picture A: Ball stuck under a bush' },
            { id: 'beg' as const, label: 'Picture B: Leo playing with ball in the yard' },
            { id: 'end' as const, label: 'Picture C: Leo cheering with his ball back' },
          ].map((opt) => {
            const isPicked = pickedPicture === opt.id;
            const isCorrect = opt.id === 'beg';
            let border = '2px solid var(--color-line)';
            let bg = '#ffffff';
            if (isPicked && isCorrect) {
              border = '2.5px solid #1b7f3b';
              bg = '#ecfdf5';
            } else if (isPicked && !isCorrect) {
              border = '2.5px solid #b45309';
              bg = '#fffbeb';
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPickedPicture(opt.id);
                  if (opt.id === 'beg') {
                    speech.speak(
                      'Spot on! Picture B shows the Beginning because it introduces Leo and his red ball in the sunny yard before the problem happens.'
                    );
                  } else {
                    speech.speak('Not quite! Look for the picture where everything starts calmly before the ball rolls away.');
                  }
                }}
                style={{
                  textAlign: 'left',
                  padding: '10px',
                  borderRadius: '16px',
                  border,
                  background: bg,
                  transition: 'transform 0.16s ease',
                }}
              >
                {renderPictureSvg(opt.id)}
                <div style={{ marginTop: '8px', fontFamily: 'var(--font-heading)', fontSize: '14px', fontWeight: 800, color: 'var(--color-ink)' }}>
                  {opt.label}
                </div>
              </button>
            );
          })}
        </div>

        {pickedPicture === 'beg' && (
          <div className="feedback-banner feedback-banner--success animate-pop" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2 size={22} />
            <div>
              <strong>✨ Brilliant!</strong> Picture B is the <strong>Beginning</strong>—it shows the character (Leo), the setting (the sunny yard), and starts the story cleanly!
            </div>
          </div>
        )}
        {pickedPicture && pickedPicture !== 'beg' && (
          <div className="feedback-banner feedback-banner--retry animate-pop">
            <strong>Good try!</strong> That picture happens after the ball rolled into the bush. Tap the picture showing where Leo starts!
          </div>
        )}
      </div>

      {/* Keywords Explorer */}
      <div className="cream-clue-box">
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#78350f', marginBottom: '8px', textTransform: 'uppercase' }}>
          🔑 Tap a Story Keyword to Hear It
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          {KEYWORDS.map((kw) => (
            <button
              key={kw.word}
              type="button"
              className="clue-pill"
              style={{
                border: activeKeyword.word === kw.word ? '2px solid #6a3cf0' : '1px solid #f4c44e',
              }}
              onClick={() => {
                setActiveKeyword(kw);
                speech.speak(`${kw.word}. ${kw.meaning}`);
              }}
            >
              ✨ {kw.word}
            </button>
          ))}
        </div>
        <div style={{ background: '#ffffff', borderRadius: '12px', padding: '10px 14px', border: '1.5px solid #ebd8b0', fontSize: '15.5px' }}>
          <strong>{activeKeyword.word}:</strong> {activeKeyword.meaning}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Story (“The Missing Little Puppy”)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
