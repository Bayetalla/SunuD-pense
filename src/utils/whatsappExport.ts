import type { AppState, CategoryId } from '../types/expense';
import { CATEGORIES } from './constants';
import { formatFCFA, formatMonthYearFR } from './format';

export function buildWhatsAppReport(state: AppState): string {
  const monthLabel = formatMonthYearFR(state.currentMonth);
  const totalSpent = state.expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = state.budget - totalSpent;

  const totalsByCategory: Record<CategoryId, number> = {
    energie_eau: 0,
    transport: 0,
    alimentation: 0,
    connexion: 0,
    autre: 0,
  };

  for (const expense of state.expenses) {
    totalsByCategory[expense.category] += expense.amount;
  }

  const lines = [
    `📊 Bilan SunuDépense – ${monthLabel}`,
    '',
    `Budget : ${formatFCFA(state.budget)}`,
    `Dépensé : ${formatFCFA(totalSpent)}`,
    `Reste : ${formatFCFA(remaining)}`,
    '',
    'Répartition :',
    ...CATEGORIES.map((cat) => `• ${cat.label} : ${formatFCFA(totalsByCategory[cat.id])}`),
  ];

  return lines.join('\n');
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
