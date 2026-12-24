import React from 'react';
import { ArrowRight, Play, Sparkles, Volume2 } from 'lucide-react';
import { ProgressMap, Topic } from '../types/curriculum';
import { ALL_LESSONS } from '../data/lessons';
import { getLessonRecord } from '../utils/storage';
import { speech } from '../utils/speech';
import { HeroIllustration } from './illustrations/HeroIllustration';
import { PipMascot } from './illustrations/PipMascot';

interface HomeViewProps {
  topics: Topic[];
  progress: ProgressMap;
  onStartLearning: () => void;
}

const SYLLABUS_HIGHLIGHTS = [
  { num: 1, title: 'Short Stories, Characters & Settings', color: '#6a3cf0', tint: '#f3efff' },
  { num: 2, title: 'Sequences, Main Ideas & Solutions', color: '#6a3cf0', tint: '#f3efff' },
  { num: 3, title: 'Character Feelings & Motivations', color: '#be185d', tint: '#fdf2f8' },
  { num: 4, title: 'Informational Passages & Real Facts', color: '#0f766e', tint: '#ecfdf5' },
  { num: 5, title: 'Author Purpose & Step-by-Step Guides', color: '#0f766e', tint: '#ecfdf5' },
  { num: 6, title: 'Literal, Inferential, WH & Evidence Skills', color: '#1f5fbf', tint: '#eff6ff' },
];

export const HomeView: React.FC<HomeViewProps> = ({
  topics,
  progress,
  onStartLearning,
}) => {
  const totalCompleted = ALL_LESSONS.filter((l) => getLessonRecord(progress, l.id).completed).length;

  const handleListenOverview = () => {
    const text = topics.map((t) => `Topic ${t.number}: ${t.title}.`).join(' ');
    speech.speak(
      `Welcome to Primary 3 Reading Comprehension. Click Start Learning to explore three main topics: ${text}`
    );
  };

  const handleListenPip = () => {
    speech.speak(
      'Hoo-hoo! Welcome to Primary 3 Reading Comprehension! Press Start Learning to choose from the three main topics, then pick a lesson to start!'
    );
  };

  return (
    <div className="home-shell-card animate-pop">
      <div className="card-hero-band">
        <div className="hero-pill-tag">
          <Sparkles size={14} />
          <span>AEIS PREPARATION · PRIMARY 3 ENGLISH</span>
        </div>
        <h1 className="screen-title">Reading Comprehension</h1>
        <p className="hero-subtitle">
          Master narrative stories, non-fiction passages, and essential P3 comprehension skills through interactive visual simulations.
        </p>
      </div>

      <div className="home-body">
        <div className="hero-illustration-wrap">
          <HeroIllustration />
        </div>

        <div className="cta-center-row">
          <button type="button" className="btn-main btn-main--hero" onClick={onStartLearning}>
            <Play size={20} fill="currentColor" />
            <span>Start Learning</span>
            <ArrowRight size={20} />
          </button>
          <span className="progress-summary-pill">
            ✨ {totalCompleted} / {ALL_LESSONS.length} Lessons Completed · 3 Main Topics
          </span>
        </div>

        <div className="gradient-frame">
          <div className="gradient-frame-inner">
            <div className="section-header-row">
              <div>
                <div className="eyebrow-pill">
                  <Sparkles size={12} />
                  <span>AEIS PRIMARY 3 SYLLABUS · 18 LESSONS</span>
                </div>
                <h2 style={{ fontSize: '24px', fontWeight: 800 }}>What You Will Learn</h2>
              </div>

              <button type="button" className="btn-listen" onClick={handleListenOverview}>
                <Volume2 size={16} />
                <span>Listen to Overview</span>
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '12px',
              }}
            >
              {SYLLABUS_HIGHLIGHTS.map((item) => (
                <div
                  key={item.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '13px 15px',
                    borderRadius: '15px',
                    border: '1.5px solid var(--color-line)',
                    borderLeft: `5px solid ${item.color}`,
                    background: `linear-gradient(135deg, rgba(255,255,255,0.98) 0%, ${item.tint} 100%)`,
                  }}
                >
                  <span
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '999px',
                      background: item.color,
                      color: '#ffffff',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '13.5px',
                      fontWeight: 800,
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {item.num}
                  </span>
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 700, color: 'var(--color-ink)' }}>
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mascot-callout">
          <PipMascot size={64} mood="happy" />
          <p className="mascot-callout-text">
            “Hoo-hoo! Ready to become a sharp P3 reader? Press Start Learning above to open the 3 main topics and explore every lesson’s Introduction, Story, and Simulation!”
          </p>
          <button type="button" className="btn-listen" onClick={handleListenPip}>
            <Volume2 size={16} />
            <span>Listen to Pip</span>
          </button>
        </div>
      </div>
    </div>
  );
};
