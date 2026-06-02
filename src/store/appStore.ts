// ========================================
// AGREON — App Store (Dashboard + Global State)
// ========================================
import { create } from 'zustand';
import type {
  Field,
  Alert,
  AIScan,
  IrrigationZone,
  Device,
  IrrigationRule,
  SensorLiveUpdate,
  IrrigationLiveUpdate,
} from '@/types';
import { sensorTypeToDataKey } from '@/lib/sensorUtils';
import { mapIrrigationZone, mapIrrigationRule } from '@/lib/irrigationUtils';
import { api } from '@/services/api';
import { mockFields } from '@/services/mock/mockFields';
import { mockAlerts, mockActivities } from '@/services/mock/mockDashboard';
import { mockScans } from '@/services/mock/mockAI';
import { mockIrrigationZones, mockIrrigationRules } from '@/services/mock/mockIrrigation';
import { mockDevices } from '@/services/mock/mockDevices';
import type { ActivityItem } from '@/types';

interface AppState {
  // Farms & Fields
  farms: any[];
  fetchFarms: () => Promise<void>;
  fields: Field[];
  fetchFields: (farmId: string) => Promise<void>;
  addField: (field: Field) => void;
  updateField: (id: string, data: Partial<Field>) => void;
  deleteField: (id: string) => void;

  // Alerts
  alerts: Alert[];
  fetchAlerts: () => Promise<void>;
  markAlertRead: (id: string) => void;
  unreadCount: () => number;

  // Activities
  activities: ActivityItem[];

  // AI Scans
  scans: AIScan[];
  fetchScans: (farmId: string) => Promise<void>;
  addScan: (scan: AIScan) => void;

  // Irrigation
  irrigationZones: IrrigationZone[];
  fetchIrrigation: (fieldId: string) => Promise<void>;
  toggleZone: (id: string) => void;
  setZoneMode: (id: string, mode: 'manual' | 'auto') => void;
  irrigationRules: IrrigationRule[];
  fetchIrrigationRules: (fieldId: string) => Promise<void>;
  applyIrrigationUpdate: (update: IrrigationLiveUpdate) => void;

  // Devices & live IoT
  devices: Device[];
  fetchDevices: (fieldId: string) => Promise<void>;
  liveSensorReadings: Record<string, SensorLiveUpdate>;
  sensorSparkHistory: Record<string, number[]>;
  realtimeConnected: boolean;
  applySensorReading: (update: SensorLiveUpdate) => void;
  setRealtimeConnected: (connected: boolean) => void;
  getLiveReadingByType: (type: string) => SensorLiveUpdate | undefined;

  // Sidebar
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Global AI scan modal
  globalScanOpen: boolean;
  openGlobalScan: () => void;
  closeGlobalScan: () => void;

  // Command palette (⌘K)
  commandPaletteOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Farms & Fields
  farms: [],
  fetchFarms: async () => {
    try {
      const farms = await api.get<any[]>('/farms');
      set({ farms });
      if (farms.length > 0) {
        const farmId = farms[0].id;
        get().fetchFields(farmId);
      }
    } catch (e) { console.error('Failed to fetch farms', e); }
  },
  fields: mockFields, // Keep mock as fallback for UI
  fetchFields: async (farmId: string) => {
    try {
      const fields = await api.get<Field[]>(`/fields?farmId=${farmId}`);
      if (fields && fields.length > 0) {
        set({ fields });
        get().fetchDevices(fields[0].id);
        get().fetchIrrigation(fields[0].id);
        get().fetchIrrigationRules(fields[0].id);
      }
    } catch (e) { console.error('Failed to fetch fields', e); }
  },
  addField: async (field) => {
    try {
      // Find the first farm id to attach the field to
      const farmId = get().farms.length > 0 ? get().farms[0].id : null;
      if (!farmId) {
        console.error('No farm found to attach field');
        return;
      }
      
      const newField = await api.post<Field>('/fields', {
        farmId,
        name: field.name,
        area: field.area,
        areaUnit: field.areaUnit,
        status: field.status === 'healthy' ? 'ACTIVE' : field.status === 'warning' ? 'ACTIVE' : 'CRITICAL',
        latitude: field.location?.lat,
        longitude: field.location?.lng,
      });
      set((s) => ({ fields: [...s.fields, { ...field, id: newField.id }] }));
    } catch (e) { console.error('Failed to add field', e); }
  },
  updateField: async (id, data) => {
    try {
      await api.patch(`/fields/${id}`, {
        name: data.name,
        area: data.area,
        areaUnit: data.areaUnit,
      });
      set((s) => ({
        fields: s.fields.map((f) => (f.id === id ? { ...f, ...data } : f)),
      }));
    } catch (e) { console.error('Failed to update field', e); }
  },
  deleteField: async (id) => {
    try {
      await api.delete(`/fields/${id}`);
      set((s) => ({ fields: s.fields.filter((f) => f.id !== id) }));
    } catch (e) { console.error('Failed to delete field', e); }
  },

