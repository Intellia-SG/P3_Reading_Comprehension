import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';

interface NF1UnderTheSeaInfoProps {
  onNextPhase: () => void;
}

interface SeaInfoScene {
  id: number;
  heading: string;
  badge: string;
  facts: string[];
  infoBoxTitle: string;
  infoBoxText: string;
  narration: string;
}

const SEA_SCENES: SeaInfoScene[] = [
  {
    id: 1,
    heading: '1. The Underwater World',
    badge: 'OCEAN OVERVIEW',
    facts: [
      'Oceans cover more than two-thirds of planet Earth.',
      'Near the surface, sunlight warms shallow water so sea plants and algae can grow.',
      'Deeper underwater, the ocean becomes cooler and darker, yet amazing creatures survive there too.',
    ],
    infoBoxTitle: 'Did You Know?',
    infoBoxText: 'All the Earth’s oceans are connected into one giant saltwater world!',
    narration: 'Section one: The Underwater World. Oceans cover more than two-thirds of planet Earth. Sunlight warms shallow ocean water so sea plants can grow, while deeper water is cooler and darker.',
  },
  {
    id: 2,
    heading: '2. Colourful Coral Reefs',
    badge: 'UNDERWATER HABITAT',
    facts: [
      'Coral reefs look like rocky underwater gardens, yet corals are actually tiny living marine animals!',
      'Over many years, hard coral skeletons build huge reefs in warm, clear, shallow ocean waters.',
      'A single coral reef gives shelter and hiding places to thousands of colourful fish and sea creatures.',
    ],
    infoBoxTitle: 'Habitat Fact Box',
    infoBoxText: 'Coral reefs are sometimes called "rainforests of the sea" because so many animals live there!',
    narration: 'Section two: Colourful Coral Reefs. Coral reefs look like rocky underwater gardens, yet corals are actually tiny living marine animals! Reefs grow in warm, shallow waters and shelter thousands of fish.',
  },
  {
    id: 3,
    heading: '3. Different Types of Sea Animals',
    badge: 'MARINE CREATURES',
    facts: [
      'Dolphins are smart ocean mammals. They use blowholes on top of their heads to breathe air at the surface.',
      'Sea turtles are ocean reptiles with wide flippers and strong shells that glide through warm seas.',
      'Clownfish are bright orange-and-white fish protected by special skin mucus so they can live inside stinging sea anemones.',
      'Octopuses are clever invertebrates with eight arms, three hearts, and skin that changes colour to blend in!',
    ],
    infoBoxTitle: 'Animal Spotlight',
    infoBoxText: '🐬 Dolphins breathe air · 🐢 Turtles have flippers · 🐠 Clownfish live in anemones · 🐙 Octopuses have 8 arms!',
    narration: 'Section three: Different Types of Sea Animals. Dolphins are mammals that breathe air through a blowhole. Sea turtles glide with flippers. Clownfish live safely inside sea anemones. Octopuses have eight arms, three hearts, and colour-changing skin!',
  },
  {
    id: 4,
    heading: '4. How Sea Animals Find Food',
    badge: 'OCEAN FOOD WEB',
    facts: [
      'Adult green sea turtles graze peacefully on seagrass and algae growing on the sunlit sea floor.',
      'Dolphins work together in pods, clicking and whistling to herd and catch small fish.',
      'Octopuses hide near rocky reefs and use their eight flexible arms to catch crabs and shellfish.',
      'Clownfish eat tiny drifting plankton and food scraps left near their sea anemone homes.',
    ],
    infoBoxTitle: 'Feeding Fact',
    infoBoxText: 'When green sea turtles trim seagrass, it helps healthy new seagrass shoots grow!',
    narration: 'Section four: How Sea Animals Find Food. Green sea turtles eat seagrass and algae. Dolphins hunt small fish in groups. Octopuses catch crabs near rocks, and clownfish eat tiny plankton.',
  },
  {
    id: 5,
    heading: '5. How Ocean Habitats Support Marine Life',
    badge: 'SURVIVAL & CARE',
    facts: [
      'Coral reefs protect small fish like clownfish from bigger ocean predators.',
      'Seagrass meadows provide both fresh meals and calm nurseries where young sea turtles and baby fish grow.',
      'Keeping oceans clean and free of plastic helps every marine habitat stay healthy for sea life!',
    ],
    infoBoxTitle: 'Earth Helper Tip',
    infoBoxText: 'Reducing plastic waste helps protect sea turtles, dolphins, and coral reefs!',
    narration: 'Section five: How Ocean Habitats Support Marine Life. Coral reefs give small fish shelter, seagrass meadows feed sea turtles, and keeping oceans clean helps all marine animals thrive!',
  },
];

