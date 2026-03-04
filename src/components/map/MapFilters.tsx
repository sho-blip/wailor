'use client';

import type { ResourceType } from '@/types/mine';
import { RESOURCE_COLORS, RESOURCE_LABELS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface MapFiltersProps {
  resourceTypes: ResourceType[];
  selectedTypes: ResourceType[];
  onToggle: (type: ResourceType) => void;
  showOnlyChanges: boolean;
  onToggleChanges: () => void;
}

export default function MapFilters({
  resourceTypes,
  selectedTypes,
  onToggle,
  showOnlyChanges,
  onToggleChanges,
}: MapFiltersProps) {
  return (
    <div className="absolute left-4 right-4 top-4 z-[1000] flex flex-wrap items-center gap-2">
      {resourceTypes.map((type) => {
        const isSelected = selectedTypes.includes(type);
        return (
          <button
            key={type}
            onClick={() => onToggle(type)}
            className={cn(
              'flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium shadow-sm transition-all',
              isSelected
                ? 'border-gray-300 bg-white text-gray-900'
                : 'border-transparent bg-white/60 text-gray-400 hover:bg-white/80'
            )}
          >
            <span
              className={cn(
                'inline-block h-2.5 w-2.5 rounded-full transition-opacity',
                !isSelected && 'opacity-40'
              )}
              style={{ backgroundColor: RESOURCE_COLORS[type] }}
            />
            {RESOURCE_LABELS[type]}
          </button>
        );
      })}

      <div className="h-5 w-px bg-gray-300" />

      <button
        onClick={onToggleChanges}
        className={cn(
          'flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium shadow-sm transition-all',
          showOnlyChanges
            ? 'border-amber-300 bg-amber-50 text-amber-800'
            : 'border-transparent bg-white/60 text-gray-400 hover:bg-white/80'
        )}
      >
        <span
          className={cn(
            'inline-block h-2 w-2 rounded-full bg-amber-500',
            showOnlyChanges && 'animate-pulse'
          )}
        />
        New changes only
      </button>
    </div>
  );
}
