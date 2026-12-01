const FRENCH_MONTHS = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
];

export function formatNumberSpaces(value: number): string {
  const rounded = Math.trunc(value);
  const sign = rounded < 0 ? '-' : '';
  const digits = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${sign}${digits}`;
}

export function formatFCFA(amount: number): string {
  return `${formatNumberSpaces(amount)} FCFA`;
}

export function formatDateFR(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

export function formatMonthYearFR(yyyyMm: string): string {
  const parts = yyyyMm.split('-');
  if (parts.length !== 2) return yyyyMm;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const monthName = FRENCH_MONTHS[monthIdx];
  if (!monthName || Number.isNaN(year)) return yyyyMm;
  return `${monthName} ${year}`;
}

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getCurrentMonthKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function getNextMonthKey(currentMonth: string): string {
  const realCurrent = getCurrentMonthKey();
  if (currentMonth < realCurrent) {
    return realCurrent;
  }
  const [yStr, mStr] = currentMonth.split('-');
  let year = Number(yStr);
  let month = Number(mStr);
  if (Number.isNaN(year) || Number.isNaN(month)) {
    return realCurrent;
  }
  month += 1;
  if (month > 12) {
    month = 1;
    year += 1;
  }
  return `${year}-${String(month).padStart(2, '0')}`;
}

export function parsePositiveInt(raw: string): number | null {
  const cleaned = raw.replace(/\s+/g, '').trim();
  if (!/^\d+$/.test(cleaned)) {
    return null;
  }
  const num = Number(cleaned);
  if (!Number.isSafeInteger(num) || num <= 0) {
    return null;
  }
  return num;
}

export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
