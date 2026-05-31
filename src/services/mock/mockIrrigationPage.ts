// ========================================
// AGREON — Irrigation Page Data
// ========================================

export const irrigationSummary = {
  headline: 'Smart water management is optimizing usage across 6 irrigation zones.',
  bullets: [
    '4 zones currently active with auto-mode scheduling enabled.',
    'Zone D (Citrus) moisture critically low — manual intervention recommended.',
    'Rain forecast Wednesday may reduce irrigation needs by 18%.',
  ],
  efficiencyScore: 88,
  savingsToday: '420 L',
};

export const irrigationInsights = [
  {
    id: 'irr-ins1',
    title: 'Reduce Zone D duration',
    description: 'Soil moisture trending 38% below target. Extend next cycle by 20 min or run manual irrigation now.',
    confidence: 94,
    type: 'critical' as const,
    zoneId: 'iz4',
  },
  {
    id: 'irr-ins2',
    title: 'Rain delay opportunity',
    description: 'Forecasted rainfall Wednesday allows skipping Zone B and C cycles — estimated savings of 4,200 L.',
    confidence: 91,
    type: 'positive' as const,
  },
  {
    id: 'irr-ins3',
    title: 'Efficiency boost available',
    description: 'Night irrigation rule disabled. Enabling could reduce evaporation losses by 12% during summer months.',
    confidence: 86,
    type: 'warning' as const,
  },
];

export const zoneSchedulePreview = [
  { time: '04:30', zone: 'Zone C — Greenhouse', status: 'completed' as const },
  { time: '05:00', zone: 'Zone A — North Wheat', status: 'completed' as const },
  { time: '06:00', zone: 'Zone E — Herbs', status: 'active' as const },
  { time: '07:00', zone: 'Zone F — Vineyard', status: 'scheduled' as const },
  { time: '07:45', zone: 'Zone B — East Olive', status: 'scheduled' as const },
];
