import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Pencil, Plus, Settings2, Tag, Trash2, X } from 'lucide-react';
import { useThemeColors } from '../context/ThemeContext';
import { CORE_DAILY_TAG } from '../data/colors';
import { PosType } from '../types/game';

interface SubTagBarProps {
  pos: PosType;
  tags: string[];
  activeTag: string; // 'ALL' or specific subTag
  onSelectTag: (tag: string) => void;
  onAddTag: (pos: PosType, newTag: string) => void;
  onReorderTag?: (pos: PosType, tag: string, direction: 'left' | 'right') => void;
  onRenameTag?: (pos: PosType, oldTag: string, newTag: string) => void;
  onDeleteTag?: (pos: PosType, tag: string) => void;
  counts?: Record<string, number>;
  totalCount: number;
}

export const SubTagBar: React.FC<SubTagBarProps> = ({
  pos,
  tags,
  activeTag,
  onSelectTag,
  onAddTag,
  onReorderTag,
  onRenameTag,
  onDeleteTag,
  counts = {},
  totalCount,
}) => {
  const { getPosSwatch } = useThemeColors();
  const swatch = getPosSwatch(pos);
  const [adding, setAdding] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [renamingTag, setRenamingTag] = useState<string | null>(null);
  const [renameVal, setRenameVal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputVal.trim();
    if (!clean) return;
    onAddTag(pos, clean);
    onSelectTag(clean);
    setInputVal('');
    setAdding(false);
  };

  const handleRenameSubmit = (e: React.FormEvent, oldTag: string) => {
    e.preventDefault();
    const clean = renameVal.trim();
    if (clean && clean !== oldTag) {
      onRenameTag?.(pos, oldTag, clean);
      if (activeTag === oldTag) onSelectTag(clean);
    }
    setRenamingTag(null);
    setRenameVal('');
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 pb-3 mb-2 border-b border-slate-100">
      <span className="text-[11px] font-extrabold text-slate-400 flex items-center gap-1 mr-1">
        <Tag className="w-3.5 h-3.5" />
        子標籤：
      </span>

      <button
        type="button"
        onClick={() => onSelectTag('ALL')}
        className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition cursor-pointer border ${
          activeTag === 'ALL'
            ? 'text-white shadow-2xs'
            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
        }`}
        style={
          activeTag === 'ALL'
            ? { backgroundColor: swatch.bg, borderColor: swatch.border, color: swatch.onBgText }
            : undefined
        }
      >
        全部 ({totalCount})
      </button>

      {tags.map((tag, idx) => {
        const isSel = activeTag === tag;
        const c = counts[tag] || 0;
        const isCore = tag === CORE_DAILY_TAG;

        if (editMode && renamingTag === tag) {
          return (
            <form
              key={tag}
              onSubmit={(e) => handleRenameSubmit(e, tag)}
              className="inline-flex items-center gap-1 bg-amber-50 border border-amber-300 rounded-full px-2 py-0.5"
            >
              <input
                autoFocus
                value={renameVal}
                onChange={(e) => setRenameVal(e.target.value)}
                className="w-24 text-xs bg-white px-2 py-0.5 rounded-full border border-amber-300 focus:outline-none"
              />
              <button type="submit" className="text-emerald-600 cursor-pointer" title="確認">
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setRenamingTag(null)}
                className="text-slate-400 cursor-pointer"
                title="取消"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </form>
          );
        }

        if (editMode) {
          return (
            <div
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-amber-50 border border-amber-300 text-slate-800"
            >
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => onReorderTag?.(pos, tag, 'left')}
                className="p-0.5 rounded hover:bg-amber-200 disabled:opacity-25 cursor-pointer"
                title="往左移"
              >
                <ArrowLeft className="w-3 h-3" />
              </button>
              <span>{tag}</span>
              <button
                type="button"
                disabled={idx === tags.length - 1}
                onClick={() => onReorderTag?.(pos, tag, 'right')}
                className="p-0.5 rounded hover:bg-amber-200 disabled:opacity-25 cursor-pointer"
                title="往右移"
              >
                <ArrowRight className="w-3 h-3" />
              </button>
              {onRenameTag && (
                <button
                  type="button"
                  onClick={() => {
                    setRenamingTag(tag);
                    setRenameVal(tag);
                  }}
                  className="p-0.5 rounded hover:bg-amber-200 text-amber-700 cursor-pointer"
                  title="改名"
                >
                  <Pencil className="w-3 h-3" />
                </button>
              )}
              {onDeleteTag && (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteTag(pos, tag);
                    if (activeTag === tag) onSelectTag('ALL');
                  }}
                  className="p-0.5 rounded hover:bg-rose-200 text-rose-600 cursor-pointer"
                  title="刪除子標籤"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        }

        return (
          <button
            key={tag}
            type="button"
            onClick={() => onSelectTag(tag)}
            className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer border ${
              isSel
                ? 'shadow-2xs'
                : isCore
                ? 'bg-amber-50/80 text-amber-900 border-amber-300 hover:bg-amber-100'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
            style={
              isSel
                ? {
                    backgroundColor: swatch.softBg,
                    borderColor: swatch.bg,
                    color: swatch.text,
                  }
                : undefined
            }
          >
            {isCore ? `★ ${tag}` : tag} <span className="opacity-65">({c})</span>
          </button>
        );
      })}

      {adding ? (
        <form onSubmit={handleSubmit} className="inline-flex items-center gap-1">
          <input
            autoFocus
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="輸入新子標籤..."
            className="w-28 px-2 py-0.5 text-xs rounded-full border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            type="submit"
            className="px-2 py-0.5 rounded-full bg-slate-800 text-white text-xs font-bold cursor-pointer"
          >
            新增
          </button>
          <button
            type="button"
            onClick={() => {
              setAdding(false);
              setInputVal('');
            }}
            className="px-1.5 py-0.5 text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            取消
          </button>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="px-2.5 py-1 rounded-full text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-dashed border-slate-300 inline-flex items-center gap-1 cursor-pointer"
        >
          <Plus className="w-3 h-3" />
          新增子標籤
        </button>
      )}

      {(onReorderTag || onRenameTag || onDeleteTag) && (
        <button
          type="button"
          onClick={() => {
            setEditMode((v) => !v);
            setRenamingTag(null);
          }}
          className={`ml-auto px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 cursor-pointer border transition ${
            editMode
              ? 'bg-slate-800 text-white border-slate-800'
              : 'bg-slate-50 text-slate-500 border-slate-200 hover:text-slate-800'
          }`}
          title="調整子標籤順序、改名或刪除"
        >
          <Settings2 className="w-3 h-3" />
          {editMode ? '完成排序' : '編輯排序'}
        </button>
      )}
    </div>
  );
};
