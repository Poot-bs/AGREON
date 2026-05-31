export type InsightPriority = 'critical' | 'high' | 'medium' | 'low';

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  priority: InsightPriority;
  confidence: number;
  fieldId?: string;
  actionLabel: string;
  actionPath?: string;
  actionType?: 'scan' | 'navigate';
}

export interface CommandSummary {
  lines: string[];
  status: 'optimal' | 'attention' | 'critical';
}

export const mockAIInsights: AIInsight[] = [
  {
    id: 'ins1',
    title: 'Irrigation optimization detected',
    description: 'Field 4 (West Citrus) can reduce water usage by 18% while maintaining target moisture. Adjust Zone D schedule.',
    priority: 'high',
    confidence: 94,
    fieldId: 'f4',
    actionLabel: 'Optimize irrigation',
    actionPath: '/irrigation',
  },
  {
    id: 'ins2',
    title: 'Disease probability rising',
    description: 'Zone B olive grove shows 3% increase in fungal risk based on humidity patterns and leaf imagery from last scan.',
    priority: 'critical',
    confidence: 87,
    fieldId: 'f2',
    actionLabel: 'Run disease scan',
    actionType: 'scan',
  },
  {
    id: 'ins3',
    title: 'Ideal planting window tomorrow',
    description: 'Weather models indicate optimal soil temperature and moisture for wheat seeding in North Field between 6–10 AM.',
    priority: 'medium',
    confidence: 91,
    fieldId: 'f1',
    actionLabel: 'View forecast',
    actionPath: '/fields/f1',
  },
  {
    id: 'ins4',
    title: 'Yield projection upgraded',
    description: 'Predicted wheat yield increased 7.2% based on NDVI trends and irrigation efficiency improvements this month.',
    priority: 'low',
    confidence: 89,
    actionLabel: 'View analytics',
    actionPath: '/analytics',
  },
];

export const mockCommandSummary: CommandSummary = {
  status: 'optimal',
  lines: [
    'All core systems operating efficiently.',
    'Irrigation optimization available in 1 zone.',
    'Disease risk remains low across 5 of 6 fields.',
  ],
};

export const mockYieldProjection = [
  { month: 'Jan', actual: 2.1, projected: 2.3, efficiency: 78 },
  { month: 'Feb', actual: 2.4, projected: 2.5, efficiency: 81 },
  { month: 'Mar', actual: 3.1, projected: 2.9, efficiency: 84 },
  { month: 'Apr', actual: 3.8, projected: 3.5, efficiency: 86 },
  { month: 'May', actual: 4.2, projected: 4.0, efficiency: 88 },
  { month: 'Jun', projected: 4.5, efficiency: 90 },
];

export const sustainabilityTrend = [
  { week: 'W1', score: 72, water: 68, carbon: 74 },
  { week: 'W2', score: 75, water: 71, carbon: 76 },
  { week: 'W3', score: 78, water: 74, carbon: 79 },
  { week: 'W4', score: 82, water: 78, carbon: 83 },
];

export const cropHealthRadar = [
  { metric: 'Growth', value: 88 },
  { metric: 'Moisture', value: 72 },
  { metric: 'Nutrients', value: 85 },
  { metric: 'Pest Risk', value: 22 },
  { metric: 'Disease', value: 15 },
  { metric: 'Yield Pot.', value: 91 },
];
