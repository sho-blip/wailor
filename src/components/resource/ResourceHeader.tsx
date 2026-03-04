'use client';

import { useMemo } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import type { Resource } from '@/types/mine';
import { formatCurrency, formatMt, formatNumber } from '@/lib/utils';

interface ResourceHeaderProps {
  resource: Resource;
}

export default function ResourceHeader({ resource }: ResourceHeaderProps) {
  const totalMines = resource.mines.length;

  const aggregateMt = useMemo(
    () => resource.mines.reduce((sum, m) => sum + m.resource.totalMt, 0),
    [resource.mines]
  );

  const sparklineData = useMemo(() => {
    const points = resource.priceHistory.slice(-8);
    return points.map((p) => ({ date: p.date, price: p.price }));
  }, [resource.priceHistory]);

  const isTrendingUp = useMemo(() => {
    if (sparklineData.length < 2) return true;
    return sparklineData[sparklineData.length - 1].price >= sparklineData[sparklineData.length - 2].price;
  }, [sparklineData]);

  const trendColor = isTrendingUp ? '#22c55e' : '#ef4444';
  const gradientId = `sparkline-gradient-${resource.slug}`;

  return (
    <div className="space-y-4">
      {/* Title */}
      <div className="flex items-baseline gap-3">
        <h1 className="text-3xl font-bold text-slate-900">{resource.name}</h1>
        <span className="text-lg text-slate-400">{resource.chemicalFormula}</span>
      </div>

      {/* Stats row */}
      <div className="flex flex-wrap items-center gap-6">
        <div className="space-y-0.5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Mines</p>
          <p className="text-xl font-semibold text-slate-900">{formatNumber(totalMines)}</p>
        </div>

        <div className="h-10 w-px bg-slate-200" />

        <div className="space-y-0.5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Aggregate Resource
          </p>
          <p className="text-xl font-semibold text-slate-900">{formatMt(aggregateMt)}</p>
        </div>

        <div className="h-10 w-px bg-slate-200" />

        <div className="space-y-0.5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Market Price
          </p>
          <p className="text-xl font-semibold text-slate-900">
            {formatCurrency(resource.currentPrice)}/{resource.unit.replace('USD/', '')}
          </p>
        </div>

        <div className="h-10 w-px bg-slate-200" />

        {/* Price Sparkline */}
        <div className="space-y-0.5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Price Trend
          </p>
          <div style={{ width: 200, height: 48 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparklineData} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={trendColor} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={trendColor} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={trendColor}
                  strokeWidth={2}
                  fill={`url(#${gradientId})`}
                  dot={false}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
