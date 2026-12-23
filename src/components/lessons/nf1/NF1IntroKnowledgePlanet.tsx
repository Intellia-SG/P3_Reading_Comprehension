import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Globe, Play, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface NF1IntroKnowledgePlanetProps {
  onNextPhase: () => void;
}

const GLOBE_ZONES = [
  {
    id: 'ocean',
    emoji: '🌊',
    name: 'Ocean',
    x: 26,
    y: 44,
    color: '#0284c7',
    fact: 'Oceans cover more than two-thirds of Earth and are home to dolphins, turtles, and coral reefs!',
  },
  {
    id: 'space',
    emoji: '🪐',
    name: 'Space',
    x: 78,
    y: 26,
    color: '#6a3cf0',
    fact: 'Eight planets orbit around our Sun—and Saturn is famous for its bright icy rings!',
  },
  {
    id: 'animals',
    emoji: '🦁',
    name: 'Animals',
    x: 64,
    y: 62,
    color: '#b45309',
    fact: 'Emperor penguins are birds that cannot fly in the sky, yet swim swiftly underwater!',
  },
  {
    id: 'nature',
    emoji: '🌿',
    name: 'Nature',
    x: 34,
    y: 72,
    color: '#0f766e',
    fact: 'Green trees use sunlight, water, and air to make food and release fresh oxygen!',
  },
];

