import React, { useEffect, useMemo, useState } from 'react';
import { Clapperboard, Edit3, RotateCcw, Shuffle, Volume2 } from 'lucide-react';
import { useThemeColors } from '../context/ThemeContext';
import { getWordTags, POS_META } from '../data/colors';
import { buildRenderedSentence } from '../engine/grammar';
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
  DifficultyLevel,
  PosType,
  SentenceDraft,
  SlotKey,
  SpeechSpeed,
  StoryTemplate,
  SubTagMap,
  VoicePersona,
  WordItem,
} from '../types/game';
import { AnimationStage } from './AnimationStage';
import { PosDoodleIcon } from './doodles/UiDoodles';
import { DoodleIcon } from './DoodleIcon';
import { LegoBrick } from './LegoBrick';
import { slotKeyToPos } from './SentenceSlots';
import { SubTagBar } from './SubTagBar';

interface StoryTheaterProps {
  stories: StoryTemplate[];
  words: WordItem[];
  subTags: SubTagMap;
  onAddSubTag: (pos: PosType, tag: string) => void;
  difficulty: DifficultyLevel;
  speechSpeed: SpeechSpeed;
  voicePersona: VoicePersona;
}

export const StoryTheater: React.FC<StoryTheaterProps> = ({
  stories,
  words,
  subTags,
  onAddSubTag,
  difficulty,
  speechSpeed,
  voicePersona,
}) => {
  const { getPosSwatch } = useThemeColors();

  const [selectedStoryId, setSelectedStoryId] = useState<string>(stories[0]?.id || '');
  const [answers, setAnswers] = useState<Record<string, SentenceDraft>>({});
  const [activeTarget, setActiveTarget] = useState<{ sentId: string; slot: SlotKey } | null>(null);
  const [phase, setPhase] = useState<'fill' | 'showtime'>('fill');
  const [playingSentIdx, setPlayingSentIdx] = useState<number>(0);
  const [stagePlayCount, setStagePlayCount] = useState<number>(0);
  const [isStagePlaying, setIsStagePlaying] = useState<boolean>(false);

  const story: StoryTemplate =
    stories.find((s) => s.id === selectedStoryId) || stories[0];

  // Reset when story changes
  useEffect(() => {
    if (!story) return;
    stopSpeech();
    setPhase('fill');
    setIsStagePlaying(false);
    setPlayingSentIdx(0);
    const firstSent = story.sentences[0];
    if (firstSent && firstSent.blanks.length > 0) {
      setActiveTarget({ sentId: firstSent.id, slot: firstSent.blanks[0] });
    }
  }, [story?.id]);

  // Build resolved SentenceDraft for each story sentence (fixed + user blanks)
  const resolvedDrafts: SentenceDraft[] = useMemo(() => {
    if (!story) return [];
    return story.sentences.map((sent) => {
      const userPart = answers[sent.id] || {};
      const draft: SentenceDraft = { ...userPart };
      if (sent.fixed) {
        (Object.entries(sent.fixed) as [SlotKey, string][]).forEach(([slot, wordId]) => {
          const found = words.find((w) => w.id === wordId);
          if (found) draft[slot] = found;
        });
      }
      return draft;
    });
  }, [story, answers, words]);

  const renderedSentences = useMemo(() => {
    if (!story) return [];
    return story.sentences.map((sent, idx) =>
      buildRenderedSentence(resolvedDrafts[idx] || {}, { prefix: sent.prefix })
    );
  }, [story, resolvedDrafts]);

  const totalBlanks = useMemo(
    () => story?.sentences.reduce((sum, s) => sum + s.blanks.length, 0) || 0,
    [story]
  );

  const filledBlanks = useMemo(() => {
    if (!story) return 0;
    let count = 0;
    story.sentences.forEach((s) => {
      const a = answers[s.id] || {};
      s.blanks.forEach((b) => {
        if (a[b]) count += 1;
      });
    });
    return count;
  }, [story, answers]);

  const activePos: PosType = activeTarget ? slotKeyToPos(activeTarget.slot) : 'subject';
  const [activeSubTag, setActiveSubTag] = useState<string>('ALL');

  useEffect(() => {
    if (activeSubTag === 'ALL') return;
    const available = subTags[activePos] || [];
    if (!available.includes(activeSubTag)) {
      setActiveSubTag('ALL');
    }
  }, [activePos, subTags]);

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

  const trayWords = useMemo(
    () =>
      activeSubTag === 'ALL'
        ? posWords
        : posWords.filter((w) => getWordTags(w).includes(activeSubTag)),
    [posWords, activeSubTag]
  );

  const moveToNextEmptyBlank = (currentAnswers: Record<string, SentenceDraft>) => {
    if (!story) return;
    for (const sent of story.sentences) {
      const a = currentAnswers[sent.id] || {};
      for (const b of sent.blanks) {
        if (!a[b]) {
          setActiveTarget({ sentId: sent.id, slot: b });
          return;
        }
      }
    }
    setActiveTarget(null);
  };

  const handlePickBrick = (word: WordItem) => {
    if (!activeTarget) return;
    playSnapSound();
    speakWord(word.text, speechSpeed, voicePersona);
    const nextAnswers: Record<string, SentenceDraft> = {
      ...answers,
      [activeTarget.sentId]: {
        ...(answers[activeTarget.sentId] || {}),
        [activeTarget.slot]: word,
      },
    };
    setAnswers(nextAnswers);
    moveToNextEmptyBlank(nextAnswers);
  };

  const handleRandomFill = () => {
    if (!story) return;
    const pick = (pos: PosType) => {
      const pool = words.filter((w) => w.pos === pos);
      return pool[Math.floor(Math.random() * pool.length)] || null;
    };
    const next: Record<string, SentenceDraft> = {};
    story.sentences.forEach((sent) => {
      const d: SentenceDraft = {};
      sent.blanks.forEach((slot) => {
        d[slot] = pick(slotKeyToPos(slot));
      });
      next[sent.id] = d;
    });
    setAnswers(next);
    setActiveTarget(null);
    playMagicSound();
  };

  const playSentenceSequence = (startIdx: number, draftsList: SentenceDraft[]) => {
    if (!story || startIdx >= story.sentences.length) {
      setIsStagePlaying(false);
      return;
    }
    setPlayingSentIdx(startIdx);
    setStagePlayCount((c) => c + 1);
    setIsStagePlaying(true);

    const sent = story.sentences[startIdx];
    const draft = draftsList[startIdx] || {};
    const rendered = buildRenderedSentence(draft, { prefix: sent.prefix });

    playActionSound(draft.verb?.verbAction);
    speakSentence(rendered.tokens, speechSpeed, voicePersona, undefined, () => {
      window.setTimeout(() => {
        if (startIdx + 1 < story.sentences.length) {
          playSentenceSequence(startIdx + 1, draftsList);
        } else {
          setIsStagePlaying(false);
        }
      }, 650);
    });
  };

  const handleStartShowtime = () => {
    if (!story) return;
    // Auto-fill any leftover blank so the story is always complete and hilarious!
    const pick = (pos: PosType) => {
      const pool = words.filter((w) => w.pos === pos);
      return pool[Math.floor(Math.random() * pool.length)] || null;
    };

    const completedAnswers: Record<string, SentenceDraft> = { ...answers };
    const finalDrafts: SentenceDraft[] = story.sentences.map((sent) => {
      const userPart: SentenceDraft = { ...(completedAnswers[sent.id] || {}) };
      sent.blanks.forEach((b) => {
        if (!userPart[b]) {
          userPart[b] = pick(slotKeyToPos(b));
        }
      });
      completedAnswers[sent.id] = userPart;

      const combined: SentenceDraft = { ...userPart };
      if (sent.fixed) {
        (Object.entries(sent.fixed) as [SlotKey, string][]).forEach(([slot, wordId]) => {
          const found = words.find((w) => w.id === wordId);
          if (found) combined[slot] = found;
        });
      }
      return combined;
    });

    setAnswers(completedAnswers);
    setPhase('showtime');
    playMagicSound();
    playSentenceSequence(0, finalDrafts);
  };

  if (!story) return null;

  return (
    <div className="space-y-4">
      {/* Story Selector Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {stories.map((st) => {
          const isSel = st.id === story.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                playPopSound();
                setSelectedStoryId(st.id);
              }}
              className={`px-3.5 py-2 rounded-2xl font-extrabold text-sm flex items-center gap-1.5 border-2 transition cursor-pointer ${
                isSel
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-md scale-105'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
              }`}
            >
              <span className="text-lg">{st.emoji}</span>
              <span>{st.title}</span>
              {st.isCustom && (
                <span className="text-[10px] bg-amber-300 text-amber-950 px-1.5 py-0.5 rounded-full">
                  自訂
                </span>
              )}
            </button>
          );
        })}
      </div>

      {phase === 'fill' ? (
        <>
          {/* Mad Libs Fill-in Card */}
          <div className="bg-white rounded-3xl border-2 border-indigo-200 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg md:text-xl font-black text-indigo-950 flex items-center gap-2">
                  <span>{story.emoji}</span>
                  <span>{story.title}</span>
                  <span className="text-xs font-bold text-indigo-500 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                    {filledBlanks} / {totalBlanks} 格完成
                  </span>
                </h2>
                <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                  {story.description}（點擊彩色空格填入荒謬積木！）
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRandomFill}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-sm shadow cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  一鍵隨機填
                </button>
                <button
                  type="button"
                  onClick={handleStartShowtime}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-md cursor-pointer"
                >
                  <Clapperboard className="w-4 h-4" />
                  演出荒謬故事！
                </button>
              </div>
            </div>

            {/* Story Blank Rows */}
            <div className="space-y-3">
              {story.sentences.map((sent, idx) => {
                const draft = resolvedDrafts[idx] || {};
                const slotOrder: SlotKey[] = [
                  'subjectAdj',
                  'subject',
                  'verb',
                  'nounAdj',
                  'noun',
                  'place',
                  'time',
                ];
                const presentSlots = slotOrder.filter(
                  (sk) => sent.blanks.includes(sk) || Boolean(sent.fixed?.[sk])
                );

                return (
                  <div
                    key={sent.id}
                    className="flex flex-wrap items-center gap-2 bg-slate-50/90 p-3 rounded-2xl border border-slate-200/70"
                  >
                    <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-black text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    {sent.prefix && (
                      <span className="font-extrabold text-slate-700 text-sm md:text-base">
                        {sent.prefix}
                      </span>
                    )}

                    {presentSlots.map((sk) => {
                      const isBlank = sent.blanks.includes(sk);
                      const pos = slotKeyToPos(sk);
                      const swatch = getPosSwatch(pos);
                      const meta = POS_META[pos];
                      const word = draft[sk];
                      const isActive =
                        activeTarget?.sentId === sent.id && activeTarget?.slot === sk;

                      if (!isBlank && word) {
                        return (
                          <span
                            key={sk}
                            className="px-2.5 py-1 rounded-xl text-sm font-bold bg-white border border-slate-300 text-slate-700 flex items-center gap-1.5"
                          >
                            <DoodleIcon word={word} className="w-5 h-5 text-slate-800" />
                            <span>{word.text}</span>
                          </span>
                        );
                      }

                      return (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => {
                            playPopSound();
                            setActiveTarget({ sentId: sent.id, slot: sk });
                          }}
                          className={`px-3 py-1.5 rounded-xl border-2 font-bold text-sm flex items-center gap-1.5 transition cursor-pointer ${
                            isActive ? 'ring-4 ring-amber-400 scale-105' : ''
                          }`}
                          style={
                            word
                              ? {
                                  backgroundColor: swatch.bg,
                                  borderColor: swatch.border,
                                  color: swatch.onBgText,
                                }
                              : {
                                  backgroundColor: swatch.softBg,
                                  borderColor: swatch.softBorder,
                                  borderStyle: 'dashed',
                                  color: swatch.text,
                                }
                          }
                        >
                          {word ? (
                            <>
                              <span className="bg-white/90 text-slate-900 rounded-md p-0.5 inline-flex">
                                <DoodleIcon word={word} variant="brick" className="w-4 h-4" />
                              </span>
                              <span>{word.text}</span>
                            </>
                          ) : (
                            <>
                              <PosDoodleIcon pos={pos} className="w-4 h-4" />
                              <span>選一個{meta.label}</span>
                            </>
                          )}
                        </button>
                      );
                    })}
                    <span className="font-black text-slate-400">.</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Context-Aware Brick Tray for Active Blank */}
          {activeTarget && (
            <div className="bg-white rounded-3xl border-2 border-slate-200 p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2.5">
                <span
                  className="px-3 py-1 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: getPosSwatch(activePos).bg,
                    color: getPosSwatch(activePos).onBgText,
                  }}
                >
                  <PosDoodleIcon pos={activePos} className="w-4 h-4" />
                  請挑選：{POS_META[activePos].label} ({POS_META[activePos].enLabel})
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {POS_META[activePos].hint}
                </span>
              </div>
              <SubTagBar
                pos={activePos}
                tags={subTags[activePos] || []}
                activeTag={activeSubTag}
                onSelectTag={setActiveSubTag}
                onAddTag={onAddSubTag}
                counts={subTagCounts}
                totalCount={posWords.length}
              />
              <div className="flex flex-wrap gap-3 max-h-52 overflow-y-auto pt-2 pb-1 px-1">
                {trayWords.map((word) => (
                  <LegoBrick
                    key={word.id}
                    word={word}
                    size={difficulty === 1 ? 'lg' : 'md'}
                    onClick={() => handlePickBrick(word)}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        /* SHOWTIME PLAYBACK PHASE */
        <div className="space-y-4">
          <AnimationStage
            draft={resolvedDrafts[playingSentIdx] || {}}
            playCount={stagePlayCount}
            isPlaying={isStagePlaying}
            caption={renderedSentences[playingSentIdx]?.fullText}
          />

          <div className="bg-white rounded-3xl border-2 border-indigo-200 p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-black text-indigo-950 flex items-center gap-2">
                <span>🎬</span>
                <span>{story.title} — 荒謬故事劇本</span>
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => playSentenceSequence(0, resolvedDrafts)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  從頭再演一次
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setIsStagePlaying(false);
                    setPhase('fill');
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  回去改積木
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              {renderedSentences.map((rend, idx) => {
                const isCurrent = idx === playingSentIdx;
                return (
                  <button
                    key={story.sentences[idx].id}
                    type="button"
                    onClick={() => playSentenceSequence(idx, resolvedDrafts)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition flex items-center gap-3 cursor-pointer ${
                      isCurrent
                        ? 'bg-indigo-50 border-indigo-400 shadow-sm'
                        : 'bg-slate-50 border-transparent hover:border-slate-200'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-black text-sm ${
                        isCurrent
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {isCurrent && isStagePlaying ? (
                        <Volume2 className="w-4 h-4 animate-pulse" />
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {rend.tokens.map((tok) => {
                        const sw =
                          tok.pos &&
                          tok.pos !== 'article' &&
                          tok.pos !== 'prefix' &&
                          tok.pos !== 'punctuation'
                            ? getPosSwatch(tok.pos)
                            : null;
                        return (
                          <span
                            key={tok.id}
                            className="px-2 py-0.5 rounded-lg font-bold text-base"
                            style={
                              sw
                                ? {
                                    backgroundColor: sw.softBg,
                                    color: sw.text,
                                  }
                                : { color: '#334155' }
                            }
                          >
                            {tok.text}
                          </span>
                        );
                      })}
                      <span className="font-black text-slate-500">.</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
