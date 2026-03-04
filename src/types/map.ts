import { Coordinates, ResourceType } from './mine';

export interface MapViewState {
  longitude: number;
  latitude: number;
  zoom: number;
  bearing?: number;
  pitch?: number;
}

export interface MarkerData {
  mineId: string;
  coordinates: Coordinates;
  resourceType: ResourceType;
  hasUnreadChange: boolean;
  label: string;
}

export interface MapFilterState {
  resourceTypes: ResourceType[];
  showOnlyWithChanges: boolean;
}
