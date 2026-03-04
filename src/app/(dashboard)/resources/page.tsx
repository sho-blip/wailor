import Link from 'next/link';
import { getResources } from '@/lib/api';
import { formatMt, formatNumber } from '@/lib/utils';

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-slate-900">Resources</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => {
          const totalMt = resource.mines.reduce((sum, m) => sum + m.resource.totalMt, 0);

          return (
            <Link
              key={resource.slug}
              href={`/resources/${resource.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex items-baseline gap-2">
                <h2 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600">
                  {resource.name}
                </h2>
                <span className="text-sm text-slate-400">{resource.chemicalFormula}</span>
              </div>

              <div className="mt-3 flex gap-6 text-sm text-slate-500">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">Mines</p>
                  <p className="font-semibold text-slate-700">
                    {formatNumber(resource.mines.length)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Total Resource
                  </p>
                  <p className="font-semibold text-slate-700">{formatMt(totalMt)}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
