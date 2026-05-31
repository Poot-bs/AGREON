// ========================================
// AGREON — App Store (Dashboard + Global State)
// ========================================
import { create } from 'zustand';
import type { Field, Alert, AIScan, IrrigationZone, Device, IrrigationRule } from '@/types';
import { mockFields } from '@/services/mock/mockFields';
import { mockAlerts, mockActivities } from '@/services/mock/mockDashboard';
import { mockScans } from '@/services/mock/mockAI';
import { mockIrrigationZones, mockIrrigationRules } from '@/services/mock/mockIrrigation';
import { mockDevices } from '@/services/mock/mockDevices';
import type { ActivityItem } from '@/types';

interface AppState {
  // Fields
  fields: Field[];
  addField: (field: Field) => void;
  updateField: (id: string, data: Partial<Field>) => void;
  deleteField: (id: string) => void;

  // Alerts
  alerts: Alert[];
  markAlertRead: (id: string) => void;
  unreadCount: () => number;

  // Activities
  activities: ActivityItem[];

  // AI Scans
  scans: AIScan[];
  addScan: (scan: AIScan) => void;

  // Irrigation
  irrigationZones: IrrigationZone[];
  toggleZone: (id: string) => void;
  setZoneMode: (id: string, mode: 'manual' | 'auto') => void;
  irrigationRules: IrrigationRule[];

  // Devices
  devices: Device[];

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
  // Fields
  fields: mockFields,
  addField: (field) => set((s) => ({ fields: [...s.fields, field] })),
  updateField: (id, data) =>
    set((s) => ({
      fields: s.fields.map((f) => (f.id === id ? { ...f, ...data } : f)),
    })),
  deleteField: (id) => set((s) => ({ fields: s.fields.filter((f) => f.id !== id) })),

  // Alerts
  alerts: mockAlerts,
  markAlertRead: (id) =>
    set((s) => ({
      alerts: s.alerts.map((a) => (a.id === id ? { ...a, read: true } : a)),
    })),
  unreadCount: () => get().alerts.filter((a) => !a.read).length,

  // Activities
  activities: mockActivities,

  // AI Scans
  scans: mockScans,
  addScan: (scan) => set((s) => ({ scans: [scan, ...s.scans] })),

  // Irrigation
  irrigationZones: mockIrrigationZones,
  toggleZone: (id) =>
    set((s) => ({
      irrigationZones: s.irrigationZones.map((z) =>
        z.id === id ? { ...z, status: z.status === 'active' ? 'inactive' : 'active' } : z
      ),
    })),
  setZoneMode: (id, mode) =>
    set((s) => ({
      irrigationZones: s.irrigationZones.map((z) =>
        z.id === id ? { ...z, mode } : z
      ),
    })),
  irrigationRules: mockIrrigationRules,

  // Devices
  devices: mockDevices,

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
