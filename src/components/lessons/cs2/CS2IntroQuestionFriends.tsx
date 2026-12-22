import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS2IntroQuestionFriendsProps {
  onNextPhase: () => void;
}

interface QuestionFriend {
  id: 'who' | 'what' | 'where' | 'when' | 'why' | 'how';
  word: string;
  role: string;
  color: string;
  bg: string;
  emoji: string;
  exampleQ: string;
  exampleA: string;
  tip: string;
  matchAnswerId: string;
}

const FRIENDS: QuestionFriend[] = [
  {
    id: 'who',
    word: 'WHO',
    role: 'Person or Animal',
    color: '#2563eb',
    bg: '#dbeafe',
    emoji: '🧑',
    exampleQ: 'Who visited the park?',
    exampleA: 'Maya and her brother!',
    tip: 'WHO always hunts for a person’s name, family member, or animal character.',
    matchAnswerId: 'a-who',
  },
  {
    id: 'what',
    word: 'WHAT',
    role: 'Thing or Action',
    color: '#7c3aed',
    bg: '#ede9fe',
    emoji: '🎁',
    exampleQ: 'What did Maya hold?',
    exampleA: 'A giant kite!',
    tip: 'WHAT looks for objects, food, animals, or actions happening in the story.',
    matchAnswerId: 'a-what',
  },
  {
    id: 'where',
    word: 'WHERE',
    role: 'Place or Location',
    color: '#0f766e',
    bg: '#ccfbf1',
    emoji: '📍',
    exampleQ: 'Where did they picnic?',
    exampleA: 'In the sunny school garden!',
    tip: 'WHERE points to places like rooms, parks, beaches, or near a pond.',
    matchAnswerId: 'a-where',
  },
  {
    id: 'when',
    word: 'WHEN',
    role: 'Time or Day',
    color: '#d97706',
    bg: '#fef3c7',
    emoji: '⏰',
    exampleQ: 'When did the bell ring?',
    exampleA: 'At nine o’clock sharp!',
    tip: 'WHEN looks for clock times, days of the week, morning, noon, or evening.',
    matchAnswerId: 'a-when',
  },
  {
    id: 'why',
    word: 'WHY',
    role: 'Reason (Because...)',
    color: '#e11d48',
    bg: '#ffe4e6',
    emoji: '💡',
    exampleQ: 'Why did Tom open his umbrella?',
    exampleA: 'Because raindrops started falling!',
    tip: 'WHY asks for a reason—listen for clue words like "because" or "so that".',
    matchAnswerId: 'a-why',
  },
  {
    id: 'how',
    word: 'HOW',
    role: 'Way or Method',
    color: '#0284c7',
    bg: '#e0f2fe',
    emoji: '🚌',
    exampleQ: 'How did they travel to school?',
    exampleA: 'By riding the yellow school bus!',
    tip: 'HOW explains the way something happens, by what transport, or how someone feels.',
    matchAnswerId: 'a-how',
  },
];

const ANSWER_CARDS = [
  { id: 'a-when', text: '⏰ On Sunday morning at 9:00 AM', friendId: 'when' },
  { id: 'a-who', text: '🧑 Sara and her little cousin Ben', friendId: 'who' },
  { id: 'a-why', text: '💡 Because the oven smelled delicious!', friendId: 'why' },
  { id: 'a-where', text: '📍 Under the shady tree in the garden', friendId: 'where' },
  { id: 'a-how', text: '🚌 By riding their red bicycles', friendId: 'how' },
  { id: 'a-what', text: '🎁 A bright blue paper boat', friendId: 'what' },
];

