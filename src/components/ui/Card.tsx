import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
}

export default function Card({ children, className, header }: CardProps) {
  return (
    <div className={cn('rounded-xl border border-slate-200 bg-white shadow-sm', className)}>
      {header && (
        <div className="border-b border-slate-100 px-5 py-3">
          {typeof header === 'string' ? (
            <h3 className="text-sm font-semibold text-slate-900">{header}</h3>
          ) : (
            header
          )}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}
