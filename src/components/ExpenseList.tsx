import React from 'react';
import { Plus, Receipt } from 'lucide-react';
import type { CategoryId, Expense, FilterCategory } from '../types/expense';
import { CATEGORY_LABELS } from '../utils/constants';
import { CategoryFilter } from './CategoryFilter';
import { ExpenseItem } from './ExpenseItem';

interface ExpenseListProps {
  expenses: Expense[];
  allExpensesCount: number;
  selectedCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  totalSpent: number;
  totalsByCategory: Record<CategoryId, number>;
  onRequestDelete: (expense: Expense) => void;
  onFocusAdd: () => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  allExpensesCount,
  selectedCategory,
  onSelectCategory,
  totalSpent,
  totalsByCategory,
  onRequestDelete,
  onFocusAdd,
}) => {
  return (
    <section
      aria-label="Historique des dépenses"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-bold text-[#111815]">
          Dépenses du mois
        </h2>
      </div>

      {allExpensesCount > 0 && (
        <CategoryFilter
          selected={selectedCategory}
          onSelect={onSelectCategory}
          totalSpent={totalSpent}
          totalsByCategory={totalsByCategory}
          filteredCount={expenses.length}
        />
      )}

      {allExpensesCount === 0 ? (
        <div className="py-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-[#0D6E5B]">
            <Receipt className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm font-bold text-[#111815]">
            Aucune dépense pour le moment
          </p>
          <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
            Ajoutez votre première dépense (Senelec, transport, courses...) pour suivre votre reste à dépenser en direct.
          </p>
          <button
            type="button"
            onClick={onFocusAdd}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0D6E5B] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#0A5748] active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Ajouter une dépense</span>
          </button>
        </div>
      ) : expenses.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm font-semibold text-[#111815]">
            Aucune dépense dans « {selectedCategory === 'all' ? '' : CATEGORY_LABELS[selectedCategory]} »
          </p>
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 px-4 text-xs font-semibold text-[#0D6E5B] transition-colors hover:bg-slate-50"
          >
            Afficher toutes les dépenses
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {expenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onRequestDelete={onRequestDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
};
