import { VANADIUM_MINES, VANADIUM_RESOURCE } from '@/data/mockMines';
import type { Mine, Resource } from '@/types/mine';

export async function getMines(): Promise<Mine[]> {
  return VANADIUM_MINES;
}

export async function getMineById(id: string): Promise<Mine | null> {
  return VANADIUM_MINES.find((m) => m.id === id) ?? null;
}

export async function getResourceBySlug(slug: string): Promise<Resource | null> {
  if (slug === 'vanadium') {
    return VANADIUM_RESOURCE;
  }
  return null;
}

export async function getResources(): Promise<Resource[]> {
  return [VANADIUM_RESOURCE];
}
