import { cn } from '@/lib/utils';
import { getScoreColor, getScoreLabel } from '@/lib/constants';

interface ScoreIndicatorProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: 'h-2.5 w-2.5',
  md: 'h-3 w-3',
  lg: 'h-4 w-4',
};

export default function ScoreIndicator({ score, size = 'md', showLabel = false, className }: ScoreIndicatorProps) {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span
        className={cn('rounded-full', sizeStyles[size])}
        style={{ backgroundColor: color }}
      />
      {showLabel && <span className="text-xs font-medium text-slate-600">{label}</span>}
    </span>
  );
}
