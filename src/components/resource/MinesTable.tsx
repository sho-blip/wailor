'use client';

import { useMemo, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { Mine } from '@/types/mine';
import { cn, formatMt, formatGrade, formatCurrency } from '@/lib/utils';
import { getScoreColor } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import ScoreIndicator from '@/components/ui/ScoreIndicator';

type SortKey = 'name' | 'state' | 'resource' | 'grade' | 'aisc' | 'score';
type SortDir = 'asc' | 'desc';

interface MinesTableProps {
  mines: Mine[];
}

function getSortValue(mine: Mine, key: SortKey): string | number {
  switch (key) {
    case 'name':
      return mine.name.toLowerCase();
    case 'state':
      return mine.state;
    case 'resource':
      return mine.resource.totalMt;
    case 'grade':
      return mine.resource.gradePercent;
    case 'aisc':
      return mine.costCurve.aiscPerTonne;
    case 'score':
      return mine.progressScores.overall;
  }
}

const COLUMNS: Array<{ key: SortKey; label: string; className?: string }> = [
  { key: 'name', label: 'Mine Name' },
  { key: 'state', label: 'State', className: 'hidden sm:table-cell' },
  { key: 'resource', label: 'Resource (Mt)', className: 'hidden md:table-cell' },
  { key: 'grade', label: 'Grade (%)', className: 'hidden md:table-cell' },
  { key: 'aisc', label: 'AISC (USD/t)', className: 'hidden sm:table-cell' },
  { key: 'score', label: 'Progress' },
];

export default function MinesTable({ mines }: MinesTableProps) {
  const router = useRouter();
  const [sortKey, setSortKey] = useState<SortKey>('aisc');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const handleSort = useCallback(
    (key: SortKey) => {
      if (sortKey === key) {
        setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortKey(key);
        setSortDir('asc');
      }
    },
    [sortKey]
  );

  const sorted = useMemo(() => {
    const copy = [...mines];
    copy.sort((a, b) => {
      const aVal = getSortValue(a, sortKey);
      const bVal = getSortValue(b, sortKey);
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [mines, sortKey, sortDir]);

  const handleRowClick = useCallback(
    (id: string) => {
      router.push(`/mines/${id}`);
    },
    [router]
  );

  return (
    <>
      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'cursor-pointer select-none px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 transition-colors hover:text-slate-800',
                    col.className
                  )}
                  onClick={() => handleSort(col.key)}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key && (
                      <span className="text-slate-800">
                        {sortDir === 'asc' ? '\u2191' : '\u2193'}
                      </span>
                    )}
                  </span>
                </th>
              ))}
              <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((mine) => (
              <tr
                key={mine.id}
                className="cursor-pointer transition-colors hover:bg-slate-50"
                onClick={() => handleRowClick(mine.id)}
              >
                <td className="px-3 py-3">
                  <div>
                    <span className="font-medium text-slate-900">{mine.name}</span>
                    <span className="ml-1.5 text-xs text-slate-400">{mine.asxTicker}</span>
                  </div>
                </td>
                <td className="hidden sm:table-cell px-3 py-3 text-slate-600">{mine.state}</td>
                <td className="hidden md:table-cell px-3 py-3 text-slate-600">
                  {formatMt(mine.resource.totalMt)}
                </td>
                <td className="hidden md:table-cell px-3 py-3 text-slate-600">
                  {formatGrade(mine.resource.gradePercent, mine.resource.gradeUnit)}
                </td>
                <td className="hidden sm:table-cell px-3 py-3 text-slate-600">
                  {formatCurrency(mine.costCurve.aiscPerTonne)}
                </td>
                <td className="px-3 py-3">
                  <span className="inline-flex items-center gap-1.5">
                    <ScoreIndicator score={mine.progressScores.overall} size="sm" />
                    <span
                      className="text-xs font-bold"
                      style={{ color: getScoreColor(mine.progressScores.overall) }}
                    >
                      {mine.progressScores.overall.toFixed(1)}
                    </span>
                  </span>
                </td>
                <td className="px-3 py-3">
                  {mine.hasRecentChange && <Badge variant="green">New</Badge>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="space-y-3 sm:hidden">
        {sorted.map((mine) => (
          <div
            key={mine.id}
            className="cursor-pointer rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:bg-slate-50"
            onClick={() => handleRowClick(mine.id)}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium text-slate-900">{mine.name}</p>
                <p className="text-xs text-slate-400">
                  {mine.asxTicker} &middot; {mine.state}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {mine.hasRecentChange && <Badge variant="green">New</Badge>}
                <span className="inline-flex items-center gap-1">
                  <ScoreIndicator score={mine.progressScores.overall} size="sm" />
                  <span
                    className="text-sm font-bold"
                    style={{ color: getScoreColor(mine.progressScores.overall) }}
                  >
                    {mine.progressScores.overall.toFixed(1)}
                  </span>
                </span>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>
                Resource: <span className="font-medium text-slate-700">{formatMt(mine.resource.totalMt)}</span>
              </span>
              <span>
                Grade:{' '}
                <span className="font-medium text-slate-700">
                  {formatGrade(mine.resource.gradePercent, mine.resource.gradeUnit)}
                </span>
              </span>
              <span>
                AISC:{' '}
                <span className="font-medium text-slate-700">
                  {formatCurrency(mine.costCurve.aiscPerTonne)}/t
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
