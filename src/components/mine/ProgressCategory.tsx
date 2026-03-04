'use client';

import { useState } from 'react';
import type { ProgressCategory as ProgressCategoryType } from '@/types/progress';
import { getScoreColor } from '@/lib/constants';
import { relativeTime } from '@/lib/utils';
import ScoreIndicator from '@/components/ui/ScoreIndicator';

interface ProgressCategoryProps {
  category: ProgressCategoryType;
}

export default function ProgressCategoryItem({ category }: ProgressCategoryProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const scoreColor = getScoreColor(category.score);

  return (
    <div className="border-b border-slate-100 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="flex w-full items-center gap-3 px-1 py-3 text-left transition-colors hover:bg-slate-50"
        aria-expanded={isExpanded}
      >
        {/* Score badge */}
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: scoreColor }}
        >
          {category.score}
        </span>

        {/* Label + short description */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-800">{category.label}</span>
            <ScoreIndicator score={category.score} size="sm" showLabel />
          </div>
          <p className="truncate text-xs text-slate-500">{category.shortDescription}</p>
        </div>

        {/* Expand chevron */}
        <svg
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {/* Expandable content */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-3 px-1 pb-4 pl-11">
          {/* Detail text */}
          <p className="text-sm leading-relaxed text-slate-600">{category.detailText}</p>

          {/* Last updated */}
          <p className="text-xs text-slate-400">Updated: {relativeTime(category.lastUpdated)}</p>

          {/* Sources */}
          {category.sources.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500">Sources:</p>
              <ul className="space-y-0.5">
                {category.sources.map((source, idx) => (
                  <li key={idx} className="text-xs text-slate-400">
                    {source.startsWith('http') ? (
                      <a
                        href={source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 underline hover:text-blue-600"
                      >
                        {source}
                      </a>
                    ) : (
                      source
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
