// ========================================
// AGREON — Settings Page Data
// ========================================

export const settingsSummary = {
  headline: 'Account, farm profile, and platform preferences configured for Meknès operations.',
  bullets: [
    'Pro plan active — full AI analysis and IoT fleet management enabled.',
    '4 of 6 integrations connected and syncing on schedule.',
    'Last security review passed — 2FA recommended for admin actions.',
  ],
  plan: 'Pro',
  securityScore: 92,
  storageUsed: 68,
  apiCallsToday: '2.4K',
};

export const settingsIntegrations = [
  {
    id: 'weather',
    name: 'OpenWeather API',
    description: 'Hyperlocal forecasts and severe weather alerts for irrigation scheduling.',
    status: 'connected' as const,
    lastSync: '2 min ago',
    icon: 'cloud',
  },
  {
    id: 'lorawan',
    name: 'LoRaWAN Gateway',
    description: 'Mesh network for soil sensors and field telemetry across the estate.',
    status: 'connected' as const,
    lastSync: 'Live',
    icon: 'radio',
  },
  {
    id: 'satellite',
    name: 'Sentinel Hub',
    description: 'Satellite NDVI imagery for crop health and field boundary validation.',
    status: 'connected' as const,
    lastSync: '6 hr ago',
    icon: 'satellite',
  },
  {
    id: 'slack',
    name: 'Slack Alerts',
    description: 'Push critical alerts and AI scan results to your farm operations channel.',
    status: 'connected' as const,
    lastSync: '1 hr ago',
    icon: 'message',
  },
  {
    id: 'stripe',
    name: 'Stripe Billing',
    description: 'Subscription management and invoice history for AGREON Pro.',
    status: 'pending' as const,
    lastSync: 'Not connected',
    icon: 'credit',
  },
  {
    id: 'google',
    name: 'Google Earth Engine',
    description: 'Advanced geospatial analysis and historical vegetation indices.',
    status: 'disconnected' as const,
    lastSync: 'Not connected',
    icon: 'globe',
  },
];

export const settingsTeam = [
  { id: 't1', name: 'Yassine El Amrani', role: 'Owner', email: 'yassine@agreon.ai', status: 'active' as const },
  { id: 't2', name: 'Fatima Bennani', role: 'Field Manager', email: 'fatima@greenvalley.ma', status: 'active' as const },
  { id: 't3', name: 'Omar Idrissi', role: 'Technician', email: 'omar@greenvalley.ma', status: 'invited' as const },
];

export const notificationDefaults = [
  { id: 'alerts', title: 'Critical Alerts', desc: 'Disease detection, severe weather warnings', enabled: true },
  { id: 'irrigation', title: 'Irrigation Updates', desc: 'When automated irrigation cycles start or stop', enabled: true },
  { id: 'aiScan', title: 'AI Scan Results', desc: 'Notifications when AI image processing finishes', enabled: true },
  { id: 'weekly', title: 'Weekly Reports', desc: 'Farm performance and productivity summaries', enabled: false },
  { id: 'devices', title: 'Device Status', desc: 'Offline sensors, low battery, and maintenance alerts', enabled: true },
  { id: 'weather', title: 'Weather Alerts', desc: 'Frost, heat stress, and rainfall forecasts', enabled: true },
];

export const settingsInsights = [
  {
    id: 'set-ins1',
    title: 'Enable two-factor authentication',
    description: 'Your account handles billing and device control. Adding 2FA would raise your security score to 98%.',
    confidence: 94,
    type: 'warning' as const,
  },
  {
    id: 'set-ins2',
    title: 'Connect Google Earth Engine',
    description: 'Unlock historical NDVI trends and multi-year crop rotation analysis for all 6 fields.',
    confidence: 88,
    type: 'positive' as const,
  },
  {
    id: 'set-ins3',
    title: 'Weekly reports disabled',
    description: 'Team members may miss productivity summaries. Consider enabling email digests for managers.',
    confidence: 76,
    type: 'critical' as const,
  },
];
