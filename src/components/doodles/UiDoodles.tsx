import React from 'react';
import { PosType, VoicePersona } from '../../types/game';

/** Hand-drawn thick-marker SVG icons for all 12 POS categories (zero emoji!) */
export const PosDoodleIcon: React.FC<{ pos: PosType; className?: string }> = ({
  pos,
  className = 'w-4 h-4',
}) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {pos === 'subject' && (
        <>
          <circle cx="16" cy="11" r="5" />
          <path d="M8 27 C8 20, 24 20, 24 27" />
          <path d="M11 8 L9 4 M21 8 L23 4" />
        </>
      )}
      {pos === 'verb' && (
        <path d="M18 4 L8 18 L16 18 L14 28 L24 14 L16 14 Z" />
      )}
      {pos === 'noun' && (
        <>
          <rect x="6" y="10" width="20" height="16" rx="3" />
          <path d="M6 16 L26 16 M16 10 L16 26" />
          <path d="M16 10 C12 4, 9 7, 13 10 M16 10 C20 4, 23 7, 19 10" />
        </>
      )}
      {pos === 'adjective' && (
        <path d="M16 4 L19 13 L28 16 L19 19 L16 28 L13 19 L4 16 L13 13 Z" />
      )}
      {pos === 'conjunction' && (
        <>
          <rect x="4" y="11" width="12" height="10" rx="5" />
          <rect x="16" y="11" width="12" height="10" rx="5" />
        </>
      )}
      {pos === 'adverb' && (
        <>
          <path d="M5 11 L21 11 C25 11, 25 6, 21 6" />
          <path d="M5 17 L26 17" />
          <path d="M8 23 L20 23 C24 23, 24 27, 20 27" />
        </>
      )}
      {pos === 'preposition' && (
        <>
          <rect x="9" y="16" width="14" height="11" rx="2" />
          <circle cx="16" cy="9" r="4" />
        </>
      )}
      {pos === 'place' && (
        <>
          <path d="M16 28 C16 28, 7 19, 7 13 C7 8, 11 4, 16 4 C21 4, 25 8, 25 13 C25 19, 16 28, 16 28 Z" />
          <circle cx="16" cy="13" r="3" />
        </>
      )}
      {pos === 'time' && (
        <>
          <circle cx="16" cy="16" r="11" />
          <path d="M16 10 L16 16 L21 19" />
        </>
      )}
      {pos === 'pronoun' && (
        <>
          <circle cx="16" cy="10" r="5" />
          <path d="M7 27 C7 21, 25 21, 25 27" />
        </>
      )}
      {pos === 'auxiliary' && (
        <>
          <circle cx="16" cy="16" r="5" />
          <path d="M16 4 L16 8 M16 24 L16 28 M4 16 L8 16 M24 16 L28 16 M8 8 L11 11 M21 21 L24 24 M24 8 L21 11 M11 21 L8 24" />
        </>
      )}
      {pos === 'determiner' && (
        <>
          <path d="M9 10 L13 7 L13 24 M9 24 L17 24" />
          <path d="M21 11 C21 8, 26 8, 26 12 C26 15, 21 18, 21 23 L27 23" />
        </>
      )}
    </svg>
  );
};

/** Hand-drawn thick-marker voice persona icon (Kid / Woman / Man) */
export const VoiceDoodleIcon: React.FC<{ persona: VoicePersona; className?: string }> = ({
  persona,
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="16" cy="17" r="10" />
    <circle cx="13" cy="16" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="19" cy="16" r="1.2" fill="currentColor" stroke="none" />
    <path d="M13 21 Q16 24 19 21" />
    {persona === 'kid' && <path d="M14 7 Q16 3 19 6" />}
    {persona === 'female' && <path d="M6 17 C5 10, 10 5, 16 5 C22 5, 27 10, 26 17" />}
    {persona === 'male' && <path d="M8 12 L12 8 L16 10 L20 8 L24 12" />}
  </svg>
);

/** Hand-drawn Lego brick brand logo */
export const LegoLogoDoodle: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="8" y="6" width="7" height="5" rx="1.5" />
    <rect x="21" y="6" width="7" height="5" rx="1.5" />
    <rect x="4" y="11" width="28" height="19" rx="4" />
    <circle cx="13" cy="19" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="23" cy="19" r="1.6" fill="currentColor" stroke="none" />
    <path d="M14 24 Q18 27 22 24" />
  </svg>
);
