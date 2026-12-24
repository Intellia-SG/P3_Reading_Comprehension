import React, { useState } from 'react';
import { ArrowRight, Play, Radio, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface NF3IntroMissionControlProps {
  onNextPhase: () => void;
}

const PORTALS = [
  {
    id: 'inform',
    num: 1,
    name: 'INFORM',
    emoji: '📘',
    glow: '0 0 28px rgba(56, 189, 248, 0.55)',
    border: '#38bdf8',
    accent: '#0284c7',
    bg: '#f0f9ff',
    meaning: 'To give real information, true facts, and explanations about the world.',
    exampleTitle: '🦖 Dinosaur Information Card',
    exampleText:
      '“Stegosaurus was a plant-eating dinosaur with two rows of bony plates along its back and four spikes on its tail.”',
    clueWords: 'Facts, numbers, science words, real descriptions',
  },
  {
    id: 'entertain',
    num: 2,
    name: 'ENTERTAIN',
    emoji: '🎭',
    glow: '0 0 28px rgba(244, 114, 182, 0.55)',
    border: '#f472b6',
    accent: '#be185d',
    bg: '#fdf2f8',
    meaning: 'To make readers enjoy, smile, laugh, or feel excited about a story.',
    exampleTitle: '🐒 Funny Animal Story',
    exampleText:
      '“Cheeky Monkey put on the zookeeper’s giant boots and tap-danced right across the banana crate until everyone giggled!”',
    clueWords: 'Characters, funny events, dialogue, imagination',
  },
  {
    id: 'persuade',
    num: 3,
    name: 'PERSUADE',
    emoji: '📣',
    glow: '0 0 28px rgba(250, 204, 21, 0.55)',
    border: '#facc15',
    accent: '#b45309',
    bg: '#fffbeb',
    meaning: 'To convince readers to do something, buy something, or agree with an idea.',
    exampleTitle: '♻️ Recycling Advertisement',
    exampleText:
      '“Save our parks today! Drop your empty bottles and paper into the blue recycling bin—every bottle counts!”',
    clueWords: 'Strong action verbs, "should", "must", "today!", opinions',
  },
];

export const NF3IntroMissionControl: React.FC<NF3IntroMissionControlProps> = ({ onNextPhase }) => {
  const [activePortalId, setActivePortalId] = useState<string>('inform');
  const [visitedIds, setVisitedIds] = useState<string[]>(['inform']);

  const active = PORTALS.find((p) => p.id === activePortalId) ?? PORTALS[0];

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#1f5fbf', background: '#dbeafe' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE AUTHOR’S MISSION CONTROL</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Three Glowing Purpose Portals (P-I-E)</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Author’s Mission Control! Every author has a mission when writing. Portal 1 is Inform, to give real information. Portal 2 is Entertain, to make readers enjoy a story. Portal 3 is Persuade, to convince readers to do or believe something. Tap each glowing portal to see its example!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Futuristic Mission Control Room */}
      <div
        style={{
          borderRadius: '24px',
          border: '3px solid #1e293b',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #172554 100%)',
          padding: '22px',
          color: '#ffffff',
          marginBottom: '20px',
          boxShadow: '0 20px 42px -14px rgba(15, 23, 42, 0.55)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.14)', padding: '5px 14px', borderRadius: '999px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
            <Radio size={15} />
            <span>MISSION CONTROL · TAP ALL 3 PORTALS</span>
          </span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: '#fde68a' }}>
            Activated: {visitedIds.length} / 3 Portals
          </span>
        </div>

        {/* 3 Glowing Portals */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '18px' }}>
          {PORTALS.map((portal) => {
            const isSelected = portal.id === activePortalId;
            return (
              <button
                key={portal.id}
                type="button"
                onClick={() => {
                  setActivePortalId(portal.id);
                  if (!visitedIds.includes(portal.id)) setVisitedIds((p) => [...p, portal.id]);
                  speech.speak(`Portal ${portal.num}: ${portal.name}. ${portal.meaning} Example: ${portal.exampleText}`);
                }}
                style={{
                  padding: '18px 14px',
                  borderRadius: '22px',
                  border: `3px solid ${portal.border}`,
                  background: isSelected ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)',
                  boxShadow: isSelected ? portal.glow : 'none',
                  color: '#ffffff',
                  textAlign: 'center',
                  transform: isSelected ? 'translateY(-4px)' : undefined,
                  transition: 'all 0.22s ease',
                }}
              >
                <div
                  className={isSelected ? 'stage-bob' : ''}
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '999px',
                    margin: '0 auto 10px',
                    background: 'rgba(255,255,255,0.14)',
                    border: `2px solid ${portal.border}`,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '30px',
                  }}
                >
                  {portal.emoji}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, opacity: 0.85 }}>
                  PORTAL {portal.num}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 800, letterSpacing: '0.04em' }}>
                  {portal.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Portal Data Screen */}
        <div
          key={active.id}
          className="animate-pop"
          style={{
            background: active.bg,
            color: '#1b1238',
            borderRadius: '18px',
            padding: '18px',
            border: `2.5px solid ${active.border}`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
            <span style={{ background: active.accent, color: '#ffffff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
              {active.emoji} PURPOSE: TO {active.name}
            </span>
            <button type="button" className="btn-listen" onClick={() => speech.speak(`${active.meaning} ${active.exampleText}`)}>
              <Volume2 size={14} />
              <span>Hear Example</span>
            </button>
          </div>

          <p style={{ margin: '0 0 12px', fontSize: '17.5px', fontWeight: 700 }}>{active.meaning}</p>

          <div style={{ background: '#ffffff', border: '1.5px solid var(--color-line)', borderRadius: '14px', padding: '12px 14px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 800, color: active.accent, marginBottom: '4px' }}>
              {active.exampleTitle}
            </div>
            <p style={{ margin: '0 0 6px', fontSize: '16px' }}>{active.exampleText}</p>
            <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--color-muted)' }}>
              🔑 Clues: {active.clueWords}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <Play size={17} fill="currentColor" />
          <span>Next: Read “Three Messages, Three Missions”</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
