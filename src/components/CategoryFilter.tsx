import React from 'react';
import type { CategoryId, FilterCategory } from '../types/expense';
import { CATEGORIES, CATEGORY_LABELS } from '../utils/constants';
import { formatFCFA } from '../utils/format';

interface CategoryFilterProps {
  selected: FilterCategory;
  onSelect: (category: FilterCategory) => void;
  totalSpent: number;
  totalsByCategory: Record<CategoryId, number>;
  filteredCount: number;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selected,
  onSelect,
  totalSpent,
  totalsByCategory,
  filteredCount,
}) => {
  const isFiltered = selected !== 'all';
  const selectedTotal = isFiltered ? totalsByCategory[selected] : totalSpent;
  const selectedLabel = isFiltered ? CATEGORY_LABELS[selected] : 'Toutes les dépenses';

  return (
    <div className="space-y-3">
      <div
        role="tablist"
        aria-label="Filtrer par catégorie"
        className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selected === 'all'}
          onClick={() => onSelect('all')}
          className={`flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B] ${
            selected === 'all'
              ? 'bg-[#0D6E5B] text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
          }`}
        >
          Toutes
        </button>

        {CATEGORIES.map((cat) => {
          const isActive = selected === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(cat.id)}
              className={`flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B] ${
                isActive
                  ? 'bg-[#0D6E5B] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {isFiltered ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-200/80 bg-teal-50/70 px-4 py-2.5 text-xs">
          <span className="font-semibold text-[#0D6E5B]">
            Sous-total {selectedLabel} · {filteredCount}{' '}
            {filteredCount > 1 ? 'opérations' : 'opération'}
          </span>
          <span className="font-mono tabular-nums text-sm font-bold text-[#0D6E5B]">
            {formatFCFA(selectedTotal)}
          </span>
        </div>
      ) : (
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3 text-xs">
          <span className="font-medium text-slate-500">
            Toutes les dépenses · {filteredCount}{' '}
            {filteredCount > 1 ? 'opérations' : 'opération'}
          </span>
          <span className="font-mono tabular-nums text-sm font-bold text-[#111815]">
            {formatFCFA(selectedTotal)}
          </span>
        </div>
      )}
    </div>
  );
};
