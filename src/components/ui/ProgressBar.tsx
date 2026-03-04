import { cn } from '@/lib/utils';
import { getScoreColor } from '@/lib/constants';

interface ProgressBarProps {
  label: string;
  score: number;
  maxScore?: number;
  className?: string;
}

export default function ProgressBar({ label, score, maxScore = 10, className }: ProgressBarProps) {
  const pct = (score / maxScore) * 100;
  const color = getScoreColor(score);

  return (
    <div className={cn('space-y-1', className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600">{label}</span>
        <span className="text-xs font-bold" style={{ color }}>
          {score}/{maxScore}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
