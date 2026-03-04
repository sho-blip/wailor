'use client';

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { MapContainer as LeafletMap, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useRouter } from 'next/navigation';
import 'leaflet/dist/leaflet.css';
import '@/styles/marker-animations.css';

import type { Mine, ResourceType } from '@/types/mine';
import { AUSTRALIA_CENTER, RESOURCE_COLORS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useReadStatus } from '@/hooks/useReadStatus';

import MinePopup from './MinePopup';
import MapFilters from './MapFilters';
import MapLegend from './MapLegend';

interface MapContainerProps {
  mines: Mine[];
}

const ALL_RESOURCE_TYPES: ResourceType[] = [
  'vanadium',
  'lithium',
  'iron_ore',
  'gold',
  'copper',
  'rare_earths',
];

function createMarkerIcon(resourceType: ResourceType, isUnread: boolean): L.DivIcon {
  const color = RESOURCE_COLORS[resourceType];
  const glowClass = isUnread ? 'mine-marker--unread' : 'mine-marker--read';

  return L.divIcon({
    className: '',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -12],
    html: `<div class="mine-marker mine-marker--${resourceType} ${glowClass}" style="background-color: ${color}"></div>`,
  });
}

function InvalidateSize() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => map.invalidateSize(), 100);
  }, [map]);
  return null;
}

export default function MapContainerComponent({ mines }: MapContainerProps) {
  const router = useRouter();
  const { markAsRead, isUnread } = useReadStatus();

  const [selectedMine, setSelectedMine] = useState<Mine | null>(null);

  const [selectedTypes, setSelectedTypes] = useState<ResourceType[]>(ALL_RESOURCE_TYPES);
  const [showOnlyChanges, setShowOnlyChanges] = useState(false);

  const availableResourceTypes = useMemo(() => {
    const types = new Set(mines.map((m) => m.resourceType));
    return ALL_RESOURCE_TYPES.filter((t) => types.has(t));
  }, [mines]);

  const filteredMines = useMemo(() => {
    return mines.filter((mine) => {
      if (!selectedTypes.includes(mine.resourceType)) return false;
      if (showOnlyChanges && !mine.hasRecentChange) return false;
      return true;
    });
  }, [mines, selectedTypes, showOnlyChanges]);

  const handleToggleType = useCallback((type: ResourceType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }, []);

  const handleToggleChanges = useCallback(() => {
    setShowOnlyChanges((prev) => !prev);
  }, []);

  const handleMarkerClick = useCallback(
    (mine: Mine) => {
      setSelectedMine(mine);
      markAsRead(mine.id);
    },
    [markAsRead]
  );

  const handleViewDetails = useCallback(() => {
    if (selectedMine) {
      router.push(`/mines/${selectedMine.id}`);
    }
  }, [selectedMine, router]);

  const popupRef = useRef<L.Popup>(null);

  return (
    <div className="relative h-full w-full">
      <LeafletMap
        center={[AUSTRALIA_CENTER.latitude, AUSTRALIA_CENTER.longitude]}
        zoom={AUSTRALIA_CENTER.zoom}
        style={{ width: '100%', height: '100%' }}
        zoomControl={true}
        scrollWheelZoom={true}
      >
        <InvalidateSize />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        {filteredMines.map((mine) => {
          const unread = isUnread(mine.id, mine.hasRecentChange);
          const icon = createMarkerIcon(mine.resourceType, unread);

          return (
            <Marker
              key={mine.id}
              position={[
                mine.location.coordinates.latitude,
                mine.location.coordinates.longitude,
              ]}
              icon={icon}
              eventHandlers={{
                click: () => handleMarkerClick(mine),
              }}
            >
              <Popup maxWidth={320} closeButton={true}>
                <MinePopup mine={mine} onViewDetails={() => {
                  router.push(`/mines/${mine.id}`);
                }} />
              </Popup>
            </Marker>
          );
        })}
      </LeafletMap>

      <MapFilters
        resourceTypes={availableResourceTypes}
        selectedTypes={selectedTypes}
        onToggle={handleToggleType}
        showOnlyChanges={showOnlyChanges}
        onToggleChanges={handleToggleChanges}
      />

      <MapLegend />
    </div>
  );
}
