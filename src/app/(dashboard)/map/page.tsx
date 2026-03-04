import { getMines } from '@/lib/api';
import MapWrapper from '@/components/map/MapWrapper';

export const metadata = {
  title: 'Map | Wailor',
  description: 'Interactive map of Australian mining projects',
};

export default async function MapPage() {
  const mines = await getMines();

  return (
    <div className="h-[calc(100vh-0px)]">
      <MapWrapper mines={mines} />
    </div>
  );
}
