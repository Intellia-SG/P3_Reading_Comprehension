import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Play, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface N3IntroTimeMachineProps {
  onNextPhase: () => void;
}

const STATIONS = [
  {
    id: 'first',
    word: 'First',
    stepNum: 1,
    color: '#6a3cf0',
    bg: '#f3efff',
    emoji: '🍞',
    title: 'Station 1: FIRST',
    sandwichAction: 'First, place two fresh slices of bread onto a clean plate.',
    rule: '"First" tells us the very beginning event—before anything else happens.',
  },
  {
    id: 'next',
    word: 'Next',
    stepNum: 2,
    color: '#1f5fbf',
    bg: '#eff6ff',
    emoji: '🧈',
    title: 'Station 2: NEXT',
    sandwichAction: 'Next, spread smooth butter or jam neatly onto the bread.',
    rule: '"Next" introduces the second event that follows right after the start.',
  },
  {
    id: 'then',
    word: 'Then',
    stepNum: 3,
    color: '#b45309',
    bg: '#fffbeb',
    emoji: '🥒',
    title: 'Station 3: THEN',
    sandwichAction: 'Then, layer crisp cucumber slices and cheese on top.',
    rule: '"Then" keeps the middle of the sequence moving step by step.',
  },
  {
    id: 'finally',
    word: 'Finally',
    stepNum: 4,
    color: '#1b7f3b',
    bg: '#ecfdf5',
    emoji: '🥪',
    title: 'Station 4: FINALLY',
    sandwichAction: 'Finally, put the top bread slice on and enjoy your tasty sandwich!',
    rule: '"Finally" signals the last event that completes the sequence!',
  },
];

const MINI_PICTURES = [
  { id: 'pic-grow', label: 'A tall green plant blooms with a flower', emoji: '🌻', step: 3 },
  { id: 'pic-seed', label: 'Plant a tiny seed into warm soil', emoji: '🌰', step: 1 },
  { id: 'pic-water', label: 'Water the soil and watch a sprout pop up', emoji: '🚿', step: 2 },
];

