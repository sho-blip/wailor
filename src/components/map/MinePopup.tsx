import type { Mine } from '@/types/mine';
import { formatMt, formatGrade } from '@/lib/utils';
import { RESOURCE_LABELS } from '@/lib/constants';

interface MinePopupProps {
  mine: Mine;
  onViewDetails: () => void;
}

export default function MinePopup({ mine, onViewDetails }: MinePopupProps) {
  return (
    <div className="min-w-[240px] max-w-[300px] p-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-900 leading-tight">
          {mine.name}
        </h3>
        <span className="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-xs font-medium text-gray-600">
          {mine.asxTicker}
        </span>
      </div>

      <p className="mt-0.5 text-xs text-gray-500">{mine.companyName}</p>

      <div className="mt-2 rounded-md bg-gray-50 px-2.5 py-1.5">
        <p className="text-xs font-medium text-gray-700">
          {RESOURCE_LABELS[mine.resourceType]}
        </p>
        <p className="text-sm font-semibold text-gray-900">
          {formatMt(mine.resource.totalMt)} @{' '}
          {formatGrade(mine.resource.gradePercent, mine.resource.gradeUnit)}
        </p>
      </div>

      <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
        <svg
          className="h-3.5 w-3.5 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
          />
        </svg>
        <span>
          {mine.location.region}, {mine.state}
        </span>
      </div>

      {mine.hasRecentChange && mine.recentChangeDescription && (
        <div className="mt-2 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5">
          <p className="text-xs font-medium text-amber-800">Recent Change</p>
          <p className="mt-0.5 text-xs text-amber-700">
            {mine.recentChangeDescription}
          </p>
        </div>
      )}

      <button
        onClick={onViewDetails}
        className="mt-3 flex w-full items-center justify-center gap-1 rounded-md bg-gray-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-gray-800"
      >
        View Details
        <svg
          className="h-3.5 w-3.5"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
          />
        </svg>
      </button>
    </div>
  );
}
