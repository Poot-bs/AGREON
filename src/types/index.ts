// ========================================
// AGREON — Core Type Definitions
// ========================================

// Auth
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'FARMER' | 'ADMIN' | 'AGRONOMIST' | 'farmer' | 'admin';
  avatar?: string;
  farmName?: string;
  location?: string;
  createdAt?: string; // Align with Prisma
  updatedAt?: string; // Align with Prisma
  joinedAt?: string; // Keep for legacy mock
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  role: 'farmer' | 'admin';
  farmName?: string;
}

// Fields
// Fields
export interface Field {
  id: string;
  farmId?: string; // Align with Prisma
  name: string;
  area: number;
  areaUnit: string; // 'hectares' | 'acres' | 'ha'
  status: 'ACTIVE' | 'INACTIVE' | 'HARVESTING' | 'FALLOW' | 'healthy' | 'warning' | 'critical'; // Prisma + Legacy
  latitude?: number;
  longitude?: number;
  createdAt: string;
  updatedAt?: string;
  
  // Frontend specific / Mock specific fields
  cropType?: string;
  location?: { lat: number; lng: number };
  polygon?: [number, number][]; // Lat, Lng pairs for the field boundary
  healthScore?: number;
  soilMoisture?: number;
  lastUpdated?: string;
  notes?: string;
  imageUrl?: string;
  
  // Relations
  crops?: any[];
  sensors?: any[];
  irrigations?: any[];
  _count?: { crops: number; sensors: number; irrigations: number };
}

// Dashboard
export interface DashboardStats {
  totalFields: number;
  healthyFields: number;
  warningFields: number;
  criticalFields: number;
  overallHealthScore: number;
  activeIrrigationZones: number;
  totalWaterUsage: number;
  aiScansToday: number;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'partly-cloudy';
  forecast: WeatherForecast[];
}

export interface WeatherForecast {
  day: string;
  high: number;
  low: number;
  condition: string;
  humidity: number;
}

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  fieldId?: string;
}

export interface ActivityItem {
  id: string;
  type: 'scan' | 'irrigation' | 'alert' | 'field' | 'device';
  title: string;
  description: string;
  timestamp: string;
  icon?: string;
}

// AI Analysis
export interface AIScan {
  id: string;
  fieldId: string;
  fieldName: string;
  imageUrl: string;
  status: 'processing' | 'completed' | 'failed';
  disease?: DiseaseResult;
  scannedAt: string;
}

export interface DiseaseResult {
  name: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  treatments: Treatment[];
  affectedArea: number;
}

export interface Treatment {
  id: string;
  name: string;
  type: 'chemical' | 'biological' | 'cultural' | 'preventive';
  description: string;
  applicationMethod: string;
  frequency: string;
  estimatedCost: number;
}

// Irrigation
export interface IrrigationZone {
  id: string;
  name: string;
  fieldId: string;
  status: 'active' | 'inactive' | 'scheduled';
  mode: 'manual' | 'auto';
  moistureLevel: number;
  targetMoisture: number;
  waterUsage: number;
  lastIrrigated: string;
  schedule?: IrrigationSchedule;
}

export interface IrrigationSchedule {
  startTime: string;
  duration: number;
  days: string[];
  enabled: boolean;
}

export interface IrrigationRule {
  id: string;
  name: string;
  condition: string;
  action: string;
  enabled: boolean;
  zoneId: string;
}

export interface IrrigationLiveUpdate {
  zoneId: string;
  fieldId: string;
  farmId: string;
  status: string;
  moistureLevel?: number;
  timestamp: string;
  reason?: string;
}

// Analytics
export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
  fill?: string;
}

export interface KPICard {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  change: number;
  changeType: 'increase' | 'decrease';
  period: string;
}

// Realtime IoT
export interface SensorLiveUpdate {
  sensorId: string;
  fieldId: string;
  farmId: string;
  name: string;
  type: string;
  value: number;
  unit: string | null;
  timestamp: string;
}

// Devices
export interface Device {
  id: string;
  name: string;
  type: 'robot' | 'drone' | 'sensor';
  status: 'online' | 'offline' | 'maintenance' | 'active';
  battery: number;
  lastSeen: string;
  location?: { lat: number; lng: number };
  task?: string;
  data?: Record<string, number | string>;
}

// Settings
export type ThemeMode = 'light' | 'dark';
export type Language = 'en' | 'fr' | 'ar';

export interface NotificationPreferences {
  alerts: boolean;
  irrigationUpdates: boolean;
  aiScanResults: boolean;
  weatherAlerts: boolean;
  deviceStatus: boolean;
  weeklyReport: boolean;
}

// Navigation
export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  badge?: number;
}
