import React, { useState } from 'react';
import { ArrowRight, Play, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { AnimatedEmotionAvatar, EmotionId } from './AnimatedEmotionAvatar';

interface N6IntroEmotionLabProps {
  onNextPhase: () => void;
}

const EMOTIONS: {
  id: EmotionId;
  label: string;
  emoji: string;
  color: string;
  bodyClue: string;
  voiceSample: string;
}[] = [
  {
    id: 'happy',
    label: 'Happy',
    emoji: '😊',
    color: '#1b7f3b',
    bodyClue: 'Big smile, bright eyes, lifted shoulders.',
    voiceSample: 'Yay! Sharing art supplies with my new friend makes me feel so happy!',
  },
  {
    id: 'sad',
    label: 'Sad',
    emoji: '😢',
    color: '#1f5fbf',
    bodyClue: 'Drooping mouth, watery eyes, slumped shoulders.',
    voiceSample: 'Oh no... I dropped my ice cream on the pavement. I feel really sad.',
  },
  {
    id: 'excited',
    label: 'Excited',
    emoji: '🤩',
    color: '#b45309',
    bodyClue: 'Sparkling eyes, wide grin, bouncing or cheering arms!',
    voiceSample: 'Woohoo! Tomorrow is our big school sports day! I cannot wait!',
  },
  {
    id: 'worried',
    label: 'Worried',
    emoji: '😟',
    color: '#6a3cf0',
    bodyClue: 'Slanted brows, tense mouth, thinking about what might go wrong.',
    voiceSample: 'Hmm... I left my pencil case at home. What will I draw with?',
  },
  {
    id: 'surprised',
    label: 'Surprised',
    emoji: '😮',
    color: '#be185d',
    bodyClue: 'Wide round eyes, high raised eyebrows, open O-shaped mouth.',
    voiceSample: 'Whoa! I did not expect balloons to pop out of that box!',
  },
  {
    id: 'angry',
    label: 'Angry',
    emoji: '😠',
    color: '#dc2626',
    bodyClue: 'Frowning eyebrows angled down, crossed arms, tight jaw.',
    voiceSample: 'Hey! Someone knocked over my block tower without saying sorry!',
  },
  {
    id: 'nervous',
    label: 'Nervous',
    emoji: '😬',
    color: '#7c3aed',
    bodyClue: 'Wavy mouth, sweat drop, gripping bag tightly with butterflies inside.',
    voiceSample: 'Oh dear... It is my first day in a new class, and my tummy feels fluttery.',
  },
  {
    id: 'relieved',
    label: 'Relieved',
    emoji: '😌',
    color: '#0f766e',
    bodyClue: 'Soft closed eyes, long calm breath out, gentle warm smile.',
    voiceSample: 'Phew! I finally found my lost library book! What a relief!',
  },
];

export const N6IntroEmotionLab: React.FC<N6IntroEmotionLabProps> = ({ onNextPhase }) => {
  const [selectedId, setSelectedId] = useState<EmotionId>('happy');
  const [explored, setExplored] = useState<EmotionId[]>(['happy']);

  const active = EMOTIONS.find((e) => e.id === selectedId) ?? EMOTIONS[0];

  const handleSelectEmotion = (em: (typeof EMOTIONS)[number]) => {
    setSelectedId(em.id);
    if (!explored.includes(em.id)) {
      setExplored((prev) => [...prev, em.id]);
    }
    speech.speak(`${em.label}! ${em.voiceSample}`);
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#6a3cf0' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE EMOTION DISCOVERY STUDIO</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Character Feelings &amp; Motivations Lab</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Emotion Discovery Studio! Feelings tell us how a character feels inside, like happy, sad, excited, worried, surprised, angry, nervous, or relieved. Motivation tells us why the character behaves or acts in a particular way. Tap any emotion mask to hear an expressive voice sample!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Feelings vs Motivation */}
      <div className="concept-chips-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', marginTop: 0 }}>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #6a3cf0' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>🎭</div>
          <h3 style={{ fontSize: '17px', fontWeight: 800 }}>Feelings (How They Feel)</h3>
          <p style={{ margin: '4px 0 0', fontSize: '15px', color: 'var(--color-muted)' }}>
            What a character feels inside—shown through <strong>facial expressions, voice, and body language</strong>.
          </p>
        </div>
        <div className="concept-chip-card" style={{ borderLeft: '5px solid #0f766e' }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>💭</div>
          <h3 style={{ fontSize: '17px', fontWeight: 800 }}>Motivation (Why They Act)</h3>
          <p style={{ margin: '4px 0 0', fontSize: '15px', color: 'var(--color-muted)' }}>
            The <strong>reason WHY</strong> a character behaves or acts a certain way (e.g., sharing pencils to help a worried classmate).
          </p>
        </div>
      </div>

      {/* Interactive Emotion Laboratory */}
      <div
        style={{
          borderRadius: '22px',
          border: '2.5px solid #6a3cf0',
          background: 'linear-gradient(135deg, #f5f3ff 0%, #fff9ee 100%)',
          padding: '20px',
          margin: '18px 0',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <span className="eyebrow-pill" style={{ marginBottom: 0 }}>
            🧪 TAP AN EMOTION MASK ({explored.length} / 8 EXPLORED)
          </span>
          <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--color-muted)' }}>
            Watch the face &amp; body language change!
          </span>
        </div>

        {/* 8 Emotion Masks */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))', gap: '8px', marginBottom: '18px' }}>
          {EMOTIONS.map((em) => {
            const isSelected = em.id === selectedId;
            return (
              <button
                key={em.id}
                type="button"
                onClick={() => handleSelectEmotion(em)}
                style={{
                  padding: '10px 8px',
                  borderRadius: '14px',
                  border: isSelected ? `2.5px solid ${em.color}` : '1.5px solid var(--color-line)',
                  background: isSelected ? '#ffffff' : 'rgba(255,255,255,0.72)',
                  boxShadow: isSelected ? '0 8px 18px rgba(42, 15, 99, 0.14)' : 'none',
                  textAlign: 'center',
                  transform: isSelected ? 'translateY(-2px)' : undefined,
                  transition: 'all 0.16s ease',
                }}
              >
                <div style={{ fontSize: '26px' }}>{em.emoji}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: isSelected ? em.color : '#1b1238' }}>
                  {em.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Animated Lab Stage */}
        <div
          key={active.id}
          className="animate-pop"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            border: `2px solid ${active.color}`,
            padding: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          <AnimatedEmotionAvatar emotion={active.id} shirtColor={active.color} size={170} />

          <div style={{ flex: 1, minWidth: '230px' }}>
            <div style={{ display: 'inline-block', background: active.color, color: '#ffffff', borderRadius: '999px', padding: '3px 12px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, marginBottom: '6px' }}>
              {active.emoji} {active.label.toUpperCase()}
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>Body-Language Clues</h3>
            <p style={{ margin: '0 0 12px', fontSize: '16px', color: 'var(--color-muted)' }}>{active.bodyClue}</p>

            <div className="cream-clue-box" style={{ margin: 0, padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
              <span style={{ fontSize: '15.5px', fontWeight: 700 }}>“{active.voiceSample}”</span>
              <button
                type="button"
                className="para-speak-btn"
                onClick={() => speech.speak(active.voiceSample)}
                title="Replay expressive voice sample"
              >
                <Volume2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Story (“Mia’s First Day at School”)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
