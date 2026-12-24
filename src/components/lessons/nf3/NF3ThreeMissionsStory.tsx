import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface NF3ThreeMissionsStoryProps {
  onNextPhase: () => void;
}

const QUESTIONS = [
  {
    id: 'q1',
    question: '1. Which text teaches facts?',
    options: ['Text 1: Planets & the Solar System', 'Text 2: Chef Cottontail the Rabbit', 'Text 3: Keep Our School Clean Poster'],
    correctIndex: 0,
    explanation: 'Text 1 teaches real scientific facts about the eight planets orbiting the Sun—its purpose is to INFORM!',
  },
  {
    id: 'q2',
    question: '2. Which text tells an entertaining story?',
    options: ['Text 1: Planets & the Solar System', 'Text 2: Chef Cottontail the Rabbit', 'Text 3: Keep Our School Clean Poster'],
    correctIndex: 1,
    explanation: 'Text 2 tells a funny story about a rabbit wearing a chef hat—its purpose is to ENTERTAIN!',
  },
  {
    id: 'q3',
    question: '3. Which text tries to convince readers?',
    options: ['Text 1: Planets & the Solar System', 'Text 2: Chef Cottontail the Rabbit', 'Text 3: Keep Our School Clean Poster'],
    correctIndex: 2,
    explanation: 'Text 3 is a school poster encouraging students to throw litter in bins—its purpose is to PERSUADE!',
  },
];

