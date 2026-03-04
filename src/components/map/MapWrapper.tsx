'use client';

import dynamic from 'next/dynamic';
import type { Mine } from '@/types/mine';

const MapContainer = dynamic(
  () => import('@/components/map/MapContainer'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <p className="text-sm text-slate-500">Loading map...</p>
        </div>
      </div>
    ),
  }
);

export default function MapWrapper({ mines }: { mines: Mine[] }) {
  return <MapContainer mines={mines} />;
}
