import React from 'react';

interface ConceptDiagramProps {
  diagramType: string;
  accentColor: string;
}

export const ConceptDiagram: React.FC<ConceptDiagramProps> = ({ diagramType, accentColor }) => {
  switch (diagramType) {
    case 'story-arc':
      return (
        <svg viewBox="0 0 720 200" className="w-full" role="img" aria-label="Beginning, Middle, and Ending diagram">
          <rect width="720" height="200" rx="16" fill="#F8F5FF" />
          <path d="M90 140 Q360 22 630 140" stroke={accentColor} strokeWidth="5" strokeDasharray="8 6" fill="none" />
          {[
            { x: 110, y: 130, badge: '1. BEGINNING', text: 'Who & Where', fill: '#ECE6FF', stroke: '#6A3CF0' },
            { x: 360, y: 65, badge: '2. MIDDLE', text: 'Main Events', fill: '#FEF3C7', stroke: '#D97706' },
            { x: 610, y: 130, badge: '3. ENDING', text: 'How It Finishes', fill: '#DCFCE7', stroke: '#1B7F3B' },
          ].map((node) => (
            <g key={node.badge} transform={`translate(${node.x - 86}, ${node.y - 38})`}>
              <rect width="172" height="76" rx="16" fill={node.fill} stroke={node.stroke} strokeWidth="2.5" />
              <text x="86" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill={node.stroke}>
                {node.badge}
              </text>
              <text x="86" y="54" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="15" fontWeight="700" fill="#1B1238">
                {node.text}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'char-setting':
      return (
        <svg viewBox="0 0 720 200" className="w-full" role="img" aria-label="Characters and Settings comparison">
          <rect width="720" height="200" rx="16" fill="#F8F5FF" />
          <g transform="translate(30, 22)">
            <rect width="315" height="156" rx="18" fill="#FFFFFF" stroke="#6A3CF0" strokeWidth="2.5" />
            <circle cx="56" cy="56" r="28" fill="#ECE6FF" />
            <text x="56" y="64" textAnchor="middle" fontSize="28">🦊</text>
            <text x="102" y="48" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#6A3CF0">CHARACTERS (Who)</text>
            <text x="102" y="74" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">People, animals, or magical</text>
            <text x="102" y="96" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">creatures in the story.</text>
            <rect x="24" y="114" width="267" height="28" rx="10" fill="#ECE6FF" />
            <text x="157" y="133" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" fill="#2A0F63">Main Character + Helpers</text>
          </g>
          <g transform="translate(375, 22)">
            <rect width="315" height="156" rx="18" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
            <circle cx="56" cy="56" r="28" fill="#CCFBF1" />
            <text x="56" y="64" textAnchor="middle" fontSize="28">🌲</text>
            <text x="102" y="48" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#0F766E">SETTING (Where &amp; When)</text>
            <text x="102" y="74" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">The place and time where</text>
            <text x="102" y="96" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">the story happens.</text>
            <rect x="24" y="114" width="267" height="28" rx="10" fill="#CCFBF1" />
            <text x="157" y="133" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" fill="#0F766E">Forest, Morning, River, Cave</text>
          </g>
        </svg>
      );

    case 'sequence-chain':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="First, Next, Then, Finally sequence">
          <rect width="720" height="190" rx="16" fill="#F8F5FF" />
          {[
            { x: 24, word: 'FIRST', sub: 'Step 1', bg: '#ECE6FF', col: '#6A3CF0' },
            { x: 198, word: 'NEXT', sub: 'Step 2', bg: '#DBEAFE', col: '#1F5FBF' },
            { x: 372, word: 'THEN', sub: 'Step 3', bg: '#FEF3C7', col: '#B45309' },
            { x: 546, word: 'FINALLY', sub: 'Last Step', bg: '#DCFCE7', col: '#1B7F3B' },
          ].map((s, idx) => (
            <g key={s.word}>
              <rect x={s.x} y="42" width="150" height="106" rx="16" fill={s.bg} stroke={s.col} strokeWidth="2.5" />
              <text x={s.x + 75} y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill={s.col}>{s.word}</text>
              <text x={s.x + 75} y="112" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fontWeight="700" fill="#1B1238">{s.sub}</text>
              {idx < 3 && <text x={s.x + 162} y="102" textAnchor="middle" fontSize="22" fontWeight="800" fill="#5D5878">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'main-idea-umbrella':
      return (
        <svg viewBox="0 0 720 210" className="w-full" role="img" aria-label="Main Idea umbrella covering supporting details">
          <rect width="720" height="210" rx="16" fill="#F8F5FF" />
          <path d="M140 96 C140 28, 580 28, 580 96 Z" fill={accentColor} />
          <line x1="360" y1="96" x2="360" y2="144" stroke="#2A0F63" strokeWidth="5" strokeLinecap="round" />
          <text x="360" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800" fill="#FFFFFF">
            MAIN IDEA: What the whole passage is mostly about
          </text>
          {[145, 360, 575].map((cx, idx) => (
            <g key={cx} transform={`translate(${cx - 88}, 126)`}>
              <rect width="176" height="62" rx="14" fill="#FFFFFF" stroke="#C9B8FF" strokeWidth="2" />
              <text x="88" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#5228D6">
                Supporting Detail {idx + 1}
              </text>
              <text x="88" y="48" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="13" fill="#5D5878">
                Small clue or example
              </text>
            </g>
          ))}
        </svg>
      );

    case 'problem-solution':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Problem and Solution bridge">
          <rect width="720" height="190" rx="16" fill="#FFF9EE" />
          <rect x="30" y="34" width="250" height="122" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text x="155" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="#B45309">⚠️ PROBLEM</text>
          <text x="155" y="102" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">Something goes wrong</text>
          <text x="155" y="126" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">for the character.</text>

          <path d="M294 95 L418 95" stroke={accentColor} strokeWidth="5" strokeLinecap="round" />
          <polygon points="418,84 440,95 418,106" fill={accentColor} />
          <text x="360" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12.5" fontWeight="800" fill="#5228D6">HOW THEY FIX IT</text>

          <rect x="448" y="34" width="242" height="122" rx="18" fill="#DCFCE7" stroke="#1B7F3B" strokeWidth="2.5" />
          <text x="569" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="#1B7F3B">✅ SOLUTION</text>
          <text x="569" y="102" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">The action that solves</text>
          <text x="569" y="126" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">the problem safely.</text>
        </svg>
      );

    case 'emotions-wheel':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Character emotions and motivations">
          <rect width="720" height="190" rx="16" fill="#FFF9EE" />
          {[
            { e: '😊', t: 'Happy', x: 58 },
            { e: '😢', t: 'Sad', x: 152 },
            { e: '🤩', t: 'Excited', x: 246 },
            { e: '😟', t: 'Worried', x: 340 },
            { e: '😮', t: 'Surprised', x: 434 },
            { e: '😠', t: 'Angry', x: 528 },
            { e: '😬', t: 'Nervous', x: 622 },
          ].map((item) => (
            <g key={item.t} transform={`translate(${item.x - 42}, 32)`}>
              <rect width="84" height="124" rx="16" fill="#FFFFFF" stroke="#F3E6C8" strokeWidth="2" />
              <text x="42" y="58" textAnchor="middle" fontSize="34">{item.e}</text>
              <text x="42" y="98" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#1B1238">{item.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'fiction-nonfiction':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Fiction versus Non-fiction">
          <rect width="720" height="190" rx="16" fill="#F0FDFA" />
          <rect x="28" y="24" width="316" height="142" rx="18" fill="#FFFFFF" stroke="#6A3CF0" strokeWidth="2.5" />
          <text x="186" y="60" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#6A3CF0">🧚 FICTION (Made-Up)</text>
          <text x="186" y="94" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">Imaginary characters and</text>
          <text x="186" y="118" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">make-believe adventures.</text>

          <rect x="376" y="24" width="316" height="142" rx="18" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="534" y="60" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#0F766E">🌊 NON-FICTION (Real Facts)</text>
          <text x="534" y="94" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">True information about real</text>
          <text x="534" y="118" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">animals, places, and science.</text>
        </svg>
      );

    case 'fact-details':
      return (
        <svg viewBox="0 0 720 195" className="w-full" role="img" aria-label="Main fact and supporting details">
          <rect width="720" height="195" rx="16" fill="#F0FDFA" />
          <rect x="170" y="20" width="380" height="58" rx="16" fill="#0F766E" />
          <text x="360" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="#FFFFFF">
            🌱 KEY FACT: Plants need sunlight &amp; water to grow
          </text>
          <line x1="220" y1="78" x2="150" y2="112" stroke="#0F766E" strokeWidth="3" />
          <line x1="500" y1="78" x2="570" y2="112" stroke="#0F766E" strokeWidth="3" />
          <rect x="34" y="112" width="290" height="62" rx="14" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2.5" />
          <text x="179" y="140" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#0F766E">Supporting Detail 1</text>
          <text x="179" y="160" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="13.5" fill="#1B1238">Roots drink water from the soil.</text>
          <rect x="396" y="112" width="290" height="62" rx="14" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2.5" />
          <text x="541" y="140" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#0F766E">Supporting Detail 2</text>
          <text x="541" y="160" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="13.5" fill="#1B1238">Leaves use sunlight to make food.</text>
        </svg>
      );

    case 'author-purpose':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Three author purposes: Inform, Entertain, Instruct">
          <rect width="720" height="190" rx="16" fill="#F0FDFA" />
          {[
            { x: 26, icon: '🪐', title: 'TO INFORM', desc: 'Teaches true facts', bg: '#DBEAFE', col: '#1F5FBF' },
            { x: 256, icon: '🐰', title: 'TO ENTERTAIN', desc: 'Fun or funny story', bg: '#FCE7F3', col: '#BE185D' },
            { x: 486, icon: '⛵', title: 'TO INSTRUCT', desc: 'Step-by-step guide', bg: '#DCFCE7', col: '#1B7F3B' },
          ].map((c) => (
            <g key={c.title} transform={`translate(${c.x}, 24)`}>
              <rect width="208" height="142" rx="18" fill={c.bg} stroke={c.col} strokeWidth="2.5" />
              <text x="104" y="54" textAnchor="middle" fontSize="30">{c.icon}</text>
              <text x="104" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x="104" y="118" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14" fill="#1B1238">{c.desc}</text>
            </g>
          ))}
        </svg>
      );

    case 'instruct-describe':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Instructions versus Descriptions">
          <rect width="720" height="190" rx="16" fill="#F0FDFA" />
          <rect x="28" y="24" width="316" height="142" rx="18" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="186" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#0F766E">📋 INSTRUCTIONS</text>
          <text x="186" y="92" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">Tell us WHAT TO DO</text>
          <text x="186" y="118" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14" fill="#5D5878">("1. Fold the paper in half.")</text>

          <rect x="376" y="24" width="316" height="142" rx="18" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="2.5" />
          <text x="534" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#1F5FBF">🎨 DESCRIPTIONS</text>
          <text x="534" y="92" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">Tell us HOW IT LOOKS</text>
          <text x="534" y="118" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14" fill="#5D5878">("The boat is crisp and triangular.")</text>
        </svg>
      );

    case 'literal-inferential':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Literal versus Inferential questions">
          <rect width="720" height="190" rx="16" fill="#EFF6FF" />
          <rect x="28" y="24" width="316" height="142" rx="18" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="2.5" />
          <text x="186" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#1F5FBF">👉 LITERAL (Right There)</text>
          <text x="186" y="92" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">You can point straight to</text>
          <text x="186" y="116" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">the answer in the text.</text>

          <rect x="376" y="24" width="316" height="142" rx="18" fill="#FFFFFF" stroke="#6A3CF0" strokeWidth="2.5" />
          <text x="534" y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#6A3CF0">💡 INFERENTIAL (Clues + Brain)</text>
          <text x="534" y="92" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">Combine story clues with</text>
          <text x="534" y="116" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14.5" fill="#1B1238">your own smart thinking.</text>
        </svg>
      );

    case 'wh-compass':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="The 6 WH question words">
          <rect width="720" height="190" rx="16" fill="#EFF6FF" />
          {[
            { w: 'WHO', d: 'Person', x: 18 },
            { w: 'WHAT', d: 'Thing/Action', x: 134 },
            { w: 'WHEN', d: 'Time', x: 250 },
            { w: 'WHERE', d: 'Place', x: 366 },
            { w: 'WHY', d: 'Reason', x: 482 },
            { w: 'HOW', d: 'Way/Method', x: 598 },
          ].map((item) => (
            <g key={item.w} transform={`translate(${item.x}, 32)`}>
              <rect width="104" height="126" rx="16" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="2.2" />
              <rect x="12" y="16" width="80" height="34" rx="10" fill="#DBEAFE" />
              <text x="52" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800" fill="#1F5FBF">{item.w}</text>
              <text x="52" y="88" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14" fontWeight="700" fill="#1B1238">{item.d}</text>
            </g>
          ))}
        </svg>
      );

    case 'vocab-context':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Using surrounding words as context clues">
          <rect width="720" height="190" rx="16" fill="#EFF6FF" />
          <rect x="36" y="34" width="648" height="122" rx="18" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2.5" />
          <text x="360" y="74" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="18" fill="#1B1238">
            "After hiking up the steep hill, Tom felt{' '}
            <tspan fill="#B45309" fontWeight="700">exhausted</tspan> and sat down to rest."
          </text>
          <rect x="120" y="102" width="185" height="36" rx="12" fill="#DBEAFE" />
          <text x="212" y="125" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#1F5FBF">Clue: hiking + sat to rest</text>
          <text x="358" y="126" textAnchor="middle" fontSize="20" fontWeight="800" fill="#5D5878">→</text>
          <rect x="405" y="102" width="195" height="36" rx="12" fill="#DCFCE7" />
          <text x="502" y="125" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#1B7F3B">Meaning: very tired!</text>
        </svg>
      );

    case 'predict-path':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Predicting outcomes using story clues">
          <rect width="720" height="190" rx="16" fill="#EFF6FF" />
          <rect x="30" y="42" width="210" height="106" rx="16" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="2.5" />
          <text x="135" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800" fill="#1F5FBF">🔍 Story Clues</text>
          <text x="135" y="110" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14" fill="#1B1238">Dark clouds + gusty wind</text>

          <path d="M254 95 L322 95" stroke="#1F5FBF" strokeWidth="4" />
          <polygon points="322,86 340,95 322,104" fill="#1F5FBF" />

          <rect x="350" y="42" width="340" height="106" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text x="520" y="82" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800" fill="#B45309">🔮 Smart Prediction</text>
          <text x="520" y="110" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="14" fill="#1B1238">It may rain soon, or the kite could blow away!</text>
        </svg>
      );

    case 'cause-effect':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Cause and Effect relationship">
          <rect width="720" height="190" rx="16" fill="#EFF6FF" />
          <rect x="34" y="34" width="266" height="122" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text x="167" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="#B45309">⚡ CAUSE (Why it happens)</text>
          <text x="167" y="108" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="15" fill="#1B1238">"Heavy rain poured all night..."</text>

          <path d="M312 95 L402 95" stroke="#1F5FBF" strokeWidth="5" />
          <polygon points="402,84 424,95 402,106" fill="#1F5FBF" />

          <rect x="432" y="34" width="254" height="122" rx="18" fill="#DBEAFE" stroke="#1F5FBF" strokeWidth="2.5" />
          <text x="559" y="72" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="#1F5FBF">💧 EFFECT (What happens)</text>
          <text x="559" y="108" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="15" fill="#1B1238">"...the playground flooded!"</text>
        </svg>
      );

    case 'conclusion-eq':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Clues plus What I Know equals Conclusion">
          <rect width="720" height="190" rx="16" fill="#EFF6FF" />
          <rect x="20" y="42" width="194" height="106" rx="16" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="2.5" />
          <text x="117" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#1F5FBF">🔎 Passage Clues</text>
          <text x="117" y="108" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="13.5" fill="#1B1238">Crumbs + empty box</text>

          <text x="235" y="104" textAnchor="middle" fontSize="26" fontWeight="800" fill="#5D5878">+</text>

          <rect x="256" y="42" width="194" height="106" rx="16" fill="#FFFFFF" stroke="#6A3CF0" strokeWidth="2.5" />
          <text x="353" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#6A3CF0">🧠 What I Know</text>
          <text x="353" y="108" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="13.5" fill="#1B1238">Eating leaves crumbs</text>

          <text x="472" y="104" textAnchor="middle" fontSize="26" fontWeight="800" fill="#5D5878">=</text>

          <rect x="492" y="42" width="208" height="106" rx="16" fill="#DCFCE7" stroke="#1B7F3B" strokeWidth="2.5" />
          <text x="596" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#1B7F3B">✅ Conclusion</text>
          <text x="596" y="108" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="13.5" fill="#1B1238">Leo ate his lunch!</text>
        </svg>
      );

    case 'evidence-finder':
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Finding text evidence in a passage">
          <rect width="720" height="190" rx="16" fill="#EFF6FF" />
          <rect x="44" y="24" width="632" height="142" rx="18" fill="#FFF9EE" stroke="#F3E6C8" strokeWidth="2.5" />
          <rect x="74" y="48" width="420" height="14" rx="7" fill="#E7E3F3" />
          <rect x="74" y="76" width="540" height="24" rx="8" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
          <text x="86" y="93" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#78350F">
            "The hollow oak hid a carved wooden box inside its bark."  ← PROOF!
          </text>
          <rect x="74" y="116" width="380" height="14" rx="7" fill="#E7E3F3" />
        </svg>
      );

    case 'sentence-blocks':
    default:
      return (
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Answering in complete sentences">
          <rect width="720" height="190" rx="16" fill="#EFF6FF" />
          <rect x="42" y="28" width="210" height="52" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="147" y="59" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="15" fill="#92400E">❌ "By bus." (Incomplete)</text>

          <rect x="42" y="102" width="636" height="60" rx="16" fill="#DCFCE7" stroke="#1B7F3B" strokeWidth="2.5" />
          <text x="360" y="138" textAnchor="middle" fontFamily="Andika, sans-serif" fontSize="16.5" fontWeight="700" fill="#14532D">
            ✅ "Maya and her classmates travelled to the Science Museum by bus."
          </text>
        </svg>
      );
  }
};
