import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Globe2, Lightbulb, LucideIcon, Volume2 } from 'lucide-react';
import { ProgressMap, Topic, TopicId } from '../types/curriculum';
import { ALL_LESSONS } from '../data/lessons';
import { getLessonRecord } from '../utils/storage';
import { speech } from '../utils/speech';
import { PipMascot } from './illustrations/PipMascot';
import './TopicsHubView.css';

interface TopicsHubViewProps {
  topics: Topic[];
  progress: ProgressMap;
  onBackHome: () => void;
  onSelectTopic: (topicId: TopicId) => void;
}

const TOPIC_THEME: Record<TopicId, { accent: string; soft: string; Icon: LucideIcon }> = {
  narrative: { accent: '#7046D8', soft: '#F2EDFC', Icon: BookOpen },
  nonfiction: { accent: '#248C7A', soft: '#EAF6F3', Icon: Globe2 },
  skills: { accent: '#3975BD', soft: '#ECF3FB', Icon: Lightbulb },
};

export const TopicsHubView: React.FC<TopicsHubViewProps> = ({
  topics,
  progress,
  onBackHome,
  onSelectTopic,
}) => {
  const totalLessons = ALL_LESSONS.length;
  const totalCompleted = ALL_LESSONS.filter((l) => getLessonRecord(progress, l.id).completed).length;
  const totalPct = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  const handleListenTopics = () => {
    const summary = topics
      .map((t) => `Topic ${t.number}: ${t.title}. ${t.description}`)
      .join(' ');
    speech.speak(`Choose one of the three main topics to view its lessons. ${summary}`);
  };

  return (
    <div className="th-page">
      {/* Clean Page Introduction Section */}
      <section className="th-intro" aria-label="Main topic selection introduction">
        <div className="th-intro-top">
          <button type="button" className="th-home-btn" onClick={onBackHome}>
            <ArrowLeft size={15} />
            <span>Home</span>
          </button>

          <div className="th-top-right">
            <div className="th-total-progress" aria-label={`${totalCompleted} of ${totalLessons} lessons completed`}>
              <span className="th-total-label">
                <strong>{totalCompleted} / {totalLessons}</strong> Lessons Completed
              </span>
              <div className="th-total-track">
                <div className="th-total-fill" style={{ width: `${totalPct}%` }} />
              </div>
            </div>

            <button type="button" className="th-listen-btn" onClick={handleListenTopics}>
              <Volume2 size={15} />
              <span>Listen to Topics</span>
            </button>
          </div>
        </div>

        <div className="th-intro-body">
          <div>
            <h1 className="th-title">Choose a Main Topic</h1>
            <p className="th-subtitle">
              Click any of the three main topics below to open its subtopics and lessons.
            </p>
          </div>
        </div>
      </section>

      {/* Three Restrained, Equal-Height Main Topic Cards */}
      <section className="th-grid" aria-label="Main reading comprehension topics">
        {topics.map((topic) => {
          const topicLessons = ALL_LESSONS.filter((l) => l.topicId === topic.id);
          const doneCount = topicLessons.filter((l) => getLessonRecord(progress, l.id).completed).length;
          const pct = topicLessons.length > 0 ? Math.round((doneCount / topicLessons.length) * 100) : 0;
          const theme = TOPIC_THEME[topic.id];
          const TopicIcon = theme.Icon;

          return (
            <button
              key={topic.id}
              type="button"
              className="th-card"
              style={
                {
                  '--th-accent': theme.accent,
                  '--th-accent-soft': theme.soft,
                } as React.CSSProperties
              }
              onClick={() => onSelectTopic(topic.id)}
            >
              <div className="th-card-head">
                <span className="th-icon-box" aria-hidden="true">
                  <TopicIcon size={19} />
                </span>
                <span className="th-topic-num">Topic 0{topic.number}</span>
              </div>

              <h2 className="th-card-title">{topic.title}</h2>
              <p className="th-card-desc">{topic.description}</p>

              <div className="th-meta-row">
                <span>{topicLessons.length} Subtopics · 3 Phases Each</span>
                <span className="th-done-count">
                  {doneCount} / {topicLessons.length} Done
                </span>
              </div>

              <div className="th-bar-track" aria-label={`${pct}% completed`}>
                <div className="th-bar-fill" style={{ width: `${pct}%` }} />
              </div>

              <div className="th-card-action">
                <span>Explore Topic</span>
                <ArrowRight size={16} className="th-arrow" aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </section>

      {/* Subtle Bottom Student Guidance Panel */}
      <aside className="th-guidance" aria-label="Student guidance">
        <div className="th-guidance-icon" aria-hidden="true">
          <PipMascot size={42} mood="happy" />
        </div>
        <p className="th-guidance-text">
          Tap any topic above to see all of its subtopics! Every lesson includes its own Introduction, Story, and Simulation.
        </p>
      </aside>
    </div>
  );
};