  // Alerts
  alerts: mockAlerts,
  fetchAlerts: async () => {
    try {
      const alerts = await api.get<Alert[]>('/notifications');
      if (alerts && alerts.length > 0) {
        set({ alerts });
      }
    } catch (e) { console.error('Failed to fetch alerts', e); }
  },
  markAlertRead: async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      set((s) => ({
        alerts: s.alerts.map((a) => (a.id === id ? { ...a, read: true } : a)),
      }));
    } catch (e) { console.error('Failed to mark alert as read', e); }
  },
  unreadCount: () => get().alerts.filter((a) => !a.read).length,

  // Activities
  activities: mockActivities,

  // AI Scans
  scans: mockScans,
  fetchScans: async (farmId: string) => {
    try {
      const scans = await api.post<AIScan[]>(`/ai/farms/${farmId}/recommendations`);
      // Maps recommendations to scans if needed, leaving mock fallback
    } catch (e) { console.error('Failed to fetch scans', e); }
  },
  addScan: (scan) => set((s) => ({ scans: [scan, ...s.scans] })),

  // Irrigation
  irrigationZones: mockIrrigationZones,
  fetchIrrigation: async (fieldId: string) => {
    try {
      const zones = await api.get<Record<string, unknown>[]>(`/irrigation?fieldId=${fieldId}`);
      if (zones && zones.length > 0) {
        set({ irrigationZones: zones.map(mapIrrigationZone) });
      }
    } catch (e) { console.error('Failed to fetch irrigation', e); }
  },
  fetchIrrigationRules: async (fieldId: string) => {
    try {
      const rules = await api.get<Record<string, unknown>[]>(`/irrigation-rules?fieldId=${fieldId}`);
      if (rules && rules.length > 0) {
        set({ irrigationRules: rules.map(mapIrrigationRule) });
      }
    } catch (e) { console.error('Failed to fetch irrigation rules', e); }
  },
  applyIrrigationUpdate: (update) =>
    set((s) => {
      const status =
        update.status === 'ACTIVE'
          ? 'active'
          : update.status === 'SCHEDULED'
            ? 'scheduled'
            : 'inactive';

      const hasZone = s.irrigationZones.some((z) => z.id === update.zoneId);
      const irrigationZones = hasZone
        ? s.irrigationZones.map((z) =>
            z.id === update.zoneId
              ? {
                  ...z,
                  status: status as IrrigationZone['status'],
                  moistureLevel:
                    update.moistureLevel !== undefined
                      ? Math.round(update.moistureLevel)
                      : z.moistureLevel,
                }
              : z,
          )
        : s.irrigationZones;

      return {
        irrigationZones,
        activities: [
          {
            id: `irr-${update.zoneId}-${update.timestamp}`,
            type: 'irrigation' as const,
            title: update.reason ?? `Zone ${status}`,
            description: `Irrigation zone is now ${status}${
              update.moistureLevel !== undefined ? ` · ${Math.round(update.moistureLevel)}% moisture` : ''
            }`,
            timestamp: update.timestamp,
            icon: 'droplets',
          },
          ...s.activities.slice(0, 19),
        ],
      };
    }),
  toggleZone: async (id) => {
    const zone = get().irrigationZones.find(z => z.id === id);
    if (!zone) return;
    try {
      const newStatus = zone.status === 'active' ? 'stop' : 'start';
      await api.post(`/irrigation/${id}/${newStatus}`);
      set((s) => ({
        irrigationZones: s.irrigationZones.map((z) =>
          z.id === id ? { ...z, status: z.status === 'active' ? 'inactive' : 'active' } : z
        ),
      }));
    } catch (e) { console.error('Failed to toggle irrigation', e); }
  },
  setZoneMode: async (id, mode) => {
    try {
      await api.patch(`/irrigation/${id}`, { mode: mode.toUpperCase() });
      set((s) => ({
        irrigationZones: s.irrigationZones.map((z) =>
          z.id === id ? { ...z, mode } : z
        ),
      }));
    } catch (e) { console.error('Failed to update irrigation mode', e); }
  },
  irrigationRules: mockIrrigationRules,

  // Devices & live IoT
  devices: mockDevices,
  liveSensorReadings: {},
  sensorSparkHistory: {},
  realtimeConnected: false,
  fetchDevices: async (fieldId: string) => {
    try {
      const sensors = await api.get<any[]>(`/sensors?fieldId=${fieldId}`);
      if (sensors && sensors.length > 0) {
        const liveSensorReadings: Record<string, SensorLiveUpdate> = {};
        const mapped = sensors.map((s) => {
          const latest = s.readings?.[0];
          const data: Record<string, number | string> = {};
          if (latest) {
            data[sensorTypeToDataKey(s.type)] = latest.value;
            liveSensorReadings[s.id] = {
              sensorId: s.id,
              fieldId: s.fieldId,
              farmId: '',
              name: s.name,
              type: s.type,
              value: latest.value,
              unit: latest.unit ?? s.unit,
              timestamp: latest.timestamp,
            };
          }
          return {
            id: s.id,
            name: s.name,
            type: 'sensor' as const,
            status: (s.status === 'ONLINE' ? 'online' : s.status === 'MAINTENANCE' ? 'maintenance' : 'offline') as Device['status'],
            battery: 100,
            lastSeen: latest?.timestamp ?? s.updatedAt,
            data: Object.keys(data).length ? data : undefined,
          };
        });
        set({ devices: mapped, liveSensorReadings });
      }
    } catch (e) { console.error('Failed to fetch devices', e); }
  },
  applySensorReading: (update) =>
    set((s) => {
      const key = sensorTypeToDataKey(update.type);
      const history = s.sensorSparkHistory[update.sensorId] ?? [];
      const nextHistory = [...history, update.value].slice(-12);

      const devices = s.devices.map((d) => {
        if (d.id !== update.sensorId) return d;
        return {
          ...d,
          status: 'online' as const,
          lastSeen: update.timestamp,
          data: { ...d.data, [key]: update.value },
        };
      });

      return {
        liveSensorReadings: { ...s.liveSensorReadings, [update.sensorId]: update },
        sensorSparkHistory: { ...s.sensorSparkHistory, [update.sensorId]: nextHistory },
        devices,
        activities: [
          {
            id: `live-${update.sensorId}-${update.timestamp}`,
            type: 'device' as const,
            title: `${update.name} updated`,
            description: `${key}: ${update.value}${update.unit ?? ''}`,
            timestamp: update.timestamp,
            icon: 'radio',
          },
          ...s.activities.slice(0, 19),
        ],
      };
    }),
  setRealtimeConnected: (connected) => set({ realtimeConnected: connected }),
  getLiveReadingByType: (type) => {
    const readings = Object.values(get().liveSensorReadings);
    return readings.find((r) => r.type === type);
  },

  // Sidebar
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  // Global AI scan
  globalScanOpen: false,
  openGlobalScan: () => set({ globalScanOpen: true, commandPaletteOpen: false }),
  closeGlobalScan: () => set({ globalScanOpen: false }),

  commandPaletteOpen: false,
  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),
  toggleCommandPalette: () => set((s) => ({ commandPaletteOpen: !s.commandPaletteOpen })),
}));
