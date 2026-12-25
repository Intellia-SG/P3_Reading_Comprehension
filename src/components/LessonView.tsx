import React, { useEffect } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, PlayCircle, RotateCcw, Sparkles } from 'lucide-react';
import { Lesson, LessonProgressRecord, PhaseId, Topic } from '../types/curriculum';
import { speech } from '../utils/speech';
import { IntroductionPhase } from './phases/IntroductionPhase';
import { StoryPhase } from './phases/StoryPhase';
import { SimulationPhase } from './phases/SimulationPhase';
import { N1IntroStage } from './lessons/n1/N1IntroStage';
import { N1StoryTheatre } from './lessons/n1/N1StoryTheatre';
import { N1StageBuilderSim } from './lessons/n1/N1StageBuilderSim';
import { N2IntroStudio } from './lessons/n2/N2IntroStudio';
import { N2MagicForestStory } from './lessons/n2/N2MagicForestStory';
import { N2CastingStudioSim } from './lessons/n2/N2CastingStudioSim';
import { N3IntroTimeMachine } from './lessons/n3/N3IntroTimeMachine';
import { N3RiyaSaturdayStory } from './lessons/n3/N3RiyaSaturdayStory';
import { N3StoryBlockDropSim } from './lessons/n3/N3StoryBlockDropSim';
import { N4IntroUmbrella } from './lessons/n4/N4IntroUmbrella';
import { N4GardenerStory } from './lessons/n4/N4GardenerStory';
import { N4UmbrellaCatchSim } from './lessons/n4/N4UmbrellaCatchSim';
import { N5IntroCastle } from './lessons/n5/N5IntroCastle';
import { N5BirdhouseStory } from './lessons/n5/N5BirdhouseStory';
import { N5LockKeyEscapeSim } from './lessons/n5/N5LockKeyEscapeSim';
import { N6IntroEmotionLab } from './lessons/n6/N6IntroEmotionLab';
import { N6MiaSchoolStory } from './lessons/n6/N6MiaSchoolStory';
import { N6MoodMaskStudioSim } from './lessons/n6/N6MoodMaskStudioSim';
import { NF1IntroKnowledgePlanet } from './lessons/nf1/NF1IntroKnowledgePlanet';
import { NF1UnderTheSeaInfo } from './lessons/nf1/NF1UnderTheSeaInfo';
import { NF1FactVaultExplorerSim } from './lessons/nf1/NF1FactVaultExplorerSim';
import { NF2IntroFactTower } from './lessons/nf2/NF2IntroFactTower';
import { NF2HowPlantsGrowInfo } from './lessons/nf2/NF2HowPlantsGrowInfo';
import { NF2FactBridgeSim } from './lessons/nf2/NF2FactBridgeSim';
import { NF3IntroMissionControl } from './lessons/nf3/NF3IntroMissionControl';
import { NF3ThreeMissionsStory } from './lessons/nf3/NF3ThreeMissionsStory';
import { NF3MissionSpinnerSim } from './lessons/nf3/NF3MissionSpinnerSim';
import { NF4IntroWorkshop } from './lessons/nf4/NF4IntroWorkshop';
import { NF4PaperBoatInfo } from './lessons/nf4/NF4PaperBoatInfo';
import { NF4RoboChefSim } from './lessons/nf4/NF4RoboChefSim';
import { CS1IntroAcademy } from './lessons/cs1/CS1IntroAcademy';
import { CS1RainyDayStory } from './lessons/cs1/CS1RainyDayStory';
import { CS1XRayDetectiveSim } from './lessons/cs1/CS1XRayDetectiveSim';
import { CS2IntroQuestionFriends } from './lessons/cs2/CS2IntroQuestionFriends';
import { CS2ZooStory } from './lessons/cs2/CS2ZooStory';
import { CS2WhWheelRaceSim } from './lessons/cs2/CS2WhWheelRaceSim';
import { CS3IntroWordLab } from './lessons/cs3/CS3IntroWordLab';
import { CS3CuriousExplorerStory } from './lessons/cs3/CS3CuriousExplorerStory';
import { CS3CodebreakerSim } from './lessons/cs3/CS3CodebreakerSim';
import { CS4IntroObservatory } from './lessons/cs4/CS4IntroObservatory';
import { CS4KiteStory } from './lessons/cs4/CS4KiteStory';
import { CS4CrystalPredictorSim } from './lessons/cs4/CS4CrystalPredictorSim';
import { CS5IntroDominoLab } from './lessons/cs5/CS5IntroDominoLab';
import { CS5FloodedPlaygroundStory } from './lessons/cs5/CS5FloodedPlaygroundStory';
import { CS5DominoChainSim } from './lessons/cs5/CS5DominoChainSim';
import { CS6IntroAgency } from './lessons/cs6/CS6IntroAgency';
import { CS6EmptyLunchboxStory } from './lessons/cs6/CS6EmptyLunchboxStory';
import { CS6CaseClosedSim } from './lessons/cs6/CS6CaseClosedSim';
import { CS7IntroHunterAcademy } from './lessons/cs7/CS7IntroHunterAcademy';
import { CS7OldTreeStory } from './lessons/cs7/CS7OldTreeStory';
import { CS7HighlighterHuntSim } from './lessons/cs7/CS7HighlighterHuntSim';
import { CS8IntroSentenceWorkshop } from './lessons/cs8/CS8IntroSentenceWorkshop';
import { CS8ScienceMuseumStory } from './lessons/cs8/CS8ScienceMuseumStory';
import { CS8SentenceBrickBuilderSim } from './lessons/cs8/CS8SentenceBrickBuilderSim';