const CHECKPOINTS = [
  {
    id: 'q1',
    question: '1. Where do sea turtles live?',
    options: ['In warm ocean waters and shallow reefs or seagrass meadows', 'Inside dry desert sand dunes', 'High in mountain pine trees'],
    correctIndex: 0,
    explanation: 'Sea turtles are marine reptiles that live in warm oceans near coral reefs and seagrass meadows.',
  },
  {
    id: 'q2',
    question: '2. What is a coral reef?',
    options: [
      'A busy underwater habitat built by tiny animals called corals that shelters sea life',
      'A floating wooden raft built by fishermen',
      'A freshwater lake in a city park',
    ],
    correctIndex: 0,
    explanation: 'Corals are tiny living animals whose skeletons build reefs that shelter thousands of sea creatures!',
  },
  {
    id: 'q3',
    question: '3. Which animal has eight arms?',
    options: ['The dolphin', 'The octopus', 'The clownfish'],
    correctIndex: 1,
    explanation: 'An octopus has eight flexible arms, three hearts, and colour-changing skin!',
  },
  {
    id: 'q4',
    question: '4. What kind of information did you learn in this passage?',
    options: [
      'Real scientific facts about ocean habitats, sea animals, and what they eat',
      'A fairy tale about a talking mermaid princess',
      'How to fold a paper airplane',
    ],
    correctIndex: 0,
    explanation: 'This informational passage teaches true facts about the underwater world, coral reefs, sea animals, and food!',
  },
];

