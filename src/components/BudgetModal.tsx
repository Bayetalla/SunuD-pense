import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { formatFCFA, formatMonthYearFR, parsePositiveInt } from '../utils/format';

interface BudgetModalProps {
  isOpen: boolean;
  currentBudget: number;
  currentMonth: string;
  onSave: (budget: number) => void;
  onClose: () => void;
}

const PRESET_BUDGETS = [100000, 150000, 250000, 400000];

export const BudgetModal: React.FC<BudgetModalProps> = ({
  isOpen,
  currentBudget,
  currentMonth,
  onSave,
  onClose,
}) => {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setValue(currentBudget > 0 ? String(currentBudget) : '');
      setError(null);
    }
  }, [isOpen, currentBudget]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parsePositiveInt(value);
    if (parsed === null) {
      setError('Veuillez saisir un montant entier supérieur à 0 FCFA.');
      return;
    }
    onSave(parsed);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="budget-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" aria-hidden="true" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="budget-modal-title" className="text-lg font-bold text-[#111815]">
              {currentBudget > 0 ? 'Modifier le budget mensuel' : 'Définir le budget mensuel'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {formatMonthYearFR(currentMonth)} · Montant entier en FCFA
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="budget-amount-input"
              className="block text-sm font-medium text-slate-700"
            >
              Budget du mois (FCFA)
            </label>
            <div className="relative mt-1.5">
              <input
                id="budget-amount-input"
                type="text"
                inputMode="numeric"
                autoFocus
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Ex : 250000"
                className="font-mono tabular-nums h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 pr-16 text-lg font-semibold text-[#111815] transition-colors placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 focus:border-[#0D6E5B] focus:bg-white focus:outline-none"
              />
              <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-semibold text-slate-500">
                FCFA
              </span>
            </div>
            {error && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {error}
              </p>
            )}
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Montants rapides</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {PRESET_BUDGETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setValue(String(preset));
                    setError(null);
                  }}
                  className="font-mono tabular-nums flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0D6E5B]/40 hover:bg-teal-50/50 hover:text-[#0D6E5B]"
                >
                  {formatFCFA(preset)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#0D6E5B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0A5748] active:scale-[0.98]"
            >
              Enregistrer le budget
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
