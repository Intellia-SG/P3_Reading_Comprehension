import React, { useEffect, useState } from 'react';
import { TOPICS } from './data/topics';
import { ALL_LESSONS, getLessonById, getLessonsByTopic } from './data/lessons';
import { PhaseId, ProgressMap, TopicId } from './types/curriculum';
import { clearProgress, getLessonRecord, loadProgress, resetLessonRecord, saveProgress } from './utils/storage';
import { speech } from './utils/speech';
import { sfx } from './utils/sfx';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { TopicsHubView } from './components/TopicsHubView';
import { TopicView } from './components/TopicView';
import { LessonView } from './components/LessonView';
import { ResetConfirmModal } from './components/ResetConfirmModal';

type RouteState =
  | { view: 'home' }
  | { view: 'topics' }
  | { view: 'all-lessons' }
  | { view: 'topic'; topicId: TopicId }
  | { view: 'lesson'; lessonId: string; phase: PhaseId };

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>({ view: 'home' });
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => speech.isEnabled());
  const [resetNonce, setResetNonce] = useState<number>(0);
  const [resetDialog, setResetDialog] = useState<
    | null
    | { scope: 'all' }
    | { scope: 'lesson'; lessonId: string; lessonTitle: string }
  >(null);

  useEffect(() => {
    return speech.subscribe(setSoundEnabled);
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const markPhaseViewed = (lessonId: string, phase: PhaseId) => {
    setProgress((prev) => {
      const current = getLessonRecord(prev, lessonId);
      const next = {
        ...current,
        introViewed: current.introViewed || phase === 'intro',
        storyViewed: current.storyViewed || phase === 'story',
      };
      return { ...prev, [lessonId]: next };
    });
  };

  const openLesson = (lessonId: string, phase: PhaseId = 'intro') => {
    speech.stop();
    markPhaseViewed(lessonId, phase);
    setRoute({ view: 'lesson', lessonId, phase });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTopicsHub = () => {
    speech.stop();
    setRoute({ view: 'topics' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTopic = (topicId: TopicId) => {
    speech.stop();
    setRoute({ view: 'topic', topicId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    speech.stop();
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goAllLessons = () => {
    speech.stop();
    setRoute({ view: 'all-lessons' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    speech.stop();
    if (route.view === 'lesson') {
      const lesson = getLessonById(route.lessonId);
      if (lesson) {
        setRoute({ view: 'topic', topicId: lesson.topicId });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    if (route.view === 'topic') {
      openTopicsHub();
      return;
    }
    goHome();
  };

  const handleConfirmReset = () => {
    speech.stop();
    sfx.pop();
    if (resetDialog?.scope === 'lesson') {
      const targetId = resetDialog.lessonId;
      setProgress((prev) => resetLessonRecord(prev, targetId));
      setResetNonce((n) => n + 1);
      setResetDialog(null);
      if (route.view === 'lesson' && route.lessonId === targetId) {
        setRoute({ view: 'lesson', lessonId: targetId, phase: 'intro' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    clearProgress();
    setProgress({});
    setResetNonce((n) => n + 1);
    setResetDialog(null);
    if (route.view === 'lesson') {
      setRoute({ view: 'lesson', lessonId: route.lessonId, phase: 'intro' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTaskSolved = (lessonId: string, taskId: string) => {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;

    setProgress((prev) => {
      const current = getLessonRecord(prev, lessonId);
      const updatedTasks = current.completedTaskIds.includes(taskId)
        ? current.completedTaskIds
        : [...current.completedTaskIds, taskId];
      const allDone = lesson.simulationTasks.every((t) => updatedTasks.includes(t.id));

      return {
        ...prev,
        [lessonId]: {
          ...current,
          completedTaskIds: updatedTasks,
          completed: current.completed || allDone,
        },
      };
    });
  };

  const renderMain = () => {
    if (route.view === 'home') {
      return (
        <HomeView
          topics={TOPICS}
          progress={progress}
          onStartLearning={openTopicsHub}
        />
      );
    }

    if (route.view === 'topics') {
      return (
        <TopicsHubView
          topics={TOPICS}
          progress={progress}
          onBackHome={goHome}
          onSelectTopic={openTopic}
        />
      );
    }

    if (route.view === 'all-lessons') {
      return (
        <TopicView
          lessons={ALL_LESSONS}
          progress={progress}
          titleOverride="All 18 Primary 3 Reading Lessons"
          subtitleOverride="Browse every lesson across Narrative Comprehension, Non-fiction Comprehension, and Comprehension Skills."
          onBackToTopics={openTopicsHub}
          onSelectLesson={(id) => openLesson(id, 'intro')}
        />
      );
    }

    if (route.view === 'topic') {
      const topic = TOPICS.find((t) => t.id === route.topicId) ?? TOPICS[0];
      const lessons = getLessonsByTopic(topic.id);
      return (
        <TopicView
          topic={topic}
          lessons={lessons}
          progress={progress}
          onBackToTopics={openTopicsHub}
          onSelectLesson={(id) => openLesson(id, 'intro')}
        />
      );
    }

    const lesson = getLessonById(route.lessonId);
    if (!lesson) {
      return (
        <HomeView
          topics={TOPICS}
          progress={progress}
          onStartLearning={openTopicsHub}
        />
      );
    }

    const topic = TOPICS.find((t) => t.id === lesson.topicId) ?? TOPICS[0];
    const topicLessons = getLessonsByTopic(topic.id);
    const currentIdx = topicLessons.findIndex((l) => l.id === lesson.id);
    const nextInTopic = currentIdx >= 0 && currentIdx < topicLessons.length - 1 ? topicLessons[currentIdx + 1] : undefined;
    const globalIdx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
    const nextGlobal = !nextInTopic && globalIdx >= 0 && globalIdx < ALL_LESSONS.length - 1 ? ALL_LESSONS[globalIdx + 1] : undefined;
    const nextLesson = nextInTopic ?? nextGlobal;

    return (
      <LessonView
        key={`${lesson.id}-${route.phase}-${resetNonce}`}
        topic={topic}
        lesson={lesson}
        phase={route.phase}
        record={getLessonRecord(progress, lesson.id)}
        hasNextLesson={Boolean(nextLesson)}
        nextLessonTitle={nextLesson?.title}
        onChangePhase={(p) => openLesson(lesson.id, p)}
        onTaskSolved={(taskId) => handleTaskSolved(lesson.id, taskId)}
        onBackToTopic={() => openTopic(topic.id)}
        onNextLesson={() => {
          if (nextLesson) openLesson(nextLesson.id, 'intro');
        }}
        onRequestResetLesson={() =>
          setResetDialog({ scope: 'lesson', lessonId: lesson.id, lessonTitle: lesson.title })
        }
      />
    );
  };

  return (
    <div className="app-shell">
      <Header
        currentView={route.view}
        soundEnabled={soundEnabled}
        onToggleSound={() => speech.toggle()}
        onGoHome={goHome}
        onGoTopics={openTopicsHub}
        onGoBack={handleBack}
        onGoAllLessons={goAllLessons}
        onRequestResetAll={() => setResetDialog({ scope: 'all' })}
      />

      <main className="aeis-main">{renderMain()}</main>

      <ResetConfirmModal
        open={resetDialog !== null}
        title={
          resetDialog?.scope === 'lesson'
            ? `Reset “${resetDialog.lessonTitle}”?`
            : 'Reset All Progress?'
        }
        description={
          resetDialog?.scope === 'lesson'
            ? 'This clears completed tasks and phase checkmarks for this lesson and restarts it from Introduction.'
            : 'This clears all completed lessons, phase checkmarks, and saved simulation progress across all 18 lessons.'
        }
        confirmLabel={resetDialog?.scope === 'lesson' ? 'Reset Lesson' : 'Reset Everything'}
        onCancel={() => setResetDialog(null)}
        onConfirm={handleConfirmReset}
      />
    </div>
  );
};

export default App;
