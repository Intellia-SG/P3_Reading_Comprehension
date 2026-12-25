import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, MessageCircle, RotateCw, ScrollText, Sparkles, Theater, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { AnimatedEmotionAvatar, EmotionId } from './AnimatedEmotionAvatar';
import { sfx } from '../../../utils/sfx';

interface N6MoodMaskStudioSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface StudioChallenge {
  taskId: string;
  num: number;
  typeLabel: string;
  characterName: string;
  snippet: string;
  audioClip: string;
  dialMasks: { id: EmotionId; label: string; emoji: string }[];
  correctEmotion: EmotionId;
  thoughtQuestion: string;
  thoughtBubbles: { id: string; text: string; isCorrect: boolean }[];
  evidenceExplanation: string;
}

const CHALLENGES: StudioChallenge[] = [
  {
    taskId: 'n6-r1',
    num: 1,
    typeLabel: 'Challenge 1 · Facial Expression Clues',
    characterName: 'Noah',
    snippet:
      'Noah froze in place with wide round eyes, high raised eyebrows, and an open mouth when colourful balloons suddenly popped out of the gift box!',
    audioClip: 'Whoa! I never expected balloons to pop out of that box!',
    dialMasks: [
      { id: 'surprised', label: 'Surprised', emoji: '😮' },
      { id: 'angry', label: 'Angry', emoji: '😠' },
      { id: 'sad', label: 'Sad', emoji: '😢' },
      { id: 'nervous', label: 'Nervous', emoji: '😬' },
    ],
    correctEmotion: 'surprised',
    thoughtQuestion: 'Pick the Thought Bubble showing WHY Noah feels surprised:',
    thoughtBubbles: [
      { id: 't1', text: '“I had no idea balloons were hidden inside that box!”', isCorrect: true },
      { id: 't2', text: '“I am furious someone broke my bicycle.”', isCorrect: false },
      { id: 't3', text: '“I am sleepy and ready for bedtime.”', isCorrect: false },
    ],
    evidenceExplanation: 'Wide round eyes, high eyebrows, and "never expected" prove Noah felt Surprised!',
  },
  {
    taskId: 'n6-r2',
    num: 2,
    typeLabel: 'Challenge 2 · Dialogue & Action Clues',
    characterName: 'Leo',
    snippet:
      '“I practised for the race every day. Tomorrow is the big competition!” Leo bounced eagerly on his toes, pumped both fists in the air, and grinned broadly.',
    audioClip: 'I practised for the race every day. Tomorrow is the big competition!',
    dialMasks: [
      { id: 'nervous', label: 'Nervous', emoji: '😬' },
      { id: 'excited', label: 'Excited', emoji: '🤩' },
      { id: 'worried', label: 'Worried', emoji: '😟' },
      { id: 'sad', label: 'Sad', emoji: '😢' },
    ],
    correctEmotion: 'excited',
    thoughtQuestion: 'Why does Leo feel EXCITED (rather than nervous)? Pick the right Thought Bubble:',
    thoughtBubbles: [
      { id: 't3', text: '“I forgot to bring my running shoes.”', isCorrect: false },
      { id: 't2', text: '“My legs feel wobbly and I want to hide under a blanket.”', isCorrect: false },
      { id: 't1', text: '“I trained hard and can’t wait to run—look at me grinning and cheering!”', isCorrect: true },
    ],
    evidenceExplanation: 'Bouncing on his toes, pumping both fists, and grinning broadly show excitement rather than fear!',
  },
  {
    taskId: 'n6-r3',
    num: 3,
    typeLabel: 'Challenge 3 · Motivation Detective',
    characterName: 'Maya',
    snippet:
      'Maya whispered worriedly, “What if nobody sits with me at lunch?” Just then, Priya waved her over to the sunny table—and Maya let out a long, calm breath with a warm smile.',
    audioClip: 'Phew! Priya waved me over to sit with her!',
    dialMasks: [
      { id: 'angry', label: 'Angry', emoji: '😠' },
      { id: 'relieved', label: 'Relieved', emoji: '😌' },
      { id: 'sad', label: 'Sad', emoji: '😢' },
      { id: 'surprised', label: 'Surprised', emoji: '😮' },
    ],
    correctEmotion: 'relieved',
    thoughtQuestion: 'Pick the Thought Bubble explaining Maya’s motivation and change in feeling:',
    thoughtBubbles: [
      { id: 't1', text: '“I was worried about eating alone, so Priya inviting me made my worry disappear!”', isCorrect: true },
      { id: 't3', text: '“I want to run a marathon tomorrow.”', isCorrect: false },
      { id: 't2', text: '“I am upset because I dropped my sandwich.”', isCorrect: false },
    ],
    evidenceExplanation: 'Letting out a calm breath with a warm smile after her worry ended proves Maya felt Relieved!',
  },
];

