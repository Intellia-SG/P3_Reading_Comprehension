import { LessonProgressRecord, ProgressMap } from '../types/curriculum';

const STORAGE_KEY = 'intellia360_p3_reading_progress_v1';

const EMPTY_RECORD: LessonProgressRecord = {
  introViewed: false,
  storyViewed: false,
  completedTaskIds: [],
  completed: false,
};

/** Loads saved reading comprehension progress from browser localStorage. */
export function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

/** Persists the current lesson progress map to localStorage. */
export function saveProgress(map: ProgressMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

/** Clears all saved progress across every lesson from localStorage. */
export function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

/** Returns a new progress map with the specified lesson's progress removed. */
export function resetLessonRecord(map: ProgressMap, lessonId: string): ProgressMap {
  if (!(lessonId in map)) return map;
  const next = { ...map };
  delete next[lessonId];
  return next;
}

export function getLessonRecord(map: ProgressMap, lessonId: string): LessonProgressRecord {
  return map[lessonId] ?? EMPTY_RECORD;
}

/** Computes completion percentage (0-100) from phase views and solved tasks. */
export function computeLessonPercent(record: LessonProgressRecord, totalTasks: number): number {
  let score = 0;
  if (record.introViewed) score += 20;
  if (record.storyViewed) score += 20;
  const taskRatio = totalTasks > 0 ? Math.min(1, record.completedTaskIds.length / totalTasks) : 0;
  score += Math.round(taskRatio * 60);
  if (record.completed) return 100;
  return Math.min(99, score);
}
