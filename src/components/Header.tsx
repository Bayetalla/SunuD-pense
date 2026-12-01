import React from 'react';
import { PencilLine, Wallet } from 'lucide-react';
import { formatMonthYearFR } from '../utils/format';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  currentMonth: string;
  hasBudget: boolean;
  onEditBudget: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMonth,
  hasBudget,
  onEditBudget,
}) => {
  const monthLabel = formatMonthYearFR(currentMonth);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D6E5B] text-white"
            aria-hidden="true"
          >
            <Wallet className="h-4 w-4" />
          </div>
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="font-display shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-[#111815]">
              SunuDépense
            </span>
            <span className="hidden text-slate-300 sm:inline" aria-hidden="true">·</span>
            <span className="hidden truncate text-sm font-medium text-slate-500 sm:inline">
              {monthLabel}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <PWAInstallButton />
          <button
            type="button"
            onClick={onEditBudget}
            className="flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-[#111815] transition-colors hover:border-[#0D6E5B]/40 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B] sm:text-sm"
          >
            <PencilLine className="h-4 w-4 shrink-0 text-[#0D6E5B]" aria-hidden="true" />
            <span>{hasBudget ? 'Modifier budget' : 'Définir budget'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
