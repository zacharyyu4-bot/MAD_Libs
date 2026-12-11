import React, { useState } from 'react';
import {
  BookMarked,
  Camera,
  Check,
  FileUp,
  Palette,
  Plus,
  RotateCcw,
  Sliders,
  Sparkles,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { useThemeColors } from '../context/ThemeContext';
import { POS_META, POS_ORDER } from '../data/colors';
import { speakWord } from '../engine/speech';
import {
  createCustomWord,
  ImageRecognitionResult,
  parseWordsFromDataFile,
  recognizeImageOffline,
  recognizeImageWithGemini,
} from '../engine/wordImport';
import {
  BodyRigType,
  DifficultyLevel,
  PosType,
  SpeechSpeed,
  StoryTemplate,
  SubTagMap,
  VerbActionType,
  VoicePersona,
  WordItem,
} from '../types/game';
import { WordBankManager } from './WordBankManager';
import { PosDoodleIcon } from './doodles/UiDoodles';

export type SettingsTab = 'general' | 'colors' | 'manage' | 'import';

interface SettingsModalProps {
  isOpen: boolean;
  initialTab?: SettingsTab;
  onClose: () => void;
  words: WordItem[];
  subTags: SubTagMap;
  difficulty: DifficultyLevel;
  onChangeDifficulty: (d: DifficultyLevel) => void;
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (s: SpeechSpeed) => void;
  voicePersona: VoicePersona;
  onChangeVoicePersona: (v: VoicePersona) => void;
  onAddWords: (newWords: WordItem[]) => void;
  onUpdateWord: (word: WordItem) => void;
  onDeleteWord: (wordId: string) => void;
  onResetWords: () => void;
  onAddSubTag: (pos: PosType, tag: string) => void;
  onAddStories: (newStories: StoryTemplate[]) => void;
  syncStatus?: string;
  kvConfigured?: boolean;
  onOpenPinPrompt?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  initialTab = 'general',
  onClose,
  words,
  subTags,
  difficulty,
  onChangeDifficulty,
  speechSpeed,
  onChangeSpeechSpeed,
  voicePersona,
  onChangeVoicePersona,
  onAddWords,
  onUpdateWord,
  onDeleteWord,
  onResetWords,
  onAddSubTag,
  onAddStories,
  syncStatus,
  kvConfigured,
  onOpenPinPrompt,
}) => {
  const { posColors, setPosColor, resetColors, swatches } = useThemeColors();
  const [tab, setTab] = useState<SettingsTab>(initialTab);

  // Image OCR / AI Vision state
  const [ocrEngine, setOcrEngine] = useState<'offline' | 'gemini'>('offline');
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatus, setScanStatus] = useState('');
  const [scanError, setScanError] = useState('');
  const [previewResult, setPreviewResult] = useState<ImageRecognitionResult | null>(null);
  const [previewWords, setPreviewWords] = useState<Array<WordItem & { selected: boolean }>>([]);
  const [includeStories, setIncludeStories] = useState(true);
  const [importToast, setImportToast] = useState('');

  // Quick manual add state
  const [manualText, setManualText] = useState('');
  const [manualZh, setManualZh] = useState('');
  const [manualPos, setManualPos] = useState<PosType>('subject');
  const [manualSubTag, setManualSubTag] = useState('');
  const [manualEmoji, setManualEmoji] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setImportToast('');
      setScanError('');
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleImageUpload = async (file: File) => {
    setScanError('');
    setImportToast('');
    setPreviewResult(null);
    setIsScanning(true);
    setScanProgress(5);
    setScanStatus('準備分析圖片...');

    try {
      let res: ImageRecognitionResult;
      if (ocrEngine === 'gemini') {
        if (!geminiApiKey.trim()) {
          throw new Error('請先輸入 Gemini API Key，或切換為免費離線辨識模式！');
        }
        res = await recognizeImageWithGemini(file, geminiApiKey, (pct, msg) => {
          setScanProgress(pct);
          setScanStatus(msg);
        });
      } else {
        res = await recognizeImageOffline(file, (pct, msg) => {
          setScanProgress(pct);
          setScanStatus(msg);
        });
      }

      setPreviewResult(res);
      setPreviewWords(res.words.map((w) => ({ ...w, selected: true })));
      setIncludeStories(res.stories.length > 0);
      if (res.words.length === 0 && res.stories.length === 0) {
        setScanError('圖片中沒有辨識到清楚的英文單字，建議拍清楚一點或改用 AI 視覺辨識。');
      }
    } catch (err) {
      setScanError(err instanceof Error ? err.message : '圖片辨識發生錯誤');
    } finally {
      setIsScanning(false);
    }
  };

  const handleConfirmPreview = () => {
    const chosenWords: WordItem[] = previewWords
      .filter((w) => w.selected && w.text.trim())
      .map(({ selected: _sel, ...rest }) => rest);

    if (chosenWords.length > 0) {
      onAddWords(chosenWords);
    }
    if (includeStories && previewResult && previewResult.stories.length > 0) {
      onAddStories(previewResult.stories);
    }

    const msgParts: string[] = [];
    if (chosenWords.length > 0) msgParts.push(`${chosenWords.length} 個單字積木`);
    if (includeStories && previewResult?.stories.length) {
      msgParts.push(`${previewResult.stories.length} 篇 Mad Libs 句型故事`);
    }
    setImportToast(`✅ 成功加入 ${msgParts.join(' 與 ')}！`);
    setPreviewResult(null);
    setPreviewWords([]);
  };

  const handleDataFileUpload = async (file: File) => {
    setScanError('');
    try {
      const parsed = await parseWordsFromDataFile(file);
      if (parsed.length === 0) {
        setScanError('檔案中沒有找到符合格式的單字。');
        return;
      }
      onAddWords(parsed);
      setImportToast(`✅ 已從 ${file.name} 匯入 ${parsed.length} 個單字！`);
    } catch {
      setScanError('JSON / CSV 解析失敗，請確認格式正確。');
    }
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualText.trim()) return;
    const item = createCustomWord({
      text: manualText,
      zh: manualZh || manualText,
      pos: manualPos,
      subTag: manualSubTag || undefined,
      emoji: manualEmoji || undefined,
    });
    onAddWords([item]);
    setManualText('');
    setManualZh('');
    setManualEmoji('');
    setImportToast(`✅ 已新增「${item.visual.value} ${item.text}」到${POS_META[manualPos].label}積木盤！`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 md:p-6">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl border-2 border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-amber-50/70">
          <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
            ⚙️ 遊戲設定・詞性配色・單字匯入
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200/70 text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1 px-5 pt-3 border-b border-slate-100">
          {[
            { id: 'general' as SettingsTab, label: '難度與語音', icon: Sliders },
            { id: 'colors' as SettingsTab, label: '詞性配色', icon: Palette },
            { id: 'manage' as SettingsTab, label: '詞庫編輯/刪除', icon: BookMarked },
            { id: 'import' as SettingsTab, label: '上傳圖片/單字', icon: Camera },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-3.5 py-2.5 rounded-t-2xl font-bold text-xs md:text-sm flex items-center gap-1.5 border-b-3 transition cursor-pointer ${
                  active
                    ? 'border-amber-500 text-amber-900 bg-amber-50/80'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* TAB 1: DIFFICULTY & VOICE */}
          {tab === 'general' && (
            <>
              <div className="space-y-2.5">
                <h3 className="font-extrabold text-slate-700 text-sm">
                  🎯 適合年齡與難度設定（隨時可切換）
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    {
                      lv: 1 as DifficultyLevel,
                      title: 'Lv.1 啟蒙小玩家',
                      age: '5–8 歲',
                      desc: '開放主詞、代名詞、助動詞/Be、動詞、名詞（5 類）；其餘文法全自動處理。',
                    },
                    {
                      lv: 2 as DifficultyLevel,
                      title: 'Lv.2 積木探險家',
                      age: '7–10 歲',
                      desc: '新增開放限定詞、形容詞、地點與時間（9 類）；依時間自動變換時態並補介係詞。',
                    },
                    {
                      lv: 3 as DifficultyLevel,
                      title: 'Lv.3 造句小達人',
                      age: '9–12 歲',
                      desc: '全部 12 類詞性全開（再加入連接詞、副詞、介係詞）＋即時文法教練提醒！',
                    },
                  ].map((opt) => (
                    <button
                      key={opt.lv}
                      type="button"
                      onClick={() => onChangeDifficulty(opt.lv)}
                      className={`text-left p-3.5 rounded-2xl border-2 transition cursor-pointer ${
                        difficulty === opt.lv
                          ? 'border-amber-500 bg-amber-50 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-black text-slate-800 text-sm">
                          {opt.title}
                        </span>
                        <span className="text-[11px] font-bold bg-white px-2 py-0.5 rounded-full border border-slate-200 text-slate-600">
                          {opt.age}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {opt.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-extrabold text-slate-700 text-sm">
                  🎙️ 自然人聲角色選擇（Microsoft Neural Voice）
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'kid' as VoicePersona, label: '🧒 兒童聲', sub: 'Ana (童聲)' },
                    { id: 'female' as VoicePersona, label: '👩 女生', sub: 'Jenny (老師)' },
                    { id: 'male' as VoicePersona, label: '👨 男生', sub: 'Guy (活潑)' },
                  ].map((vp) => (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => {
                        onChangeVoicePersona(vp.id);
                        speakWord('Hi! A sleepy dog eats an apple!', speechSpeed, vp.id);
                      }}
                      className={`p-3 rounded-2xl border-2 text-center transition cursor-pointer ${
                        voicePersona === vp.id
                          ? 'bg-indigo-600 text-white border-indigo-700 shadow'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      <div className="font-black text-sm">{vp.label}</div>
                      <div className={`text-[11px] mt-0.5 ${voicePersona === vp.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                        {vp.sub}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-extrabold text-slate-700 text-sm">
                  🔊 英文朗讀語速
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'slow' as SpeechSpeed, label: '🐢 慢速清晰' },
                    { id: 'normal' as SpeechSpeed, label: '🦊 標準自然' },
                    { id: 'fast' as SpeechSpeed, label: '🚀 活潑快速' },
                  ].map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => {
                        onChangeSpeechSpeed(sp.id);
                        speakWord('A sleepy dog eats an apple!', sp.id, voicePersona);
                      }}
                      className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition cursor-pointer ${
                        speechSpeed === sp.id
                          ? 'bg-emerald-500 text-white border-emerald-600 shadow'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      {sp.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => speakWord('A giant purple robot hugs a pizza!', speechSpeed, voicePersona)}
                    className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:underline cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    試聽發音
                  </button>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: CUSTOM POS COLOR PICKER */}
          {tab === 'colors' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs md:text-sm text-slate-600 font-medium">
                  每個詞性都能自由挑選喜歡的兒童安全色塊，畫面會即時同步變色！
                </p>
                <button
                  type="button"
                  onClick={resetColors}
                  className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  恢復預設
                </button>
              </div>

              <div className="space-y-3">
                {POS_ORDER.map((pos) => {
                  const meta = POS_META[pos];
                  const selectedSwatchId = posColors[pos];
                  return (
                    <div
                      key={pos}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80"
                    >
                      <div className="flex items-center gap-2 min-w-[130px]">
                        <span className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-800">
                          <PosDoodleIcon pos={pos} className="w-5 h-5" />
                        </span>
                        <div>
                          <div className="font-extrabold text-sm text-slate-800">
                            {meta.label}
                          </div>
                          <div className="text-[11px] font-bold text-slate-400">
                            {meta.enLabel}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {swatches.map((sw) => {
                          const isPicked = sw.id === selectedSwatchId;
                          return (
                            <button
                              key={sw.id}
                              type="button"
                              title={sw.name}
                              onClick={() => setPosColor(pos, sw.id)}
                              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition cursor-pointer ${
                                isPicked ? 'scale-115 ring-3 ring-slate-800/70' : 'hover:scale-110'
                              }`}
                              style={{
                                backgroundColor: sw.bg,
                                borderColor: sw.border,
                                color: sw.onBgText,
                              }}
                            >
                              {isPicked && <Check className="w-4 h-4 stroke-[3]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2.5: WORD BANK EDIT / DELETE & SUB-TAGS */}
          {tab === 'manage' && (
            <WordBankManager
              words={words}
              subTags={subTags}
              onUpdateWord={onUpdateWord}
              onDeleteWord={onDeleteWord}
              onAddSubTag={onAddSubTag}
              onResetWords={onResetWords}
              syncStatus={syncStatus}
              kvConfigured={kvConfigured}
              onOpenPinPrompt={onOpenPinPrompt}
            />
          )}

          {/* TAB 3: IMAGE OCR / AI VISION + JSON/CSV + MANUAL IMPORT */}
          {tab === 'import' && (
            <div className="space-y-5">
              {importToast && (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm font-bold">
                  {importToast}
                </div>
              )}

              {/* Section A: JPG / PNG Image Recognition */}
              <div className="p-4 rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-black text-indigo-950 text-sm flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-indigo-600" />
                    JPG / PNG 圖片自動辨識單字與句型
                  </h3>
                  <div className="flex bg-white rounded-xl p-0.5 border border-indigo-200 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setOcrEngine('offline')}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition ${
                        ocrEngine === 'offline'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      免金鑰離線辨識
                    </button>
                    <button
                      type="button"
                      onClick={() => setOcrEngine('gemini')}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition flex items-center gap-1 ${
                        ocrEngine === 'gemini'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      AI 視覺精準辨識
                    </button>
                  </div>
                </div>

                {ocrEngine === 'gemini' && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-indigo-900">
                      Gemini API Key（僅在瀏覽器本次連線使用，不儲存於伺服器）
                    </label>
                    <input
                      type="password"
                      value={geminiApiKey}
                      onChange={(e) => setGeminiApiKey(e.target.value)}
                      placeholder="貼上您的 AIza... API Key"
                      className="w-full px-3 py-2 rounded-xl border border-indigo-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                  </div>
                )}

                <label className="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl border-2 border-dashed border-indigo-300 bg-white hover:bg-indigo-50/50 transition cursor-pointer">
                  <Upload className="w-7 h-7 text-indigo-500" />
                  <div className="text-sm font-bold text-slate-700 text-center">
                    點擊上傳課本、單字表或閃卡照片（支援 JPG / PNG）
                  </div>
                  <div className="text-xs text-slate-400">
                    系統會自動辨識英文單字與完整句子，並分類詞性！
                  </div>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImageUpload(f);
                      e.target.value = '';
                    }}
                  />
                </label>

                {isScanning && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-indigo-700">
                      <span>{scanStatus}</span>
                      <span>{scanProgress}%</span>
                    </div>
                    <div className="h-2.5 bg-indigo-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 transition-all duration-300"
                        style={{ width: `${scanProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {scanError && (
                  <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                    ⚠️ {scanError}
                  </div>
                )}

                {/* Preview & Confirm List */}
                {previewResult && (previewWords.length > 0 || previewResult.stories.length > 0) && (
                  <div className="bg-white rounded-2xl border border-indigo-200 p-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-indigo-900">
                        辨識預覽（可先微調詞性或 Emoji 再加入）：
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        共 {previewWords.length} 個單字
                        {previewResult.stories.length > 0
                          ? ` ＋ ${previewResult.stories.length} 篇句型故事`
                          : ''}
                      </span>
                    </div>

                    {previewWords.length > 0 && (
                      <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                        {previewWords.map((w, idx) => (
                          <div
                            key={w.id}
                            className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                          >
                            <input
                              type="checkbox"
                              checked={w.selected}
                              onChange={(e) =>
                                setPreviewWords((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, selected: e.target.checked } : item
                                  )
                                )
                              }
                            />
                            <input
                              value={w.visual.value}
                              onChange={(e) =>
                                setPreviewWords((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, visual: { ...item.visual, value: e.target.value } }
                                      : item
                                  )
                                )
                              }
                              className="w-10 text-center bg-white border border-slate-200 rounded-lg py-1"
                            />
                            <input
                              value={w.text}
                              onChange={(e) =>
                                setPreviewWords((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, text: e.target.value } : item
                                  )
                                )
                              }
                              className="w-28 font-bold bg-white border border-slate-200 rounded-lg px-2 py-1"
                            />
                            <input
                              value={w.zh}
                              onChange={(e) =>
                                setPreviewWords((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, zh: e.target.value } : item
                                  )
                                )
                              }
                              placeholder="中文"
                              className="w-20 bg-white border border-slate-200 rounded-lg px-2 py-1"
                            />
                            <select
                              value={w.pos}
                              onChange={(e) =>
                                setPreviewWords((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, pos: e.target.value as PosType } : item
                                  )
                                )
                              }
                              className="bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold"
                            >
                              {POS_ORDER.map((p) => (
                                <option key={p} value={p}>
                                  {POS_META[p].label}
                                </option>
                              ))}
                            </select>
                            {w.pos === 'subject' && (
                              <select
                                value={w.bodyRig || 'biped'}
                                onChange={(e) =>
                                  setPreviewWords((prev) =>
                                    prev.map((item, i) =>
                                      i === idx
                                        ? { ...item, bodyRig: e.target.value as BodyRigType }
                                        : item
                                    )
                                  )
                                }
                                className="bg-white border border-slate-200 rounded-lg px-1.5 py-1 font-bold text-indigo-700"
                              >
                                <option value="biped">🧍兩腳</option>
                                <option value="quadruped">🐾四腳</option>
                              </select>
                            )}
                            {w.pos === 'verb' && (
                              <select
                                value={w.verbAction || 'bounce_on'}
                                onChange={(e) =>
                                  setPreviewWords((prev) =>
                                    prev.map((item, i) =>
                                      i === idx
                                        ? { ...item, verbAction: e.target.value as VerbActionType }
                                        : item
                                    )
                                  )
                                }
                                className="bg-white border border-slate-200 rounded-lg px-1.5 py-1 font-bold text-rose-700"
                              >
                                <option value="consume">吃/舔</option>
                                <option value="launch">踢/丟</option>
                                <option value="affection">抱/親</option>
                                <option value="chase">追跑</option>
                                <option value="bounce_on">跳踩</option>
                                <option value="paint">塗鴉</option>
                                <option value="wash">洗刷</option>
                                <option value="wear">戴頭上</option>
                                <option value="sing_to">唱歌</option>
                              </select>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {previewResult.stories.length > 0 && (
                      <label className="flex items-center gap-2 text-xs font-bold text-indigo-800 bg-indigo-50 p-2.5 rounded-xl">
                        <input
                          type="checkbox"
                          checked={includeStories}
                          onChange={(e) => setIncludeStories(e.target.checked)}
                        />
                        <span>
                          同時將辨識到的句子轉換為 Mad Libs 故事模板（{previewResult.stories[0].sentences.length} 句）
                        </span>
                      </label>
                    )}

                    <button
                      type="button"
                      onClick={handleConfirmPreview}
                      className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow cursor-pointer"
                    >
                      ✅ 確認加入遊戲
                    </button>
                  </div>
                )}
              </div>

              {/* Section B: Manual Single Word Add */}
              <form
                onSubmit={handleManualAdd}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5"
              >
                <h3 className="font-extrabold text-slate-700 text-sm flex items-center gap-1.5">
                  <Plus className="w-4 h-4" />
                  手動快速新增單字
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <input
                    value={manualText}
                    onChange={(e) => setManualText(e.target.value)}
                    placeholder="英文單字 (如 tiger)"
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                  <input
                    value={manualZh}
                    onChange={(e) => setManualZh(e.target.value)}
                    placeholder="中文 (如 老虎)"
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                  <select
                    value={manualPos}
                    onChange={(e) => {
                      setManualPos(e.target.value as PosType);
                      setManualSubTag('');
                    }}
                    className="px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold"
                  >
                    {POS_ORDER.map((p) => (
                      <option key={p} value={p}>
                        {POS_META[p].emoji} {POS_META[p].label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={manualSubTag}
                    onChange={(e) => setManualSubTag(e.target.value)}
                    className="px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold"
                  >
                    <option value="">選擇子標籤</option>
                    {(subTags[manualPos] || []).map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <input
                    value={manualEmoji}
                    onChange={(e) => setManualEmoji(e.target.value)}
                    placeholder="Emoji (選填 🐯)"
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs cursor-pointer"
                >
                  ＋ 加入積木盤
                </button>
              </form>

              {/* Section C: JSON / CSV File Upload */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl border border-slate-200 bg-white">
                <div className="text-xs text-slate-600">
                  <div className="font-extrabold text-slate-800 flex items-center gap-1">
                    <FileUp className="w-4 h-4 text-amber-600" />
                    批次匯入 JSON / CSV 單字表
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    CSV 欄位：text,pos,zh,emoji（例如：tiger,subject,老虎,🐯）
                  </div>
                </div>
                <label className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs cursor-pointer">
                  選擇 JSON / CSV
                  <input
                    type="file"
                    accept=".json,.csv"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleDataFileUpload(f);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
