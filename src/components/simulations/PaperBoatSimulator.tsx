import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BoatBuilderSimTask } from '../../types/curriculum';
import { speech } from '../../utils/speech';

interface PaperBoatSimulatorProps {
  task: BoatBuilderSimTask;
  onSolved: () => void;
}

export const PaperBoatSimulator: React.FC<PaperBoatSimulatorProps> = ({ task, onSolved }) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number>(0);

  const step = task.steps[currentStepIdx];
  const allDone = completedSteps >= task.steps.length;

  const renderBoatStageSvg = () => {
    return (
      <svg viewBox="0 0 560 220" className="w-full" style={{ borderRadius: '16px', background: '#ECFEFF', border: '1.5px solid #BAE6FD' }}>
        <path d="M0 175 Q140 160 280 175 T560 175 L560 220 L0 220 Z" fill="#38BDF8" opacity="0.45" />
        {completedSteps === 0 && (
          <g transform="translate(185, 36)">
            <rect width="190" height="128" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
            <line x1="95" y1="0" x2="95" y2="128" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 5" />
            <text x="95" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" fill="#0F766E">
              Start: Flat Rectangular Paper
            </text>
          </g>
        )}
        {completedSteps === 1 && (
          <g transform="translate(185, 58)">
            <rect width="190" height="86" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
            <line x1="0" y1="4" x2="190" y2="4" stroke="#0F766E" strokeWidth="4" />
            <text x="95" y="114" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" fill="#0F766E">
              Step 1: Folded Neatly in Half
            </text>
          </g>
        )}
        {completedSteps === 2 && (
          <g transform="translate(185, 30)">
            <polygon points="95,12 10,108 180,108" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
            <rect x="10" y="108" width="170" height="22" fill="#E2E8F0" stroke="#0F766E" strokeWidth="2.5" />
            <text x="95" y="156" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" fill="#0F766E">
              Step 2: Triangle Peak Formed
            </text>
          </g>
        )}
        {completedSteps === 3 && (
          <g transform="translate(175, 34)">
            <polygon points="105,10 25,100 185,100" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
            <rect x="10" y="96" width="190" height="26" rx="4" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
            <text x="105" y="150" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" fill="#0F766E">
              Step 3: Paper Hat Shape Ready!
            </text>
          </g>
        )}
        {completedSteps >= 4 && (
          <g transform="translate(175, 36)">
            <polygon points="105,10 60,106 150,106" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3.5" />
            <polygon points="14,106 196,106 156,148 54,148" fill="#F8FAFC" stroke="#0F766E" strokeWidth="3.5" />
            <text x="105" y="172" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#1B7F3B">
              ⛵ Step 4 Complete: Crisp Floating Paper Boat!
            </text>
          </g>
        )}
      </svg>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {renderBoatStageSvg()}

      {!allDone && step ? (
        <div style={{ background: '#f8fafc', border: '1.5px solid var(--color-line)', borderRadius: '16px', padding: '16px' }}>
          <div className="eyebrow-pill" style={{ color: '#0f766e', background: '#ccfbf1' }}>
            Fold Step {step.stepNumber} of {task.steps.length}
          </div>
          <h4 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '12px' }}>{step.prompt}</h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {step.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="btn-option"
                onClick={() => {
                  if (opt.isCorrect) {
                    const nextCompleted = completedSteps + 1;
                    setCompletedSteps(nextCompleted);
                    setFeedback({ ok: true, msg: step.successCaption });
                    speech.speak(step.successCaption);
                    if (nextCompleted >= task.steps.length) {
                      onSolved();
                    } else {
                      setCurrentStepIdx((i) => i + 1);
                    }
                  } else {
                    setFeedback({ ok: false, msg: 'Oops! That fold will not make a boat. Try the other step!' });
                    speech.speak('Oops! Try the other fold.');
                  }
                }}
              >
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="feedback-banner feedback-banner--success" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CheckCircle2 size={22} />
          <div>
            <strong>Paper Boat Built!</strong> {task.explanation}
          </div>
        </div>
      )}

      {feedback && !allDone && (
        <div className={`feedback-banner ${feedback.ok ? 'feedback-banner--success' : 'feedback-banner--retry'}`}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
};