export const N3IntroTimeMachine: React.FC<N3IntroTimeMachineProps> = ({ onNextPhase }) => {
  const [activeStationId, setActiveStationId] = useState<string>('first');
  const [visitedIds, setVisitedIds] = useState<string[]>(['first']);
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);
  const [selectedPicId, setSelectedPicId] = useState<string | null>(null);
  const [orderStatus, setOrderStatus] = useState<'idle' | 'ok' | 'retry'>('idle');

  const activeStation = STATIONS.find((s) => s.id === activeStationId) ?? STATIONS[0];
  const unplacedPics = MINI_PICTURES.filter((p) => !slots.includes(p.id));

  const handleSelectStation = (stId: string) => {
    setActiveStationId(stId);
    if (!visitedIds.includes(stId)) {
      setVisitedIds((prev) => [...prev, stId]);
    }
    const found = STATIONS.find((s) => s.id === stId);
    if (found) {
      speech.speak(`${found.word}. ${found.sandwichAction} ${found.rule}`);
    }
  };

  const placePicture = (slotIdx: number, picId: string) => {
    setOrderStatus('idle');
    setSlots((prev) => {
      const next = prev.map((id) => (id === picId ? null : id));
      next[slotIdx] = picId;
      return next;
    });
    setSelectedPicId(null);
  };

  const checkPictureOrder = () => {
    if (slots.some((s) => s === null)) {
      setOrderStatus('retry');
      speech.speak('Place all three pictures into Slots 1, 2, and 3 first!');
      return;
    }
    const correct = slots[0] === 'pic-seed' && slots[1] === 'pic-water' && slots[2] === 'pic-grow';
    setOrderStatus(correct ? 'ok' : 'retry');
    speech.speak(
      correct
        ? 'Perfect sequence! First plant the seed, next water it, and finally the flower blooms!'
        : 'Look at how a plant grows—what must happen FIRST before it can sprout and bloom?'
    );
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#0f766e' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE TIME TRAVEL TIMELINE</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Events Happen in a Clear Order</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Time Travel Timeline! Events in a story happen in a particular order from start to finish. We use sequencing words: First, Next, Then, and Finally. Tap the four time machine stations to watch how a sandwich is made!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      <p style={{ margin: '0 0 16px', fontSize: '18px' }}>
        Every story or activity follows a <strong>sequence</strong>—the order in which events happen. Sequencing words like <strong>First</strong>, <strong>Next</strong>, <strong>Then</strong>, and <strong>Finally</strong> act like time-travel signposts!
      </p>

      {/* Animated Time Machine Console */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #2a0f63',
          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #0f766e 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '22px',
          boxShadow: '0 18px 36px -14px rgba(42, 15, 99, 0.42)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.16)', padding: '5px 14px', borderRadius: '999px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            <Clock size={15} className="stage-bob" />
            <span>TIME TRAVEL MACHINE · MAKING A SANDWICH</span>
          </div>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#fde68a' }}>
            Explored: {visitedIds.length} / 4 Stations
          </span>
        </div>

        {/* 4 Time Machine Stations */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginBottom: '16px' }}>
          {STATIONS.map((st) => {
            const active = st.id === activeStationId;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => handleSelectStation(st.id)}
                style={{
                  textAlign: 'center',
                  padding: '12px 10px',
                  borderRadius: '16px',
                  border: active ? '2.5px solid #ffc83d' : '1.5px solid rgba(255,255,255,0.25)',
                  background: active ? '#ffffff' : 'rgba(255,255,255,0.12)',
                  color: active ? '#1b1238' : '#ffffff',
                  transform: active ? 'translateY(-3px)' : undefined,
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ fontSize: '30px' }}>{st.emoji}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', fontWeight: 800, marginTop: '4px', color: active ? st.color : '#ffc83d' }}>
                  {st.stepNum}. {st.word.toUpperCase()}
                </div>
                <div style={{ fontSize: '12px', opacity: 0.9, marginTop: '2px' }}>Tap Station</div>
              </button>
            );
          })}
        </div>

        {/* Active Station Screen */}
        <div
          key={activeStation.id}
          className="animate-pop"
          style={{
            background: activeStation.bg,
            color: '#1b1238',
            borderRadius: '18px',
            padding: '16px 18px',
            border: `2px solid ${activeStation.color}`,
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ fontSize: '46px' }} className="stage-bob">{activeStation.emoji}</div>
          <div style={{ flex: 1, minWidth: '220px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: activeStation.color }}>
              {activeStation.title}
            </div>
            <div style={{ fontSize: '18px', fontWeight: 800, margin: '3px 0' }}>{activeStation.sandwichAction}</div>
            <div style={{ fontSize: '14.5px', color: 'var(--color-muted)' }}>{activeStation.rule}</div>
          </div>
          <button
            type="button"
            className="para-speak-btn"
            onClick={() => speech.speak(`${activeStation.sandwichAction} ${activeStation.rule}`)}
            title="Hear this station"
          >
            <Volume2 size={16} />
          </button>
        </div>
      </div>

      {/* Interactive Mini-Activity: Arrange 3 Simple Pictures */}
      <div
        style={{
          background: '#f7f4ff',
          border: '2px solid #d9cffb',
          borderRadius: '20px',
          padding: '18px 20px',
          marginBottom: '20px',
        }}
      >
        <div className="eyebrow-pill" style={{ color: '#0f766e' }}>🎯 Quick Time-Order Challenge</div>
        <h3 style={{ fontSize: '19.5px', fontWeight: 800, marginBottom: '6px' }}>
          Arrange these 3 pictures in the correct order!
        </h3>
        <p style={{ margin: '0 0 12px', fontSize: '14.5px', color: 'var(--color-muted)' }}>
          Drag each picture card into Slot 1, 2, or 3—or tap a picture card and tap a slot!
        </p>

        {unplacedPics.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
            {unplacedPics.map((p) => (
              <div
                key={p.id}
                role="button"
                tabIndex={0}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', p.id);
                  setSelectedPicId(p.id);
                }}
                onClick={() => setSelectedPicId(selectedPicId === p.id ? null : p.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedPicId(selectedPicId === p.id ? null : p.id);
                }}
                className={`drag-item-card ${selectedPicId === p.id ? 'drag-item-card--active' : ''}`}
                style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <span style={{ fontSize: '28px' }}>{p.emoji}</span>
                <span style={{ fontWeight: 700, fontSize: '15px' }}>{p.label}</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px', marginBottom: '12px' }}>
          {['1. First', '2. Next', '3. Finally'].map((slotLabel, idx) => {
            const placedId = slots[idx];
            const placed = MINI_PICTURES.find((p) => p.id === placedId);
            return (
              <div
                key={slotLabel}
                className={`drag-slot ${placed ? 'drag-slot--filled' : ''}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData('text/plain') || selectedPicId;
                  if (id) placePicture(idx, id);
                }}
                onClick={() => {
                  if (selectedPicId) placePicture(idx, selectedPicId);
                  else if (placedId) {
                    setSlots((prev) => prev.map((id, i) => (i === idx ? null : id)));
                    setOrderStatus('idle');
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#0f766e', marginBottom: '4px' }}>
                  {slotLabel}
                </div>
                {placed ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '14.5px' }}>
                    <span style={{ fontSize: '24px' }}>{placed.emoji}</span>
                    <span>{placed.label}</span>
                  </div>
                ) : (
                  <span style={{ fontSize: '13.5px', color: 'var(--color-muted)' }}>Drop or tap picture here</span>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-main" onClick={checkPictureOrder}>
            <span>Check Picture Order</span>
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setSlots([null, null, null]);
              setSelectedPicId(null);
              setOrderStatus('idle');
            }}
          >
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>
        </div>

        {orderStatus === 'ok' && (
          <div className="feedback-banner feedback-banner--success animate-pop" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={20} />
            <span><strong>Spot on!</strong> First plant the seed → Next water the sprout → Finally the flower blooms!</span>
          </div>
        )}
        {orderStatus === 'retry' && (
          <div className="feedback-banner feedback-banner--retry animate-pop">
            <strong>Good try!</strong> Think about how a flower grows from a tiny seed—try adjusting the order!
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Story (“Riya’s Busy Saturday”)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
