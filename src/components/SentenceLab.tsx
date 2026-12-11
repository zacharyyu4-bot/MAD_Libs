import React, { useMemo, useState } from 'react';
import { Play, Shuffle, Trash2, Volume2, Sparkles } from 'lucide-react';
import { useThemeColors } from '../context/ThemeContext';
import { getWordTags, POS_META, POS_ORDER } from '../data/colors';
import { buildRenderedSentence, CoachFixAction } from '../engine/grammar';
import {
  playActionSound,
  playMagicSound,
  playPopSound,
  playSnapSound,
  speakSentence,
  speakWord,
  stopSpeech,
} from '../engine/speech';
import {
  DeterminerChoice,
  DifficultyLevel,
  PosType,
  SentenceDraft,
  SlotKey,
  SpeechSpeed,
  SubTagMap,
  VerbFormChoice,
  VoicePersona,
  WordItem,
} from '../types/game';
import { AnimationStage } from './AnimationStage';
import { PosDoodleIcon } from './doodles/UiDoodles';
import { LegoBrick } from './LegoBrick';
import { SentenceSlots, slotKeyToPos } from './SentenceSlots';
import { SubTagBar } from './SubTagBar';

interface SentenceLabProps {
  words: WordItem[];
  subTags: SubTagMap;
  onAddSubTag: (pos: PosType, tag: string) => void;
  onReorderSubTag?: (pos: PosType, tag: string, direction: 'left' | 'right') => void;
  onRenameSubTag?: (pos: PosType, oldTag: string, newTag: string) => void;
  onDeleteSubTag?: (pos: PosType, tag: string) => void;
  difficulty: DifficultyLevel;
  speechSpeed: SpeechSpeed;
  voicePersona: VoicePersona;
}

