import React, { useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { speech } from '../../utils/speech';

interface SceneIllustrationProps {
  illustrationId: string;
  interactiveCaption?: string;
  clickableAudioText?: string;
}

const IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  n1: { src: '/images/n1-puppy.jpg', alt: 'Tara finding her little brown puppy Milo beside pink rose bushes in Sunshine Park' },
  n2: { src: '/images/n2-forest.jpg', alt: 'Finn the Fox, Luma the glowing butterfly, and Barnaby the Turtle by the Crystal River' },
  n3: { src: '/images/n3-riya.jpg', alt: 'Riya baking oatmeal biscuits with Grandma in the sunny kitchen' },
  n4: { src: '/images/n4-gardener.jpg', alt: 'Noah watering red tomatoes and sunflowers in the community garden' },
  n5: { src: '/images/n5-birdhouse.jpg', alt: 'Amir and Lina fixing the broken wooden birdhouse in the mango tree' },
  n6: { src: '/images/n6-school.jpg', alt: 'Mia and Priya sharing colour pencils at their classroom desks' },
  nf1: { src: '/images/nf1-sea.jpg', alt: 'Green sea turtle, clownfish, octopus, and blue whale in a sunlit ocean reef' },
  nf2: { src: '/images/nf2-plants.jpg', alt: 'Plant growth cutaway showing seed roots, stem, green leaves, and blooming flower' },
  nf3: { src: '/images/nf3-purpose.jpg', alt: 'Student viewing planets, a funny chef rabbit, and a green recycling park' },
  nf4: { src: '/images/nf4-boat.jpg', alt: 'Crisp white folded paper boat floating on blue water ripples' },
  cs1: { src: '/images/cs1-rainy.jpg', alt: 'Kai looking out the window at a rainbow after rain with red boots and hot cocoa' },
  cs2: { src: '/images/cs2-zoo.jpg', alt: 'Smiling family watching a tall giraffe and elephants at a sunny zoo' },
  cs3: { src: '/images/cs3-explorer.jpg', alt: 'Young girl explorer with magnifying glass inspecting a tiny beetle near a giant tree and bluebird' },
  cs4: { src: '/images/cs4-kite.jpg', alt: 'Boy watching his colourful kite tangled in a tall tree while his older sister brings a long pole' },
  cs5: { src: '/images/cs5-playground.jpg', alt: 'Flooded school playground after rain while Mr Tan clears wet leaves from the drain' },
  cs6: { src: '/images/cs6-lunchbox.jpg', alt: 'Open empty blue lunchbox with crumbs and banana peel beside smiling Leo' },
  cs7: { src: '/images/cs7-tree.jpg', alt: 'Two friends peering into round hollows of an old oak tree with a squirrel and singing birds' },
  cs8: { src: '/images/cs8-museum.jpg', alt: 'Primary 3 students marveling at a dinosaur skeleton and waving robot in a bright science museum' },
};

