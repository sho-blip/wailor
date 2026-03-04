import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getMineById } from '@/lib/api';
import Card from '@/components/ui/Card';
import MineMetadataHeader from '@/components/mine/MineMetadataHeader';
import CostCurveChart from '@/components/mine/CostCurveChart';
import ProgressScoring from '@/components/mine/ProgressScoring';
import LLMSummaryCard from '@/components/mine/LLMSummaryCard';

interface MineDetailPageProps {
  params: Promise<{ mineId: string }>;
}

export default async function MineDetailPage({ params }: MineDetailPageProps) {
  const { mineId } = await params;
  const mine = await getMineById(mineId);

  if (!mine) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Back link */}
      <Link
        href="/map"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-800"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        Back to Map
      </Link>

      {/* Metadata header */}
      <MineMetadataHeader mine={mine} />

      {/* Two-column grid: Cost Curve + Progress Scoring */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card header="Cost Curve &amp; Projections">
          <CostCurveChart
            projections={mine.costCurve.projections}
            marketPricePerTonne={mine.costCurve.marketPricePerTonne}
            aiscPerTonne={mine.costCurve.aiscPerTonne}
          />
        </Card>

        <Card header="Progress Scoring">
          <ProgressScoring progressScores={mine.progressScores} />
        </Card>
      </div>

      {/* LLM Summary */}
      <LLMSummaryCard summary={mine.llmSummary} />
    </div>
  );
}
