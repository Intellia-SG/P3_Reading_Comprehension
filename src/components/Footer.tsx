import React from 'react';

/** Standalone module footer displaying privacy-safe local progress notice. */
export const Footer: React.FC = () => {
  return (
    <footer className="aeis-footer" aria-label="Module footer">
      <p>
        <strong>Intellia360 Primary 3 English · Reading Comprehension</strong> (Standalone Learning Module)
      </p>
      <p>Progress stays safely in your browser only — no sign-in or personal data is collected.</p>
    </footer>
  );
};
