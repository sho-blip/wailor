import type { ResourceType } from '@/types/mine';

export const AUSTRALIA_CENTER = {
  latitude: -25.2744,
  longitude: 133.7751,
  zoom: 4,
} as const;

export const RESOURCE_COLORS: Record<ResourceType, string> = {
  vanadium: '#3b82f6',
  lithium: '#10b981',
  iron_ore: '#ef4444',
  gold: '#f59e0b',
  copper: '#f97316',
  rare_earths: '#8b5cf6',
};

export const RESOURCE_LABELS: Record<ResourceType, string> = {
  vanadium: 'Vanadium',
  lithium: 'Lithium',
  iron_ore: 'Iron Ore',
  gold: 'Gold',
  copper: 'Copper',
  rare_earths: 'Rare Earths',
};

export const SCORE_THRESHOLDS = {
  high: 7,
  medium: 4,
} as const;

export function getScoreColor(score: number): string {
  if (score >= SCORE_THRESHOLDS.high) return '#22c55e';
  if (score >= SCORE_THRESHOLDS.medium) return '#f59e0b';
  return '#ef4444';
}

export function getScoreLabel(score: number): string {
  if (score >= SCORE_THRESHOLDS.high) return 'Advanced';
  if (score >= SCORE_THRESHOLDS.medium) return 'Progressing';
  return 'Early Stage';
}
