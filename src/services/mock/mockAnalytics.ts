// ========================================
// AGREON — Mock Analytics Data
// ========================================

export type AnalyticsRange = '7d' | '1m' | '6m' | '1y';

export interface AnalyticsKPI {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'down' | 'neutral';
  icon: 'yield' | 'water' | 'disease' | 'cost' | 'sustainability' | 'efficiency';
}

export interface FieldPerformanceRow {
  id: string;
  name: string;
  crop: string;
  area: number;
  healthScore: number;
  yieldPerHa: number;
  waterUsage: number;
  status: 'healthy' | 'warning' | 'critical';
  trend: number;
}

export const analyticsRangeLabels: Record<AnalyticsRange, string> = {
  '7d': 'Last 7 Days',
  '1m': 'Last Month',
  '6m': 'Last 6 Months',
  '1y': 'Last Year',
};

export const analyticsKPIs: AnalyticsKPI[] = [
  { id: 'yield', label: 'Total Yield', value: '12.4 t', delta: '+14% vs last season', trend: 'up', icon: 'yield' },
  { id: 'efficiency', label: 'Water Efficiency', value: '88%', delta: '+5 pts this month', trend: 'up', icon: 'efficiency' },
  { id: 'disease', label: 'Disease Rate', value: '4.2%', delta: '-2.1% vs average', trend: 'up', icon: 'disease' },
  { id: 'sustainability', label: 'Sustainability Score', value: '82', delta: '+6 pts this quarter', trend: 'up', icon: 'sustainability' },
  { id: 'cost', label: 'Operating Cost', value: '$14.2k', delta: '+8% vs budget', trend: 'down', icon: 'cost' },
  { id: 'projection', label: 'Yield Projection', value: '4.5 t/ha', delta: '+7.2% vs forecast', trend: 'up', icon: 'yield' },
];

export const cropHealthTrend = [
  { month: 'Jan', wheat: 65, olives: 72, tomatoes: 80, oranges: 78 },
  { month: 'Feb', wheat: 68, olives: 70, tomatoes: 82, oranges: 75 },
  { month: 'Mar', wheat: 72, olives: 74, tomatoes: 85, oranges: 72 },
  { month: 'Apr', wheat: 78, olives: 76, tomatoes: 88, oranges: 68 },
  { month: 'May', wheat: 85, olives: 78, tomatoes: 92, oranges: 45 },
  { month: 'Jun', wheat: 88, olives: 80, tomatoes: 94, oranges: 52 },
];

export const waterUsageAnalytics = [
  { day: 'Mon', usage: 1800, target: 2000, efficiency: 90 },
  { day: 'Tue', usage: 2100, target: 2000, efficiency: 85 },
  { day: 'Wed', usage: 1500, target: 2000, efficiency: 94 },
  { day: 'Thu', usage: 1900, target: 2000, efficiency: 91 },
  { day: 'Fri', usage: 2200, target: 2000, efficiency: 82 },
  { day: 'Sat', usage: 1700, target: 2000, efficiency: 93 },
  { day: 'Sun', usage: 1400, target: 2000, efficiency: 96 },
];

export const yieldForecastData = [
  { month: 'Jan', actual: 2.15, predicted: 2.3 },
  { month: 'Feb', actual: 2.42, predicted: 2.5 },
  { month: 'Mar', actual: 3.11, predicted: 2.9 },
  { month: 'Apr', actual: 3.84, predicted: 3.5 },
  { month: 'May', actual: 4.21, predicted: 4.0 },
  { month: 'Jun', actual: 0, predicted: 4.5 },
  { month: 'Jul', actual: 0, predicted: 5.0 },
];

export const productionBreakdown = [
  { name: 'Wheat', value: 38, color: '#10B981' },
  { name: 'Tomatoes', value: 28, color: '#F43F5E' },
  { name: 'Olives', value: 22, color: '#3B82F6' },
  { name: 'Oranges', value: 12, color: '#F59E0B' },
];

export const fieldPerformanceRows: FieldPerformanceRow[] = [
  { id: 'f1', name: 'North Wheat Field', crop: 'Wheat', area: 12.5, healthScore: 92, yieldPerHa: 4.8, waterUsage: 2100, status: 'healthy', trend: 8.2 },
  { id: 'f2', name: 'East Olive Grove', crop: 'Olives', area: 8.3, healthScore: 78, yieldPerHa: 3.2, waterUsage: 1850, status: 'warning', trend: -2.4 },
  { id: 'f3', name: 'South Tomato Greenhouse', crop: 'Tomatoes', area: 2.1, healthScore: 95, yieldPerHa: 12.4, waterUsage: 980, status: 'healthy', trend: 11.5 },
  { id: 'f4', name: 'West Citrus Orchard', crop: 'Oranges', area: 15.0, healthScore: 45, yieldPerHa: 2.1, waterUsage: 3200, status: 'critical', trend: -18.3 },
  { id: 'f5', name: 'Central Herb Garden', crop: 'Herbs', area: 1.8, healthScore: 88, yieldPerHa: 6.7, waterUsage: 620, status: 'healthy', trend: 5.1 },
  { id: 'f6', name: 'Vineyard Slope', crop: 'Grapes', area: 6.4, healthScore: 84, yieldPerHa: 5.5, waterUsage: 1420, status: 'healthy', trend: 3.8 },
];

export const analyticsInsights = [
  {
    id: 'a-ins1',
    title: 'Yield projection upgraded',
    description: 'Wheat yield forecast increased 7.2% based on NDVI trends and irrigation efficiency gains.',
    confidence: 89,
    type: 'positive' as const,
  },
  {
    id: 'a-ins2',
    title: 'Water efficiency opportunity',
    description: 'West Citrus Orchard uses 34% more water than peer fields with similar crop profiles.',
    confidence: 92,
    type: 'warning' as const,
  },
  {
    id: 'a-ins3',
    title: 'Cost overrun alert',
    description: 'Operating costs exceeded budget by 8% — primarily fertilizer and pest control in Q2.',
    confidence: 96,
    type: 'critical' as const,
  },
];

export const analyticsSummary = {
  status: 'strong' as const,
  headline: 'Farm performance is trending above regional benchmarks.',
  bullets: [
    'Yield projection up 7.2% with 88% water efficiency.',
    'Tomato greenhouse leading productivity at 12.4 t/ha.',
    'West Citrus Orchard requires immediate attention — disease impact on yield.',
  ],
  benchmarkRank: 'Top 18%',
  seasonProgress: 68,
};
