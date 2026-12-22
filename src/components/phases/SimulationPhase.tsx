import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Lightbulb, Volume2 } from 'lucide-react';
import { Lesson } from '../../types/curriculum';
import { speech } from '../../utils/speech';
import { PipMascot } from '../illustrations/PipMascot';
import { SimulationTaskView } from '../simulations/SimulationTaskView';

interface SimulationPhaseProps {
  lesson: Lesson;
  completedTaskIds: string[];
  lessonCompleted: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onTaskSolved: (taskId: string) => void;
  onReturnToTopic: () => void;
  onNextLesson: () => void;
}

export const SimulationPhase: React.FC<SimulationPhaseProps> = ({
  lesson,
  completedTaskIds,
  lessonCompleted,
  hasNextLesson,
  nextLessonTitle,
  onTaskSolved,
  onReturnToTopic,
  onNextLesson,
}) => {
  const [taskIdx, setTaskIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const tasks = lesson.simulationTasks;
  const activeTask = tasks[taskIdx];
  const solvedCount = tasks.filter((t) => completedTaskIds.includes(t.id)).length;
  const pct = Math.round((solvedCount / tasks.length) * 100);

  useEffect(() => {
    setTaskIdx(0);
    setShowHint(false);
  }, [lesson.id]);

  useEffect(() => {
    setShowHint(false);
  }, [taskIdx]);

  if (!activeTask) return null;

  return (
    <div className="animate-pop">
      {/* Progress Strip */}
      <div
        className="surface-card"
        style={{
          padding: '14px 18px',
          marginBottom: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: lesson.accentColor, textTransform: 'uppercase' }}>
              🎯 {lesson.simulationTitle}
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 800 }}>
              Task {taskIdx + 1} of {tasks.length} · Solved: {solvedCount} / {tasks.length}
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {tasks.map((t, idx) => {
              const done = completedTaskIds.includes(t.id);
              const isCurrent = idx === taskIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  className="nav-pill-btn"
                  style={{
                    minHeight: '36px',
                    padding: '4px 11px',
                    borderColor: isCurrent ? lesson.accentColor : done ? 'var(--color-success-border)' : undefined,
                    background: isCurrent
                      ? lesson.accentColor
                      : done
                      ? 'var(--color-success-bg)'
                      : undefined,
                    color: isCurrent ? '#ffffff' : done ? 'var(--color-success)' : undefined,
                  }}
                  onClick={() => setTaskIdx(idx)}
                >
                  {done ? `✓ T${idx + 1}` : `T${idx + 1}`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%`, background: lesson.accentColor }} />
        </div>
      </div>

      {/* Main Simulation Workspace Card */}
      <div className="sim-card">
        <div className="section-header-row" style={{ marginBottom: '12px' }}>
          <div>
            <div className="eyebrow-pill" style={{ color: lesson.accentColor }}>
              Interactive Activity · {taskIdx + 1}/{tasks.length}
            </div>
            <h3 style={{ fontSize: '21px', fontWeight: 800 }}>{activeTask.title}</h3>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-outline"
              style={{ minHeight: '38px', padding: '5px 12px', fontSize: '13.5px' }}
              onClick={() => setShowHint((h) => !h)}
            >
              <Lightbulb size={15} />
              <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
            </button>

            <button
              type="button"
              className="btn-listen"
              onClick={() => speech.speak(`${activeTask.title}. ${activeTask.instruction}`)}
            >
              <Volume2 size={15} />
              <span>Read Task</span>
            </button>
          </div>
        </div>

        <div className="para-listen-row" style={{ marginBottom: '14px', padding: '8px 10px', background: '#faf8ff', borderRadius: '12px' }}>
          <p style={{ margin: 0, fontSize: '17px', color: 'var(--color-ink)', flex: 1 }}>
            {activeTask.instruction}
          </p>
          <button
            type="button"
            className="para-speak-btn"
            onClick={() => speech.speak(`${activeTask.title}. ${activeTask.instruction}`)}
            title="Read instruction aloud"
            aria-label="Read instruction aloud"
          >
            <Volume2 size={15} />
          </button>
        </div>

        {showHint && (
          <div
            className="cream-clue-box animate-pop"
            style={{
              margin: '0 0 16px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <div>
              <strong>💡 Pip’s Hint:</strong> {activeTask.hint}
            </div>
            <button
              type="button"
              className="para-speak-btn"
              onClick={() => speech.speak(`Here is a hint: ${activeTask.hint}`)}
              title="Read hint aloud"
              aria-label="Read hint aloud"
            >
              <Volume2 size={15} />
            </button>
          </div>
        )}

        <SimulationTaskView
          task={activeTask}
          accentColor={lesson.accentColor}
          alreadySolved={completedTaskIds.includes(activeTask.id)}
          onTaskSolved={() => onTaskSolved(activeTask.id)}
        />

        {/* Task Prev/Next Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
            marginTop: '22px',
            paddingTop: '16px',
            borderTop: '1.5px solid var(--color-line)',
          }}
        >
          <button
            type="button"
            className="btn-outline"
            disabled={taskIdx === 0}
            onClick={() => setTaskIdx((i) => Math.max(0, i - 1))}
          >
            <ArrowLeft size={16} />
            <span>Previous Task</span>
          </button>

          {taskIdx < tasks.length - 1 ? (
            <button
              type="button"
              className="btn-main"
              onClick={() => setTaskIdx((i) => Math.min(tasks.length - 1, i + 1))}
            >
              <span>Next Task</span>
              <ArrowRight size={17} />
            </button>
          ) : (
            <button type="button" className="btn-outline" onClick={onReturnToTopic}>
              <span>Back to Lesson List</span>
            </button>
          )}
        </div>
      </div>

      {/* Celebratory Lesson Completion Card */}
      {lessonCompleted && (
        <div
          className="surface-card animate-pop"
          style={{
            marginTop: '20px',
            padding: '22px',
            background: 'linear-gradient(135deg, #ecfdf5 0%, #fffbeb 100%)',
            border: '2px solid var(--color-success-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '18px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: '1 1 300px' }}>
            <PipMascot size={66} mood="celebrate" />
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 800, color: 'var(--color-success)' }}>
                <Award size={16} />
                <span>LESSON COMPLETE!</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 800 }}>
                Awesome work on “{lesson.title}”!
              </h3>
              <p style={{ margin: '4px 0 0', fontSize: '15.5px', color: 'var(--color-muted)' }}>
                You finished all {tasks.length} interactive simulation tasks. Ready for the next challenge?
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn-outline" onClick={onReturnToTopic}>
              <ArrowLeft size={16} />
              <span>Return to Lesson List</span>
            </button>

            {hasNextLesson && (
              <button type="button" className="btn-main" onClick={onNextLesson}>
                <span>Next: {nextLessonTitle ?? 'Next Lesson'}</span>
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
