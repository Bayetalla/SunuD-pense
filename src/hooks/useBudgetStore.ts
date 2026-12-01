import { useCallback, useEffect, useMemo, useState } from 'react';
import type { AppState, CategoryId, Expense } from '../types/expense';
import { generateId, getNextMonthKey } from '../utils/format';
import { loadAppState, saveAppState } from '../utils/storage';

export interface NewExpenseInput {
  label: string;
  amount: number;
  category: CategoryId;
  date: string;
}

export function useBudgetStore() {
  const [state, setState] = useState<AppState>(() => loadAppState());

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const setBudget = useCallback((amount: number) => {
    if (!Number.isInteger(amount) || amount <= 0) return;
    setState((prev) => ({
      ...prev,
      budget: amount,
    }));
  }, []);

  const addExpense = useCallback((input: NewExpenseInput) => {
    const expense: Expense = {
      id: generateId(),
      label: input.label.trim(),
      amount: input.amount,
      category: input.category,
      date: input.date,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      expenses: [expense, ...prev.expenses],
    }));
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((item) => item.id !== id),
    }));
  }, []);

  const startNewMonth = useCallback(() => {
    setState((prev) => ({
      budget: prev.budget,
      currentMonth: getNextMonthKey(prev.currentMonth),
      expenses: [],
    }));
  }, []);

  const totalSpent = useMemo(
    () => state.expenses.reduce((sum, item) => sum + item.amount, 0),
    [state.expenses]
  );

  const remaining = state.budget - totalSpent;

  const percentUsed = useMemo(() => {
    if (state.budget <= 0) return 0;
    return Math.round((totalSpent / state.budget) * 100);
  }, [state.budget, totalSpent]);

  const totalsByCategory = useMemo(() => {
    const totals: Record<CategoryId, number> = {
      energie_eau: 0,
      transport: 0,
      alimentation: 0,
      connexion: 0,
      autre: 0,
    };
    for (const item of state.expenses) {
      totals[item.category] += item.amount;
    }
    return totals;
  }, [state.expenses]);

  const sortedExpenses = useMemo(() => {
    return [...state.expenses].sort((a, b) => {
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [state.expenses]);

  const nextMonthKey = useMemo(
    () => getNextMonthKey(state.currentMonth),
    [state.currentMonth]
  );

  return {
    state,
    totalSpent,
    remaining,
    percentUsed,
    totalsByCategory,
    sortedExpenses,
    nextMonthKey,
    setBudget,
    addExpense,
    deleteExpense,
    startNewMonth,
  };
}
