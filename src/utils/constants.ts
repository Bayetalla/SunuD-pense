import type { CategoryId } from '../types/expense';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
}

export const CATEGORIES: readonly CategoryMeta[] = [
  { id: 'energie_eau', label: 'Énergie & Eau' },
  { id: 'transport', label: 'Transport' },
  { id: 'alimentation', label: 'Alimentation' },
  { id: 'connexion', label: 'Connexion' },
  { id: 'autre', label: 'Autre' },
] as const;

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  energie_eau: 'Énergie & Eau',
  transport: 'Transport',
  alimentation: 'Alimentation',
  connexion: 'Connexion',
  autre: 'Autre',
};

export const STORAGE_KEY = 'sunudepense_state_v1';
