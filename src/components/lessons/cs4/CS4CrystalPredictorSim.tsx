import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, HelpCircle, Lightbulb, RotateCcw, Search, Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../../utils/speech';
import { PipMascot } from '../../illustrations/PipMascot';
import { CrystalBallSvg } from '../../illustrations/GameArt';
import { sfx } from '../../../utils/sfx';

interface CS4CrystalPredictorSimProps {
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

interface ChoicePath {
  id: string;
  label: string;
  isLogical: boolean;
  panelTitle: string;
  panelText: string;
  clueExplain: string;
}

interface DecisionPoint {
  stepTitle: string;
  storyText: string;
  cluesList: string[];
  hint: string;
  choices: ChoicePath[];
}

interface CrystalAdventure {
  taskId: string;
  num: number;
  title: string;
  emoji: string;
  color: string;
  decisions: DecisionPoint[];
}

const ADVENTURES: CrystalAdventure[] = [
  {
    taskId: 'cs4-a1',
    num: 1,
    title: 'Crystal 1 · The Kite Adventure',
    emoji: '🪁',
    color: '#be185d',
    decisions: [
      {
        stepTitle: 'Cliffhanger 1 of 2 · Storm Clouds Approach',
        storyText:
          'Aarav rescued his kite and started flying it again. Suddenly, lightning flickered in the distance, wind roared fiercely, and tiny raindrops splashed his nose...',
        cluesList: ['⚡ Lightning flickered', '💨 Wind roared fiercely', '💧 Raindrops splashed his nose'],
        hint: 'Notice lightning and rain while holding a kite outdoors!',
        choices: [
          {
            id: 'k1-ok',
            label: 'Aarav will reel the kite string down fast and hurry into the shelter.',
            isLogical: true,
            panelTitle: '🌧️ Logical Outcome Revealed!',
            panelText: 'Aarav wound up his spool quickly and darted under the park gazebo right before heavy rain poured down!',
            clueExplain: 'Clues supported: Lightning + fierce wind + raindrops warn you to pack a kite safely and seek shelter!',
          },
          {
            id: 'k1-w1',
            label: 'The sky will turn sunny with snowmen rolling down the hill.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Wild Guess...',
            panelText: 'Snowmen do not appear from lightning and rain—good readers check real story clues instead of random guesses!',
            clueExplain: 'Try looking at the lightning and raindrops clues!',
          },
          {
            id: 'k1-w2',
            label: 'Aarav will tie the kite to a fish and go scuba diving.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Silly Detour...',
            panelText: 'That ignores the park setting and storm clues completely! Let’s use the clues to predict logically.',
            clueExplain: 'Remember: predictions are based on text evidence.',
          },
        ],
      },
      {
        stepTitle: 'Cliffhanger 2 of 2 · Under the Park Shelter',
        storyText:
          'Inside the shelter, Aarav spotted a shivering brown puppy near the bench. Around the puppy’s neck hung a shiny silver name tag with a phone number, and a spare dry towel lay in Aarav’s backpack...',
        cluesList: ['🐶 Shivering puppy', '🏷️ Shiny name tag with phone number', '🧣 Dry towel in backpack'],
        hint: 'Look at BOTH tools Aarav has: a dry towel AND a name tag with a phone number!',
        choices: [
          {
            id: 'k2-w1',
            label: 'The puppy will pull out an umbrella and drive away in a bus.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Impossible Path...',
            panelText: 'Puppies cannot drive buses! Notice the towel and name tag clues instead.',
            clueExplain: 'Use realistic clues from the passage.',
          },
          {
            id: 'k2-w2',
            label: 'Aarav will leave the shelter and throw his towel into a puddle.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Opposite Clue...',
            panelText: 'Aarav is kind and careful—throwing a clean towel in mud contradicts the clues!',
            clueExplain: 'Think what helps a shivering puppy!',
          },
          {
            id: 'k2-ok',
            label: 'Aarav will dry the puppy gently and ask Meera to call the owner’s number.',
            isLogical: true,
            panelTitle: '💛 Warm Ending Revealed!',
            panelText: 'Aarav wrapped the puppy in his towel, and Meera rang the phone number on the tag so the grateful owner came right over!',
            clueExplain: 'Combining clues (shivering + towel + phone tag) led to the most logical outcome!',
          },
        ],
      },
    ],
  },
  {
    taskId: 'cs4-a2',
    num: 2,
    title: 'Crystal 2 · The Lost Lunchbox',
    emoji: '🥪',
    color: '#7c3aed',
    decisions: [
      {
        stepTitle: 'Cliffhanger 1 of 2 · Purple Trail in the Hallway',
        storyText:
          'At recess, Ben gasped—his green lunchbox was gone! Looking at his desk, he noticed three drops of purple grape juice leading out the classroom door and straight towards the quiet library stairs...',
        cluesList: ['🍇 Three drops of grape juice', '➡️ Trail leads towards library stairs'],
        hint: 'What will Ben do when he sees a fresh trail of grape juice leading towards the stairs?',
        choices: [
          {
            id: 'l1-w2',
            label: 'Ben will forget he was hungry and go to sleep on his desk.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Unlikely Choice...',
            panelText: 'Seeing a fresh clue trail motivates Ben to search, not nap!',
            clueExplain: 'Think about character motivation.',
          },
          {
            id: 'l1-ok',
            label: 'Ben will follow the grape-juice drops down towards the library.',
            isLogical: true,
            panelTitle: '🔎 Smart Trail Follow!',
            panelText: 'Ben tiptoed down the hallway following every purple drop right up to the wooden library door!',
            clueExplain: 'Following clues directly in the text is the most logical next action for a character searching for a lost item!',
          },
          {
            id: 'l1-w1',
            label: 'Ben will climb onto the school roof to hunt for whales.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Random Guess...',
            panelText: 'There are no whales on the school roof—and the juice trail clearly points towards the library!',
            clueExplain: 'Follow the trail clue!',
          },
        ],
      },
      {
        stepTitle: 'Cliffhanger 2 of 2 · Outside the Library',
        storyText:
          'Near the library counter, Kind Librarian Mrs. Goh held up a green lunchbox with a tiny star sticker on top. Beside her stood a box labelled "Found Before Recess"...',
        cluesList: ['🟢 Green lunchbox with star sticker', '📦 "Found Before Recess" box'],
        hint: 'Mrs. Goh found a green lunchbox matching Ben’s!',
        choices: [
          {
            id: 'l2-ok',
            label: 'Ben will happily recognise his lunchbox and thank Mrs. Goh.',
            isLogical: true,
            panelTitle: '🥪 Mystery Solved!',
            panelText: '“That’s mine—thank you!” Ben grinned, relieved to enjoy his sandwiches and grape juice!',
            clueExplain: 'All clues match: green lunchbox + star sticker + friendly librarian!',
          },
          {
            id: 'l2-w1',
            label: 'Mrs. Goh will hide the lunchbox inside a storybook.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Off Track...',
            panelText: 'Mrs. Goh put it in the "Found" box so its owner could claim it—not hide it!',
            clueExplain: 'Check the label on the box.',
          },
          {
            id: 'l2-w2',
            label: 'Ben will run out of the school forever.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Overreaction...',
            panelText: 'Finding your lost lunchbox brings happiness and relief!',
            clueExplain: 'Match the character’s feelings.',
          },
        ],
      },
    ],
  },
  {
    taskId: 'cs4-a3',
    num: 3,
    title: 'Crystal 3 · The Mysterious Footprints',
    emoji: '🐾',
    color: '#0f766e',
    decisions: [
      {
        stepTitle: 'Cliffhanger 1 of 2 · Tiny Three-Toed Tracks',
        storyText:
          'After a chilly morning shower, Maya stepped into Grandma’s garden and spotted tiny three-toed muddy bird tracks leading from the fallen seed feeder towards the half-open wooden shed...',
        cluesList: ['🐦 Tiny three-toed tracks', '🌻 Fallen seed feeder', '🚪 Tracks lead into wooden shed'],
        hint: 'What animal makes tiny three-toed tracks near a bird feeder?',
        choices: [
          {
            id: 'm1-w1',
            label: 'An elephant tiptoed secretly into the tiny shed.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Size Clues...',
            panelText: 'Elephants have huge round footprints—not tiny three-toed tracks!',
            clueExplain: 'Check the footprint size and shape clues.',
          },
          {
            id: 'm1-ok',
            label: 'A small garden bird walked from the seed feeder inside the wooden shed.',
            isLogical: true,
            panelTitle: '🔎 Logical Clue Deduction!',
            panelText: 'Maya peeked quietly inside the shed and saw a little brown mynah perched beside scattered sunflower seeds!',
            clueExplain: 'Tiny three-toed prints + fallen bird feeder point directly to a bird inside the shed!',
          },
          {
            id: 'm1-w2',
            label: 'A spaceship landed beside the garden shed.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Sci-Fi Guess...',
            panelText: 'Spaceships do not leave muddy three-toed tracks from a bird feeder!',
            clueExplain: 'Stick to the garden evidence.',
          },
        ],
      },
      {
        stepTitle: 'Cliffhanger 2 of 2 · A Tired Little Visitor',
        storyText:
          'Grandma walked up softly holding a shallow dish of clean water and dry birdseed. She pointed gently at the bird’s ruffled wet feathers...',
        cluesList: ['💧 Shallow dish of water', '🌱 Dry birdseed', '🪶 Wet ruffled feathers'],
        hint: 'Grandma brought food and water to help the wet bird recover!',
        choices: [
          {
            id: 'm2-w1',
            label: 'Maya will bang two pots loudly to scare the bird right away.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Contradicts Clues...',
            panelText: 'Why bring food and water if you want to scare the bird away? Think about Grandma’s gentle clues!',
            clueExplain: 'Match Grandma’s gentle actions.',
          },
          {
            id: 'm2-w2',
            label: 'They will lock the shed door for five years.',
            isLogical: false,
            panelTitle: '🌫️ Crystal Mist! Unkind Guess...',
            panelText: 'Wild birds belong outside once rested and dry!',
            clueExplain: 'Check why Grandma brought water and seeds.',
          },
          {
            id: 'm2-ok',
            label: 'Grandma and Maya will place the seed and water nearby quietly and give the bird space to rest.',
            isLogical: true,
            panelTitle: '🌿 Gentle Care Outcome!',
            panelText: 'The little bird sipped water, snacked on seeds until the sun warmed its feathers, and then fluttered happily back to the trees!',
            clueExplain: 'Clues (wet feathers + seed + water + quiet pointing) point to a gentle, caring rescue!',
          },
        ],
      },
    ],
  },
];

export const CS4CrystalPredictorSim: React.FC<CS4CrystalPredictorSimProps> = ({
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [advIdx, setAdvIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<ChoicePath | null>(null);
  const [showHint, setShowHint] = useState(false);

  const adventure = ADVENTURES[advIdx];
  const decision = adventure.decisions[stepIdx];

  const switchAdventure = (idx: number) => {
    setAdvIdx(idx);
    setStepIdx(0);
    setSelectedChoice(null);
    setShowHint(false);
  };

  const handlePickChoice = (choice: ChoicePath) => {
    setSelectedChoice(choice);
    speech.speak(`${choice.panelTitle} ${choice.panelText}`);
    if (choice.isLogical && stepIdx === adventure.decisions.length - 1) {
      onTaskSolved(adventure.taskId);
    }
  };

  return (
    <div className="sim-card animate-pop" style={{ maxWidth: '960px' }}>
      <div className="section-header-row">
        <div>
          <div className="eyebrow-pill" style={{ color: adventure.color, background: '#fdf2f8' }}>
            <Sparkles size={12} />
            <span>PHASE 3 · SIMULATION — MAGICAL PREDICTION ROOM</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800 }}>Crystal Ball Predictor</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={() => setShowHint((h) => !h)}>
            <HelpCircle size={15} />
            <span>{showHint ? 'Hide Clue Hint' : 'Clue Hint'}</span>
          </button>

          <button type="button" className="btn-listen" onClick={() => speech.speak(decision.storyText)}>
            <Volume2 size={16} />
            <span>Listen</span>
          </button>
        </div>
      </div>

      {/* 3 Crystal Ball Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {ADVENTURES.map((a, idx) => {
          const solved = completedTaskIds.includes(a.taskId);
          const active = idx === advIdx;
          return (
            <button
              key={a.taskId}
              type="button"
              onClick={() => switchAdventure(idx)}
              style={{
                padding: '9px 14px',
                borderRadius: '12px',
                border: active ? `2.5px solid ${a.color}` : '1.5px solid var(--color-line)',
                background: active ? '#fdf2f8' : solved ? '#dcfce7' : '#ffffff',
                color: active ? a.color : solved ? '#166534' : 'var(--color-ink)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '13.5px',
                cursor: 'pointer',
              }}
            >
              {solved ? '🔮✓ ' : `${a.emoji} `}{a.title}
            </button>
          );
        })}
      </div>

      {/* Crystal Ball Cliffhanger Stage */}
      <div
        style={{
          borderRadius: '22px',
          border: `3px solid ${adventure.color}`,
          background: 'linear-gradient(135deg, #1e1b4b 0%, #581c87 60%, #831843 100%)',
          color: '#ffffff',
          padding: '20px',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#fbcfe8' }}>
            {adventure.emoji} {decision.stepTitle.toUpperCase()}
          </div>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#fde047' }}>
            Evidence-based predictions—try different paths or replay!
          </span>
        </div>

        {/* Cliffhanger Story Card + Clues */}
        <div
          style={{
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: '16px',
            padding: '16px 18px',
            marginBottom: '16px',
          }}
        >
          <p style={{ margin: '0 0 12px', fontSize: '16.5px', lineHeight: 1.7 }}>{decision.storyText}</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {decision.cluesList.map((clue) => (
              <span
                key={clue}
                style={{
                  fontSize: '12.5px',
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: '#fef9c3',
                  color: '#713f12',
                  border: '1px solid #fde047',
                }}
              >
                {clue}
              </span>
            ))}
          </div>
        </div>

        {/* 3 Choice Paths */}
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '14.5px', marginBottom: '10px', color: '#fde047', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Sparkles size={16} />CHOOSE THE MOST LOGICAL PREDICTION:
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {decision.choices.map((c, idx) => {
            const active = selectedChoice?.id === c.id;
            const ballColors = ['#a855f7', '#06b6d4', '#ec4899'];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  if (c.isLogical) sfx.correct();
                  else sfx.wrong();
                  handlePickChoice(c);
                }}
                style={{
                  textAlign: 'center',
                  padding: '16px 14px',
                  borderRadius: '18px',
                  border: active
                    ? c.isLogical
                      ? '3px solid #4ade80'
                      : '3px solid #f87171'
                    : '2px solid rgba(255,255,255,0.28)',
                  background: active
                    ? c.isLogical
                      ? '#dcfce7'
                      : '#fee2e2'
                    : 'rgba(255,255,255,0.1)',
                  color: active ? (c.isLogical ? '#166534' : '#991b1b') : '#ffffff',
                  fontWeight: 700,
                  fontSize: '14.5px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <CrystalBallSvg
                  label={String(idx + 1)}
                  color={ballColors[idx % 3]}
                  selected={active}
                  isCorrect={c.isLogical}
                />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        {showHint && (
          <div style={{ marginTop: '12px', padding: '10px 13px', borderRadius: '11px', background: '#e0f2fe', color: '#0369a1', fontWeight: 700, fontSize: '13.5px' }}>
            <Lightbulb size={15} style={{ verticalAlign: '-2px', marginRight: '5px' }} />Clue Hint: {decision.hint}
          </div>
        )}

        {/* Animated Outcome Reveal Panel */}
        {selectedChoice && (
          <div
            className="animate-pop"
            style={{
              marginTop: '14px',
              borderRadius: '16px',
              padding: '16px',
              background: selectedChoice.isLogical ? '#f0fdf4' : '#fffbeb',
              color: selectedChoice.isLogical ? '#166534' : '#92400e',
              border: selectedChoice.isLogical ? '2px solid #22c55e' : '2px solid #f59e0b',
            }}
          >
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '16px', marginBottom: '4px' }}>
              {selectedChoice.isLogical ? <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> : null}
              {selectedChoice.panelTitle}
            </div>
            <p style={{ margin: '0 0 6px', fontSize: '15px', fontWeight: 600 }}>{selectedChoice.panelText}</p>
            <div style={{ fontSize: '13px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Search size={14} />{selectedChoice.clueExplain}</div>
          </div>
        )}

        {selectedChoice?.isLogical && stepIdx < adventure.decisions.length - 1 && (
          <div style={{ marginTop: '14px' }}>
            <button
              type="button"
              className="btn-main"
              onClick={() => {
                setStepIdx((s) => s + 1);
                setSelectedChoice(null);
                setShowHint(false);
              }}
            >
              <span>Continue to Cliffhanger 2</span>
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>

      {/* Completion Banner */}
      {lessonCompleted && (
        <div
          className="animate-pop"
          style={{
            borderRadius: '20px',
            border: '2.5px solid #16a34a',
            background: 'linear-gradient(135deg, #f0fdf4 0%, #fdf2f8 100%)',
            padding: '20px',
            marginBottom: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <PipMascot mood="celebrate" size={62} />
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '12.5px', fontWeight: 800, color: '#15803d', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Award size={15} />
                <span>MASTER PREDICTOR BADGE EARNED!</span>
              </div>
              <h3 style={{ margin: '2px 0 4px', fontSize: '20px', fontWeight: 800 }}>
                All 3 Crystal Ball Adventures Completed!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155', fontWeight: 600 }}>
                You backed every prediction with real clues across The Kite Adventure, The Lost Lunchbox, and The Mysterious Footprints!
              </p>
            </div>
          </div>

          <button type="button" className="btn-outline" onClick={() => switchAdventure(0)}>
            <RotateCcw size={15} />
            <span>Replay Adventures</span>
          </button>
        </div>
      )}

      {/* Navigation Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <button type="button" className="btn-outline" onClick={onReturnToTopic}>
          <ArrowLeft size={16} />
          <span>Back to Comprehension Skills</span>
        </button>

        {hasNextLesson && (
          <button type="button" className="btn-main" onClick={onNextLesson}>
            <span>Next Lesson: {nextLessonTitle}</span>
            <ArrowRight size={17} />
          </button>
        )}
      </div>
    </div>
  );
};
