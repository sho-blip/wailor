export type ProgressCategoryKey =
  | 'financing'
  | 'deposit'
  | 'environmental'
  | 'government'
  | 'construction';

export interface ProgressCategory {
  key: ProgressCategoryKey;
  label: string;
  score: number;
  shortDescription: string;
  detailText: string;
  lastUpdated: string;
  sources: string[];
}

export interface ProgressScores {
  overall: number;
  categories: Record<ProgressCategoryKey, ProgressCategory>;
}
