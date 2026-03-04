import type { ProgressScores } from './progress';

export type ResourceType = 'vanadium' | 'lithium' | 'iron_ore' | 'gold' | 'copper' | 'rare_earths';

export type AustralianState = 'WA' | 'NT' | 'QLD' | 'NSW' | 'VIC' | 'SA' | 'TAS' | 'ACT';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface JORCResource {
  totalMt: number;
  gradePercent: number;
  gradeUnit: string;
  classification: {
    measured: number;
    indicated: number;
    inferred: number;
  };
  reportDate: string;
}

export interface CostCurveData {
  aiscPerTonne: number;
  marketPricePerTonne: number;
  projections: Array<{
    year: number;
    resourceMt: number;
    aiscPerTonne: number;
  }>;
}

export interface Mine {
  id: string;
  name: string;
  projectName: string;
  companyName: string;
  asxTicker: string;
  resourceType: ResourceType;
  state: AustralianState;
  location: {
    region: string;
    coordinates: Coordinates;
  };
  resource: JORCResource;
  costCurve: CostCurveData;
  progressScores: ProgressScores;
  llmSummary: string | null;
  lastUpdated: string;
  hasRecentChange: boolean;
  recentChangeDescription: string | null;
}

export interface Resource {
  slug: string;
  name: string;
  chemicalFormula: string;
  unit: string;
  currentPrice: number;
  priceHistory: PricePoint[];
  mines: Mine[];
}

export interface PricePoint {
  date: string;
  price: number;
}

// Re-export progress types for convenience
export type { ProgressScores, ProgressCategory, ProgressCategoryKey } from './progress';
