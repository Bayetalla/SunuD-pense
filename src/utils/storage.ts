import type { AppState, CategoryId, Expense } from '../types/expense';
import { CATEGORY_LABELS, STORAGE_KEY } from './constants';
import { getCurrentMonthKey } from './format';

function isValidCategory(value: unknown): value is CategoryId {
  return typeof value === 'string' && value in CATEGORY_LABELS;
}

function isValidExpense(item: unknown): item is Expense {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.label === 'string' &&
    typeof candidate.amount === 'number' &&
    Number.isInteger(candidate.amount) &&
    candidate.amount > 0 &&
    isValidCategory(candidate.category) &&
    typeof candidate.date === 'string' &&
    typeof candidate.createdAt === 'string'
  );
}

export function getDefaultState(): AppState {
  return {
    budget: 0,
    currentMonth: getCurrentMonthKey(),
    expenses: [],
  };
}

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const budget =
      typeof parsed.budget === 'number' && Number.isInteger(parsed.budget) && parsed.budget >= 0
        ? parsed.budget
        : 0;
    const currentMonth =
      typeof parsed.currentMonth === 'string' && /^\d{4}-\d{2}$/.test(parsed.currentMonth)
        ? parsed.currentMonth
        : getCurrentMonthKey();
    const expenses = Array.isArray(parsed.expenses)
      ? parsed.expenses.filter(isValidExpense)
      : [];

    return { budget, currentMonth, expenses };
  } catch {
    return getDefaultState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing write errors gracefully
  }
}
