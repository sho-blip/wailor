'use client';

import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { Mine } from '@/types/mine';
import { formatCurrency, formatMt, formatGrade } from '@/lib/utils';

interface AggregateCostCurveProps {
  mines: Mine[];
}

interface CostCurveDataPoint {
  name: string;
  ticker: string;
  aisc: number;
  resourceMt: number;
  gradePercent: number;
  gradeUnit: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: CostCurveDataPoint;
  }>;
}

function getBarColor(aisc: number, minAisc: number, maxAisc: number): string {
  if (maxAisc === minAisc) return '#22c55e';
  const ratio = (aisc - minAisc) / (maxAisc - minAisc);
  // Interpolate from green (low cost) to red (high cost)
  const r = Math.round(34 + ratio * (239 - 34));
  const g = Math.round(197 - ratio * (197 - 68));
  const b = Math.round(94 - ratio * (94 - 68));
  return `rgb(${r}, ${g}, ${b})`;
}

function CostCurveTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg">
      <p className="mb-1 text-xs font-semibold text-slate-700">{data.name}</p>
      <p className="text-xs text-slate-600">
        AISC: <span className="font-medium">{formatCurrency(data.aisc)}/t</span>
      </p>
      <p className="text-xs text-slate-600">
        Resource: <span className="font-medium">{formatMt(data.resourceMt)}</span>
      </p>
      <p className="text-xs text-slate-600">
        Grade:{' '}
        <span className="font-medium">{formatGrade(data.gradePercent, data.gradeUnit)}</span>
      </p>
    </div>
  );
}

export default function AggregateCostCurve({ mines }: AggregateCostCurveProps) {
  const { chartData, marketPrice, minAisc, maxAisc } = useMemo(() => {
    const sorted = [...mines].sort(
      (a, b) => a.costCurve.aiscPerTonne - b.costCurve.aiscPerTonne
    );

    const data: CostCurveDataPoint[] = sorted.map((mine) => ({
      name: mine.name,
      ticker: mine.asxTicker,
      aisc: mine.costCurve.aiscPerTonne,
      resourceMt: mine.resource.totalMt,
      gradePercent: mine.resource.gradePercent,
      gradeUnit: mine.resource.gradeUnit,
    }));

    const mktPrice = mines.length > 0 ? mines[0].costCurve.marketPricePerTonne : 0;
    const aiscs = data.map((d) => d.aisc);
    const min = aiscs.length > 0 ? Math.min(...aiscs) : 0;
    const max = aiscs.length > 0 ? Math.max(...aiscs) : 0;

    return { chartData: data, marketPrice: mktPrice, minAisc: min, maxAisc: max };
  }, [mines]);

  if (!chartData.length) {
    return (
      <div className="flex h-80 items-center justify-center text-sm text-slate-400">
        No mine data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

        <XAxis
          dataKey="ticker"
          tick={{ fontSize: 12, fill: '#64748b' }}
          tickLine={false}
          axisLine={{ stroke: '#cbd5e1' }}
        />

        <YAxis
          tick={{ fontSize: 11, fill: '#64748b' }}
          tickLine={false}
          axisLine={{ stroke: '#cbd5e1' }}
          tickFormatter={(v: number) => `$${v.toLocaleString()}`}
          domain={[0, Math.ceil((marketPrice * 1.1) / 1000) * 1000]}
          label={{
            value: 'AISC (USD/t)',
            angle: -90,
            position: 'insideLeft',
            offset: 0,
            style: { fontSize: 11, fill: '#94a3b8' },
          }}
        />

        <Tooltip content={<CostCurveTooltip />} />

        <ReferenceLine
          y={marketPrice}
          stroke="#22c55e"
          strokeDasharray="6 3"
          strokeWidth={2}
          label={{
            value: `Market Price: ${formatCurrency(marketPrice)}/t`,
            position: 'insideTopRight',
            fill: '#16a34a',
            fontSize: 11,
            fontWeight: 600,
          }}
        />

        <Bar dataKey="aisc" radius={[4, 4, 0, 0]} maxBarSize={80}>
          {chartData.map((entry) => (
            <Cell
              key={entry.ticker}
              fill={getBarColor(entry.aisc, minAisc, maxAisc)}
              fillOpacity={0.85}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
