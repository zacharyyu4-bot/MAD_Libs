import React, { useState } from 'react';
import { BookMarked, BookOpen, Blocks, Camera, Palette, Settings } from 'lucide-react';
import { ThemeProvider, useThemeColors } from './context/ThemeContext';
import { DEFAULT_SUB_TAGS, POS_META, POS_ORDER } from './data/colors';
import { INITIAL_STORIES } from './data/stories';
import { INITIAL_WORDS } from './data/words';
import { SentenceLab } from './components/SentenceLab';
import { SettingsModal, SettingsTab } from './components/SettingsModal';
import { StoryTheater } from './components/StoryTheater';
import { LegoLogoDoodle, VoiceDoodleIcon } from './components/doodles/UiDoodles';
import { speakWord } from './engine/speech';
import {
  DifficultyLevel,
  PosType,
  SpeechSpeed,
  StoryTemplate,
  SubTagMap,
  VoicePersona,
  WordItem,
} from './types/game';

const VOICE_OPTIONS: Array<{ id: VoicePersona; label: string; sample: string }> = [
  { id: 'kid', label: '兒童', sample: 'Hi! Let us play!' },
  { id: 'female', label: '女生', sample: 'Hello! Ready to build?' },
  { id: 'male', label: '男生', sample: 'Awesome! Let us go!' },
];

const GameShell: React.FC = () => {
  const { getPosSwatch } = useThemeColors();

  const [mode, setMode] = useState<'lab' | 'story'>('lab');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(2);
  const [speechSpeed, setSpeechSpeed] = useState<SpeechSpeed>('normal');
  const [voicePersona, setVoicePersona] = useState<VoicePersona>('kid');
  const [words, setWords] = useState<WordItem[]>(INITIAL_WORDS);
  const [subTags, setSubTags] = useState<SubTagMap>(DEFAULT_SUB_TAGS);
  const [stories, setStories] = useState<StoryTemplate[]>(INITIAL_STORIES);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('general');

  const openSettings = (tab: SettingsTab) => {
    setSettingsTab(tab);
    setSettingsOpen(true);
  };

  const handleAddWords = (newWords: WordItem[]) => {
    setWords((prev) => [...newWords, ...prev]);
  };

  const handleUpdateWord = (updated: WordItem) => {
    setWords((prev) => prev.map((w) => (w.id === updated.id ? updated : w)));
  };

  const handleDeleteWord = (wordId: string) => {
    setWords((prev) => prev.filter((w) => w.id !== wordId));
  };

  const handleResetWords = () => {
    setWords(INITIAL_WORDS);
    setSubTags(DEFAULT_SUB_TAGS);
  };

  const handleAddSubTag = (pos: PosType, tag: string) => {
    const clean = tag.trim();
    if (!clean) return;
    setSubTags((prev) => {
      const existing = prev[pos] || [];
      if (existing.includes(clean)) return prev;
      return { ...prev, [pos]: [...existing, clean] };
    });
  };

  const handleAddStories = (newStories: StoryTemplate[]) => {
    setStories((prev) => [...newStories, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-amber-200/80 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Brand Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-slate-900 flex items-center justify-center shadow-xs border-2 border-slate-800">
              <LegoLogoDoodle className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-base md:text-lg font-black tracking-tight text-slate-800 leading-none">
                BrickTalk! <span className="text-amber-600">樂高英文</span>
              </h1>
              <div className="flex items-center gap-1 mt-1">
                {POS_ORDER.map((pos) => {
                  const sw = getPosSwatch(pos);
                  return (
                    <span
                      key={pos}
                      title={`${POS_META[pos].label} (${POS_META[pos].enLabel})`}
                      className="w-2.5 h-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: sw.bg }}
                    />
                  );
                })}
                <div className="flex items-center gap-0.5 ml-1.5 bg-slate-100 rounded-lg p-0.5 border border-slate-200">
                  {([1, 2, 3] as DifficultyLevel[]).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setDifficulty(lv)}
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-black cursor-pointer transition ${
                        difficulty === lv
                          ? 'bg-amber-500 text-white shadow-2xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      Lv.{lv}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => setMode('lab')}
              className={`px-3 py-1.5 rounded-xl font-extrabold text-xs md:text-sm flex items-center gap-1.5 transition cursor-pointer ${
                mode === 'lab'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Blocks className="w-4 h-4 text-amber-500" />
              單句實驗室
            </button>
            <button
              type="button"
              onClick={() => setMode('story')}
              className={`px-3 py-1.5 rounded-xl font-extrabold text-xs md:text-sm flex items-center gap-1.5 transition cursor-pointer ${
                mode === 'story'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4 text-indigo-500" />
              故事劇場
            </button>
          </div>

          {/* Quick Voice Persona Switcher + Utilities */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div
              className="flex items-center bg-indigo-50/90 p-0.5 rounded-xl border border-indigo-200"
              title="切換自然人聲（兒童／女生／男生）"
            >
              {VOICE_OPTIONS.map((vp) => {
                const active = voicePersona === vp.id;
                return (
                  <button
                    key={vp.id}
                    type="button"
                    onClick={() => {
                      setVoicePersona(vp.id);
                      speakWord(vp.sample, speechSpeed, vp.id);
                    }}
                    className={`px-2 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1 ${
                      active
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-indigo-800 hover:bg-indigo-100'
                    }`}
                  >
                    <VoiceDoodleIcon persona={vp.id} className="w-4 h-4" />
                    <span>{vp.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openSettings('manage')}
              title="編輯與刪除單字"
              className="px-2.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <BookMarked className="w-4 h-4 text-sky-600" />
              <span className="hidden lg:inline">詞庫</span>
            </button>
            <button
              type="button"
              onClick={() => openSettings('colors')}
              title="詞性配色"
              className="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <Palette className="w-4 h-4 text-amber-600" />
              <span className="hidden lg:inline">配色</span>
            </button>
            <button
              type="button"
              onClick={() => openSettings('import')}
              title="上傳圖片或單字"
              className="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <Camera className="w-4 h-4 text-emerald-600" />
              <span className="hidden lg:inline">匯入</span>
            </button>
            <button
              type="button"
              onClick={() => openSettings('general')}
              title="難度與語音設定"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl w-full mx-auto px-4 py-5 flex-1">
        {mode === 'lab' ? (
          <SentenceLab
            words={words}
            subTags={subTags}
            onAddSubTag={handleAddSubTag}
            difficulty={difficulty}
            speechSpeed={speechSpeed}
            voicePersona={voicePersona}
          />
        ) : (
          <StoryTheater
            stories={stories}
            words={words}
            subTags={subTags}
            onAddSubTag={handleAddSubTag}
            difficulty={difficulty}
            speechSpeed={speechSpeed}
            voicePersona={voicePersona}
          />
        )}
      </main>

      {/* Settings, Color Theme, Word Bank Manager & Image Importer Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        initialTab={settingsTab}
        onClose={() => setSettingsOpen(false)}
        words={words}
        subTags={subTags}
        difficulty={difficulty}
        onChangeDifficulty={setDifficulty}
        speechSpeed={speechSpeed}
        onChangeSpeechSpeed={setSpeechSpeed}
        voicePersona={voicePersona}
        onChangeVoicePersona={setVoicePersona}
        onAddWords={handleAddWords}
        onUpdateWord={handleUpdateWord}
        onDeleteWord={handleDeleteWord}
        onResetWords={handleResetWords}
        onAddSubTag={handleAddSubTag}
        onAddStories={handleAddStories}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <GameShell />
    </ThemeProvider>
  );
}
