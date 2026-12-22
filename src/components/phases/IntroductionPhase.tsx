import React, { useState } from 'react';
import { ArrowRight, Play, Sparkles, Volume2 } from 'lucide-react';
import { Lesson } from '../../types/curriculum';
import { speech } from '../../utils/speech';
import { ConceptDiagram } from '../illustrations/ConceptDiagram';
import { SceneIllustration } from '../illustrations/SceneIllustration';

interface IntroductionPhaseProps {
  lesson: Lesson;
  onNextPhase: () => void;
}

export const IntroductionPhase: React.FC<IntroductionPhaseProps> = ({ lesson, onNextPhase }) => {
  const { intro } = lesson;
  const [selectedDemoId, setSelectedDemoId] = useState<string>(intro.interactiveDemo.items[0]?.id ?? '');

  const handleListenIntro = () => {
    const cardsText = intro.conceptCards.map((c) => `${c.title}: ${c.description}`).join(' ');
    speech.speak(`${intro.title}. ${intro.summary} ${cardsText} ${intro.exampleTitle}: ${intro.exampleText}`);
  };

  const activeDemo = intro.interactiveDemo.items.find((item) => item.id === selectedDemoId);

  return (
    <div className="intro-card animate-pop">
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: lesson.accentColor }}>
            <Sparkles size={12} />
            <span>{intro.eyebrow}</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>{intro.title}</h2>
        </div>

        <button type="button" className="btn-listen" onClick={handleListenIntro}>
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      <div className="para-listen-row" style={{ marginBottom: '12px', padding: '8px 12px', background: '#faf8ff', borderRadius: '14px' }}>
        <p style={{ margin: 0, fontSize: '18px', color: 'var(--color-ink)' }}>{intro.summary}</p>
        <button
          type="button"
          className="para-speak-btn"
          onClick={() => speech.speak(intro.summary)}
          title="Read summary paragraph aloud"
          aria-label="Read summary paragraph aloud"
        >
          <Volume2 size={16} />
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', margin: '14px 0' }}>
        <div className="intro-diagram-box" style={{ margin: 0 }}>
          <ConceptDiagram diagramType={intro.diagramType} accentColor={lesson.accentColor} />
        </div>
        <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1.5px solid var(--color-line)', display: 'flex', alignItems: 'center', background: '#faf9fe' }}>
          <SceneIllustration
            illustrationId={lesson.bannerIllustrationId}
            interactiveCaption={`Preview: ${lesson.story.title}`}
            clickableAudioText={`${lesson.title}. ${intro.summary}`}
          />
        </div>
      </div>

      <div className="concept-chips-grid">
        {intro.conceptCards.map((card) => (
          <div key={card.title} className="concept-chip-card">
            <div style={{ fontSize: '24px', marginBottom: '6px' }}>{card.emoji}</div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '4px' }}>{card.title}</h3>
            <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-muted)', lineHeight: 1.45 }}>
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Micro-Interaction Explorer */}
      <div
        style={{
          background: '#f7f4ff',
          border: '1.5px solid #dfd6fa',
          borderRadius: '18px',
          padding: '16px 18px',
          margin: '18px 0',
        }}
      >
        <p style={{ margin: '0 0 10px', fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 800, color: 'var(--color-deep)' }}>
          ✨ Try It Now: {intro.interactiveDemo.prompt}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {intro.interactiveDemo.items.map((item) => {
            const isSelected = item.id === selectedDemoId;
            return (
              <button
                key={item.id}
                type="button"
                className="nav-pill-btn"
                style={
                  isSelected
                    ? {
                        background: lesson.accentColor,
                        borderColor: lesson.accentColor,
                        color: '#ffffff',
                      }
                    : undefined
                }
                onClick={() => {
                  setSelectedDemoId(item.id);
                  speech.speak(item.reveal);
                }}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {activeDemo && (
          <div
            key={activeDemo.id}
            className="animate-pop"
            style={{
              marginTop: '12px',
              background: '#ffffff',
              borderRadius: '12px',
              padding: '12px 14px',
              border: '1.5px solid var(--color-line)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-ink)' }}>{activeDemo.reveal}</span>
            {activeDemo.badge && (
              <span
                style={{
                  background: 'var(--color-lavender-soft)',
                  color: 'var(--color-deep)',
                  borderRadius: '999px',
                  padding: '3px 10px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '12px',
                  fontWeight: 800,
                }}
              >
                {activeDemo.badge}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Warm Cream Clue Words & Example Box */}
      <div className="cream-clue-box">
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: '#78350f', marginBottom: '6px', textTransform: 'uppercase' }}>
          🔑 {intro.clueLabel}
        </div>
        <div style={{ marginBottom: '12px' }}>
          {intro.clueWords.map((word) => (
            <span key={word} className="clue-pill">
              {word}
            </span>
          ))}
        </div>
        <div style={{ borderTop: '1.5px dashed #ebd8b0', paddingTop: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
            <div>
              <strong style={{ color: 'var(--color-ink)', fontSize: '15.5px' }}>{intro.exampleTitle}: </strong>
              <span style={{ fontSize: '16px', color: 'var(--color-ink)' }}>{intro.exampleText}</span>
              <div style={{ marginTop: '6px', fontWeight: 700, color: 'var(--color-success)', fontSize: '15px' }}>
                ✓ {intro.exampleHighlight}
              </div>
            </div>
            <button
              type="button"
              className="para-speak-btn"
              onClick={() => speech.speak(`${intro.exampleTitle}. ${intro.exampleText} ${intro.exampleHighlight}`)}
              title="Read example aloud"
              aria-label="Read example aloud"
            >
              <Volume2 size={16} />
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Story (“{lesson.story.title}”)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
