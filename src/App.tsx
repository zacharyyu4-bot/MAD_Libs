import React, { useEffect, useState } from 'react';
import { BookMarked, BookOpen, Blocks, Camera, Lock, Palette, Settings } from 'lucide-react';
import { ThemeProvider, useThemeColors } from './context/ThemeContext';
import { DEFAULT_SUB_TAGS, getWordTags, POS_META, POS_ORDER } from './data/colors';
import { INITIAL_STORIES } from './data/stories';
import { INITIAL_WORDS } from './data/words';
import { SentenceLab } from './components/SentenceLab';
import { SettingsModal, SettingsTab } from './components/SettingsModal';
import { StoryTheater } from './components/StoryTheater';
import { LegoLogoDoodle, VoiceDoodleIcon } from './components/doodles/UiDoodles';
import {
  fetchCloudState,
  getSavedPin,
  loadLocalCache,
  saveCloudState,
  saveLocalCache,
  setSavedPin,
  SyncedWordbankState,
} from './engine/cloudSync';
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

  // Hydrate instantly from local cache if available, then sync with Cloudflare KV
  const [words, setWords] = useState<WordItem[]>(() => loadLocalCache()?.words || INITIAL_WORDS);
  const [subTags, setSubTags] = useState<SubTagMap>(
    () => loadLocalCache()?.subTags || DEFAULT_SUB_TAGS
  );
  const [stories, setStories] = useState<StoryTemplate[]>(INITIAL_STORIES);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('general');

  // Cloud sync & Parent PIN state
  const [kvConfigured, setKvConfigured] = useState(true);
  const [hasPinOnServer, setHasPinOnServer] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string>('');
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState(() => getSavedPin());
  const [pinError, setPinError] = useState('');
  const [pendingSyncState, setPendingSyncState] = useState<SyncedWordbankState | null>(null);

  useEffect(() => {
    fetchCloudState().then((res) => {
      setKvConfigured(res.kvConfigured);
      setHasPinOnServer(res.hasPin);
      if (res.state) {
        setWords(res.state.words);
        setSubTags(res.state.subTags);
        saveLocalCache(res.state);
        setSyncStatus('已從雲端同步最新詞庫');
      }
    });
  }, []);

  const persistAndSync = async (nextWords: WordItem[], nextSubTags: SubTagMap) => {
    const payload: SyncedWordbankState = {
      words: nextWords,
      subTags: nextSubTags,
      updatedAt: Date.now(),
    };
    saveLocalCache(payload);
    if (!kvConfigured) return;

    const pin = getSavedPin();
    if (!pin) {
      setPendingSyncState(payload);
      setPinError('');
      setPinModalOpen(true);
      return;
    }

    setSyncStatus('正在同步到雲端...');
    const res = await saveCloudState(payload, pin);
    if (res.ok) {
      setHasPinOnServer(true);
      setSyncStatus('已同步至手機 / 平板 / 電腦！');
    } else if (res.reason === 'invalid_pin' || res.reason === 'pin_required') {
      setPendingSyncState(payload);
      setPinError('家長 PIN 碼不正確，請重新輸入');
      setPinModalOpen(true);
    } else if (res.reason === 'kv_not_configured') {
      setKvConfigured(false);
      setSyncStatus('已暫存於本機（尚未綁定雲端 KV）');
    } else {
      setSyncStatus('已暫存本機（雲端連線稍後再試）');
    }
  };

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pinInput.trim();
    if (clean.length < 4) {
      setPinError('請輸入至少 4 碼數字或密碼');
      return;
    }
    setSavedPin(clean);
    setPinError('');

    const stateToSave = pendingSyncState || {
      words,
      subTags,
      updatedAt: Date.now(),
    };

    const res = await saveCloudState(stateToSave, clean);
    if (res.ok) {
      setHasPinOnServer(true);
      setPendingSyncState(null);
      setPinModalOpen(false);
      setSyncStatus('PIN 驗證成功，已同步至雲端！');
    } else if (res.reason === 'invalid_pin') {
      setSavedPin('');
      setPinError('PIN 碼錯誤，請再試一次');
    } else if (res.reason === 'kv_not_configured') {
      setKvConfigured(false);
      setPendingSyncState(null);
      setPinModalOpen(false);
    } else {
      setPendingSyncState(null);
      setPinModalOpen(false);
    }
  };

  const openSettings = (tab: SettingsTab) => {
    setSettingsTab(tab);
    setSettingsOpen(true);
  };

  const handleAddWords = (newWords: WordItem[]) => {
    const normalized = newWords.map((w) => ({
      ...w,
      tags: getWordTags(w),
    }));
    const nextWords = [...normalized, ...words];
    setWords(nextWords);
    persistAndSync(nextWords, subTags);
  };

  const handleUpdateWord = (updated: WordItem) => {
    const nextWords = words.map((w) => (w.id === updated.id ? updated : w));
    setWords(nextWords);
    persistAndSync(nextWords, subTags);
  };

  const handleDeleteWord = (wordId: string) => {
    const nextWords = words.filter((w) => w.id !== wordId);
    setWords(nextWords);
    persistAndSync(nextWords, subTags);
  };

  const handleResetWords = () => {
    setWords(INITIAL_WORDS);
    setSubTags(DEFAULT_SUB_TAGS);
    persistAndSync(INITIAL_WORDS, DEFAULT_SUB_TAGS);
  };

  const handleAddSubTag = (pos: PosType, tag: string) => {
    const clean = tag.trim();
    if (!clean) return;
    const existing = subTags[pos] || [];
    if (existing.includes(clean)) return;
    const nextSubTags = { ...subTags, [pos]: [...existing, clean] };
    setSubTags(nextSubTags);
    persistAndSync(words, nextSubTags);
  };

  const handleReorderSubTag = (pos: PosType, tag: string, direction: 'left' | 'right') => {
    const list = [...(subTags[pos] || [])];
    const idx = list.indexOf(tag);
    if (idx < 0) return;
    const swapIdx = direction === 'left' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= list.length) return;
    [list[idx], list[swapIdx]] = [list[swapIdx], list[idx]];
    const nextSubTags = { ...subTags, [pos]: list };
    setSubTags(nextSubTags);
    persistAndSync(words, nextSubTags);
  };

  const handleRenameSubTag = (pos: PosType, oldTag: string, newTag: string) => {
    const clean = newTag.trim();
    if (!clean || clean === oldTag) return;
    const list = (subTags[pos] || []).map((t) => (t === oldTag ? clean : t));
    const nextSubTags = { ...subTags, [pos]: Array.from(new Set(list)) };
    const nextWords = words.map((w) => {
      if (w.pos !== pos) return w;
      const tags = getWordTags(w);
      if (!tags.includes(oldTag)) return w;
      const updatedTags = Array.from(new Set(tags.map((t) => (t === oldTag ? clean : t))));
      return { ...w, tags: updatedTags, subTag: updatedTags[0] };
    });
    setSubTags(nextSubTags);
    setWords(nextWords);
    persistAndSync(nextWords, nextSubTags);
  };

  const handleDeleteSubTag = (pos: PosType, tag: string) => {
    const nextSubTags = {
      ...subTags,
      [pos]: (subTags[pos] || []).filter((t) => t !== tag),
    };
    const nextWords = words.map((w) => {
      if (w.pos !== pos) return w;
      const tags = getWordTags(w).filter((t) => t !== tag);
      return { ...w, tags, subTag: tags[0] };
    });
    setSubTags(nextSubTags);
    setWords(nextWords);
    persistAndSync(nextWords, nextSubTags);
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
            onReorderSubTag={handleReorderSubTag}
            onRenameSubTag={handleRenameSubTag}
            onDeleteSubTag={handleDeleteSubTag}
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
        syncStatus={syncStatus}
        kvConfigured={kvConfigured}
        onOpenPinPrompt={() => {
          setPinError('');
          setPinModalOpen(true);
        }}
      />

      {/* Parent PIN Modal for Cross-Device Cloud Sync */}
      {pinModalOpen && (
        <div className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handlePinSubmit}
            className="bg-white w-full max-w-sm rounded-3xl border-2 border-indigo-200 p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center gap-2 text-indigo-950 font-black text-base">
              <Lock className="w-5 h-5 text-indigo-600" />
              <span>{hasPinOnServer ? '輸入家長 PIN 碼同步雲端' : '設定家長 PIN 碼（首次同步）'}</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {hasPinOnServer
                ? '為了避免其他人隨意修改詞庫，請輸入您設定的 4 位數 PIN 碼，驗證後此裝置會自動記住。'
                : '設定一組 4 位數以上的家長密碼（例如 1234），之後在手機、平板或電腦修改詞庫時都會自動雲端同步！'}
            </p>
            <input
              autoFocus
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="輸入至少 4 碼 PIN..."
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none text-sm font-bold tracking-widest"
            />
            {pinError && <p className="text-xs font-bold text-rose-600">{pinError}</p>}
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setPendingSyncState(null);
                  setPinModalOpen(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold text-xs cursor-pointer"
              >
                先只存本機
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs cursor-pointer"
              >
                確認並同步
              </button>
            </div>
          </form>
        </div>
      )}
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
