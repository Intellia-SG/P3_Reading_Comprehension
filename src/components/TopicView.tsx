import React from 'react';
import { ArrowLeft, CheckCircle2, Volume2 } from 'lucide-react';
import { Lesson, ProgressMap, Topic } from '../types/curriculum';
import { computeLessonPercent, getLessonRecord } from '../utils/storage';
import { speech } from '../utils/speech';
import { SceneIllustration } from './illustrations/SceneIllustration';

interface TopicViewProps {
  topic?: Topic;
  lessons: Lesson[];
  progress: ProgressMap;
  titleOverride?: string;
  subtitleOverride?: string;
  onBackToTopics: () => void;
  onSelectLesson: (lessonId: string) => void;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  lessons,
  progress,
  titleOverride,
  subtitleOverride,
  onBackToTopics,
  onSelectLesson,
}) => {
  const completedCount = lessons.filter((l) => getLessonRecord(progress, l.id).completed).length;

  const heading = titleOverride ?? topic?.title ?? 'All Reading Lessons';
  const subtitle =
    subtitleOverride ??
    topic?.description ??
    'Explore all 18 Primary 3 Reading Comprehension lessons across Narrative, Non-fiction, and Comprehension Skills.';

  const handleListenTopic = () => {
    speech.speak(`${heading}. ${subtitle}. There are ${lessons.length} lessons in this section.`);
  };

  return (
    <div className="animate-pop">
      <div
        className="page-top-bar"
        style={
          topic
            ? ({
                '--lesson-accent': topic.accentColor,
                borderLeft: `6px solid ${topic.accentColor}`,
              } as React.CSSProperties)
            : undefined
        }
      >
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <button type="button" className="btn-outline" onClick={onBackToTopics}>
              <ArrowLeft size={16} />
              <span>All Topics</span>
            </button>

            {topic && (
              <span
                className="eyebrow-pill"
                style={{
                  marginBottom: 0,
                  background: topic.tintColor,
                  color: topic.accentColor,
                }}
              >
                {topic.iconEmoji} TOPIC {topic.number} OF 3
              </span>
            )}

            <span className="progress-summary-pill">
              <CheckCircle2 size={15} />
              <span>
                {completedCount} / {lessons.length} Completed
              </span>
            </span>
          </div>

          <h1 className="screen-title" style={{ fontSize: '28px' }}>
            {heading}
          </h1>
          <p style={{ margin: '6px 0 0', color: 'var(--color-muted)', fontSize: '16px' }}>{subtitle}</p>
        </div>

        <button type="button" className="btn-listen" onClick={handleListenTopic}>
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      <div className="lessons-grid">
        {lessons.map((lesson) => {
          const rec = getLessonRecord(progress, lesson.id);
          const pct = computeLessonPercent(rec, lesson.simulationTasks.length);

          return (
            <button
              key={lesson.id}
              type="button"
              className="learn-card learn-card--interactive"
              style={
                {
                  '--lesson-accent': lesson.accentColor,
                  '--lesson-accent-dark': lesson.accentDark,
                } as React.CSSProperties
              }
              onClick={() => onSelectLesson(lesson.id)}
            >
              <div className="learn-card-banner">
                <SceneIllustration illustrationId={lesson.bannerIllustrationId} />
                <span className="learn-card-pill-tl">Lesson {lesson.lessonNumber}</span>
                {rec.completed && (
                  <span className="learn-card-done-badge">✓ Completed</span>
                )}
                <span className="learn-card-pill-br">{lesson.shortTag}</span>
              </div>

              <div className="learn-card-body">
                <h2 className="learn-card-title">
                  {lesson.emoji} {lesson.title}
                </h2>
                <p className="learn-card-sub">
                  📖 {lesson.story.title} · {lesson.simulationTasks.length} Sim Tasks
                </p>

                <div className="learn-card-footer">
                  <span style={{ color: 'var(--color-muted)' }}>
                    Tasks: {rec.completedTaskIds.length}/{lesson.simulationTasks.length}
                  </span>
                  <span style={{ color: lesson.accentColor }}>
                    {rec.completed ? 'Review Lesson →' : 'Open Lesson →'}
                  </span>
                </div>
              </div>

              <div className="learn-card-progress-bar">
                <div className="learn-card-progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
