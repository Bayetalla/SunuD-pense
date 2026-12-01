import React, { useState } from 'react';
import {
  Bus,
  MoreHorizontal,
  Plus,
  ShoppingBasket,
  Wifi,
  Zap,
} from 'lucide-react';
import type { CategoryId } from '../types/expense';
import { CATEGORIES } from '../utils/constants';
import { formatDateFR, getTodayISO, parsePositiveInt } from '../utils/format';
import type { NewExpenseInput } from '../hooks/useBudgetStore';

interface ExpenseFormProps {
  onAddExpense: (input: NewExpenseInput) => void;
  labelInputRef?: React.RefObject<HTMLInputElement | null>;
}

const CATEGORY_ICONS: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  energie_eau: Zap,
  transport: Bus,
  alimentation: ShoppingBasket,
  connexion: Wifi,
  autre: MoreHorizontal,
};

export const ExpenseForm: React.FC<ExpenseFormProps> = ({
  onAddExpense,
  labelInputRef,
}) => {
  const [label, setLabel] = useState('');
  const [amountRaw, setAmountRaw] = useState('');
  const [category, setCategory] = useState<CategoryId>('alimentation');
  const [date, setDate] = useState(() => getTodayISO());
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedLabel = label.trim();
    if (!trimmedLabel) {
      setError('Veuillez saisir un libellé pour la dépense.');
      return;
    }

    const parsedAmount = parsePositiveInt(amountRaw);
    if (parsedAmount === null) {
      setError('Le montant doit être un nombre entier positif (sans virgule).');
      return;
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setError('Veuillez sélectionner une date valide.');
      return;
    }

    onAddExpense({
      label: trimmedLabel,
      amount: parsedAmount,
      category,
      date,
    });

    setLabel('');
    setAmountRaw('');
    setError(null);
  };

  return (
    <section
      aria-label="Ajouter une dépense"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"
    >
      <h2 className="font-display text-base font-bold text-[#111815]">
        Nouvelle dépense
      </h2>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
        <div>
          <label htmlFor="expense-label" className="block text-xs font-medium text-slate-600">
            Libellé
          </label>
          <input
            ref={labelInputRef}
            id="expense-label"
            type="text"
            maxLength={60}
            value={label}
            onChange={(e) => {
              setLabel(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Ex : Facture Senelec, Car rapide, Courses"
            className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-[#111815] transition-colors placeholder:text-slate-400 focus:border-[#0D6E5B] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="expense-amount" className="block text-xs font-medium text-slate-600">
              Montant (FCFA)
            </label>
            <div className="relative mt-1.5">
              <input
                id="expense-amount"
                type="text"
                inputMode="numeric"
                value={amountRaw}
                onChange={(e) => {
                  setAmountRaw(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Ex : 5000"
                className="font-mono tabular-nums h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 pr-14 text-base font-semibold text-[#111815] transition-colors placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 focus:border-[#0D6E5B] focus:bg-white focus:outline-none"
              />
              <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-semibold text-slate-500">
                FCFA
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="expense-date" className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>Date</span>
              {date && (
                <span className="font-mono tabular-nums text-[11px] text-slate-400">
                  {formatDateFR(date)}
                </span>
              )}
            </label>
            <input
              id="expense-date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (error) setError(null);
              }}
              className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm font-medium text-[#111815] transition-colors focus:border-[#0D6E5B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <span className="block text-xs font-medium text-slate-600">Catégorie</span>
          <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B] ${
                    isSelected
                      ? 'border-[#0D6E5B] bg-[#0D6E5B] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0D6E5B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0A5748] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Ajouter la dépense</span>
        </button>
      </form>
    </section>
  );
};
