import React from 'react';
import { PencilLine } from 'lucide-react';
import { formatFCFA, formatMonthYearFR } from '../utils/format';

interface BudgetSummaryCardProps {
  budget: number;
  totalSpent: number;
  remaining: number;
  percentUsed: number;
  currentMonth: string;
  onEditBudget: () => void;
}

export const BudgetSummaryCard: React.FC<BudgetSummaryCardProps> = ({
  budget,
  totalSpent,
  remaining,
  percentUsed,
  currentMonth,
  onEditBudget,
}) => {
  const monthLabel = formatMonthYearFR(currentMonth);
  const hasBudget = budget > 0;

  if (!hasBudget) {
    return (
      <section
        aria-label="Synthèse du budget"
        className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"
      >
        <p className="text-xs font-medium text-slate-500">
          Budget mensuel · {monthLabel}
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#111815]">
          Aucun budget défini
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Définissez votre enveloppe du mois en FCFA pour suivre automatiquement votre reste à dépenser.
        </p>

        {totalSpent > 0 && (
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
            <span className="text-slate-600">Total déjà dépensé</span>
            <span className="font-mono tabular-nums font-semibold text-[#111815]">
              {formatFCFA(totalSpent)}
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={onEditBudget}
          className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0D6E5B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0A5748] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
        >
          <PencilLine className="h-4 w-4" aria-hidden="true" />
          <span>Définir mon budget mensuel</span>
        </button>
      </section>
    );
  }

  let statusLabel = 'Maîtrisé';
  let barColorClass = 'bg-teal-600';
  let statusTextClass = 'text-teal-700';

  if (percentUsed > 90) {
    statusLabel = remaining < 0 ? 'Dépassé' : 'Critique';
    barColorClass = 'bg-red-600';
    statusTextClass = 'text-red-700';
  } else if (percentUsed >= 70) {
    statusLabel = 'Vigilance';
    barColorClass = 'bg-amber-500';
    statusTextClass = 'text-amber-700';
  }

  const clampedWidth = Math.min(Math.max(percentUsed, 0), 100);

  return (
    <section
      aria-label="Synthèse du budget"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Reste à dépenser · {monthLabel}
          </p>
          <h1
            className={`font-mono tabular-nums mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl ${
              remaining < 0 ? 'text-red-600' : 'text-[#111815]'
            }`}
          >
            {formatFCFA(remaining)}
          </h1>
        </div>
        <button
          type="button"
          onClick={onEditBudget}
          aria-label="Modifier le budget"
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#111815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
        >
          <PencilLine className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className={statusTextClass}>
            {statusLabel} · {percentUsed} % consommé
          </span>
          <span className="font-mono tabular-nums text-slate-500">
            {percentUsed > 100 ? '100 %+' : `${percentUsed} %`}
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Progression du budget mensuel"
          aria-valuenow={Math.min(percentUsed, 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-3 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColorClass}`}
            style={{ width: `${clampedWidth}%` }}
          />
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
        <div>
          <dt className="text-xs font-medium text-slate-500">Budget mensuel</dt>
          <dd className="font-mono tabular-nums mt-0.5 text-base font-bold text-[#111815]">
            {formatFCFA(budget)}
          </dd>
        </div>
        <div className="text-right">
          <dt className="text-xs font-medium text-slate-500">Total dépensé</dt>
          <dd className="font-mono tabular-nums mt-0.5 text-base font-bold text-[#111815]">
            {formatFCFA(totalSpent)}
          </dd>
        </div>
      </dl>
    </section>
  );
};
