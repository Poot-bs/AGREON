// ========================================
// AGREON — Devices Page Data
// ========================================

export const devicesSummary = {
  headline: 'IoT fleet operating across the estate with real-time telemetry and field positioning.',
  bullets: [
    '6 of 7 devices online or actively executing field tasks.',
    'AGR-R2 Sprayer Bot in maintenance — battery replacement scheduled.',
    'LoRaWAN mesh coverage at 98% across all instrumented fields.',
  ],
  meshCoverage: 98,
  dataPointsToday: '14.2K',
};

export const deviceInsights = [
  {
    id: 'dev-ins1',
    title: 'Low battery on AGR-R2',
    description: 'Sprayer Bot battery at 15%. Schedule charging before next treatment cycle in East Olive Grove.',
    confidence: 97,
    type: 'warning' as const,
    deviceId: 'd6',
  },
  {
    id: 'dev-ins2',
    title: 'Soil moisture divergence detected',
    description: 'Sensor S1 vs S2 show 26% moisture gap. Investigate irrigation zone alignment in North vs East fields.',
    confidence: 91,
    type: 'critical' as const,
  },
  {
    id: 'dev-ins3',
    title: 'Drone scan complete',
    description: 'AGR-D1 captured 142 images over Vineyard Slope. AI analysis ready for review.',
    confidence: 99,
    type: 'positive' as const,
    deviceId: 'd2',
  },
];

export const deviceActivityFeed = [
  { id: 'a1', time: '09:20', device: 'Weather Station W1', event: 'Telemetry sync', status: 'ok' as const },
  { id: 'a2', time: '09:18', device: 'Soil Sensor S2', event: 'Moisture reading 42%', status: 'warn' as const },
  { id: 'a3', time: '09:15', device: 'AGR-R1 Field Robot', event: 'Soil sampling active', status: 'ok' as const },
  { id: 'a4', time: '09:10', device: 'AGR-D1 Scout Drone', event: 'Aerial scan in progress', status: 'ok' as const },
  { id: 'a5', time: '08:45', device: 'Soil Sensor S1', event: 'Calibration check passed', status: 'ok' as const },
];
