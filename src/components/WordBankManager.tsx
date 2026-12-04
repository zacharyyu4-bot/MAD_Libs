import React, { useMemo, useState } from 'react';
import { Check, Pencil, Plus, RotateCcw, Search, Trash2, X } from 'lucide-react';
import { POS_META, POS_ORDER } from '../data/colors';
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
}

export const WordBankManager: React.FC<WordBankManagerProps> = ({
  words,
  subTags,
  onUpdateWord,
  onDeleteWord,
  onAddSubTag,
  onResetWords,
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
      return (
        w.text.toLowerCase().includes(q) ||
        w.zh.toLowerCase().includes(q) ||
        (w.subTag || '').toLowerCase().includes(q)
      );
    });
  }, [words, filterPos, search]);

  const startEdit = (w: WordItem) => {
    setEditingId(w.id);
    setEditDraft({ ...w });
  };

  const saveEdit = () => {
    if (editDraft && editDraft.text.trim()) {
      onUpdateWord({ ...editDraft, text: editDraft.text.trim(), zh: editDraft.zh.trim() || editDraft.text.trim() });
    }
    setEditingId(null);
    setEditDraft(null);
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

      {/* Word List with Inline Edit & Delete */}
      <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
        {filtered.length === 0 ? (
          <div className="text-center text-xs text-slate-400 py-8">
            找不到符合的單字
          </div>
        ) : (
          filtered.map((w) => {
            const isEditing = editingId === w.id && editDraft;
            if (isEditing && editDraft) {
              return (
                <div
                  key={w.id}
                  className="p-2.5 rounded-2xl bg-amber-50 border-2 border-amber-300 flex flex-wrap items-center gap-1.5 text-xs"
                >
                  <input
                    value={editDraft.text}
                    onChange={(e) => setEditDraft({ ...editDraft, text: e.target.value })}
                    className="w-28 px-2 py-1 rounded-lg border border-amber-300 bg-white font-bold"
                    placeholder="英文"
                  />
                  <input
                    value={editDraft.zh}
                    onChange={(e) => setEditDraft({ ...editDraft, zh: e.target.value })}
                    className="w-20 px-2 py-1 rounded-lg border border-amber-300 bg-white"
                    placeholder="中文"
                  />
                  <select
                    value={editDraft.subTag || ''}
                    onChange={(e) =>
                      setEditDraft({ ...editDraft, subTag: e.target.value || undefined })
                    }
                    className="px-2 py-1 rounded-lg border border-amber-300 bg-white font-bold"
                  >
                    <option value="">無子標籤</option>
                    {(subTags[editDraft.pos] || []).map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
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
                      <option value="biped">🧍兩腳</option>
                      <option value="quadruped">🐾四腳</option>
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
                    </select>
                  )}
                  <div className="ml-auto flex items-center gap-1">
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="p-1.5 rounded-lg bg-emerald-500 text-white cursor-pointer"
                      title="儲存"
                    >
                      <Check className="w-3.5 h-3.5" />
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
              );
            }

            return (
              <div
                key={w.id}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <DoodleIcon word={w} className="w-6 h-6 text-slate-800 shrink-0" />
                  <span className="font-extrabold text-slate-800">{w.text}</span>
                  <span className="text-slate-500">{w.zh}</span>
                  {w.subTag && (
                    <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600">
                      {w.subTag}
                    </span>
                  )}
                  {w.grade && (
                    <span className="text-[10px] font-bold text-slate-400">{w.grade}</span>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(w)}
                    title="編輯單字"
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
