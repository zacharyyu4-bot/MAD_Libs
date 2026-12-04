import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useThemeColors } from '../context/ThemeContext';
import { MicroAnimType, WordItem } from '../types/game';
import { DoodleIcon } from './DoodleIcon';

interface LegoBrickProps {
  word: WordItem;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isSpoken?: boolean;
  showZh?: boolean;
  displayText?: string;
  badge?: string;
  draggable?: boolean;
  onDragStartWord?: (word: WordItem) => void;
}

const MICRO_ANIM_VARIANTS: Record<
  MicroAnimType,
  { scale?: number[]; rotate?: number[]; y?: number[]; x?: number[] }
> = {
  bounce: { y: [0, -10, 0, -5, 0], scale: [1, 1.08, 0.96, 1.03, 1] },
  wiggle: { rotate: [0, -12, 12, -8, 6, 0] },
  spin: { rotate: [0, 360] },
  chomp: { scale: [1, 1.25, 0.85, 1.15, 1] },
  float: { y: [0, -8, 2, -5, 0] },
  pulse: { scale: [1, 1.18, 0.95, 1.1, 1] },
  shake: { x: [0, -5, 5, -4, 4, 0] },
  sparkle: { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] },
  zoom: { scale: [1, 1.32, 0.92, 1] },
};

export const LegoBrick: React.FC<LegoBrickProps> = ({
  word,
  onClick,
  size = 'md',
  isActive = false,
  isSpoken = false,
  showZh = true,
  displayText,
  badge,
  draggable = false,
  onDragStartWord,
}) => {
  const { getPosSwatch } = useThemeColors();
  const swatch = getPosSwatch(word.pos);
  const [animKey, setAnimKey] = useState(0);

  const handleClick = () => {
    setAnimKey((k) => k + 1);
    onClick?.();
  };

  const studCount = size === 'sm' ? 2 : size === 'lg' ? 4 : 3;
  const paddingClass =
    size === 'sm'
      ? 'px-2.5 py-1.5 text-sm'
      : size === 'lg'
      ? 'px-4 py-3 text-lg'
      : 'px-3 py-2 text-base';

  const iconSizeClass =
    size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7';

  return (
    <motion.button
      type="button"
      draggable={draggable}
      onDragStart={() => onDragStartWord?.(word)}
      onClick={handleClick}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ y: 2, scale: 0.97 }}
      animate={
        isSpoken
          ? { scale: [1, 1.12, 1.06], y: [0, -6, -3] }
          : { scale: 1, y: 0 }
      }
      transition={{ duration: 0.25 }}
      className="relative group select-none text-left focus:outline-none cursor-pointer"
    >
      {/* Top Lego Studs */}
      <div className="flex justify-center gap-2 px-2 -mb-1 relative z-10 pointer-events-none">
        {Array.from({ length: studCount }).map((_, idx) => (
          <div
            key={idx}
            className="h-2 w-4 rounded-t-md border-t border-x"
            style={{
              backgroundColor: swatch.stud,
              borderColor: swatch.border,
            }}
          />
        ))}
      </div>

      {/* Brick Body */}
      <div
        className={`relative rounded-xl border-2 lego-brick-shadow flex items-center gap-2 transition-all ${paddingClass} ${
          isSpoken ? 'ring-4 ring-yellow-300 brightness-110' : ''
        } ${isActive ? 'ring-3 ring-slate-900/70' : ''}`}
        style={{
          backgroundColor: swatch.bg,
          borderColor: swatch.border,
          color: swatch.onBgText,
        }}
      >
        {/* Hand-Drawn Line-Art Icon with Micro-Animation */}
        <motion.span
          key={animKey}
          animate={animKey > 0 ? MICRO_ANIM_VARIANTS[word.microAnim] : undefined}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center justify-center shrink-0 bg-white/90 text-slate-900 rounded-lg p-1 shadow-2xs"
        >
          <DoodleIcon word={word} variant="brick" className={iconSizeClass} />
        </motion.span>

        <div className="leading-tight">
          <div className="font-bold tracking-wide flex items-center gap-1">
            <span>{displayText ?? word.text}</span>
            {badge && (
              <span className="text-[11px] bg-white/25 px-1.5 py-0.5 rounded-full font-extrabold">
                {badge}
              </span>
            )}
          </div>
          {showZh && (
            <div className="text-[11px] opacity-90 font-medium">{word.zh}</div>
          )}
        </div>
      </div>
    </motion.button>
  );
};
