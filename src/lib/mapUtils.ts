import L from 'leaflet';
import type { Field, Device } from '@/types';

export const FARM_CENTER: [number, number] = [33.8935, -5.5364];

export const FIELD_STATUS_COLORS = {
  healthy: '#22c55e',
  warning: '#eab308',
  critical: '#ef4444',
} as const;

export function getFieldStatusColor(status: Field['status']): string {
  return FIELD_STATUS_COLORS[status] ?? FIELD_STATUS_COLORS.healthy;
}

export function getFieldsBounds(fields: Field[]): L.LatLngBounds | null {
  if (fields.length === 0) return null;
  const bounds = L.latLngBounds([]);
  fields.forEach((field) => {
    field.polygon.forEach((point) => bounds.extend(point));
  });
  return bounds.isValid() ? bounds : null;
}

export function getCombinedBounds(fields: Field[], devices: Device[] = []): L.LatLngBounds | null {
  const bounds = L.latLngBounds([]);
  let hasPoints = false;

  fields.forEach((field) => {
    field.polygon.forEach((point) => {
      bounds.extend(point);
      hasPoints = true;
    });
  });

  devices.forEach((device) => {
    if (device.location) {
      bounds.extend([device.location.lat, device.location.lng]);
      hasPoints = true;
    }
  });

  return hasPoints && bounds.isValid() ? bounds : null;
}

export function formatArea(field: Field): string {
  const unit = field.areaUnit === 'hectares' ? 'ha' : 'ac';
  return `${field.area} ${unit}`;
}
