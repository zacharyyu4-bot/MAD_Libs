import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Sparkles, X, Keyboard } from 'lucide-react';
import { useThemeColors } from '../context/ThemeContext';
import { POS_META } from '../data/colors';
import { CoachFixAction, GrammarCoachTip } from '../engine/grammar';
import {
  DeterminerChoice,
  DifficultyLevel,
  PosType,
  SentenceDraft,
  SlotKey,
  VerbFormChoice,
  WordItem,
} from '../types/game';
import { LegoBrick } from './LegoBrick';
import { createCustomWord } from '../engine/wordImport';

interface SentenceSlotsProps {
  draft: SentenceDraft;
  difficulty: DifficultyLevel;
  activeSlot: SlotKey | null;
  spokenSlotKey?: SlotKey | null;
  onSelectSlot: (slot: SlotKey) => void;
  onClearSlot: (slot: SlotKey) => void;
  onDropWord: (slot: SlotKey, word: WordItem) => void;
  onTypedWord?: (slot: SlotKey, word: WordItem) => void;
  verbDisplayText?: string;
  verbMagicBadge?: string;
  /** Lv.3 determiner choice */
  determiner?: DeterminerChoice;
  onChangeDeterminer?: (d: DeterminerChoice) => void;
  /** Lv.3 verb tense choice */
  verbForm?: VerbFormChoice;
  onChangeVerbForm?: (v: VerbFormChoice) => void;
  /** Lv.3 Grammar Coach tips */
  coachTips?: GrammarCoachTip[];
  onApplyCoachFix?: (action: CoachFixAction) => void;
}

export function slotKeyToPos(slot: SlotKey): PosType {
  if (slot === 'subjectAdj' || slot === 'nounAdj') return 'adjective';
  if (slot === 'subjectDet') return 'determiner';
  return slot;
}

