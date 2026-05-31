// ========================================
// AGREON — Mock Dashboard Data
// ========================================
import type { DashboardStats, WeatherData, Alert, ActivityItem } from '@/types';
import { apiClient } from '../apiClient';

export const mockDashboardStats: DashboardStats = {
  totalFields: 6,
  healthyFields: 3,
  warningFields: 2,
  criticalFields: 1,
  overallHealthScore: 82.4,
  activeIrrigationZones: 4,
  totalWaterUsage: 12450.5,
  aiScansToday: 12,
};

export const mockWeather: WeatherData = {
  temperature: 28.5,
  humidity: 55,
  windSpeed: 12.4,
  condition: 'partly-cloudy',
  forecast: [
    { day: 'Mon', high: 30, low: 18, condition: 'sunny', humidity: 45 },
    { day: 'Tue', high: 28, low: 17, condition: 'partly-cloudy', humidity: 52 },
    { day: 'Wed', high: 25, low: 16, condition: 'rainy', humidity: 78 },
    { day: 'Thu', high: 27, low: 17, condition: 'cloudy', humidity: 60 },
    { day: 'Fri', high: 31, low: 19, condition: 'sunny', humidity: 40 },
    { day: 'Sat', high: 29, low: 18, condition: 'partly-cloudy', humidity: 50 },
    { day: 'Sun', high: 32, low: 20, condition: 'sunny', humidity: 38 },
  ],
};

export const mockAlerts: Alert[] = [
  { id: 'a1', type: 'critical', title: 'Disease Detected', message: 'Citrus greening disease detected in West Citrus Orchard. Immediate action required.', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false, fieldId: 'f4' },
  { id: 'a2', type: 'warning', title: 'Low Soil Moisture', message: 'East Olive Grove moisture level dropped below 45%. Consider scheduling irrigation.', timestamp: new Date(Date.now() - 7200000).toISOString(), read: false, fieldId: 'f2' },
  { id: 'a3', type: 'warning', title: 'Pest Alert', message: 'Aphid activity detected near Vineyard Slope. AI recommends preventive spray.', timestamp: new Date(Date.now() - 86400000).toISOString(), read: false, fieldId: 'f6' },
  { id: 'a4', type: 'info', title: 'Irrigation Complete', message: 'Automated irrigation cycle completed for South Tomato Greenhouse.', timestamp: new Date(Date.now() - 120000000).toISOString(), read: true },
  { id: 'a5', type: 'success', title: 'AI Scan Complete', message: 'North Wheat Field scan completed. No diseases detected. Health score: 92%.', timestamp: new Date(Date.now() - 170000000).toISOString(), read: true, fieldId: 'f1' },
];

export const mockActivities: ActivityItem[] = [
  { id: 'act1', type: 'scan', title: 'AI Scan Completed', description: 'Disease scan on North Wheat Field — No issues found', timestamp: new Date(Date.now() - 1800000).toISOString() },
  { id: 'act2', type: 'irrigation', title: 'Irrigation Activated', description: 'Auto-irrigation started on East Olive Grove — Zone B', timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: 'act3', type: 'alert', title: 'Critical Alert', description: 'Citrus greening detected in West Citrus Orchard', timestamp: new Date(Date.now() - 5400000).toISOString() },
  { id: 'act4', type: 'field', title: 'Field Updated', description: 'Central Herb Garden soil data refreshed', timestamp: new Date(Date.now() - 7200000).toISOString() },
  { id: 'act5', type: 'device', title: 'Drone Deployed', description: 'Drone AGR-D1 scanning Vineyard Slope aerial view', timestamp: new Date(Date.now() - 86400000).toISOString() },
];

export const mockCropPerformance = [
  { name: 'Jan', wheat: 65, olives: 72, tomatoes: 80, oranges: 78 },
  { name: 'Feb', wheat: 68, olives: 70, tomatoes: 82, oranges: 75 },
  { name: 'Mar', wheat: 72, olives: 74, tomatoes: 85, oranges: 72 },
  { name: 'Apr', wheat: 78, olives: 76, tomatoes: 88, oranges: 68 },
  { name: 'May', wheat: 85, olives: 78, tomatoes: 92, oranges: 45 },
];

export const mockWaterUsage = [
  { name: 'Mon', usage: 1800.5, target: 2000 },
  { name: 'Tue', usage: 2100.2, target: 2000 },
  { name: 'Wed', usage: 1500.8, target: 2000 },
  { name: 'Thu', usage: 1900.1, target: 2000 },
  { name: 'Fri', usage: 2200.9, target: 2000 },
  { name: 'Sat', usage: 1700.3, target: 2000 },
  { name: 'Sun', usage: 1400.4, target: 2000 },
];

export const mockYieldTrend = [
  { name: 'Jan', yield: 180 },
  { name: 'Feb', yield: 220 },
  { name: 'Mar', yield: 260 },
  { name: 'Apr', yield: 290 },
  { name: 'May', yield: 300 },
  { name: 'Jun', yield: 280 },
  { name: 'Jul', yield: 310 },
  { name: 'Aug', yield: 295 },
  { name: 'Sep', yield: 320 },
];

export const mockYieldData = [
  { name: 'Jan', actual: 2.15, predicted: 2.3 },
  { name: 'Feb', actual: 2.42, predicted: 2.5 },
  { name: 'Mar', actual: 3.11, predicted: 2.9 },
  { name: 'Apr', actual: 3.84, predicted: 3.5 },
  { name: 'May', actual: 4.21, predicted: 4.0 },
  { name: 'Jun', actual: 0, predicted: 4.5 },
  { name: 'Jul', actual: 0, predicted: 5.0 },
];

export const mockProductionBreakdown = [
  { name: 'Wheat', value: 40, color: '#7C3AED' },
  { name: 'Tomatoes', value: 30, color: '#14B8A6' },
  { name: 'Olives', value: 20, color: '#22C55E' },
  { name: 'Other', value: 10, color: '#E5E7EB' },
];

export const mockTasks = [
  { id: 't1', name: 'Irrigation System Check', assignedTo: 'Yassine B.', dueDate: '2026-06-02', status: 'pending' as const },
  { id: 't2', name: 'Pest Control - Olive Grove', assignedTo: 'Fatima K.', dueDate: '2026-06-05', status: 'in_progress' as const },
  { id: 't3', name: 'Soil Sampling - Wheat Field', assignedTo: 'Ahmed M.', dueDate: '2026-06-08', status: 'pending' as const },
  { id: 't4', name: 'Drone Aerial Scan', assignedTo: 'Yassine B.', dueDate: '2026-06-01', status: 'in_progress' as const },
];

export const mockHarvestSummary = [
  { crop: 'Tomatoes', amount: '150', unit: 'tons', icon: '🍅' },
  { crop: 'Wheat', amount: '320', unit: 'tons', icon: '🌾' },
  { crop: 'Olives', amount: '85', unit: 'tons', icon: '🫒' },
];

export const dashboardService = {
  getStats: () => apiClient.get(mockDashboardStats, 500),
  getWeather: () => apiClient.get(mockWeather, 600),
  getAlerts: () => apiClient.get(mockAlerts, 400),
  getActivities: () => apiClient.get(mockActivities, 450),
};
