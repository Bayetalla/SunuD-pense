import React from 'react';
import {
  Bus,
  MoreHorizontal,
  ShoppingBasket,
  Trash2,
  Wifi,
  Zap,
} from 'lucide-react';
import type { CategoryId, Expense } from '../types/expense';
import { CATEGORY_LABELS } from '../utils/constants';
import { formatDateFR, formatFCFA } from '../utils/format';

interface ExpenseItemProps {
  expense: Expense;
  onRequestDelete: (expense: Expense) => void;
}

const CATEGORY_STYLES: Record<
  CategoryId,
  { icon: React.ComponentType<{ className?: string }>; bg: string; fg: string }
> = {
  energie_eau: {
    icon: Zap,
    bg: 'bg-amber-50',
    fg: 'text-amber-700',
  },
  transport: {
    icon: Bus,
    bg: 'bg-sky-50',
    fg: 'text-sky-700',
  },
  alimentation: {
    icon: ShoppingBasket,
    bg: 'bg-teal-50',
    fg: 'text-teal-700',
  },
  connexion: {
    icon: Wifi,
    bg: 'bg-indigo-50',
    fg: 'text-indigo-700',
  },
  autre: {
    icon: MoreHorizontal,
    bg: 'bg-slate-100',
    fg: 'text-slate-600',
  },
};

export const ExpenseItem: React.FC<ExpenseItemProps> = ({
  expense,
  onRequestDelete,
}) => {
  const meta = CATEGORY_STYLES[expense.category];
  const Icon = meta.icon;

  return (
    <li className="flex items-center justify-between gap-3 py-3.5">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.bg} ${meta.fg}`}
          aria-hidden="true"
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#111815]">
            {expense.label}
          </p>
          <p className="mt-0.5 truncate text-xs text-slate-500">
            <span>{CATEGORY_LABELS[expense.category]}</span>
            <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
            <span className="tabular-nums">{formatDateFR(expense.date)}</span>
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <span className="font-mono tabular-nums whitespace-nowrap text-sm font-bold text-[#111815]">
          {formatFCFA(expense.amount)}
        </span>
        <button
          type="button"
          onClick={() => onRequestDelete(expense)}
          aria-label={`Supprimer ${expense.label}`}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
};
