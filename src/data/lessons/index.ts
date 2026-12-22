import { Lesson, TopicId } from '../../types/curriculum';
import { NARRATIVE_LESSONS } from './narrativeLessons';
import { NONFICTION_LESSONS } from './nonfictionLessons';
import { SKILLS_LESSONS_1 } from './skillsLessons1';
import { SKILLS_LESSONS_2 } from './skillsLessons2';

export const ALL_LESSONS: Lesson[] = [
  ...NARRATIVE_LESSONS,
  ...NONFICTION_LESSONS,
  ...SKILLS_LESSONS_1,
  ...SKILLS_LESSONS_2,
];

export function getLessonsByTopic(topicId: TopicId): Lesson[] {
  return ALL_LESSONS.filter((lesson) => lesson.topicId === topicId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === lessonId);
}
