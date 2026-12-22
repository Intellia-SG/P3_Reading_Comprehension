import { Topic } from '../types/curriculum';

export const TOPICS: Topic[] = [
  {
    id: 'narrative',
    number: 1,
    title: 'Narrative Comprehension',
    shortTitle: 'Narrative',
    description:
      'Explore stories, characters, settings, event sequences, main ideas, problems, solutions, and character feelings.',
    accentColor: '#6a3cf0',
    accentDark: '#5228d6',
    tintColor: '#f3efff',
    iconEmoji: '📖',
    lessonCount: 6,
  },
  {
    id: 'nonfiction',
    number: 2,
    title: 'Non-fiction Comprehension',
    shortTitle: 'Non-fiction',
    description:
      'Discover real-world facts, supporting details, author purposes, and clear step-by-step instructions and descriptions.',
    accentColor: '#0f766e',
    accentDark: '#0d5e57',
    tintColor: '#ecfdf5',
    iconEmoji: '🌊',
    lessonCount: 4,
  },
  {
    id: 'skills',
    number: 3,
    title: 'Comprehension Skills',
    shortTitle: 'Key Skills',
    description:
      'Master literal & inferential questions, WH-questions, context vocabulary, predicting, cause & effect, conclusions, evidence, and full sentences.',
    accentColor: '#1f5fbf',
    accentDark: '#174994',
    tintColor: '#eff6ff',
    iconEmoji: '🔍',
    lessonCount: 8,
  },
];
