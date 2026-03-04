import type { Mine } from '@/types/mine';
import { formatMt, formatGrade, relativeTime, formatNumber } from '@/lib/utils';
import { RESOURCE_LABELS, RESOURCE_COLORS } from '@/lib/constants';
import Badge from '@/components/ui/Badge';

interface MineMetadataHeaderProps {
  mine: Mine;
}

export default function MineMetadataHeader({ mine }: MineMetadataHeaderProps) {
  const { resource, location, costCurve } = mine;
  const { classification } = resource;
  const totalClassified = classification.measured + classification.indicated + classification.inferred;

  const measuredPct = totalClassified > 0 ? (classification.measured / totalClassified) * 100 : 0;
  const indicatedPct = totalClassified > 0 ? (classification.indicated / totalClassified) * 100 : 0;
  const inferredPct = totalClassified > 0 ? (classification.inferred / totalClassified) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Recent change alert */}
      {mine.hasRecentChange && mine.recentChangeDescription && (
        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <svg
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
            />
          </svg>
          <div>
            <p className="text-sm font-semibold text-amber-800">Recent Change</p>
            <p className="text-sm text-amber-700">{mine.recentChangeDescription}</p>
          </div>
        </div>
      )}

      {/* Name + Ticker */}
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{mine.name}</h1>
        <Badge variant="blue">{mine.asxTicker}</Badge>
        <Badge
          variant="default"
          className="border"
          style={{ borderColor: RESOURCE_COLORS[mine.resourceType], color: RESOURCE_COLORS[mine.resourceType] } as React.CSSProperties}
        >
          {RESOURCE_LABELS[mine.resourceType]}
        </Badge>
      </div>

      {/* Company + Project */}
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600">
        <span>
          <span className="font-medium text-slate-500">Company:</span>{' '}
          <span className="font-semibold text-slate-800">{mine.companyName}</span>
        </span>
        <span>
          <span className="font-medium text-slate-500">Project:</span>{' '}
          <span className="font-semibold text-slate-800">{mine.projectName}</span>
        </span>
      </div>

      {/* Location */}
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600">
        <span className="flex items-center gap-1.5">
          <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          {location.region}, {mine.state}
        </span>
        <span className="text-xs text-slate-400">
          {location.coordinates.latitude.toFixed(4)}, {location.coordinates.longitude.toFixed(4)}
        </span>
      </div>

      {/* Resource headline */}
      <div className="space-y-2">
        <p className="text-lg font-semibold text-slate-800">
          {formatMt(resource.totalMt)} @ {formatGrade(resource.gradePercent, resource.gradeUnit)}
        </p>

        {/* JORC classification bar */}
        <div className="space-y-1.5">
          <div className="flex h-2.5 w-full overflow-hidden rounded-full">
            {measuredPct > 0 && (
              <div
                className="h-full bg-green-500 transition-all"
                style={{ width: `${measuredPct}%` }}
                title={`Measured: ${formatNumber(classification.measured)}Mt`}
              />
            )}
            {indicatedPct > 0 && (
              <div
                className="h-full bg-blue-400 transition-all"
                style={{ width: `${indicatedPct}%` }}
                title={`Indicated: ${formatNumber(classification.indicated)}Mt`}
              />
            )}
            {inferredPct > 0 && (
              <div
                className="h-full bg-slate-300 transition-all"
                style={{ width: `${inferredPct}%` }}
                title={`Inferred: ${formatNumber(classification.inferred)}Mt`}
              />
            )}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
              Measured: {formatNumber(classification.measured)}Mt
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-blue-400" />
              Indicated: {formatNumber(classification.indicated)}Mt
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-slate-300" />
              Inferred: {formatNumber(classification.inferred)}Mt
            </span>
          </div>
        </div>
      </div>

      {/* Last updated */}
      <p className="text-xs text-slate-400">
        Last updated: {relativeTime(mine.lastUpdated)} &middot; JORC report: {resource.reportDate}
      </p>
    </div>
  );
}