interface LessonViewProps {
  topic: Topic;
  lesson: Lesson;
  phase: PhaseId;
  record: LessonProgressRecord;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onChangePhase: (phase: PhaseId) => void;
  onTaskSolved: (taskId: string) => void;
  onBackToTopic: () => void;
  onNextLesson: () => void;
  onRequestResetLesson: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  topic,
  lesson,
  phase,
  record,
  hasNextLesson,
  nextLessonTitle,
  onChangePhase,
  onTaskSolved,
  onBackToTopic,
  onNextLesson,
  onRequestResetLesson,
}) => {
  const switchPhase = (next: PhaseId) => {
    speech.stop();
    onChangePhase(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global automatic ElevenLabs narration when entering any of the 54 lesson phases.
  // speakDelayed cancels cleanly if the user switches/skips phases or triggers other audio.
  useEffect(() => {
    if (!speech.isEnabled()) {
      speech.stop();
      return;
    }
    let narrationText = '';
    if (phase === 'intro') {
      narrationText = `Welcome to Lesson ${lesson.lessonNumber}: ${lesson.title}. ${lesson.intro.summary}`;
    } else if (phase === 'story') {
      const firstScene = lesson.story.scenes[0];
      narrationText = `${lesson.story.title}. ${firstScene ? firstScene.paragraphs.join(' ') : ''}`;
    } else if (phase === 'simulation') {
      narrationText = `${lesson.simulationTitle}. ${lesson.simulationTasks[0]?.instruction ?? 'Complete the interactive activity!'}`;
    }

    if (narrationText) {
      return speech.speakDelayed(narrationText, 220);
    }
    speech.stop();
    return () => speech.stop();
  }, [lesson.id, phase]);

  return (
    <div
      style={
        {
          '--lesson-accent': lesson.accentColor,
          '--lesson-accent-dark': lesson.accentDark,
        } as React.CSSProperties
      }
    >
      {/* Lesson Header + 3-Phase Tab Switcher */}
      <div className="lesson-header-card">
        <div className="lesson-header-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button type="button" className="btn-outline" onClick={onBackToTopic}>
              <ArrowLeft size={16} />
              <span>{topic.shortTitle} Lessons</span>
            </button>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '12px',
                  fontWeight: 800,
                  color: lesson.accentColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Topic {topic.number}: {topic.title} · Lesson {lesson.lessonNumber}
              </div>
              <h1 style={{ fontSize: '23px', fontWeight: 800 }}>
                {lesson.emoji} {lesson.title}
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {record.completed ? (
              <span
                className="progress-summary-pill"
                style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)' }}
              >
                <CheckCircle2 size={16} />
                <span>Completed</span>
              </span>
            ) : (
              <span className="progress-summary-pill">
                Tasks: {record.completedTaskIds.length}/{lesson.simulationTasks.length}
              </span>
            )}
            <button
              type="button"
              className="btn-outline btn-reset-lesson"
              onClick={onRequestResetLesson}
              title={`Reset progress for ${lesson.title}`}
            >
              <RotateCcw size={15} />
              <span>Reset Lesson</span>
            </button>
          </div>
        </div>

        <div className="phase-tabs-grid" role="tablist" aria-label="Lesson learning phases">
          <button
            type="button"
            role="tab"
            aria-selected={phase === 'intro'}
            className={`phase-tab-btn ${phase === 'intro' ? 'phase-tab-btn--active' : ''}`}
            onClick={() => switchPhase('intro')}
          >
            <BookOpen size={17} />
            <span>1. Introduction</span>
            {record.introViewed && phase !== 'intro' && <CheckCircle2 size={15} color="#1b7f3b" />}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={phase === 'story'}
            className={`phase-tab-btn ${phase === 'story' ? 'phase-tab-btn--active' : ''}`}
            onClick={() => switchPhase('story')}
          >
            <PlayCircle size={17} />
            <span>2. Story</span>
            {record.storyViewed && phase !== 'story' && <CheckCircle2 size={15} color="#1b7f3b" />}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={phase === 'simulation'}
            className={`phase-tab-btn ${phase === 'simulation' ? 'phase-tab-btn--active' : ''}`}
            onClick={() => switchPhase('simulation')}
          >
            <Sparkles size={17} />
            <span>3. Simulation ({lesson.simulationTasks.length} Tasks)</span>
            {record.completed && phase !== 'simulation' && <CheckCircle2 size={15} color="#1b7f3b" />}
          </button>
        </div>
      </div>

      {phase === 'intro' &&
        (lesson.id === 'n1' ? (
          <N1IntroStage onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'n2' ? (
          <N2IntroStudio onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'n3' ? (
          <N3IntroTimeMachine onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'n4' ? (
          <N4IntroUmbrella onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'n5' ? (
          <N5IntroCastle onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'n6' ? (
          <N6IntroEmotionLab onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'nf1' ? (
          <NF1IntroKnowledgePlanet onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'nf2' ? (
          <NF2IntroFactTower onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'nf3' ? (
          <NF3IntroMissionControl onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'nf4' ? (
          <NF4IntroWorkshop onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'cs1' ? (
          <CS1IntroAcademy onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'cs2' ? (
          <CS2IntroQuestionFriends onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'cs3' ? (
          <CS3IntroWordLab onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'cs4' ? (
          <CS4IntroObservatory onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'cs5' ? (
          <CS5IntroDominoLab onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'cs6' ? (
          <CS6IntroAgency onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'cs7' ? (
          <CS7IntroHunterAcademy onNextPhase={() => switchPhase('story')} />
        ) : lesson.id === 'cs8' ? (
          <CS8IntroSentenceWorkshop onNextPhase={() => switchPhase('story')} />
        ) : (
          <IntroductionPhase lesson={lesson} onNextPhase={() => switchPhase('story')} />
        ))}

      {phase === 'story' &&
        (lesson.id === 'n1' ? (
          <N1StoryTheatre onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'n2' ? (
          <N2MagicForestStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'n3' ? (
          <N3RiyaSaturdayStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'n4' ? (
          <N4GardenerStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'n5' ? (
          <N5BirdhouseStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'n6' ? (
          <N6MiaSchoolStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'nf1' ? (
          <NF1UnderTheSeaInfo onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'nf2' ? (
          <NF2HowPlantsGrowInfo onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'nf3' ? (
          <NF3ThreeMissionsStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'nf4' ? (
          <NF4PaperBoatInfo onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'cs1' ? (
          <CS1RainyDayStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'cs2' ? (
          <CS2ZooStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'cs3' ? (
          <CS3CuriousExplorerStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'cs4' ? (
          <CS4KiteStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'cs5' ? (
          <CS5FloodedPlaygroundStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'cs6' ? (
          <CS6EmptyLunchboxStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'cs7' ? (
          <CS7OldTreeStory onNextPhase={() => switchPhase('simulation')} />
        ) : lesson.id === 'cs8' ? (
          <CS8ScienceMuseumStory onNextPhase={() => switchPhase('simulation')} />
        ) : (
          <StoryPhase lesson={lesson} onNextPhase={() => switchPhase('simulation')} />
        ))}

      {phase === 'simulation' &&
        (lesson.id === 'n1' ? (
          <N1StageBuilderSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'n2' ? (
          <N2CastingStudioSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'n3' ? (
          <N3StoryBlockDropSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'n4' ? (
          <N4UmbrellaCatchSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'n5' ? (
          <N5LockKeyEscapeSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'n6' ? (
          <N6MoodMaskStudioSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'nf1' ? (
          <NF1FactVaultExplorerSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'nf2' ? (
          <NF2FactBridgeSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'nf3' ? (
          <NF3MissionSpinnerSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'nf4' ? (
          <NF4RoboChefSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'cs1' ? (
          <CS1XRayDetectiveSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'cs2' ? (
          <CS2WhWheelRaceSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'cs3' ? (
          <CS3CodebreakerSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'cs4' ? (
          <CS4CrystalPredictorSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'cs5' ? (
          <CS5DominoChainSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'cs6' ? (
          <CS6CaseClosedSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'cs7' ? (
          <CS7HighlighterHuntSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : lesson.id === 'cs8' ? (
          <CS8SentenceBrickBuilderSim
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ) : (
          <SimulationPhase
            lesson={lesson}
            completedTaskIds={record.completedTaskIds}
            lessonCompleted={record.completed}
            hasNextLesson={hasNextLesson}
            nextLessonTitle={nextLessonTitle}
            onTaskSolved={onTaskSolved}
            onReturnToTopic={onBackToTopic}
            onNextLesson={onNextLesson}
          />
        ))}
    </div>
  );
};