export const NF3ThreeMissionsStory: React.FC<NF3ThreeMissionsStoryProps> = ({ onNextPhase }) => {
  const [activeTab, setActiveTab] = useState<'inform' | 'entertain' | 'persuade'>('inform');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const readText = (which: 'inform' | 'entertain' | 'persuade') => {
    if (which === 'inform') {
      speech.speak(
        'Informational Science Report: Our Solar System. Eight planets orbit around our Sun. Mercury is the closest and hottest rocky planet, while giant Jupiter is covered in swirling storms. Earth is the third planet from the Sun and has liquid water and air for living things.'
      );
    } else if (which === 'entertain') {
      speech.speak(
        'Story Time! Chef Cottontail’s Carrot Soup! Barnaby the fluffy white rabbit wore a tall chef hat twice as big as his ears. Every time he stirred his carrot soup, he accidentally nibbled half the ladle until all his squirrel customers burst into giggles!'
      );
    } else {
      speech.speak(
        'Attention, Sunshine School Students! Keep our school sparkling clean! Always drop wrappers into the recycling bin, pick up stray paper, and remind a friend. Join the Clean Campus Squad today—together we make our school shine!'
      );
    }
  };

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="surface-card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '26px' }}>📚</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>Three Messages, Three Missions</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#1f5fbf', background: '#dbeafe' }}>
            Compare Layout, Tone &amp; Voice
          </span>
        </div>

        <button type="button" className="btn-listen" onClick={() => readText(activeTab)}>
          <Volume2 size={15} />
          <span>Listen to Active Text</span>
        </button>
      </div>

      {/* 3 Format Switcher Tabs */}
      <div className="phase-tabs-grid">
        <button
          type="button"
          className={`phase-tab-btn ${activeTab === 'inform' ? 'phase-tab-btn--active' : ''}`}
          style={activeTab === 'inform' ? { background: '#0284c7', borderColor: '#0284c7' } : undefined}
          onClick={() => setActiveTab('inform')}
        >
          <span>🪐 Text 1: Planets (Inform)</span>
        </button>
        <button
          type="button"
          className={`phase-tab-btn ${activeTab === 'entertain' ? 'phase-tab-btn--active' : ''}`}
          style={activeTab === 'entertain' ? { background: '#be185d', borderColor: '#be185d' } : undefined}
          onClick={() => setActiveTab('entertain')}
        >
          <span>🐰 Text 2: Rabbit Chef (Entertain)</span>
        </button>
        <button
          type="button"
          className={`phase-tab-btn ${activeTab === 'persuade' ? 'phase-tab-btn--active' : ''}`}
          style={activeTab === 'persuade' ? { background: '#b45309', borderColor: '#b45309' } : undefined}
          onClick={() => setActiveTab('persuade')}
        >
          <span>📣 Text 3: Clean School Poster (Persuade)</span>
        </button>
      </div>

      {/* Layout 1: Science Encyclopedia Card */}
      {activeTab === 'inform' && (
        <div className="surface-card animate-pop" style={{ padding: '22px', border: '2.5px solid #38bdf8', background: '#f0f9ff' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            <span style={{ background: '#0284c7', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
              🪐 TEXT 1 · SCIENCE FACT SHEET (TO INFORM)
            </span>
            <button type="button" className="btn-listen" onClick={() => readText('inform')}>
              <Volume2 size={14} />
              <span>Calm Fact Voice</span>
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', alignItems: 'center' }}>
            <svg viewBox="0 0 300 180" className="w-full" style={{ borderRadius: '16px', background: '#0f172a' }}>
              <circle cx="48" cy="90" r="28" fill="#FACC15" />
              <circle cx="105" cy="90" r="9" fill="#94A3B8" />
              <circle cx="148" cy="90" r="14" fill="#38BDF8" />
              <circle cx="215" cy="90" r="22" fill="#F59E0B" />
              <ellipse cx="215" cy="90" rx="36" ry="8" fill="none" stroke="#FDE047" strokeWidth="3" />
              <circle cx="270" cy="90" r="11" fill="#60A5FA" />
            </svg>

            <div>
              <h3 style={{ fontSize: '21px', fontWeight: 800, marginBottom: '8px' }}>Planets &amp; Our Solar System</h3>
              <p style={{ margin: '0 0 8px', fontSize: '16.5px', lineHeight: 1.55 }}>
                Eight planets orbit around our Sun. Mercury is closest to the Sun, while Neptune travels farthest out in space.
              </p>
              <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.55 }}>
                Saturn is famous for its icy rings, and Earth is the third planet from the Sun with liquid oceans and breathable air.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Layout 2: Storybook Page */}
      {activeTab === 'entertain' && (
        <div className="reading-paper-card animate-pop" style={{ border: '2.5px solid #f472b6', background: '#fdf2f8' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            <span style={{ background: '#be185d', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
              🐰 TEXT 2 · STORYBOOK PAGE (TO ENTERTAIN)
            </span>
            <button type="button" className="btn-listen" onClick={() => readText('entertain')}>
              <Volume2 size={14} />
              <span>Storyteller Voice</span>
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', alignItems: 'center' }}>
            <svg viewBox="0 0 300 180" className="w-full" style={{ borderRadius: '16px', background: '#FFFBEB', border: '2px solid #FBCFE8' }}>
              <rect y="128" width="300" height="52" fill="#FDE68A" />
              <text x="90" y="112" fontSize="62">🐰</text>
              <rect x="96" y="28" width="44" height="32" rx="10" fill="#FFFFFF" stroke="#BE185D" strokeWidth="2.5" />
              <text x="195" y="116" fontSize="48">🍲</text>
              <text x="235" y="68" fontSize="28">🥕</text>
            </svg>

            <div>
              <h3 style={{ fontSize: '21px', fontWeight: 800, marginBottom: '8px' }}>Chef Cottontail’s Carrot Soup</h3>
              <p style={{ margin: '0 0 8px', fontSize: '16.5px', lineHeight: 1.55 }}>
                Barnaby the rabbit dreamed of becoming the forest’s finest chef! He wore a puffy white chef hat twice as tall as his floppy ears.
              </p>
              <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.55 }}>
                “Oops!” giggled Barnaby as he stirred his carrot soup—every time he tasted a spoonful, he accidentally nibbled the wooden spoon until his squirrel customers burst out laughing!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Layout 3: Bold Persuasive Poster */}
      {activeTab === 'persuade' && (
        <div className="surface-card animate-pop" style={{ padding: '24px', border: '4px solid #f59e0b', background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            <span style={{ background: '#b45309', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800 }}>
              📣 TEXT 3 · SCHOOL POSTER (TO PERSUADE)
            </span>
            <button type="button" className="btn-listen" onClick={() => readText('persuade')}>
              <Volume2 size={14} />
              <span>Persuasive Announcer</span>
            </button>
          </div>

          <div style={{ fontSize: '48px', marginBottom: '6px' }}>🧹✨🏫</div>
          <h3 style={{ fontSize: '26px', fontWeight: 800, color: '#78350f', marginBottom: '8px' }}>
            KEEP OUR SCHOOL SPARKLING CLEAN!
          </h3>
          <p style={{ margin: '0 auto 12px', maxWidth: '620px', fontSize: '17.5px', fontWeight: 700, color: '#1b1238' }}>
            Do you love playing in a fresh, tidy playground? You CAN make a difference starting today! Always bin your snack wrappers, keep classroom floors spotless, and remind a friend.
          </p>
          <span style={{ display: 'inline-block', background: '#1b7f3b', color: '#fff', borderRadius: '999px', padding: '8px 20px', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px' }}>
            🌟 JOIN THE CLEAN CAMPUS SQUAD TODAY!
          </span>
        </div>
      )}

      {/* 3 Purpose Questions */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#1f5fbf', background: '#dbeafe' }}>✓ Purpose Check</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginTop: '10px' }}>
          {QUESTIONS.map((q) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div key={q.id} style={{ background: '#faf9fe', border: '1.5px solid var(--color-line)', borderRadius: '16px', padding: '14px' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15.5px', fontWeight: 800, marginBottom: '10px' }}>
                  {q.question}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {q.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const rightOpt = idx === q.correctIndex;
                    let cls = 'btn-option';
                    if (picked !== undefined && isPicked && rightOpt) cls += ' btn-option--correct';
                    else if (picked !== undefined && isPicked && !rightOpt) cls += ' btn-option--wrong';

                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cls}
                        style={{ padding: '9px 12px', fontSize: '14.5px' }}
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                          speech.speak(rightOpt ? q.explanation : 'Switch through Texts 1, 2, and 3 above and check the purpose!');
                        }}
                      >
                        <span>{opt}</span>
                        {picked !== undefined && isPicked && rightOpt && <CheckCircle2 size={16} />}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <div className={`feedback-banner ${isCorrect ? 'feedback-banner--success' : 'feedback-banner--retry'}`} style={{ fontSize: '13.5px', padding: '8px 10px' }}>
                    {isCorrect ? q.explanation : 'Check the 3 tabs above!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Author’s Mission Spinner Arcade</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