export const NF1UnderTheSeaInfo: React.FC<NF1UnderTheSeaInfoProps> = ({ onNextPhase }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const scene = SEA_SCENES[sceneIdx];

  useEffect(() => {
    return () => speech.stop();
  }, []);

  const playFrom = (idx: number, autoNext: boolean) => {
    const sc = SEA_SCENES[idx];
    if (!sc) return;
    speech.speak(sc.narration, () => {
      if (autoNext && idx < SEA_SCENES.length - 1) {
        setSceneIdx(idx + 1);
        playFrom(idx + 1, true);
      } else {
        setIsPlayingAll(false);
      }
    });
  };

  const renderOceanSceneSvg = (id: number) => (
    <svg viewBox="0 0 640 270" className="w-full" style={{ borderRadius: '18px', border: '2px solid #99f6e4', background: '#0284c7' }}>
      <defs>
        <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={id === 1 ? '#0EA5E9' : '#0284C7'} />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      <rect width="640" height="270" fill="url(#seaGrad)" />
      <path d="M0 222 Q160 205 320 222 T640 214 L640 270 L0 270 Z" fill="#FDE68A" />
      {/* Seagrass */}
      {[75, 95, 520, 545].map((sx) => (
        <path key={sx} d={`M${sx} 232 Q${sx - 12} 180 ${sx + 5} 145 Q${sx + 16} 185 ${sx + 8} 232 Z`} fill="#10B981" />
      ))}

      {/* Coral Reef */}
      {(id === 2 || id >= 4) && (
        <g transform="translate(225, 165)">
          <circle cx="30" cy="40" r="24" fill="#F43F5E" />
          <circle cx="62" cy="34" r="28" fill="#FB923C" />
          <circle cx="96" cy="44" r="22" fill="#A855F7" />
        </g>
      )}

      {/* Sea Creatures */}
      {(id === 1 || id >= 3) && (
        <g transform="translate(115, 76)" className="stage-bob">
          <ellipse cx="52" cy="32" rx="36" ry="22" fill="#15803D" stroke="#BBF7D0" strokeWidth="2.5" />
          <circle cx="92" cy="28" r="12" fill="#22C55E" />
          <text x="40" y="72" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="800" fill="#FFFFFF">Sea Turtle</text>
        </g>
      )}

      {id >= 3 && (
        <>
          <g transform="translate(410, 62)" className="stage-bob">
            <text x="0" y="38" fontSize="46">🐬</text>
            <text x="-4" y="64" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="800" fill="#FFFFFF">Dolphin</text>
          </g>
          <g transform="translate(290, 120)">
            <text x="0" y="32" fontSize="34">🐠</text>
            <text x="-12" y="54" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800" fill="#FFFFFF">Clownfish</text>
          </g>
          <g transform="translate(475, 160)">
            <text x="0" y="36" fontSize="40">🐙</text>
            <text x="-4" y="58" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="800" fill="#FFFFFF">Octopus</text>
          </g>
        </>
      )}
    </svg>
  );

  return (
    <div className="animate-pop" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="surface-card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '26px' }}>🌊</span>
          <h2 style={{ fontSize: '22px', fontWeight: 800 }}>Amazing Life Under the Sea</h2>
          <span className="eyebrow-pill" style={{ marginBottom: 0, color: '#0f766e', background: '#ccfbf1' }}>
            5 Informational Sections · Real Facts
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-listen"
            onClick={() => {
              if (isPlayingAll) {
                setIsPlayingAll(false);
                speech.stop();
              } else {
                setIsPlayingAll(true);
                playFrom(sceneIdx, true);
              }
            }}
          >
            {isPlayingAll ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlayingAll ? 'Pause Guide' : 'Play Full Guide'}</span>
          </button>
          <button type="button" className="btn-listen" onClick={() => playFrom(sceneIdx, false)}>
            <Volume2 size={15} />
            <span>Read Section {sceneIdx + 1}</span>
          </button>
        </div>
      </div>

      {/* Informational Scene Reader */}
      <div className="reading-paper-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <span style={{ background: '#0f766e', color: '#fff', borderRadius: '999px', padding: '4px 12px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800 }}>
            Section {sceneIdx + 1} of {SEA_SCENES.length} · {scene.badge}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === 0} onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}>
              <SkipBack size={15} />
              <span>Prev</span>
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} disabled={sceneIdx === SEA_SCENES.length - 1} onClick={() => setSceneIdx((i) => Math.min(SEA_SCENES.length - 1, i + 1))}>
              <span>Next</span>
              <SkipForward size={15} />
            </button>
            <button type="button" className="btn-outline" style={{ minHeight: '36px', padding: '4px 10px' }} onClick={() => setSceneIdx(0)}>
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div key={scene.id} className="animate-pop">
          {renderOceanSceneSvg(scene.id)}

          <div style={{ marginTop: '14px', background: '#ffffff', borderRadius: '18px', border: '2px solid #0f766e', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>{scene.heading}</h3>
              <button type="button" className="para-speak-btn" onClick={() => speech.speak(scene.narration)} title="Read section aloud">
                <Volume2 size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
              {scene.facts.map((fact, idx) => (
                <div key={idx} className="para-listen-row">
                  <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.55, flex: 1 }}>
                    • {fact}
                  </p>
                  <button type="button" className="para-speak-btn" onClick={() => speech.speak(fact)} title="Read fact aloud">
                    <Volume2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div style={{ background: '#f0fdfa', border: '1.5px solid #99f6e4', borderRadius: '12px', padding: '10px 14px' }}>
              <strong style={{ color: '#0f766e', fontSize: '14px' }}>📘 {scene.infoBoxTitle}: </strong>
              <span style={{ fontSize: '15px' }}>{scene.infoBoxText}</span>
            </div>
          </div>
        </div>

        <div className="scene-tab-strip">
          {SEA_SCENES.map((sc, idx) => (
            <button key={sc.id} type="button" className={`scene-tab-btn ${idx === sceneIdx ? 'scene-tab-btn--active' : ''}`} onClick={() => setSceneIdx(idx)}>
              Section {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Comprehension Checkpoints */}
      <div className="surface-card" style={{ padding: '22px' }}>
        <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>✓ Ocean Fact Checkpoints</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px', marginTop: '10px' }}>
          {CHECKPOINTS.map((q) => {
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
                          speech.speak(rightOpt ? q.explanation : 'Check the 5 informational sections above and try again!');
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
                    {isCorrect ? q.explanation : 'Check the marine facts in the sections above!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn-main" onClick={onNextPhase}>
            <span>Next: Fact Vault Builder (Explorer Mode)</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
