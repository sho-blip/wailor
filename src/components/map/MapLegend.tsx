import { RESOURCE_COLORS, RESOURCE_LABELS } from '@/lib/constants';
import type { ResourceType } from '@/types/mine';

const RESOURCE_TYPE_ORDER: ResourceType[] = [
  'vanadium',
  'lithium',
  'iron_ore',
  'gold',
  'copper',
  'rare_earths',
];

export default function MapLegend() {
  return (
    <div className="absolute bottom-6 left-4 z-[1000] rounded-lg border border-gray-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-sm">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Legend
      </p>

      <div className="space-y-1.5">
        {RESOURCE_TYPE_ORDER.map((type) => (
          <div key={type} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: RESOURCE_COLORS[type] }}
            />
            <span className="text-xs text-gray-700">
              {RESOURCE_LABELS[type]}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 border-t border-gray-100 pt-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-amber-500 shadow-sm" />
          </span>
          <span className="text-xs text-gray-700">New unread change</span>
        </div>
      </div>
    </div>
  );
}
