import React from 'react';
import sceneManifestRaw from '../../data/storySceneImages.json';

export type StoryMood = 'park' | 'forest' | 'kitchen' | 'garden' | 'ocean' | 'rain' | 'sparkle' | 'boat';

const SCENE_MANIFEST: Record<string, string> = sceneManifestRaw as Record<string, string>;

const STORY_IMAGES: Record<string, { src: string; alt: string }> = {
  n1: { src: '/images/n1-puppy.jpg', alt: 'Cartoon storybook scene of Riya and her playful brown puppy Bruno in the sunny rose garden' },
  n2: { src: '/images/n2-forest.jpg', alt: 'Cartoon storybook scene of the glowing Magic Forest with a fox, glowing butterfly, and turtle by the river' },
  n3: { src: '/images/n3-riya.jpg', alt: 'Cartoon storybook scene of Riya baking biscuits with Grandma in a sunny kitchen' },
  n4: { src: '/images/n4-gardener.jpg', alt: 'Cartoon storybook scene of Sam tending bright tomatoes and sunflowers in the garden' },
  n5: { src: '/images/n5-birdhouse.jpg', alt: 'Cartoon storybook scene of friends fixing a wooden birdhouse in a mango tree' },
  n6: { src: '/images/n6-school.jpg', alt: 'Cartoon storybook scene of Mia and her classmate smiling and sharing colour pencils at school' },
  nf1: { src: '/images/nf1-sea.jpg', alt: 'Cartoon storybook scene of sea turtles, clownfish, octopus, and blue whale in a sunlit ocean reef' },
  nf2: { src: '/images/nf2-plants.jpg', alt: 'Cartoon storybook scene showing roots, green stem, leaves, and blooming sunflower in sunlight' },
  nf3: { src: '/images/nf3-purpose.jpg', alt: 'Cartoon storybook scene of space planets, a cheerful rabbit chef, and a sunny recycling park' },
  nf4: { src: '/images/nf4-boat.jpg', alt: 'Cartoon storybook scene of a crisp folded paper boat floating calmly on sparkling blue ripples' },
  cs1: { src: '/images/cs1-rainy.jpg', alt: 'Cartoon storybook scene looking out a rainy window toward a bright rainbow with red boots and cocoa' },
  cs2: { src: '/images/cs2-zoo.jpg', alt: 'Cartoon storybook scene of a smiling family visiting tall giraffes and elephants at a sunny zoo' },
  cs3: { src: '/images/cs3-explorer.jpg', alt: 'Cartoon storybook scene of a curious explorer inspecting a tiny beetle with a magnifying glass' },
  cs4: { src: '/images/cs4-kite.jpg', alt: 'Cartoon storybook scene of a colourful kite tangled high in a leafy tree on a breezy day' },
  cs5: { src: '/images/cs5-playground.jpg', alt: 'Cartoon storybook scene of a flooded school playground after rain while leaves are cleared from the drain' },
  cs6: { src: '/images/cs6-lunchbox.jpg', alt: 'Cartoon storybook scene of an open empty lunchbox with crumbs and a banana peel beside a smiling boy' },
  cs7: { src: '/images/cs7-tree.jpg', alt: 'Cartoon storybook scene of friends discovering a squirrel and singing birds inside an old oak tree' },
  cs8: { src: '/images/cs8-museum.jpg', alt: 'Cartoon storybook scene of students marveling at a dinosaur skeleton and waving robot in a science museum' },
};

interface CartoonStoryFrameProps {
  lessonId: keyof typeof STORY_IMAGES | string;
  sceneId: number;
  badge?: string;
  title?: string;
  accentColor?: string;
  height?: number;
  onClick?: () => void;
  moodOverride?: StoryMood;
  extraOverlay?: React.ReactNode;
}

export const CartoonStoryFrame: React.FC<CartoonStoryFrameProps> = ({
  lessonId,
  sceneId,
  accentColor = '#6a3cf0',
  title,
  onClick,
  extraOverlay,
}) => {
  const info = STORY_IMAGES[lessonId] ?? STORY_IMAGES.n1;
  const sceneKey = `${lessonId}-s${sceneId}`;
  const src = SCENE_MANIFEST[sceneKey] ?? info.src;

  return (
    <div
      className="csf-frame csf-frame--fitted"
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={{
        borderColor: accentColor,
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {/* Clean, full-quality cartoon scene image — no filters, tints, vignettes, or particles */}
      <img
        key={sceneKey}
        src={src}
        alt={title ? `${title} — ${info.alt}` : info.alt}
        className="csf-img-clean"
      />

      {/* Optional live emotion avatar overlay (N6) */}
      {extraOverlay}
    </div>
  );
};
