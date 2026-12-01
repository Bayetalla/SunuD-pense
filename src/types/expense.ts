export type CategoryId =
  | 'energie_eau'
  | 'transport'
  | 'alimentation'
  | 'connexion'
  | 'autre';

export type FilterCategory = CategoryId | 'all';

export interface Expense {
  id: string;
  label: string;
  amount: number;
  category: CategoryId;
  date: string;
  createdAt: string;
}

export interface AppState {
  budget: number;
  currentMonth: string;
  expenses: Expense[];
}
