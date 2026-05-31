import React, { useMemo } from 'react';
import { Droplets, CloudRain, ThermometerSun, Gauge, Clock, AlertTriangle, Zap } from 'lucide-react';
import type { IrrigationZone } from '@/types';
import { irrigationSummary } from '@/services/mock/mockIrrigationPage';

interface IrrigationMetricsProps {
  zones: IrrigationZone[];
}

export const IrrigationMetrics: React.FC<IrrigationMetricsProps> = ({ zones }) => {
  const metrics = useMemo(() => {
    const active = zones.filter((z) => z.status === 'active').length;
    const scheduled = zones.filter((z) => z.status === 'scheduled').length;
    const inactive = zones.filter((z) => z.status === 'inactive').length;
    const avgMoisture = zones.length
      ? Math.round(zones.reduce((sum, z) => sum + z.moistureLevel, 0) / zones.length)
      : 0;
    const waterToday = zones.reduce((sum, z) => sum + z.waterUsage, 0);
    const belowTarget = zones.filter((z) => z.moistureLevel < z.targetMoisture).length;

    return { active, scheduled, inactive, avgMoisture, waterToday, belowTarget };
  }, [zones]);

  const items = [
    { id: 'active', label: 'Active', value: String(metrics.active), delta: 'Running now', trend: 'up' as const, icon: Droplets },
    { id: 'scheduled', label: 'Scheduled', value: String(metrics.scheduled), delta: 'Upcoming cycles', trend: 'neutral' as const, icon: Clock },
    { id: 'inactive', label: 'Inactive', value: String(metrics.inactive), delta: 'Manual standby', trend: 'neutral' as const, icon: Zap },
    { id: 'moisture', label: 'Avg Moisture', value: `${metrics.avgMoisture}%`, delta: 'Soil moisture index', trend: 'up' as const, icon: ThermometerSun },
    { id: 'water', label: 'Water Today', value: `${(metrics.waterToday / 1000).toFixed(1)}k L`, delta: 'All zones combined', trend: 'neutral' as const, icon: CloudRain },
    { id: 'efficiency', label: 'Efficiency', value: `${irrigationSummary.efficiencyScore}%`, delta: `${metrics.belowTarget} below target`, trend: metrics.belowTarget > 0 ? ('down' as const) : ('up' as const), icon: metrics.belowTarget > 0 ? AlertTriangle : Gauge },
  ];

  return (
    <section className="irrigation-section">
      <header className="irrigation-section__header">
        <div>
          <h2 className="irrigation-section__title">System Overview</h2>
          <p className="irrigation-section__desc">Real-time status across all irrigation zones</p>
        </div>
      </header>
      <div className="irrigation-metrics">
        {items.map((item) => {
          const Icon = item.icon;
          const trendClass =
            item.trend === 'up'
              ? 'irrigation-metric__delta--up'
              : item.trend === 'down'
                ? 'irrigation-metric__delta--down'
                : 'irrigation-metric__delta--neutral';
          return (
            <article key={item.id} className="irrigation-metric">
              <div className="irrigation-metric__top">
                <span className="irrigation-metric__label">{item.label}</span>
                <div className="irrigation-metric__icon">
                  <Icon size={18} />
                </div>
              </div>
              <span className="irrigation-metric__value">{item.value}</span>
              <span className={`irrigation-metric__delta ${trendClass}`}>{item.delta}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
};
