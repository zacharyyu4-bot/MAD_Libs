import React, { useState } from 'react';
import { Plus, Tag } from 'lucide-react';
import { useThemeColors } from '../context/ThemeContext';
import { PosType } from '../types/game';

interface SubTagBarProps {
  pos: PosType;
  tags: string[];
  activeTag: string; // 'ALL' or specific subTag
  onSelectTag: (tag: string) => void;
  onAddTag: (pos: PosType, newTag: string) => void;
  counts?: Record<string, number>;
  totalCount: number;
}

export const SubTagBar: React.FC<SubTagBarProps> = ({
  pos,
  tags,
  activeTag,
  onSelectTag,
  onAddTag,
  counts = {},
  totalCount,
}) => {
  const { getPosSwatch } = useThemeColors();
  const swatch = getPosSwatch(pos);
  const [adding, setAdding] = useState(false);
  const [inputVal, setInputVal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputVal.trim();
    if (!clean) return;
    onAddTag(pos, clean);
    onSelectTag(clean);
    setInputVal('');
    setAdding(false);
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

      {tags.map((tag) => {
        const isSel = activeTag === tag;
        const c = counts[tag] || 0;
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onSelectTag(tag)}
            className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer border ${
              isSel ? 'shadow-2xs' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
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
            {tag} <span className="opacity-65">({c})</span>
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
    </div>
  );
};
