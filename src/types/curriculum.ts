export type TopicId = 'narrative' | 'nonfiction' | 'skills';
export type PhaseId = 'intro' | 'story' | 'simulation';

export interface Topic {
  id: TopicId;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  accentColor: string;
  accentDark: string;
  tintColor: string;
  iconEmoji: string;
  lessonCount: number;
}

export interface IntroConceptCard {
  emoji: string;
  title: string;
  description: string;
}

export interface IntroInteractiveDemo {
  prompt: string;
  items: {
    id: string;
    label: string;
    reveal: string;
    badge?: string;
  }[];
}

export interface IntroData {
  eyebrow: string;
  title: string;
  summary: string;
  diagramType: string;
  conceptCards: IntroConceptCard[];
  clueLabel: string;
  clueWords: string[];
  exampleTitle: string;
  exampleText: string;
  exampleHighlight: string;
  interactiveDemo: IntroInteractiveDemo;
}

export interface VocabTerm {
  word: string;
  meaning: string;
}

export interface StoryCheckpoint {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StoryScene {
  id: string;
  badge: string;
  title: string;
  illustrationId: string;
  paragraphs: string[];
  highlightWords?: string[];
  vocabNotes?: VocabTerm[];
  checkpoint?: StoryCheckpoint;
}

export interface StoryData {
  title: string;
  genreLabel: string;
  settingLabel?: string;
  emoji: string;
  scenes: StoryScene[];
}

export interface BaseSimTask {
  id: string;
  title: string;
  instruction: string;
  hint: string;
  explanation: string;
}

export interface OrderSimTask extends BaseSimTask {
  kind: 'order';
  slotLabels: string[];
  items: {
    id: string;
    label: string;
    sublabel?: string;
    emoji?: string;
    illustrationId?: string;
  }[];
  correctOrder: string[];
}

export interface ClassifySimTask extends BaseSimTask {
  kind: 'classify';
  buckets: {
    id: string;
    label: string;
    description?: string;
    color?: string;
  }[];
  cards: {
    id: string;
    text: string;
    emoji?: string;
    correctBucketId: string;
  }[];
}

export interface MatchSimTask extends BaseSimTask {
  kind: 'match';
  leftHeader: string;
  rightHeader: string;
  showArrows?: boolean;
  pairs: {
    id: string;
    left: string;
    leftEmoji?: string;
    right: string;
    rightEmoji?: string;
  }[];
}

export interface HotspotSimTask extends BaseSimTask {
  kind: 'hotspot';
  sceneType:
    | 'puppy-park'
    | 'magic-forest'
    | 'birdhouse-fix'
    | 'underwater-reef'
    | 'plant-growth'
    | 'craft-desk'
    | 'lunchbox-clues'
    | 'emotion-faces';
  mode: 'explore-then-answer' | 'select-targets';
  hotspots: {
    id: string;
    label: string;
    emoji: string;
    x: number;
    y: number;
    detail: string;
    isTarget?: boolean;
  }[];
  followUpQuestion?: {
    prompt: string;
    options: string[];
    correctIndex: number;
  };
}

export interface EvidenceHighlightSimTask extends BaseSimTask {
  kind: 'evidence-highlight';
  passageTitle: string;
  question: string;
  sentences: {
    id: string;
    text: string;
    isEvidence: boolean;
  }[];
}

export interface SentenceBuildSimTask extends BaseSimTask {
  kind: 'sentence-build';
  question: string;
  starterHint?: string;
  wordTiles: string[];
  correctSentence: string;
}

export interface PredictSimTask extends BaseSimTask {
  kind: 'predict';
  storySnippet: string;
  cluesHighlighted: string[];
  options: {
    id: string;
    label: string;
    outcomePreview: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  revealText: string;
  revealIllustrationId: string;
}

export interface ClueEquationSimTask extends BaseSimTask {
  kind: 'clue-equation';
  clueText: string;
  knowledgeText: string;
  missingSlot: 'clue' | 'conclusion';
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
}

export interface BoatBuilderSimTask extends BaseSimTask {
  kind: 'boat-builder';
  steps: {
    stepNumber: number;
    prompt: string;
    options: {
      id: string;
      label: string;
      isCorrect: boolean;
    }[];
    successCaption: string;
  }[];
}

export interface ChoiceSimTask extends BaseSimTask {
  kind: 'choice';
  contextBoxTitle?: string;
  contextBoxText?: string;
  highlightedWord?: string;
  illustrationId?: string;
  options: {
    id: string;
    label: string;
    emoji?: string;
    outcomeNote?: string;
    isCorrect: boolean;
  }[];
}

export type SimulationTask =
  | OrderSimTask
  | ClassifySimTask
  | MatchSimTask
  | HotspotSimTask
  | EvidenceHighlightSimTask
  | SentenceBuildSimTask
  | PredictSimTask
  | ClueEquationSimTask
  | BoatBuilderSimTask
  | ChoiceSimTask;

export interface Lesson {
  id: string;
  topicId: TopicId;
  lessonNumber: number;
  title: string;
  shortTag: string;
  emoji: string;
  accentColor: string;
  accentDark: string;
  bannerIllustrationId: string;
  intro: IntroData;
  story: StoryData;
  simulationTitle: string;
  simulationTasks: SimulationTask[];
}

export interface LessonProgressRecord {
  introViewed: boolean;
  storyViewed: boolean;
  completedTaskIds: string[];
  completed: boolean;
}

export type ProgressMap = Record<string, LessonProgressRecord>;
