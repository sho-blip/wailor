'use client';

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { CostCurveData } from '@/types/mine';
import { formatCurrency, formatMt } from '@/lib/utils';

interface CostCurveChartProps {
  projections: CostCurveData['projections'];
  marketPricePerTonne: number;
  aiscPerTonne: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    dataKey: string;
  }>;
  label?: string | number;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg">
      <p className="mb-1 text-xs font-semibold text-slate-700">Year: {label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-xs" style={{ color: entry.color }}>
          {entry.name}:{' '}
          {entry.dataKey === 'resourceMt'
            ? formatMt(entry.value)
            : formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function CostCurveChart({
  projections,
  marketPricePerTonne,
  aiscPerTonne,
}: CostCurveChartProps) {
  if (!projections.length) {
    return (
      <div className="flex h-80 items-center justify-center text-sm text-slate-400">
        No projection data available
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        <span>
          Current AISC: <span className="font-semibold text-amber-600">{formatCurrency(aiscPerTonne)}/t</span>
        </span>
        <span>
          Market Price: <span className="font-semibold text-green-600">{formatCurrency(marketPricePerTonne)}/t</span>
        </span>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={projections} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

          <XAxis
            dataKey="year"
            tick={{ fontSize: 12, fill: '#64748b' }}
            tickLine={false}
            axisLine={{ stroke: '#cbd5e1' }}
          />

          {/* Left Y-axis: USD/t */}
          <YAxis
            yAxisId="cost"
            orientation="left"
            tick={{ fontSize: 11, fill: '#64748b' }}
            tickLine={false}
            axisLine={{ stroke: '#cbd5e1' }}
            tickFormatter={(v: number) => `$${v}`}
            label={{
              value: 'USD/t',
              angle: -90,
              position: 'insideLeft',
              offset: 10,
              style: { fontSize: 11, fill: '#94a3b8' },
            }}
          />

          {/* Right Y-axis: Mt */}
          <YAxis
            yAxisId="resource"
            orientation="right"
            tick={{ fontSize: 11, fill: '#64748b' }}
            tickLine={false}
            axisLine={{ stroke: '#cbd5e1' }}
            tickFormatter={(v: number) => `${v}Mt`}
            label={{
              value: 'Mt',
              angle: 90,
              position: 'insideRight',
              offset: 10,
              style: { fontSize: 11, fill: '#94a3b8' },
            }}
          />

          <Tooltip content={<CustomTooltip />} />

          <Legend
            wrapperStyle={{ fontSize: 12 }}
            iconSize={10}
          />

          <ReferenceLine
            yAxisId="cost"
            y={marketPricePerTonne}
            stroke="#22c55e"
            strokeDasharray="6 3"
            strokeWidth={1.5}
            label={{
              value: `Market $${marketPricePerTonne}`,
              position: 'right',
              fill: '#22c55e',
              fontSize: 11,
            }}
          />

          <Bar
            yAxisId="resource"
            dataKey="resourceMt"
            name="Resource (Mt)"
            fill="#93c5fd"
            fillOpacity={0.5}
            radius={[4, 4, 0, 0]}
          />

          <Line
            yAxisId="cost"
            type="monotone"
            dataKey="aiscPerTonne"
            name="AISC (USD/t)"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ fill: '#f59e0b', r: 3 }}
            activeDot={{ r: 5, fill: '#d97706' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
