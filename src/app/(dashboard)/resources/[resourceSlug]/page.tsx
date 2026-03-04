import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getResourceBySlug } from '@/lib/api';
import Card from '@/components/ui/Card';
import ResourceHeader from '@/components/resource/ResourceHeader';
import AggregateCostCurve from '@/components/resource/AggregateCostCurve';
import MinesTable from '@/components/resource/MinesTable';
import ResourceProgressGrid from '@/components/resource/ResourceProgressGrid';

interface ResourceDetailPageProps {
  params: Promise<{ resourceSlug: string }>;
}

export default async function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const { resourceSlug } = await params;
  const resource = await getResourceBySlug(resourceSlug);

  if (!resource) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Back link */}
      <Link
        href="/resources"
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
        Back to Resources
      </Link>

      {/* Header */}
      <ResourceHeader resource={resource} />

      {/* Aggregate Cost Curve */}
      <Card header="Industry Cost Curve">
        <AggregateCostCurve mines={resource.mines} />
      </Card>

      {/* Mines Table + Progress Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card header="Mines" className="xl:col-span-2">
          <MinesTable mines={resource.mines} />
        </Card>

        <Card header="Progress Overview" className="xl:col-span-2">
          <ResourceProgressGrid mines={resource.mines} />
        </Card>
      </div>
    </div>
  );
}
