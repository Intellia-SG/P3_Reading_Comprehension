import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface CS3IntroWordLabProps {
  onNextPhase: () => void;
}

interface LabTile {
  id: string;
  word: string;
  sentenceBefore: string;
  sentenceAfter: string;
  cluePart: string;
  clueType: string;
  meaning: string;
  similarWord: string;
}

const LAB_TILES: LabTile[] = [
  {
    id: 'lt-thirsty',
    word: 'thirsty',
    sentenceBefore: 'The ',
    sentenceAfter: ' boy ',
    cluePart: 'drank a glass of water quickly.',
    clueType: 'Sentence Clue (Action)',
    meaning: 'Wanting or needing a drink very much',
    similarWord: 'parched / dry',
  },
  {
    id: 'lt-fragile',
    word: 'fragile',
    sentenceBefore: 'Carry the ',
    sentenceAfter: ' glass egg gently ',
    cluePart: 'so it does not crack.',
    clueType: 'Context Clue (Reason)',
    meaning: 'Easily broken or damaged',
    similarWord: 'delicate / breakable',
  },
  {
    id: 'lt-gazed',
    word: 'gazed',
    sentenceBefore: 'Nina ',
    sentenceAfter: ' up in wonder ',
    cluePart: 'at the bright stars shining above.',
    clueType: 'Sentence Clue (Details)',
    meaning: 'Looked steadily with wonder',
    similarWord: 'stared / watched',
  },
  {
    id: 'lt-drenched',
    word: 'drenched',
    sentenceBefore: 'Walking without an umbrella in heavy rain left Sam ',
    sentenceAfter: ' from ',
    cluePart: 'head to toe with dripping clothes.',
    clueType: 'Context Clue (Result)',
    meaning: 'Completely wet and soaked',
    similarWord: 'soaked / dripping',
  },
];

