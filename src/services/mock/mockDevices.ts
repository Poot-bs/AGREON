import type { Device } from '@/types';

export const mockDevices: Device[] = [
  { id: 'd1', name: 'AGR-R1 Field Robot', type: 'robot', status: 'active', battery: 78, lastSeen: '2026-05-29T09:15:00Z', location: { lat: 33.8935, lng: -5.5364 }, task: 'Soil sampling — North Wheat', data: { speed: '0.8 m/s', samplesCollected: 24, coverage: '65%' } },
  { id: 'd2', name: 'AGR-D1 Scout Drone', type: 'drone', status: 'active', battery: 45, lastSeen: '2026-05-29T09:10:00Z', location: { lat: 33.8960, lng: -5.5340 }, task: 'Aerial scan — Vineyard', data: { altitude: '30m', flightTime: '18 min', imagesCapt: 142 } },
  { id: 'd3', name: 'Soil Sensor S1', type: 'sensor', status: 'online', battery: 92, lastSeen: '2026-05-29T09:20:00Z', location: { lat: 33.8952, lng: -5.5378 }, data: { moisture: '68%', temperature: '22°C', pH: '6.8', nitrogen: '45 ppm' } },
  { id: 'd4', name: 'Soil Sensor S2', type: 'sensor', status: 'online', battery: 87, lastSeen: '2026-05-29T09:18:00Z', location: { lat: 33.8938, lng: -5.5332 }, data: { moisture: '42%', temperature: '24°C', pH: '7.1', nitrogen: '38 ppm' } },
  { id: 'd5', name: 'Weather Station W1', type: 'sensor', status: 'online', battery: 100, lastSeen: '2026-05-29T09:20:00Z', location: { lat: 33.8926, lng: -5.5362 }, data: { temperature: '28°C', humidity: '55%', wind: '12 km/h', pressure: '1013 hPa' } },
  { id: 'd6', name: 'AGR-R2 Sprayer Bot', type: 'robot', status: 'maintenance', battery: 15, lastSeen: '2026-05-28T14:00:00Z', task: 'Maintenance — Battery replacement' },
  { id: 'd7', name: 'AGR-D2 Cargo Drone', type: 'drone', status: 'offline', battery: 0, lastSeen: '2026-05-27T10:00:00Z' },
];
