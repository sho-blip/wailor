import Card from '@/components/ui/Card';

interface LLMSummaryCardProps {
  summary: string | null;
}

export default function LLMSummaryCard({ summary }: LLMSummaryCardProps) {
  if (!summary) {
    return (
      <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Animated shimmer border */}
        <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-200 via-purple-200 to-blue-200 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-60" />
        <div className="animate-shimmer absolute inset-0 rounded-xl bg-[linear-gradient(110deg,transparent_25%,rgba(147,197,253,0.15)_50%,transparent_75%)] bg-[length:250%_100%]" />

        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          {/* AI icon */}
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-purple-50">
            <svg
              className="h-7 w-7 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
              />
            </svg>
          </div>

          <p className="text-sm font-semibold text-slate-600">AI-Powered Analysis</p>
          <p className="mt-1 text-xs text-slate-400">Coming soon</p>
        </div>
      </div>
    );
  }

  return (
    <Card
      header={
        <div className="flex items-center gap-2">
          <svg
            className="h-4 w-4 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
            />
          </svg>
          <h3 className="text-sm font-semibold text-slate-900">AI Analysis</h3>
        </div>
      }
    >
      <div className="prose prose-sm prose-slate max-w-none">
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">{summary}</p>
      </div>
    </Card>
  );
}