export const CS2IntroQuestionFriends: React.FC<CS2IntroQuestionFriendsProps> = ({ onNextPhase }) => {
  const [selectedFriendId, setSelectedFriendId] = useState<string>('who');
  const [matchedAnswers, setMatchedAnswers] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const selectedFriend = FRIENDS.find((f) => f.id === selectedFriendId) || FRIENDS[0];
  const matchedCount = Object.keys(matchedAnswers).length;

  const renderFriendFace = (f: QuestionFriend) => (
    <svg viewBox="0 0 90 90" width="64" height="64" aria-hidden="true">
      <circle cx="45" cy="45" r="38" fill={f.bg} stroke={f.color} strokeWidth="4" />
      {f.id === 'who' && <circle cx="45" cy="36" r="16" fill="#fed7aa" />}
      {f.id === 'who' && <path d="M25 70 Q45 50 65 70 Z" fill={f.color} />}
      {f.id !== 'who' && (
        <text x="45" y="55" textAnchor="middle" fontSize="34">
          {f.emoji}
        </text>
      )}
    </svg>
  );

  const handleMatchAnswer = (card: typeof ANSWER_CARDS[number]) => {
    if (matchedAnswers[card.id]) return;

    if (card.friendId === selectedFriend.id) {
      setMatchedAnswers((prev) => ({ ...prev, [card.id]: true }));
      const msg = `Yes! ${selectedFriend.word} asks for "${selectedFriend.role}", so "${card.text}" is a perfect match!`;
      setFeedback({ ok: true, text: msg });
      speech.speak(msg);
    } else {
      const msg = `Look closely! "${card.text}" does not match ${selectedFriend.word} (${selectedFriend.role}). Tap the matching Question Friend above first!`;
      setFeedback({ ok: false, text: msg });
      speech.speak(msg);
    }
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — MEET THE SIX QUESTION FRIENDS</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Who · What · Where · When · Why · How</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Meet the Six Question Friends! Who asks about a person. What asks about a thing or action. Where asks about a place. When asks about time. Why asks for a reason. How asks about a way or method!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* 6 Animated Question Friends Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '10px', marginBottom: '18px' }}>
        {FRIENDS.map((f) => {
          const active = f.id === selectedFriendId;
          const solved = !!matchedAnswers[f.matchAnswerId];
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setSelectedFriendId(f.id);
                setFeedback(null);
                speech.speak(`${f.word} asks about ${f.role}. For example: ${f.exampleQ} ${f.exampleA}`);
              }}
              style={{
                padding: '12px 10px',
                borderRadius: '18px',
                border: active ? `3px solid ${f.color}` : '2px solid #e2e8f0',
                background: active ? f.bg : '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                transform: active ? 'translateY(-3px)' : 'none',
                transition: 'all 0.18s ease',
              }}
            >
              <div className={active ? 'stage-bob' : undefined}>{renderFriendFace(f)}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', color: f.color }}>
                {solved ? '✓ ' : ''}{f.word}
              </div>
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#475569' }}>{f.role}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Friend Spotlight Banner */}
      <div
        style={{
          borderRadius: '20px',
          border: `2.5px solid ${selectedFriend.color}`,
          background: selectedFriend.bg,
          padding: '18px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
        }}
      >
        <div style={{ flex: '1 1 320px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: selectedFriend.color }}>
            SPOTLIGHT QUESTION FRIEND · {selectedFriend.role.toUpperCase()}
          </div>
          <h3 style={{ margin: '4px 0 6px', fontSize: '21px', fontWeight: 800, color: '#0f172a' }}>
            {selectedFriend.word}: {selectedFriend.exampleQ}
          </h3>
          <p style={{ margin: '0 0 6px', fontSize: '15.5px', fontWeight: 800, color: selectedFriend.color }}>
            Answer: {selectedFriend.exampleA}
          </p>
          <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#334155' }}>
            💡 {selectedFriend.tip}
          </p>
        </div>
      </div>

      {/* Interactive Friend-to-Answer Match Activity */}
      <div style={{ background: '#f8fafc', border: '2px solid #cbd5e1', borderRadius: '18px', padding: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#0f766e' }}>
              🎯 INTERACTIVE MATCH · PAIR EACH QUESTION FRIEND WITH ITS ANSWER
            </div>
            <p style={{ margin: '2px 0 0', fontSize: '14.5px', fontWeight: 700, color: '#1e293b' }}>
              Currently selected: <span style={{ color: selectedFriend.color }}>{selectedFriend.word} ({selectedFriend.role})</span> — Tap the matching answer card below!
            </p>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '13px',
              fontWeight: 800,
              padding: '5px 12px',
              borderRadius: '999px',
              background: '#ccfbf1',
              color: '#0f766e',
            }}
          >
            Matched: {matchedCount}/6
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px' }}>
          {ANSWER_CARDS.map((card) => {
            const matched = !!matchedAnswers[card.id];
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleMatchAnswer(card)}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  borderRadius: '14px',
                  border: matched ? '2px solid #16a34a' : '2px solid #cbd5e1',
                  background: matched ? '#dcfce7' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '14.5px',
                  color: matched ? '#166534' : '#0f172a',
                  cursor: matched ? 'default' : 'pointer',
                }}
              >
                {matched ? '✓ ' : ''}{card.text}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            className="animate-pop"
            style={{
              marginTop: '12px',
              padding: '11px 14px',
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
          <span>Go to Story: A Day at the Zoo</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