export const SentenceSlots: React.FC<SentenceSlotsProps> = ({
  draft,
  difficulty,
  activeSlot,
  spokenSlotKey,
  onSelectSlot,
  onClearSlot,
  onDropWord,
  onTypedWord,
  verbDisplayText,
  verbMagicBadge,
  determiner = 'the',
  onChangeDeterminer,
  verbForm = 'present_s',
  onChangeVerbForm,
  coachTips = [],
  onApplyCoachFix,
}) => {
  const { getPosSwatch } = useThemeColors();
  const [typingSlot, setTypingSlot] = useState<SlotKey | null>(null);
  const [typedValue, setTypedValue] = useState('');

  const handleTypingSubmit = (e: React.FormEvent, slot: SlotKey) => {
    e.preventDefault();
    const clean = typedValue.trim();
    if (!clean) return;
    const pos = slotKeyToPos(slot);
    const custom = createCustomWord({ text: clean, zh: '自訂', pos });
    onTypedWord?.(slot, custom);
    setTypedValue('');
    setTypingSlot(null);
  };

  const renderSlotBox = (
    slot: SlotKey,
    compact = false,
    customDisplay?: string,
    badge?: string
  ) => {
    const pos = slotKeyToPos(slot);
    const swatch = getPosSwatch(pos);
    const meta = POS_META[pos];
    const word = draft[slot];
    const isSelected = activeSlot === slot;
    const isSpoken = spokenSlotKey === slot;

    return (
      <div
        key={slot}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const raw = e.dataTransfer.getData('application/json');
          if (raw) {
            try {
              const dropped = JSON.parse(raw) as WordItem;
              const isSubjectNounShared =
                (pos === 'subject' || pos === 'noun') &&
                (dropped.pos === 'subject' || dropped.pos === 'noun' || dropped.pos === 'pronoun');
              if (dropped.pos === pos || isSubjectNounShared) {
                onDropWord(slot, dropped);
              }
            } catch {
              // ignore invalid drag payload
            }
          }
        }}
        className="relative flex flex-col items-center"
      >
        {word ? (
          <div className="relative group">
            <LegoBrick
              word={word}
              size={compact ? 'sm' : 'md'}
              isActive={isSelected}
              isSpoken={isSpoken}
              displayText={customDisplay ?? word.text}
              badge={badge}
              onClick={() => onSelectSlot(slot)}
            />
            <button
              type="button"
              title="移除積木"
              onClick={(e) => {
                e.stopPropagation();
                onClearSlot(slot);
              }}
              className="absolute -top-1 -right-2 w-6 h-6 rounded-full bg-slate-800 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow cursor-pointer z-20"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelectSlot(slot)}
            className={`rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer ${
              compact ? 'px-3 py-2 min-w-[82px]' : 'px-4 py-3 min-w-[114px]'
            } ${isSelected ? 'ring-4 ring-amber-400/70 scale-105' : ''}`}
            style={{
              backgroundColor: swatch.softBg,
              borderColor: isSelected ? swatch.bg : swatch.softBorder,
              color: swatch.text,
            }}
          >
            <span className="text-xs font-extrabold uppercase tracking-wider opacity-80">
              {meta.enLabel}
            </span>
            <span className="font-bold text-sm flex items-center gap-1 mt-0.5">
              <Plus className="w-3.5 h-3.5" />
              {meta.label}
            </span>
          </motion.button>
        )}

        {/* Level 3 Free-Typing Input Trigger */}
        {difficulty === 3 && (
          <div className="mt-1.5">
            {typingSlot === slot ? (
              <form
                onSubmit={(e) => handleTypingSubmit(e, slot)}
                className="flex items-center gap-1"
              >
                <input
                  autoFocus
                  value={typedValue}
                  onChange={(e) => setTypedValue(e.target.value)}
                  placeholder={`輸入${meta.label}...`}
                  className="w-28 text-xs px-2 py-1 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="submit"
                  className="text-xs px-2 py-1 rounded-lg bg-slate-800 text-white font-bold cursor-pointer"
                >
                  OK
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setTypingSlot(slot);
                  setTypedValue('');
                }}
                className="text-[11px] text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
              >
                <Keyboard className="w-3 h-3" />
                自己打字
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full bg-white/90 rounded-3xl border-2 border-amber-200/90 p-4 md:p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
        {/* SUBJECT GROUP: Lv.1 = WHO/PRON; Lv.2 & Lv.3 = DET + ADJ + WHO/PRON */}
        <div className="flex flex-col items-center gap-1.5 bg-slate-50/90 p-2 rounded-2xl border border-slate-200/80">
          {difficulty === 3 && !draft.subjectDet && (
            <div className="flex items-center gap-1 text-[11px]">
              <span className="text-slate-400 font-bold">快速開頭：</span>
              {(
                [
                  { id: 'the', label: 'The' },
                  { id: 'a', label: 'A' },
                  { id: 'an', label: 'An' },
                  { id: 'my', label: 'My' },
                  { id: 'none', label: '不加' },
                ] as Array<{ id: DeterminerChoice; label: string }>
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onChangeDeterminer?.(d.id)}
                  className={`px-1.5 py-0.5 rounded-md font-bold cursor-pointer ${
                    determiner === d.id
                      ? 'bg-slate-800 text-white'
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-end gap-1.5">
            {difficulty >= 2 && (
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-slate-400 mb-0.5">
                  限定詞
                </span>
                {renderSlotBox('subjectDet', true)}
              </div>
            )}
            {difficulty >= 2 && (
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-slate-400 mb-0.5">
                  形容詞
                </span>
                {renderSlotBox('subjectAdj', true)}
              </div>
            )}
            {renderSlotBox('subject')}
          </div>
        </div>

        {/* VERB GROUP: Lv.1~Lv.3 = AUX (optional) + VERB (+ Lv.3 Tense Selector) */}
        <div className="flex flex-col items-center gap-1.5 bg-slate-50/90 p-2 rounded-2xl border border-slate-200/80">
          <div className="flex items-end gap-1.5">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-slate-400 mb-0.5">
                助動詞/Be
              </span>
              {renderSlotBox('auxiliary', true)}
            </div>
            {renderSlotBox('verb', false, verbDisplayText, verbMagicBadge)}
          </div>
          {difficulty === 3 && draft.verb && (
            <div className="flex flex-wrap items-center justify-center gap-1 bg-amber-50 border border-amber-200 rounded-xl px-2 py-1 text-[11px]">
              <span className="text-amber-900 font-bold">時態：</span>
              {(
                [
                  { id: 'base', label: '原形' },
                  { id: 'present_s', label: '現在 +s' },
                  { id: 'past', label: '過去式' },
                  { id: 'future', label: '未來 will' },
                ] as Array<{ id: VerbFormChoice; label: string }>
              ).map((vf) => (
                <button
                  key={vf.id}
                  type="button"
                  onClick={() => onChangeVerbForm?.(vf.id)}
                  className={`px-1.5 py-0.5 rounded-md font-bold cursor-pointer transition ${
                    verbForm === vf.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white text-slate-600 border border-amber-200'
                  }`}
                >
                  {vf.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* NOUN / OBJECT GROUP */}
        <div className="flex items-end gap-1.5 bg-slate-50/90 p-2 rounded-2xl border border-slate-200/80">
          {difficulty >= 2 && (
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-slate-400 mb-0.5">
                形容詞
              </span>
              {renderSlotBox('nounAdj', true)}
            </div>
          )}
          {renderSlotBox('noun')}
        </div>

        {/* EXTENSIONS: Lv.2 = Place & Time; Lv.3 = Conjunction, Adverb, Preposition, Place & Time */}
        <AnimatePresence>
          {difficulty >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-wrap items-center justify-center gap-2 pl-2 border-l-2 border-dashed border-slate-200"
            >
              {difficulty === 3 && renderSlotBox('conjunction', true)}
              {difficulty === 3 && renderSlotBox('adverb', true)}
              {difficulty === 3 && renderSlotBox('preposition', true)}
              {renderSlotBox('place', true)}
              {renderSlotBox('time', true)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lv.3 Friendly Grammar Coach Tips with 1-click fix buttons */}
      {difficulty === 3 && coachTips.length > 0 && (
        <div className="mt-3 space-y-1.5">
          {coachTips.map((tip) => (
            <div
              key={tip.id}
              className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-amber-950 bg-amber-50 border border-amber-300 rounded-xl py-2 px-3"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                {tip.message}
              </span>
              {tip.fixLabel && tip.fixAction && (
                <button
                  type="button"
                  onClick={() => onApplyCoachFix?.(tip.fixAction!)}
                  className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs cursor-pointer shrink-0"
                >
                  {tip.fixLabel}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
