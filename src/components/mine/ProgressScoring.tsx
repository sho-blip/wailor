'use client';

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import type { ProgressScores } from '@/types/progress';
import { getScoreColor, getScoreLabel } from '@/lib/constants';
import ProgressBar from '@/components/ui/ProgressBar';
import ProgressCategoryItem from '@/components/mine/ProgressCategory';

interface ProgressScoringProps {
  progressScores: ProgressScores;
}

const CATEGORY_ORDER: Array<keyof ProgressScores['categories']> = [
  'financing',
  'deposit',
  'environmental',
  'government',
  'construction',
];

export default function ProgressScoring({ progressScores }: ProgressScoringProps) {
  const { overall, categories } = progressScores;
  const overallColor = getScoreColor(overall);
  const overallLabel = getScoreLabel(overall);

  const radarData = CATEGORY_ORDER.map((key) => ({
    category: categories[key].label,
    score: categories[key].score,
    fullMark: 10,
  }));

  return (
    <div className="space-y-6">
      {/* Overall score */}
      <div className="flex items-center gap-4">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-2xl font-bold text-white"
          style={{ backgroundColor: overallColor }}
        >
          {overall}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">Overall Score</p>
          <p className="text-xs text-slate-500" style={{ color: overallColor }}>
            {overallLabel}
          </p>
        </div>
      </div>

      {/* Radar chart - hidden on small screens */}
      <div className="hidden sm:block">
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="75%">
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis
              dataKey="category"
              tick={{ fontSize: 11, fill: '#64748b' }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 10]}
              tick={{ fontSize: 10, fill: '#94a3b8' }}
              tickCount={6}
              axisLine={false}
            />
            <Radar
              name="Progress"
              dataKey="score"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.2}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Progress bars - visible only on small screens */}
      <div className="space-y-3 sm:hidden">
        {CATEGORY_ORDER.map((key) => (
          <ProgressBar
            key={key}
            label={categories[key].label}
            score={categories[key].score}
          />
        ))}
      </div>

      {/* Category details - always visible */}
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Category Breakdown
        </h4>
        <div className="divide-y divide-slate-100">
          {CATEGORY_ORDER.map((key) => (
            <ProgressCategoryItem key={key} category={categories[key]} />
          ))}
        </div>
      </div>
    </div>
  );
}
