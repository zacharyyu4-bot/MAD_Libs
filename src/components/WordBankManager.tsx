import React, { useMemo, useState } from 'react';
import {
  Check,
  Cloud,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { CORE_DAILY_TAG, getWordTags, POS_META, POS_ORDER } from '../data/colors';
import {
  BodyRigType,
  PosType,
  SubTagMap,
  VerbActionType,
  WordItem,
} from '../types/game';
import { DoodleIcon } from './DoodleIcon';
import { PosDoodleIcon } from './doodles/UiDoodles';

interface WordBankManagerProps {
  words: WordItem[];
  subTags: SubTagMap;
  onUpdateWord: (word: WordItem) => void;
  onDeleteWord: (wordId: string) => void;
  onAddSubTag: (pos: PosType, tag: string) => void;
  onResetWords: () => void;
  syncStatus?: string;
  kvConfigured?: boolean;
  onOpenPinPrompt?: () => void;
}

export const WordBankManager: React.FC<WordBankManagerProps> = ({
  words,
  subTags,
  onUpdateWord,
  onDeleteWord,
  onAddSubTag,
  onResetWords,
  syncStatus,
  kvConfigured = true,
  onOpenPinPrompt,
}) => {
  const [filterPos, setFilterPos] = useState<PosType>('subject');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<WordItem | null>(null);
  const [newSubTagInput, setNewSubTagInput] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return words.filter((w) => {
      if (w.pos !== filterPos) return false;
      if (!q) return true;
      const allTags = getWordTags(w).join(' ').toLowerCase();
      return (
        w.text.toLowerCase().includes(q) ||
        w.zh.toLowerCase().includes(q) ||
        allTags.includes(q)
      );
    });
  }, [words, filterPos, search]);

  const startEdit = (w: WordItem) => {
    setEditingId(w.id);
    setEditDraft({ ...w, tags: getWordTags(w) });
  };

  const saveEdit = () => {
    if (editDraft && editDraft.text.trim()) {
      const cleanedTags = Array.from(new Set(getWordTags(editDraft)));
      onUpdateWord({
        ...editDraft,
        text: editDraft.text.trim(),
        zh: editDraft.zh.trim() || editDraft.text.trim(),
        tags: cleanedTags,
        subTag: cleanedTags[0],
      });
    }
    setEditingId(null);
    setEditDraft(null);
  };

  const toggleWordCoreDaily = (w: WordItem) => {
    const current = getWordTags(w);
    const hasCore = current.includes(CORE_DAILY_TAG);
    const nextTags = hasCore
      ? current.filter((t) => t !== CORE_DAILY_TAG)
      : [CORE_DAILY_TAG, ...current];
    onUpdateWord({
      ...w,
      tags: nextTags,
      subTag: nextTags[0],
    });
  };

  const toggleDraftTag = (tag: string) => {
    if (!editDraft) return;
    const current = getWordTags(editDraft);
    const next = current.includes(tag)
      ? current.filter((t) => t !== tag)
      : [...current, tag];
    setEditDraft({ ...editDraft, tags: next, subTag: next[0] });
  };

  const handleAddSubTag = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newSubTagInput.trim();
    if (!clean) return;
    onAddSubTag(filterPos, clean);
    setNewSubTagInput('');
  };

  return (
    <div className="space-y-3.5">
      {/* Cloud Sync & Parent PIN Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs">
        <div className="flex items-center gap-2 text-indigo-900 font-bold">
          <Cloud className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>
            {kvConfigured
              ? syncStatus || '跨裝置雲端同步已啟用（手機／平板／電腦即時同步）'
              : '尚未綁定 Cloudflare KV（僅暫存於本機，請於 Cloudflare 控制台綁定 WORDBANK_KV）'}
          </span>
        </div>
        {onOpenPinPrompt && (
          <button
            type="button"
            onClick={onOpenPinPrompt}
            className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-extrabold inline-flex items-center gap-1 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            家長 PIN 鎖
          </button>
        )}
      </div>

      {/* Top POS Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {POS_ORDER.map((p) => {
          const active = filterPos === p;
          const count = words.filter((w) => w.pos === p).length;
          return (
            <button
              key={p}
              type="button"
              onClick={() => {
                setFilterPos(p);
                setEditingId(null);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center gap-1 ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <PosDoodleIcon pos={p} className="w-3.5 h-3.5" />
              {POS_META[p].label} ({count})
            </button>
          );
        })}
      </div>

      {/* Search + Add Sub-Tag + Reset */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[160px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`搜尋${POS_META[filterPos].label}（英文／中文／子標籤）...`}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        <form onSubmit={handleAddSubTag} className="flex items-center gap-1">
          <input
            value={newSubTagInput}
            onChange={(e) => setNewSubTagInput(e.target.value)}
            placeholder="新增子標籤..."
            className="w-28 px-2.5 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            type="submit"
            className="px-2.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            加標籤
          </button>
        </form>

        <button
          type="button"
          onClick={onResetWords}
          title="恢復內建國小 1~6 年級預設詞庫"
          className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重置詞庫
        </button>
      </div>

      {/* Word List with Multi-Tag Edit, 1-click 日常核心 Toggle & Delete */}
      <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
        {filtered.length === 0 ? (
          <div className="text-center text-xs text-slate-400 py-8">找不到符合的單字</div>
        ) : (
          filtered.map((w) => {
            const wordTags = getWordTags(w);
            const isCore = wordTags.includes(CORE_DAILY_TAG);
            const isEditing = editingId === w.id && editDraft;

            if (isEditing && editDraft) {
              const draftTags = getWordTags(editDraft);
              return (
                <div
                  key={w.id}
                  className="p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 space-y-2 text-xs"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <input
                      value={editDraft.text}
                      onChange={(e) => setEditDraft({ ...editDraft, text: e.target.value })}
                      className="w-28 px-2 py-1 rounded-lg border border-amber-300 bg-white font-bold"
                      placeholder="英文"
                    />
                    <input
                      value={editDraft.zh}
                      onChange={(e) => setEditDraft({ ...editDraft, zh: e.target.value })}
                      className="w-24 px-2 py-1 rounded-lg border border-amber-300 bg-white"
                      placeholder="中文"
                    />
                    {editDraft.pos === 'subject' && (
                      <select
                        value={editDraft.bodyRig || 'biped'}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            bodyRig: e.target.value as BodyRigType,
                          })
                        }
                        className="px-2 py-1 rounded-lg border border-amber-300 bg-white font-bold"
                      >
                        <option value="biped">兩腳</option>
                        <option value="quadruped">四腳</option>
                      </select>
                    )}
                    {editDraft.pos === 'verb' && (
                      <select
                        value={editDraft.verbAction || 'bounce_on'}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            verbAction: e.target.value as VerbActionType,
                          })
                        }
                        className="px-2 py-1 rounded-lg border border-amber-300 bg-white font-bold"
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
                        <option value="fly_with">飛翔</option>
                        <option value="swim">游泳</option>
                        <option value="sleep">睡覺</option>
                        <option value="laugh">大笑</option>
                        <option value="tumble">翻滾</option>
                      </select>
                    )}
                    <div className="ml-auto flex items-center gap-1">
                      <button
                        type="button"
                        onClick={saveEdit}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        儲存
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditDraft(null);
                        }}
                        className="p-1.5 rounded-lg bg-slate-200 text-slate-600 cursor-pointer"
                        title="取消"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Multi-Tag Checkboxes */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-amber-200/70">
                    <span className="text-[11px] font-bold text-amber-900">多重子標籤：</span>
                    {(subTags[editDraft.pos] || []).map((t) => {
                      const checked = draftTags.includes(t);
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleDraftTag(t)}
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold border cursor-pointer transition ${
                            checked
                              ? 'bg-amber-500 text-white border-amber-600'
                              : 'bg-white text-slate-600 border-amber-200 hover:border-amber-400'
                          }`}
                        >
                          {checked ? '✓ ' : '+ '}
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={w.id}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <DoodleIcon word={w} className="w-6 h-6 text-slate-800 shrink-0" />
                  <span className="font-extrabold text-slate-800">{w.text}</span>
                  <span className="text-slate-500">{w.zh}</span>
                  {wordTags.map((t) => (
                    <span
                      key={t}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        t === CORE_DAILY_TAG
                          ? 'bg-amber-100 text-amber-900 border-amber-300'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleWordCoreDaily(w)}
                    title={isCore ? '從「日常核心」移出' : '加入「日常核心」'}
                    className={`px-2 py-1 rounded-lg font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer border transition ${
                      isCore
                        ? 'bg-amber-400 text-amber-950 border-amber-500 hover:bg-amber-300'
                        : 'bg-white text-slate-500 border-slate-200 hover:border-amber-300 hover:text-amber-700'
                    }`}
                  >
                    <Star className={`w-3 h-3 ${isCore ? 'fill-current' : ''}`} />
                    {isCore ? '核心' : '＋核心'}
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(w)}
                    title="編輯單字與多重標籤"
                    className="p-1.5 rounded-lg hover:bg-amber-100 text-slate-500 hover:text-amber-700 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteWord(w.id)}
                    title="刪除單字"
                    className="p-1.5 rounded-lg hover:bg-rose-100 text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
