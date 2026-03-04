'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import type { Mine, ProgressCategoryKey } from '@/types/mine';
import { getScoreColor } from '@/lib/constants';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';

interface ResourceProgressGridProps {
  mines: Mine[];
}

const CATEGORY_KEYS: ProgressCategoryKey[] = [
  'financing',
  'deposit',
  'environmental',
  'government',
  'construction',
];

export default function ResourceProgressGrid({ mines }: ResourceProgressGridProps) {
  const router = useRouter();

  const sorted = useMemo(
    () => [...mines].sort((a, b) => b.progressScores.overall - a.progressScores.overall),
    [mines]
  );

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      {sorted.map((mine) => {
        const overallColor = getScoreColor(mine.progressScores.overall);

        return (
          <div
            key={mine.id}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-slate-300 hover:shadow-md"
            onClick={() => router.push(`/mines/${mine.id}`)}
          >
            {/* Header */}
            <div className="mb-3 flex items-start justify-between">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">{mine.name}</p>
                <Badge variant="blue" className="mt-1">
                  {mine.asxTicker}
                </Badge>
              </div>
              <div className="ml-2 text-right">
                <p
                  className="text-2xl font-bold"
                  style={{ color: overallColor }}
                >
                  {mine.progressScores.overall.toFixed(1)}
                </p>
                <p className="text-[10px] uppercase tracking-wide text-slate-400">overall</p>
              </div>
            </div>

            {/* Category progress bars */}
            <div className="space-y-2">
              {CATEGORY_KEYS.map((key) => {
                const cat = mine.progressScores.categories[key];
                return (
                  <ProgressBar
                    key={key}
                    label={cat.label}
                    score={cat.score}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
