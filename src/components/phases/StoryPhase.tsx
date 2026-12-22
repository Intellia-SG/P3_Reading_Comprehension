import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Lesson } from '../../types/curriculum';
import { speech } from '../../utils/speech';
import { SceneIllustration } from '../illustrations/SceneIllustration';
import { PipMascot } from '../illustrations/PipMascot';

interface StoryPhaseProps {
  lesson: Lesson;
  onNextPhase: () => void;
}

export const StoryPhase: React.FC<StoryPhaseProps> = ({ lesson, onNextPhase }) => {
  const { story } = lesson;
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [selectedVocab, setSelectedVocab] = useState<{ word: string; meaning: string } | null>(null);
  const [checkpointPick, setCheckpointPick] = useState<number | null>(null);

  const currentScene = story.scenes[sceneIdx];

  useEffect(() => {
    setSceneIdx(0);
    setIsAutoPlaying(false);
    setSelectedVocab(null);
    setCheckpointPick(null);
    return () => {
      speech.stop();
    };
  }, [lesson.id]);

  useEffect(() => {
    setSelectedVocab(currentScene?.vocabNotes?.[0] ?? null);
    setCheckpointPick(null);
  }, [sceneIdx, currentScene]);

  const readScene = (idx: number, autoAdvance = false) => {
    const sc = story.scenes[idx];
    if (!sc) return;
    const text = `${sc.title}. ${sc.paragraphs.join(' ')}`;
    speech.speak(text, () => {
      if (autoAdvance && idx < story.scenes.length - 1) {
        setSceneIdx(idx + 1);
        readScene(idx + 1, true);
      } else {
        setIsAutoPlaying(false);
      }
    });
  };

  const handleTogglePlayStory = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      speech.stop();
    } else {
      setIsAutoPlaying(true);
      readScene(sceneIdx, true);
    }
  };

  const handleListenFullStory = () => {
    const full = story.scenes.map((s) => `${s.title}. ${s.paragraphs.join(' ')}`).join(' ');
    speech.speak(`${story.title}. ${full}`);
  };

  const renderHighlightedText = (paragraph: string) => {
    const highlights = currentScene.highlightWords ?? [];
    if (highlights.length === 0) return paragraph;

    const escaped = highlights
      .slice()
      .sort((a, b) => b.length - a.length)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = paragraph.split(regex);

    return parts.map((part, i) => {
      const matched = highlights.find((h) => h.toLowerCase() === part.toLowerCase());
      if (!matched) return <React.Fragment key={i}>{part}</React.Fragment>;

      const vocab = currentScene.vocabNotes?.find((v) => v.word.toLowerCase() === matched.toLowerCase());
      return (
        <span
          key={i}
          className="vocab-highlight"
          role={vocab ? 'button' : undefined}
          tabIndex={vocab ? 0 : undefined}
          onClick={() => {
            if (vocab) {
              setSelectedVocab(vocab);
              speech.speak(`${vocab.word}: ${vocab.meaning}`);
            }
          }}
          onKeyDown={(e) => {
            if (vocab && (e.key === 'Enter' || e.key === ' ')) {
              setSelectedVocab(vocab);
            }
          }}
          title={vocab ? `Tap to see meaning of "${vocab.word}"` : 'Key story clue'}
        >
          {part}
        </span>
      );
    });
  };

  return (
    <div className="animate-pop">
      {/* Top Story Context Strip */}
      <div
        className="surface-card"
        style={{
          padding: '14px 18px',
          marginBottom: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '26px' }}>{story.emoji}</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>{story.title}</h2>
          <span
            style={{
              background: '#dbeafe',
              color: '#1e40af',
              borderRadius: '999px',
              padding: '4px 12px',
              fontFamily: 'var(--font-heading)',
              fontSize: '12.5px',
              fontWeight: 800,
            }}
          >
            {story.genreLabel}
          </span>
          {story.settingLabel && (
            <span
              style={{
                background: 'var(--color-cream)',
                border: '1.5px solid var(--color-cream-border)',
                color: '#78350f',
                borderRadius: '999px',
                padding: '4px 12px',
                fontFamily: 'var(--font-heading)',
                fontSize: '12.5px',
                fontWeight: 700,
              }}
            >
              {story.settingLabel}
            </span>
          )}
        </div>

        <button type="button" className="btn-listen" onClick={handleListenFullStory}>
          <Volume2 size={16} />
          <span>Listen to Full Story</span>
        </button>
      </div>

      {/* 2-Column Interactive Story Layout */}
      <div className="story-split-grid">
        {/* Left: Visual Story Player */}
        <div className="reading-paper-card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              flexWrap: 'wrap',
              marginBottom: '12px',
            }}
          >
            <span
              style={{
                background: lesson.accentColor,
                color: '#ffffff',
                borderRadius: '999px',
                padding: '4px 12px',
                fontFamily: 'var(--font-heading)',
                fontSize: '13px',
                fontWeight: 800,
              }}
            >
              Scene {sceneIdx + 1} of {story.scenes.length}
            </span>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-outline"
                style={{ minHeight: '36px', padding: '5px 10px' }}
                disabled={sceneIdx === 0}
                onClick={() => {
                  setIsAutoPlaying(false);
                  speech.stop();
                  setSceneIdx((i) => Math.max(0, i - 1));
                }}
              >
                <SkipBack size={15} />
                <span>Prev</span>
              </button>

              <button
                type="button"
                className="btn-outline"
                style={{
                  minHeight: '36px',
                  padding: '5px 12px',
                  borderColor: lesson.accentColor,
                  color: lesson.accentColor,
                }}
                onClick={handleTogglePlayStory}
              >
                {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isAutoPlaying ? 'Pause' : 'Play Story'}</span>
              </button>

              <button
                type="button"
                className="btn-outline"
                style={{ minHeight: '36px', padding: '5px 10px' }}
                disabled={sceneIdx === story.scenes.length - 1}
                onClick={() => {
                  setIsAutoPlaying(false);
                  speech.stop();
                  setSceneIdx((i) => Math.min(story.scenes.length - 1, i + 1));
                }}
              >
                <span>Next</span>
                <SkipForward size={15} />
              </button>

              <button
                type="button"
                className="btn-outline"
                style={{ minHeight: '36px', padding: '5px 10px' }}
                onClick={() => {
                  setIsAutoPlaying(false);
                  speech.stop();
                  setSceneIdx(0);
                }}
                title="Restart from Scene 1"
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          <div
            style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '2px solid #ecd9b5',
              marginBottom: '14px',
            }}
          >
            <SceneIllustration
              illustrationId={currentScene.illustrationId}
              interactiveCaption={`Tap to hear ${currentScene.title}`}
              clickableAudioText={`${currentScene.title}. ${currentScene.paragraphs.join(' ')}`}
            />
          </div>

          <div
            key={currentScene.id}
            className="animate-pop"
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              border: `2px solid ${lesson.accentColor}`,
              padding: '16px 18px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: '8px',
              }}
            >
              <span
                style={{
                  background: 'var(--color-lavender-soft)',
                  color: lesson.accentColor,
                  borderRadius: '999px',
                  padding: '3px 10px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '12px',
                  fontWeight: 800,
                }}
              >
                {currentScene.badge}
              </span>

              <button type="button" className="btn-listen" onClick={() => readScene(sceneIdx, false)}>
                <Volume2 size={14} />
                <span>Read Scene</span>
              </button>
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '10px' }}>{currentScene.title}</h3>

            {currentScene.paragraphs.map((p, idx) => (
              <div key={idx} className="para-listen-row" style={{ marginBottom: '6px' }}>
                <p style={{ margin: 0, fontSize: '17.5px', lineHeight: 1.65, flex: 1 }}>
                  {renderHighlightedText(p)}
                </p>
                <button
                  type="button"
                  className="para-speak-btn"
                  onClick={() => speech.speak(p)}
                  title={`Read paragraph ${idx + 1} aloud`}
                  aria-label={`Read paragraph ${idx + 1} aloud`}
                >
                  <Volume2 size={15} />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom Scene Switcher */}
          <div className="scene-tab-strip">
            {story.scenes.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                className={`scene-tab-btn ${idx === sceneIdx ? 'scene-tab-btn--active' : ''}`}
                onClick={() => {
                  setIsAutoPlaying(false);
                  speech.stop();
                  setSceneIdx(idx);
                }}
              >
                Scene {idx + 1}: {sc.title.split(' ').slice(0, 2).join(' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Vocabulary & Comprehension Checkpoint */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="surface-card" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <PipMascot size={48} mood="happy" />
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: lesson.accentColor, textTransform: 'uppercase' }}>
                  Scene Spotlight
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 800 }}>Clues &amp; Vocabulary</h3>
              </div>
            </div>

            {currentScene.vocabNotes && currentScene.vocabNotes.length > 0 ? (
              <div>
                <p style={{ margin: '0 0 8px', fontSize: '14.5px', color: 'var(--color-muted)' }}>
                  Tap a highlighted word in the passage or click below to check its meaning:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                  {currentScene.vocabNotes.map((v) => (
                    <button
                      key={v.word}
                      type="button"
                      className="clue-pill"
                      style={{
                        border: selectedVocab?.word === v.word ? `2px solid ${lesson.accentColor}` : '1px solid #f4c44e',
                      }}
                      onClick={() => {
                        setSelectedVocab(v);
                        speech.speak(`${v.word} means ${v.meaning}`);
                      }}
                    >
                      📖 {v.word}
                    </button>
                  ))}
                </div>
                {selectedVocab && (
                  <div
                    style={{
                      background: 'var(--color-cream)',
                      border: '1.5px solid var(--color-cream-border)',
                      borderRadius: '12px',
                      padding: '10px 12px',
                      fontSize: '15px',
                    }}
                  >
                    <strong>{selectedVocab.word}:</strong> {selectedVocab.meaning}
                  </div>
                )}
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: '15px', color: 'var(--color-muted)' }}>
                Notice the highlighted keywords in yellow—they point to important characters, places, and events!
              </p>
            )}
          </div>

          {currentScene.checkpoint && (
            <div className="surface-card" style={{ padding: '18px' }}>
              <div className="eyebrow-pill" style={{ color: lesson.accentColor }}>
                ✓ Comprehension Checkpoint
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '12px' }}>
                {currentScene.checkpoint.question}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {currentScene.checkpoint.options.map((opt, idx) => {
                  const answered = checkpointPick !== null;
                  const isPicked = checkpointPick === idx;
                  const isRight = idx === currentScene.checkpoint!.correctIndex;
                  let cls = 'btn-option';
                  if (answered && isPicked && isRight) cls += ' btn-option--correct';
                  else if (answered && isPicked && !isRight) cls += ' btn-option--wrong';
                  else if (answered && isRight) cls += ' btn-option--correct';

                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => {
                        setCheckpointPick(idx);
                        if (isRight) {
                          speech.speak(`Well done! ${currentScene.checkpoint!.explanation}`);
                        } else {
                          speech.speak('Good try! Have another look at the scene.');
                        }
                      }}
                    >
                      <span>{opt}</span>
                      {answered && isRight && <CheckCircle2 size={18} />}
                    </button>
                  );
                })}
              </div>

              {checkpointPick !== null && (
                <div
                  className={`feedback-banner ${
                    checkpointPick === currentScene.checkpoint.correctIndex
                      ? 'feedback-banner--success'
                      : 'feedback-banner--retry'
                  }`}
                >
                  {checkpointPick === currentScene.checkpoint.correctIndex ? (
                    <>
                      <strong>Great reading!</strong> {currentScene.checkpoint.explanation}
                    </>
                  ) : (
                    <>
                      <strong>Have another look!</strong> Check the scene text on the left and try again.
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="surface-card" style={{ padding: '18px', background: '#faf8ff' }}>
            <p style={{ margin: '0 0 12px', fontSize: '15px', color: 'var(--color-muted)' }}>
              {sceneIdx < story.scenes.length - 1
                ? 'Read all scenes or jump straight into the interactive simulation when ready!'
                : 'You finished the story! Ready to test your skills in the interactive simulation?'}
            </p>
            <button type="button" className="btn-main" style={{ width: '100%' }} onClick={onNextPhase}>
              <span>Next Step: Simulation</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