export const SentenceLab: React.FC<SentenceLabProps> = ({
  words,
  subTags,
  onAddSubTag,
  onReorderSubTag,
  onRenameSubTag,
  onDeleteSubTag,
  difficulty,
  speechSpeed,
  voicePersona,
}) => {
  const { getPosSwatch } = useThemeColors();

  // Clean empty canvas on start (no hardcoded A/An template!)
  const [draft, setDraft] = useState<SentenceDraft>({});

  const [activeSlot, setActiveSlot] = useState<SlotKey>('subject');
  const [selectedTrayPos, setSelectedTrayPos] = useState<PosType>('subject');
  const [activeSubTag, setActiveSubTag] = useState<string>('ALL');
  const [determiner, setDeterminer] = useState<DeterminerChoice>('the');
  const [verbForm, setVerbForm] = useState<VerbFormChoice>('present_s');
  const [playCount, setPlayCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTokenIdx, setActiveTokenIdx] = useState(-1);

  const visiblePosTabs: PosType[] =
    difficulty === 1
      ? ['subject', 'pronoun', 'auxiliary', 'verb', 'noun']
      : difficulty === 2
      ? ['subject', 'pronoun', 'determiner', 'adjective', 'auxiliary', 'verb', 'noun', 'place', 'time']
      : POS_ORDER;

  const activePos: PosType = selectedTrayPos;

  // Ensure activeSlot & selectedTrayPos stay valid when switching difficulty down
  React.useEffect(() => {
    if (!visiblePosTabs.includes(selectedTrayPos)) {
      setSelectedTrayPos('subject');
      setActiveSlot('subject');
    }
  }, [difficulty]);

  // Sticky sub-tag: stay on the last selected sub-tag when switching POS tabs (fallback to 'ALL' only if missing)
  React.useEffect(() => {
    if (activeSubTag === 'ALL') return;
    const available = subTags[activePos] || [];
    if (!available.includes(activeSubTag)) {
      setActiveSubTag('ALL');
    }
  }, [activePos, subTags]);

  // Subject & Noun share the exact same combined word pool so kids can create hilarious sentences!
  const posWords = useMemo(() => {
    if (activePos === 'subject' || activePos === 'noun') {
      const seen = new Set<string>();
      return words.filter((w) => {
        if (w.pos !== 'subject' && w.pos !== 'noun') return false;
        const key = w.text.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    return words.filter((w) => w.pos === activePos);
  }, [words, activePos]);

  const subTagCounts = useMemo(() => {
    const map: Record<string, number> = {};
    posWords.forEach((w) => {
      getWordTags(w).forEach((t) => {
        map[t] = (map[t] || 0) + 1;
      });
    });
    return map;
  }, [posWords]);

  const filteredWords = useMemo(
    () =>
      activeSubTag === 'ALL'
        ? posWords
        : posWords.filter((w) => getWordTags(w).includes(activeSubTag)),
    [posWords, activeSubTag]
  );

  // Respect strict Lv.1 / Lv.2 / Lv.3 open slots
  const effectiveDraft: SentenceDraft = useMemo(() => {
    if (difficulty === 1) {
      return {
        subject: draft.subject,
        auxiliary: draft.auxiliary,
        verb: draft.verb,
        noun: draft.noun,
      };
    }
    if (difficulty === 2) {
      return {
        subjectDet: draft.subjectDet,
        subjectAdj: draft.subjectAdj,
        subject: draft.subject,
        auxiliary: draft.auxiliary,
        verb: draft.verb,
        nounAdj: draft.nounAdj,
        noun: draft.noun,
        place: draft.place,
        time: draft.time,
      };
    }
    return draft;
  }, [draft, difficulty]);

  const rendered = useMemo(
    () =>
      buildRenderedSentence(effectiveDraft, {
        difficulty,
        determiner,
        verbForm,
      }),
    [effectiveDraft, difficulty, determiner, verbForm]
  );

  const handleApplyCoachFix = (action: CoachFixAction) => {
    playMagicSound();
    if (action.type === 'setVerbForm') {
      setVerbForm(action.value);
    } else if (action.type === 'setDeterminer') {
      setDeterminer(action.value);
    }
  };

  const spokenSlotKey: SlotKey | null =
    activeTokenIdx >= 0 ? rendered.tokens[activeTokenIdx]?.slotKey ?? null : null;

  const advanceSlot = (filledSlot: SlotKey) => {
    const order: SlotKey[] =
      difficulty === 1
        ? ['subject', 'verb', 'noun']
        : ['subject', 'verb', 'noun', 'subjectAdj', 'nounAdj', 'place', 'time'];
    const idx = order.indexOf(filledSlot);
    if (idx >= 0 && idx < order.length - 1) {
      const next = order[idx + 1];
      if (!draft[next]) {
        setActiveSlot(next);
      }
    }
  };

  const handlePickWord = (word: WordItem) => {
    playSnapSound();
    speakWord(word.text, speechSpeed, voicePersona);

    // Determiner snaps directly into subjectDet slot (Lv.2 & Lv.3)
    if (word.pos === 'determiner') {
      setDraft((prev) => ({ ...prev, subjectDet: word }));
      advanceSlot('subjectDet');
      return;
    }

    // Auxiliary / Be verb snaps directly into auxiliary slot (Lv.1~Lv.3)
    if (word.pos === 'auxiliary') {
      setDraft((prev) => ({ ...prev, auxiliary: word }));
      advanceSlot('auxiliary');
      return;
    }

    // Pronoun snaps into Subject or Noun slot
    if (word.pos === 'pronoun') {
      const target: SlotKey = activeSlot === 'noun' ? 'noun' : 'subject';
      setDraft((prev) => ({ ...prev, [target]: { ...word, properNoun: true } }));
      advanceSlot(target);
      return;
    }

    // Subject & Noun share the same pool — snap into whichever of subject/noun is active!
    if (word.pos === 'subject' || word.pos === 'noun') {
      const targetSlot: SlotKey =
        activeSlot === 'noun' || selectedTrayPos === 'noun' ? 'noun' : 'subject';
      setDraft((prev) => ({ ...prev, [targetSlot]: word }));
      advanceSlot(targetSlot);
      return;
    }

    const targetSlot: SlotKey =
      slotKeyToPos(activeSlot) === word.pos
        ? activeSlot
        : word.pos === 'adjective'
        ? 'subjectAdj'
        : (word.pos as SlotKey);
    setDraft((prev) => ({ ...prev, [targetSlot]: word }));
    advanceSlot(targetSlot);
  };

  const handleDropWord = (slot: SlotKey, word: WordItem) => {
    playSnapSound();
    speakWord(word.text, speechSpeed, voicePersona);
    setDraft((prev) => ({ ...prev, [slot]: word }));
    setActiveSlot(slot);
  };

  const handleClearSlot = (slot: SlotKey) => {
    playPopSound();
    setDraft((prev) => ({ ...prev, [slot]: null }));
    setActiveSlot(slot);
  };

  const handlePlaySentence = () => {
    if (!rendered.tokens.length) return;
    setPlayCount((c) => c + 1);
    setIsPlaying(true);
    playActionSound(effectiveDraft.verb?.verbAction);
    speakSentence(
      rendered.tokens,
      speechSpeed,
      voicePersona,
      (idx) => setActiveTokenIdx(idx),
      () => {
        setActiveTokenIdx(-1);
        window.setTimeout(() => setIsPlaying(false), 350);
      }
    );
  };

  const handleRandomSentence = () => {
    const pick = (pos: PosType) => {
      const pool = words.filter((w) => w.pos === pos);
      return pool[Math.floor(Math.random() * pool.length)] || null;
    };
    const randomTime = difficulty >= 2 && Math.random() > 0.3 ? pick('time') : null;
    const nextDraft: SentenceDraft = {
      subject: pick('subject'),
      verb: pick('verb'),
      noun: pick('noun'),
      subjectAdj: difficulty >= 2 ? pick('adjective') : null,
      nounAdj: difficulty >= 2 && Math.random() > 0.4 ? pick('adjective') : null,
      adverb: difficulty === 3 && Math.random() > 0.35 ? pick('adverb') : null,
      preposition: difficulty === 3 && Math.random() > 0.5 ? pick('preposition') : null,
      place: difficulty >= 2 ? pick('place') : null,
      time: randomTime,
    };
    const nextVerbForm: VerbFormChoice =
      randomTime?.tense === 'past'
        ? 'past'
        : randomTime?.tense === 'future'
        ? 'future'
        : 'present_s';
    setDraft(nextDraft);
    setVerbForm(nextVerbForm);
    playMagicSound();

    // Auto-play the new random funny sentence!
    const nextRendered = buildRenderedSentence(nextDraft, {
      difficulty,
      determiner,
      verbForm: nextVerbForm,
    });
    setPlayCount((c) => c + 1);
    setIsPlaying(true);
    speakSentence(
      nextRendered.tokens,
      speechSpeed,
      voicePersona,
      (idx) => setActiveTokenIdx(idx),
      () => {
        setActiveTokenIdx(-1);
        window.setTimeout(() => setIsPlaying(false), 350);
      }
    );
  };

  const handleClearAll = () => {
    stopSpeech();
    setIsPlaying(false);
    setActiveTokenIdx(-1);
    setDraft({});
    setActiveSlot('subject');
  };

  const handleTabClick = (pos: PosType) => {
    playPopSound();
    setSelectedTrayPos(pos);
    if (pos === 'adjective') {
      setActiveSlot(activeSlot === 'nounAdj' ? 'nounAdj' : 'subjectAdj');
    } else if (pos === 'determiner') {
      setActiveSlot('subjectDet');
    } else if (pos === 'pronoun') {
      setActiveSlot(activeSlot === 'noun' ? 'noun' : 'subject');
    } else if (
      pos === 'subject' ||
      pos === 'auxiliary' ||
      pos === 'verb' ||
      pos === 'noun' ||
      pos === 'conjunction' ||
      pos === 'adverb' ||
      pos === 'preposition' ||
      pos === 'place' ||
      pos === 'time'
    ) {
      setActiveSlot(pos);
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. Interactive Combined Animation Stage */}
      <AnimationStage
        draft={effectiveDraft}
        playCount={playCount}
        isPlaying={isPlaying}
        caption={rendered.fullText || '請拼出你的第一個英文積木句子！'}
      />

      {/* 2. Karaoke Color-Coded Sentence Preview + Controls */}
      <div className="bg-white rounded-2xl border-2 border-slate-200/80 p-3.5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 min-h-[38px]">
          {rendered.tokens.length === 0 ? (
            <span className="text-slate-400 text-sm font-medium">
              點擊下方積木開始造句...
            </span>
          ) : (
            <>
              {rendered.tokens.map((tok, i) => {
                const isSpeakingThis = i === activeTokenIdx;
                const posSwatch =
                  tok.pos && tok.pos !== 'article' && tok.pos !== 'prefix' && tok.pos !== 'punctuation'
                    ? getPosSwatch(tok.pos)
                    : null;
                return (
                  <span
                    key={tok.id}
                    title={tok.magicReason}
                    className={`px-2.5 py-1 rounded-xl font-bold text-base md:text-lg transition-all ${
                      isSpeakingThis ? 'scale-110 ring-3 ring-yellow-300 shadow-md' : ''
                    } ${tok.magicChanged && difficulty >= 2 ? 'underline decoration-wavy decoration-amber-400' : ''}`}
                    style={
                      posSwatch
                        ? {
                            backgroundColor: posSwatch.softBg,
                            color: posSwatch.text,
                            border: `2px solid ${posSwatch.softBorder}`,
                          }
                        : {
                            backgroundColor: '#F1F5F9',
                            color: '#334155',
                          }
                    }
                  >
                    {tok.text}
                  </span>
                );
              })}
              <span className="font-black text-xl text-slate-500">.</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={!rendered.tokens.length}
            onClick={handlePlaySentence}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white font-extrabold shadow-md active:translate-y-0.5 transition cursor-pointer"
          >
            {isPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <Play className="w-5 h-5 fill-current" />}
            唸出＋演動畫
          </button>

          <button
            type="button"
            onClick={handleRandomSentence}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold shadow-md active:translate-y-0.5 transition cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            隨機爆笑
          </button>

          <button
            type="button"
            onClick={handleClearAll}
            title="清空全部"
            className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Grammar Magic Notes (Lv2 & Lv3) */}
      {difficulty >= 2 && rendered.magicNotes.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {rendered.magicNotes.map((note, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              {note}
            </span>
          ))}
        </div>
      )}

      {/* 3. Lego Sentence Slots */}
      <SentenceSlots
        draft={effectiveDraft}
        difficulty={difficulty}
        activeSlot={activeSlot}
        spokenSlotKey={spokenSlotKey}
        onSelectSlot={(slot) => {
          playPopSound();
          setActiveSlot(slot);
          setSelectedTrayPos(slotKeyToPos(slot));
        }}
        onClearSlot={handleClearSlot}
        onDropWord={handleDropWord}
        onTypedWord={(slot, word) => handleDropWord(slot, word)}
        verbDisplayText={rendered.verbDisplayText}
        verbMagicBadge={rendered.verbBadge}
        determiner={determiner}
        onChangeDeterminer={setDeterminer}
        verbForm={verbForm}
        onChangeVerbForm={setVerbForm}
        coachTips={rendered.coachTips}
        onApplyCoachFix={handleApplyCoachFix}
      />

      {/* 4. Color-Coded Lego Brick Tray */}
      <div className="bg-white/95 rounded-3xl border-2 border-slate-200 p-4 shadow-sm">
        {/* 8 Main POS Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          {visiblePosTabs.map((pos) => {
            const swatch = getPosSwatch(pos);
            const meta = POS_META[pos];
            const isTabActive = activePos === pos;
            return (
              <button
                key={pos}
                type="button"
                onClick={() => handleTabClick(pos)}
                className={`px-3 py-1.5 rounded-2xl font-extrabold text-xs md:text-sm flex items-center gap-1 transition-all cursor-pointer border-2 ${
                  isTabActive ? 'scale-105 shadow-md' : 'opacity-80 hover:opacity-100'
                }`}
                style={{
                  backgroundColor: isTabActive ? swatch.bg : swatch.softBg,
                  borderColor: swatch.border,
                  color: isTabActive ? swatch.onBgText : swatch.text,
                }}
              >
                <PosDoodleIcon pos={pos} className="w-4 h-4" />
                <span>{meta.label}</span>
                <span className="text-[10px] opacity-80">({meta.enLabel})</span>
              </button>
            );
          })}
        </div>

        {/* Sub-Tag Filter Bar + Inline Add & Reorder Sub-Tag */}
        <SubTagBar
          pos={activePos}
          tags={subTags[activePos] || []}
          activeTag={activeSubTag}
          onSelectTag={setActiveSubTag}
          onAddTag={onAddSubTag}
          onReorderTag={onReorderSubTag}
          onRenameTag={onRenameSubTag}
          onDeleteTag={onDeleteSubTag}
          counts={subTagCounts}
          totalCount={posWords.length}
        />

        {/* Brick Grid */}
        <div className="flex flex-wrap gap-3 max-h-60 overflow-y-auto pt-2 pb-1 px-1">
          {filteredWords.length === 0 ? (
            <div className="text-xs font-bold text-slate-400 py-6 w-full text-center">
              這個子標籤還沒有單字喔！可以點右上角「匯入 / 詞庫管理」新增或編輯單字。
            </div>
          ) : (
            filteredWords.map((word) => (
              <div
                key={word.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/json', JSON.stringify(word));
                }}
              >
                <LegoBrick
                  word={word}
                  size={difficulty === 1 ? 'lg' : 'md'}
                  onClick={() => handlePickWord(word)}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