export const CS3IntroWordLab: React.FC<CS3IntroWordLabProps> = ({ onNextPhase }) => {
  const [selectedId, setSelectedId] = useState<string>('lt-thirsty');
  const [exploredIds, setExploredIds] = useState<Record<string, boolean>>({ 'lt-thirsty': true });
  const [revealedMeaning, setRevealedMeaning] = useState<boolean>(true);

  const active = LAB_TILES.find((t) => t.id === selectedId) || LAB_TILES[0];
  const exploredCount = Object.keys(exploredIds).length;

  const selectTile = (tile: LabTile) => {
    setSelectedId(tile.id);
    setRevealedMeaning(true);
    setExploredIds((prev) => ({ ...prev, [tile.id]: true }));
    speech.speak(
      `${tile.word}. Clue: ${tile.cluePart} This tells us ${tile.word} means ${tile.meaning}, similar to ${tile.similarWord}.`
    );
  };

  return (
    <div className="intro-card animate-pop" style={{ maxWidth: '940px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: '#6a3cf0', background: '#ede9fe' }}>
            <Sparkles size={12} />
            <span>PHASE 1 · INTRODUCTION — THE WORD DETECTIVE LAB</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Unlocking Unknown Words with Context Clues</h2>
        </div>

        <button
          type="button"
          className="btn-listen"
          onClick={() =>
            speech.speak(
              'Welcome to the Word Detective Lab! Sometimes we do not know a word’s meaning. We can look at the surrounding sentence clues and similar words to unlock what it means!'
            )
          }
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* 4 Core Concept Pills */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '10px', marginBottom: '18px' }}>
        {[
          { icon: '🔎', title: 'Context Clues', desc: 'Hints hiding around the unknown word.' },
          { icon: '💡', title: 'Meaning', desc: 'What the word tells us inside the story.' },
          { icon: '🔁', title: 'Similar Words', desc: 'A simpler word that fits in the same spot.' },
          { icon: '📖', title: 'Sentence Clues', desc: 'Actions and details nearby in the sentence.' },
        ].map((c) => (
          <div
            key={c.title}
            style={{
              borderRadius: '16px',
              border: '2px solid #ddd6fe',
              background: '#f5f3ff',
              padding: '13px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px', color: '#5b21b6', marginBottom: '4px' }}>
              {c.icon} {c.title}
            </div>
            <div style={{ fontSize: '13px', color: '#334155', fontWeight: 600 }}>{c.desc}</div>
          </div>
        ))}
      </div>

      {/* Futuristic Word Laboratory Banner */}
      <div
        style={{
          borderRadius: '22px',
          border: '3px solid #5b21b6',
          background: 'linear-gradient(135deg, #0f172a 0%, #312e81 55%, #5b21b6 100%)',
          padding: '20px',
          color: '#ffffff',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 800, color: '#c4b5fd' }}>
              🧪 FUTURISTIC WORD LAB · TAP A GLOWING WORD TILE TO SCAN CLUES
            </div>
            <h3 style={{ margin: '2px 0 0', fontSize: '19px', fontWeight: 800 }}>
              How Do Surrounding Clues Help Us?
            </h3>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '12.5px',
              fontWeight: 800,
              padding: '5px 12px',
              borderRadius: '999px',
              background: 'rgba(196,181,253,0.2)',
              color: '#e9d5ff',
              border: '1px solid rgba(196,181,253,0.4)',
            }}
          >
            Tiles Scanned: {exploredCount}/{LAB_TILES.length}
          </span>
        </div>

        {/* Glowing Vocabulary Tiles */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {LAB_TILES.map((t) => {
            const isSelected = t.id === selectedId;
            const visited = !!exploredIds[t.id];
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTile(t)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '14px',
                  border: isSelected ? '2.5px solid #fde047' : '1.5px solid rgba(196,181,253,0.4)',
                  background: isSelected ? '#fde047' : 'rgba(255,255,255,0.12)',
                  color: isSelected ? '#422006' : '#ffffff',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 0 18px rgba(253,224,71,0.55)' : 'none',
                  transition: 'all 0.18s ease',
                }}
              >
                {visited ? '✓ ' : '✨ '}{t.word}
              </button>
            );
          })}
        </div>

        {/* Interactive Sentence Scanner Box */}
        <div
          style={{
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: '18px',
            padding: '18px',
            border: '2px solid #c4b5fd',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 800, color: '#6d28d9', marginBottom: '8px' }}>
            🔬 SENTENCE CLUE SCANNER — TAP EITHER HIGHLIGHTED PART
          </div>

          <p style={{ margin: '0 0 14px', fontSize: '18px', lineHeight: 1.75 }}>
            {active.sentenceBefore}
            <button
              type="button"
              onClick={() => setRevealedMeaning(true)}
              style={{
                border: '2px solid #7c3aed',
                background: '#ede9fe',
                color: '#5b21b6',
                fontWeight: 800,
                fontSize: '17px',
                padding: '2px 9px',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              {active.word}
            </button>
            {active.sentenceAfter}
            <button
              type="button"
              onClick={() => setRevealedMeaning(true)}
              style={{
                border: '2px dashed #eab308',
                background: '#fef9c3',
                color: '#713f12',
                fontWeight: 800,
                fontSize: '16px',
                padding: '2px 9px',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              {active.cluePart}
            </button>
          </p>

          {revealedMeaning && (
            <div
              className="animate-pop"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '10px',
                background: '#f8fafc',
                borderRadius: '12px',
                padding: '12px',
                border: '1.5px solid #cbd5e1',
              }}
            >
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#92400e' }}>🟡 SURROUNDING CLUE</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                  “{active.cluePart}” ({active.clueType})
                </div>
              </div>
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#15803d' }}>
                  <CheckCircle2 size={13} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                  UNLOCKED MEANING
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#166534' }}>
                  {active.meaning} (Similar: <em>{active.similarWord}</em>)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextPhase}>
          <span>Go to Story: The Curious Explorer</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