export const NF1IntroKnowledgePlanet: React.FC<NF1IntroKnowledgePlanetProps> = ({ onNextPhase }) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('ocean');
  const [visitedZones, setVisitedZones] = useState<string[]>(['ocean']);
  const [pickedPassage, setPickedPassage] = useState<'fic' | 'nf' | null>(null);

  const activeZone = GLOBE_ZONES.find((z) => z.id === selectedZoneId) ?? GLOBE_ZONES[0];

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — EXPLORE THE KNOWLEDGE PLANET</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Science &amp; Discovery Laboratory</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Knowledge Planet! Informational passages are non-fiction texts that share real information and true facts about our world—such as oceans, space, animals, and nature. Tap each zone on the globe to discover a real fact!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Animated Globe Laboratory */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #0f766e',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #0f766e 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.16)', padding: '5px 14px', borderRadius: '999px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            <Globe size={15} />
            <span>TAP A ZONE ON THE KNOWLEDGE PLANET</span>
          </span>
          <span style={{ fontSize: '13px', fontWeight: 800, color: '#fde68a' }}>
            Discovered: {visitedZones.length} / 4 Zones
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '18px', alignItems: 'center' }}>
          {/* Interactive Globe SVG + Hotspots */}
          <div style={{ position: 'relative', maxWidth: '300px', width: '100%', margin: '0 auto' }}>
            <svg viewBox="0 0 260 260" className="w-full">
              <circle cx="130" cy="130" r="108" fill="#0284C7" stroke="#7DD3FC" strokeWidth="4" />
              <path d="M55 95 Q95 70 128 96 T175 110 Q150 148 115 142 T62 128 Z" fill="#22C55E" opacity="0.88" />
              <path d="M95 162 Q135 152 175 178 Q155 215 112 206 Z" fill="#16A34A" opacity="0.88" />
              <circle cx="215" cy="54" r="22" fill="#8B5CF6" />
              <ellipse cx="215" cy="54" rx="34" ry="8" fill="none" stroke="#FDE047" strokeWidth="3" />
            </svg>

            {GLOBE_ZONES.map((z) => {
              const active = z.id === selectedZoneId;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => {
                    setSelectedZoneId(z.id);
                    if (!visitedZones.includes(z.id)) setVisitedZones((p) => [...p, z.id]);
                    speech.speak(`${z.name} fact! ${z.fact}`);
                  }}
                  className={active ? 'stage-bob' : ''}
                  style={{
                    position: 'absolute',
                    left: `${z.x}%`,
                    top: `${z.y}%`,
                    transform: 'translate(-50%, -50%)',
                    padding: '6px 11px',
                    borderRadius: '999px',
                    border: active ? '2.5px solid #ffc83d' : '2px solid #ffffff',
                    background: active ? '#ffc83d' : '#ffffff',
                    color: '#1b1238',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    boxShadow: '0 6px 14px rgba(0,0,0,0.28)',
                  }}
                >
                  {z.emoji} {z.name}
                </button>
              );
            })}
          </div>

          {/* Zone Real Fact Box */}
          <div style={{ background: '#ffffff', color: '#1b1238', borderRadius: '18px', padding: '18px', border: `2.5px solid ${activeZone.color}` }}>
            <span style={{ display: 'inline-block', background: activeZone.color, color: '#fff', borderRadius: '999px', padding: '3px 12px', fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, marginBottom: '8px' }}>
              {activeZone.emoji} {activeZone.name.toUpperCase()} ZONE
            </span>
            <h3 style={{ fontSize: '19px', fontWeight: 800, marginBottom: '6px' }}>Real World Fact</h3>
            <p style={{ margin: '0 0 12px', fontSize: '16.5px', lineHeight: 1.55 }}>{activeZone.fact}</p>
            <button type="button" className="btn-listen" onClick={() => speech.speak(activeZone.fact)}>
              <Volume2 size={14} />
              <span>Hear Fact</span>
            </button>
          </div>
        </div>
      </div>

      {/* Text Features Showcase: Heading, Picture, Information Box */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '19px', fontWeight: 800, marginBottom: '10px' }}>
          3 Helpful Clues Inside Informational Texts
        </h3>
        <div className="concept-chips-grid" style={{ marginTop: 0 }}>
          <div className="concept-chip-card" style={{ borderTop: '4px solid #0f766e' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#0f766e' }}>1. HEADING</div>
            <h4 style={{ fontSize: '16px', fontWeight: 800, margin: '4px 0' }}>“Life on a Coral Reef”</h4>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-muted)' }}>Tells you what that section is about before you even start reading!</p>
          </div>
          <div className="concept-chip-card" style={{ borderTop: '4px solid #1f5fbf' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#1f5fbf' }}>2. PICTURE &amp; CAPTION</div>
            <div style={{ fontSize: '26px', margin: '2px 0' }}>🐢</div>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-muted)' }}>Shows real animals or diagrams with labels explaining what you see.</p>
          </div>
          <div className="concept-chip-card" style={{ borderTop: '4px solid #b45309', background: '#fff9ee' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#b45309' }}>3. INFORMATION BOX</div>
            <h4 style={{ fontSize: '15px', fontWeight: 800, margin: '4px 0' }}>Did You Know?</h4>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-muted)' }}>Highlights an extra exciting real fact in a neat box!</p>
          </div>
        </div>
      </div>

      {/* Fiction vs Non-Fiction Interactive Question */}
      <div style={{ background: '#f0fdfa', border: '2px solid #99f6e4', borderRadius: '20px', padding: '18px 20px', marginBottom: '20px' }}>
        <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>🎯 Quick Check</div>
        <h3 style={{ fontSize: '19.5px', fontWeight: 800, marginBottom: '12px' }}>
          Which passage tells us real information?
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
          <button
            type="button"
            className={`btn-option ${pickedPassage === 'fic' ? 'btn-option--wrong' : ''}`}
            onClick={() => {
              setPickedPassage('fic');
              speech.speak('Look closely! Talking crabs driving buses are make-believe fiction, not real facts.');
            }}
          >
            <div>
              <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#6a3cf0' }}>PASSAGE A</div>
              <div>“Captain Crab put on shiny sunglasses and drove a purple bus to school under the sea.”</div>
            </div>
          </button>

          <button
            type="button"
            className={`btn-option ${pickedPassage === 'nf' ? 'btn-option--correct' : ''}`}
            onClick={() => {
              setPickedPassage('nf');
              speech.speak('Spot on! Passage B is an informational passage because it shares real facts about dolphins.');
            }}
          >
            <div>
              <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#0f766e' }}>PASSAGE B</div>
              <div>“Dolphins are marine mammals. They swim to the ocean surface to breathe air through a blowhole.”</div>
            </div>
            {pickedPassage === 'nf' && <CheckCircle2 size={20} />}
          </button>
        </div>

        {pickedPassage === 'nf' && (
          <div className="feedback-banner feedback-banner--success animate-pop">
            <strong>✓ Exactly right!</strong> Passage B teaches real science facts about how dolphins live and breathe—that makes it <strong>Non-Fiction / Informational</strong>!
          </div>
        )}
        {pickedPassage === 'fic' && (
          <div className="feedback-banner feedback-banner--retry animate-pop">
            <strong>Not quite!</strong> Crabs do not wear sunglasses or drive buses in real life—Passage A is a made-up fiction story! Try Passage B!
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Read “Amazing Life Under the Sea”</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