function renderFallbackSvg(prefix: string) {
  switch (prefix) {
    case 'nf3':
      return (
        <>
          <defs>
            <linearGradient id="nf3Sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EEF2FF" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#nf3Sky)" />
          <rect x="44" y="68" width="166" height="220" rx="18" fill="#1E1B4B" />
          <circle cx="127" cy="154" r="36" fill="#38BDF8" />
          <ellipse cx="127" cy="154" rx="58" ry="14" fill="none" stroke="#FDE047" strokeWidth="4" />
          <text x="127" y="256" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#E0E7FF">INFORM</text>
          <rect x="237" y="68" width="166" height="220" rx="18" fill="#FCE7F3" stroke="#BE185D" strokeWidth="3" />
          <text x="320" y="178" textAnchor="middle" fontSize="66">🐰</text>
          <text x="320" y="256" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#BE185D">ENTERTAIN</text>
          <rect x="430" y="68" width="166" height="220" rx="18" fill="#ECFDF5" stroke="#0F766E" strokeWidth="3" />
          <polygon points="462,188 564,188 544,220 482,220" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          <polygon points="513,125 478,188 548,188" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
          <text x="513" y="256" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#0F766E">INSTRUCT</text>
        </>
      );
    case 'cs2':
      return (
        <>
          <rect width="640" height="360" fill="#FEFCE8" />
          <circle cx="545" cy="70" r="34" fill="#FDE047" />
          <rect y="245" width="640" height="115" fill="#86EFAC" />
          <rect x="195" y="102" width="26" height="152" rx="10" fill="#FBBF24" />
          <circle cx="209" cy="92" r="21" fill="#FBBF24" />
          <circle cx="216" cy="88" r="3" fill="#1B1238" />
          <ellipse cx="166" cy="224" rx="46" ry="28" fill="#F59E0B" />
          <circle cx="152" cy="218" r="7" fill="#B45309" />
          <circle cx="176" cy="230" r="6" fill="#B45309" />
          <rect x="405" y="150" width="142" height="52" rx="12" fill="#1F5FBF" />
          <text x="476" y="182" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="19" fontWeight="800" fill="#FFFFFF">ZOO PARK</text>
          <rect x="470" y="202" width="12" height="62" fill="#78350F" />
        </>
      );
    case 'cs3':
      return (
        <>
          <rect width="640" height="360" fill="#ECFDF5" />
          <path d="M0 250 L640 250 L640 360 L0 360 Z" fill="#6EE7B7" />
          <circle cx="110" cy="140" r="78" fill="#15803D" opacity="0.25" />
          <circle cx="530" cy="130" r="72" fill="#10B981" opacity="0.25" />
          <circle cx="320" cy="165" r="76" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="9" />
          <line x1="374" y1="219" x2="448" y2="294" stroke="#1E293B" strokeWidth="16" strokeLinecap="round" />
          <text x="320" y="184" textAnchor="middle" fontSize="62">🦋</text>
        </>
      );
    case 'cs4':
      return (
        <>
          <rect width="640" height="360" fill="#E0F2FE" />
          <rect y="258" width="640" height="102" fill="#86EFAC" />
          <rect x="420" y="140" width="38" height="135" fill="#78350F" />
          <circle cx="439" cy="116" r="82" fill="#16A34A" />
          <polygon points="448,58 484,96 448,134 412,96" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M448 134 Q345 205 200 236" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeDasharray="7 5" />
          <circle cx="192" cy="212" r="20" fill="#FDBA74" />
          <rect x="174" y="232" width="36" height="48" rx="10" fill="#1F5FBF" />
        </>
      );
    case 'cs7':
      return (
        <>
          <rect width="640" height="360" fill="#ECFDF5" />
          <rect y="256" width="640" height="104" fill="#4ADE80" />
          <rect x="255" y="106" width="130" height="170" rx="18" fill="#78350F" />
          <circle cx="320" cy="86" r="98" fill="#15803D" />
          <ellipse cx="320" cy="192" rx="28" ry="38" fill="#29160A" />
          <rect x="302" y="190" width="36" height="24" rx="4" fill="#F59E0B" />
          <line x1="320" y1="190" x2="320" y2="214" stroke="#3B82F6" strokeWidth="4" />
        </>
      );
    case 'cs8':
    default:
      return (
        <>
          <rect width="640" height="360" fill="#EFF6FF" />
          <rect y="250" width="640" height="110" fill="#CBD5E1" />
          <rect x="125" y="90" width="160" height="160" rx="18" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="3.5" />
          <text x="205" y="185" textAnchor="middle" fontSize="68">🦕</text>
          <rect x="355" y="90" width="160" height="160" rx="18" fill="#FFFFFF" stroke="#6A3CF0" strokeWidth="3.5" />
          <text x="435" y="185" textAnchor="middle" fontSize="68">🤖</text>
        </>
      );
  }
}

export const SceneIllustration: React.FC<SceneIllustrationProps> = ({
  illustrationId,
  interactiveCaption,
  clickableAudioText,
}) => {
  const [imgError, setImgError] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const prefix = illustrationId.split('-')[0];
  const image = IMAGE_MAP[prefix];

  const handleInteract = () => {
    if (!clickableAudioText) return;
    setZoomed((z) => !z);
    speech.speak(clickableAudioText);
  };

  const wrapperProps = clickableAudioText
    ? {
        className: 'interactive-story-frame',
        onClick: handleInteract,
        role: 'button' as const,
        tabIndex: 0,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') handleInteract();
        },
        title: 'Tap illustration to hear scene summary',
      }
    : {};

  if (image && !imgError) {
    return (
      <div
        {...wrapperProps}
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '14px',
          aspectRatio: '16 / 9',
          background: '#f3f0fc',
          cursor: clickableAudioText ? 'pointer' : 'inherit',
        }}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="interactive-story-img"
          style={zoomed ? { transform: 'scale(1.06)' } : undefined}
          onError={() => setImgError(true)}
        />
        {interactiveCaption && (
          <span className="interactive-img-badge">
            {clickableAudioText ? <Volume2 size={13} /> : <Sparkles size={13} />}
            <span>{interactiveCaption}</span>
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      {...wrapperProps}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '14px',
        aspectRatio: '16 / 9',
        background: '#f5f2ff',
        cursor: clickableAudioText ? 'pointer' : 'inherit',
      }}
    >
      <svg
        viewBox="0 0 640 360"
        className="w-full interactive-story-img"
        style={zoomed ? { transform: 'scale(1.05)' } : undefined}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Lesson story scene illustration"
      >
        {renderFallbackSvg(prefix)}
      </svg>
      {interactiveCaption && (
        <span className="interactive-img-badge">
          {clickableAudioText ? <Volume2 size={13} /> : <Sparkles size={13} />}
          <span>{interactiveCaption}</span>
        </span>
      )}
    </div>
  );
};
