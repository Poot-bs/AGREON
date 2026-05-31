import React from 'react';
import { Plug, Users, Shield, Monitor, Activity, HardDrive } from 'lucide-react';
import { settingsIntegrations, settingsTeam, settingsSummary } from '@/services/mock/mockSettingsPage';

export const SettingsMetrics: React.FC = () => {
  const connected = settingsIntegrations.filter((i) => i.status === 'connected').length;
  const activeTeam = settingsTeam.filter((m) => m.status === 'active').length;

  const items = [
    {
      id: 'integrations',
      label: 'Integrations',
      value: `${connected}/${settingsIntegrations.length}`,
      delta: 'Connected & syncing',
      trend: 'up' as const,
      icon: Plug,
    },
    {
      id: 'team',
      label: 'Team Members',
      value: String(settingsTeam.length),
      delta: `${activeTeam} active · 1 invited`,
      trend: 'neutral' as const,
      icon: Users,
    },
    {
      id: 'security',
      label: 'Security Score',
      value: `${settingsSummary.securityScore}%`,
      delta: '2FA recommended',
      trend: 'up' as const,
      icon: Shield,
    },
    {
      id: 'sessions',
      label: 'Active Sessions',
      value: '1',
      delta: 'This device',
      trend: 'neutral' as const,
      icon: Monitor,
    },
    {
      id: 'api',
      label: 'API Calls',
      value: settingsSummary.apiCallsToday,
      delta: 'Today',
      trend: 'up' as const,
      icon: Activity,
    },
    {
      id: 'storage',
      label: 'Storage Used',
      value: `${settingsSummary.storageUsed}%`,
      delta: 'Scans & telemetry',
      trend: settingsSummary.storageUsed > 80 ? ('down' as const) : ('neutral' as const),
      icon: HardDrive,
    },
  ];

  return (
    <section className="settings-section">
      <header className="settings-section__header">
        <div>
          <h2 className="settings-section__title">Account Overview</h2>
          <p className="settings-section__desc">Platform usage, team, and connected services</p>
        </div>
      </header>
      <div className="settings-metrics">
        {items.map((item) => {
          const Icon = item.icon;
          const trendClass =
            item.trend === 'up'
              ? 'settings-metric__delta--up'
              : item.trend === 'down'
                ? 'settings-metric__delta--down'
                : 'settings-metric__delta--neutral';
          return (
            <article key={item.id} className="settings-metric">
              <div className="settings-metric__top">
                <span className="settings-metric__label">{item.label}</span>
                <div className="settings-metric__icon">
                  <Icon size={18} />
                </div>
              </div>
              <span className="settings-metric__value">{item.value}</span>
              <span className={`settings-metric__delta ${trendClass}`}>{item.delta}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
};
