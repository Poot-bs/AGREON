import type { IrrigationZone, IrrigationRule } from '@/types';
import { apiClient } from '../apiClient';

export const mockIrrigationZones: IrrigationZone[] = [
  { id: 'iz1', name: 'Zone A — North Wheat', fieldId: 'f1', status: 'active', mode: 'auto', moistureLevel: 68, targetMoisture: 65, waterUsage: 2400, lastIrrigated: '2026-05-29T05:00:00Z', schedule: { startTime: '05:00', duration: 45, days: ['Mon','Wed','Fri'], enabled: true } },
  { id: 'iz2', name: 'Zone B — East Olive', fieldId: 'f2', status: 'active', mode: 'auto', moistureLevel: 42, targetMoisture: 55, waterUsage: 3100, lastIrrigated: '2026-05-29T07:45:00Z', schedule: { startTime: '06:00', duration: 60, days: ['Mon','Tue','Wed','Thu','Fri'], enabled: true } },
  { id: 'iz3', name: 'Zone C — Greenhouse', fieldId: 'f3', status: 'active', mode: 'auto', moistureLevel: 75, targetMoisture: 70, waterUsage: 800, lastIrrigated: '2026-05-29T04:30:00Z', schedule: { startTime: '04:30', duration: 30, days: ['Mon','Wed','Fri','Sun'], enabled: true } },
  { id: 'iz4', name: 'Zone D — Citrus', fieldId: 'f4', status: 'inactive', mode: 'manual', moistureLevel: 22, targetMoisture: 60, waterUsage: 4200, lastIrrigated: '2026-05-27T06:00:00Z' },
  { id: 'iz5', name: 'Zone E — Herbs', fieldId: 'f5', status: 'active', mode: 'auto', moistureLevel: 62, targetMoisture: 60, waterUsage: 350, lastIrrigated: '2026-05-29T06:00:00Z', schedule: { startTime: '06:00', duration: 20, days: ['Tue','Thu','Sat'], enabled: true } },
  { id: 'iz6', name: 'Zone F — Vineyard', fieldId: 'f6', status: 'scheduled', mode: 'auto', moistureLevel: 38, targetMoisture: 50, waterUsage: 1800, lastIrrigated: '2026-05-28T16:00:00Z', schedule: { startTime: '07:00', duration: 50, days: ['Mon','Wed','Fri'], enabled: true } },
];

export const mockIrrigationRules: IrrigationRule[] = [
  { id: 'ir1', name: 'Low Moisture Auto-Start', condition: 'Soil moisture drops below 30%', action: 'Activate irrigation for 45 minutes', enabled: true, zoneId: 'iz2' },
  { id: 'ir2', name: 'Rain Delay', condition: 'Rain detected or forecasted within 6 hours', action: 'Delay scheduled irrigation by 24 hours', enabled: true, zoneId: 'all' },
  { id: 'ir3', name: 'High Temperature Boost', condition: 'Temperature exceeds 35°C for 3+ hours', action: 'Increase irrigation duration by 25%', enabled: true, zoneId: 'all' },
  { id: 'ir4', name: 'Greenhouse Optimal', condition: 'Moisture above target moisture + 10%', action: 'Skip next scheduled irrigation cycle', enabled: true, zoneId: 'iz3' },
  { id: 'ir5', name: 'Night Efficiency', condition: 'Temperature below 20°C after sunset', action: 'Reduce irrigation flow rate by 15%', enabled: false, zoneId: 'all' },
];

export const mockWaterUsageHistory = [
  { name: 'Week 1', zoneA: 2200, zoneB: 2800, zoneC: 750, zoneD: 4000, total: 9750 },
  { name: 'Week 2', zoneA: 2400, zoneB: 3100, zoneC: 800, zoneD: 4200, total: 10500 },
  { name: 'Week 3', zoneA: 2100, zoneB: 2900, zoneC: 700, zoneD: 3800, total: 9500 },
  { name: 'Week 4', zoneA: 2300, zoneB: 3200, zoneC: 850, zoneD: 0, total: 6350 },
];

export const irrigationService = {
  getZones: () => apiClient.get(mockIrrigationZones, 400),
  getRules: () => apiClient.get(mockIrrigationRules, 300),
  toggleZone: (id: string, status: 'active' | 'inactive') => apiClient.post({ id, status }, { success: true }, 600),
};