function playChime(ok: boolean) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx || !speech.isEnabled()) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(ok ? 523.25 : 220, ctx.currentTime);
    if (ok) osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
  } catch {
    // ignore Web Audio errors
  }
}

export const N6MoodMaskStudioSim: React.FC<N6MoodMaskStudioSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [dialIndex, setDialIndex] = useState(0);
  const [maskLocked, setMaskLocked] = useState(false);
  const [thoughtPick, setThoughtPick] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const ch = CHALLENGES[challengeIdx];
  const currentMask = ch.dialMasks[dialIndex] ?? ch.dialMasks[0];

  const switchChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setDialIndex(0);
    setMaskLocked(false);
    setThoughtPick(null);
    setFeedback(null);
  };

  const handleRotateDial = () => {
    if (maskLocked) return;
    setDialIndex((i) => (i + 1) % ch.dialMasks.length);
    setFeedback(null);
  };

  const handleLockMask = () => {
    if (currentMask.id === ch.correctEmotion) {
      playChime(true);
      setMaskLocked(true);
      setFeedback({
        ok: true,
        msg: `✨ Mask Locked: ${currentMask.emoji} ${currentMask.label}! Now pick the matching Thought Bubble explaining WHY!`,
      });
      speech.speak(`Mask locked! ${currentMask.label}. Now pick the thought bubble showing why!`);
    } else {
      playChime(false);
      setFeedback({
        ok: false,
        msg: `Not quite "${currentMask.label}"! Rotate the dial and check the facial and action clues in the passage.`,
      });
      speech.speak(`Not quite ${currentMask.label}. Rotate the dial and check the clues!`);
    }
  };

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Studio HUD */}
      <div className="surface-card" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ background: 'linear-gradient(135deg, #6a3cf0, #be185d)', color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}><Theater size={16} />MOOD MASK STUDIO</span>
          </span>
          <span className="eyebrow-pill" style={{ marginBottom: 0 }}>{ch.typeLabel}</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {CHALLENGES.map((item, idx) => {
            const done = completedTaskIds.includes(item.taskId);
            const active = idx === challengeIdx;
            return (
              <button
                key={item.taskId}
                type="button"
                className="nav-pill-btn"
                style={{
                  background: active ? '#6a3cf0' : done ? 'var(--color-success-bg)' : undefined,
                  borderColor: active ? '#6a3cf0' : done ? 'var(--color-success-border)' : undefined,
                  color: active ? '#fff' : done ? 'var(--color-success)' : undefined,
                }}
                onClick={() => switchChallenge(idx)}
              >
                {done ? `✓ Challenge ${item.num}` : `Challenge ${item.num}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Passage + Voice Clip */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#78350f', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ScrollText size={14} />Dialogue &amp; Action Clue ({ch.characterName})
          </span>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="btn-listen" onClick={() => speech.speak(ch.snippet)}>
              <Volume2 size={14} />
              <span>Read Passage</span>
            </button>
            <button
              type="button"
              className="btn-listen"
              style={{ borderColor: '#6a3cf0', color: '#6a3cf0', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              onClick={() => {
                sfx.pop();
                speech.speak(ch.audioClip);
              }}
            >
              <span className="gm-eq-bars" aria-hidden="true" style={{ height: '16px' }}>
                <span className="gm-eq-bar" style={{ animationDelay: '0s', width: '3px' }} />
                <span className="gm-eq-bar" style={{ animationDelay: '0.18s', width: '3px' }} />
                <span className="gm-eq-bar" style={{ animationDelay: '0.36s', width: '3px' }} />
              </span>
              <span>Play Voice Clip</span>
            </button>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>{ch.snippet}</p>
      </div>

      {/* Central Character Stage + Emotion Dial + Thought Bubbles */}
      <div className="sim-split-grid">
        {/* Left: Animated Character + Emotion Dial */}
        <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', fontWeight: 800, color: 'var(--color-muted)' }}>
            Step 1: Rotate Emotion Dial for {ch.characterName}
          </div>

          <AnimatedEmotionAvatar emotion={currentMask.id} size={185} />

          <div
            style={{
              background: '#f5f3ff',
              border: '2px solid #c9b8ff',
              borderRadius: '18px',
              padding: '12px 16px',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
              {ch.dialMasks.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  disabled={maskLocked}
                  onClick={() => {
                    sfx.tick();
                    setDialIndex(idx);
                    setFeedback(null);
                  }}
                  className="nav-pill-btn"
                  style={{
                    minHeight: '36px',
                    padding: '4px 11px',
                    background: dialIndex === idx ? '#6a3cf0' : '#ffffff',
                    borderColor: dialIndex === idx ? '#6a3cf0' : undefined,
                    color: dialIndex === idx ? '#ffffff' : undefined,
                  }}
                >
                  <span>{m.emoji}</span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <button type="button" disabled={maskLocked} className="btn-outline" onClick={handleRotateDial}>
                <RotateCw size={16} />
                <span>Rotate Dial</span>
              </button>
              <button type="button" disabled={maskLocked} className="btn-main" onClick={handleLockMask}>
                <span>{maskLocked ? '✓ Mask Locked' : `Lock "${currentMask.label}"`}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Thought Bubbles Motivation Picker */}
        <div className="sim-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
          {!maskLocked ? (
            <div style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--color-muted)' }}>
              <MessageCircle size={44} color="#c9b8ff" style={{ marginBottom: '8px' }} />
              <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '6px' }}>Thought Bubbles Locked</h3>
              <p style={{ margin: 0, fontSize: '15.5px' }}>
                First rotate the Emotion Dial on the left and lock the matching emotion mask for {ch.characterName}!
              </p>
            </div>
          ) : (
            <div className="animate-pop">
              <div className="eyebrow-pill">Step 2: Motivation Thought Bubbles</div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '12px' }}>{ch.thoughtQuestion}</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {ch.thoughtBubbles.map((tb) => {
                  const isPicked = thoughtPick === tb.id;
                  let cls = 'btn-option';
                  if (thoughtPick !== null && isPicked && tb.isCorrect) cls += ' btn-option--correct';
                  else if (thoughtPick !== null && isPicked && !tb.isCorrect) cls += ' btn-option--wrong';

                  return (
                    <button
                      key={tb.id}
                      type="button"
                      className={cls}
                      style={{ borderRadius: '20px' }}
                      onClick={() => {
                        setThoughtPick(tb.id);
                        if (tb.isCorrect) {
                          playChime(true);
                          onTaskSolved(ch.taskId);
                          setFeedback({ ok: true, msg: `🎉 Correct! ${ch.evidenceExplanation}` });
                          speech.speak(`Well done! ${ch.evidenceExplanation}`);
                        } else {
                          playChime(false);
                          setFeedback({ ok: false, msg: 'Check the passage clues again—does that thought bubble match what happened?' });
                          speech.speak('Check the passage clues again and try another thought bubble!');
                        }
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}><MessageCircle size={17} color="#6a3cf0" />{tb.text}</span>
                      {thoughtPick !== null && isPicked && tb.isCorrect && <CheckCircle2 size={18} />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {feedback && (
            <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ marginTop: 0 }}>
              {feedback.msg}
            </div>
          )}

          {thoughtPick &&
            ch.thoughtBubbles.find((x) => x.id === thoughtPick)?.isCorrect &&
            challengeIdx < CHALLENGES.length - 1 && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-main" onClick={() => switchChallenge(challengeIdx + 1)}>
                  <span>Next: Challenge {challengeIdx + 2}</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            )}
        </div>
      </div>

      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            padding: '22px',
            background: 'linear-gradient(135deg, #f3efff 0%, #ecfdf5 55%, #fffbeb 100%)',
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
                <span>EMOTION EXPERT · NARRATIVE COMPREHENSION COMPLETE!</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Brilliant work on “Understanding Character Feelings and Motivations”!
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
