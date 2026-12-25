import React, { useEffect } from 'react';
import { RotateCcw, X } from 'lucide-react';

interface ResetConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ResetConfirmModal: React.FC<ResetConfirmModalProps> = ({
  open,
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="reset-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      onClick={onCancel}
    >
      <div className="reset-modal-card animate-pop" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="reset-modal-close"
          onClick={onCancel}
          aria-label="Close reset dialog"
        >
          <X size={18} />
        </button>

        <div className="reset-modal-icon" aria-hidden="true">
          <RotateCcw size={24} />
        </div>

        <h2 id="reset-modal-title" className="reset-modal-title">
          {title}
        </h2>
        <p className="reset-modal-desc">{description}</p>

        <div className="reset-modal-actions">
          <button type="button" className="btn-outline" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="reset-modal-confirm-btn" onClick={onConfirm}>
            <RotateCcw size={16} />
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
