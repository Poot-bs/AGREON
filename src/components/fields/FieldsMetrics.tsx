import React, { useMemo } from 'react';
import { MapPin, Leaf, AlertTriangle, XCircle, Droplets, Activity } from 'lucide-react';
import type { Field } from '@/types';

interface FieldsMetricsProps {
  fields: Field[];
}

export const FieldsMetrics: React.FC<FieldsMetricsProps> = ({ fields }) => {
  const metrics = useMemo(() => {
    const healthy = fields.filter((f) => f.status === 'healthy').length;
    const warning = fields.filter((f) => f.status === 'warning').length;
    const critical = fields.filter((f) => f.status === 'critical').length;
    const totalArea = fields.reduce((sum, f) => sum + f.area, 0);
    const avgMoisture = fields.length
      ? Math.round(fields.reduce((sum, f) => sum + f.soilMoisture, 0) / fields.length)
      : 0;
    const avgHealth = fields.length
      ? Math.round(fields.reduce((sum, f) => sum + f.healthScore, 0) / fields.length)
      : 0;

    return { healthy, warning, critical, totalArea, avgMoisture, avgHealth };
  }, [fields]);

  const items = [
    { id: 'total', label: 'Total Fields', value: String(fields.length), delta: `${metrics.totalArea.toFixed(1)} ha managed`, trend: 'neutral' as const, icon: MapPin },
    { id: 'healthy', label: 'Healthy', value: String(metrics.healthy), delta: 'Operating normally', trend: 'up' as const, icon: Leaf },
    { id: 'warning', label: 'Warning', value: String(metrics.warning), delta: 'Monitor closely', trend: 'neutral' as const, icon: AlertTriangle },
    { id: 'critical', label: 'Critical', value: String(metrics.critical), delta: 'Immediate action', trend: metrics.critical > 0 ? ('down' as const) : ('up' as const), icon: XCircle },
    { id: 'health', label: 'Avg Health', value: `${metrics.avgHealth}%`, delta: 'Across all plots', trend: 'up' as const, icon: Activity },
    { id: 'moisture', label: 'Avg Moisture', value: `${metrics.avgMoisture}%`, delta: 'Soil moisture index', trend: 'up' as const, icon: Droplets },
  ];

  return (
    <section className="fields-section">
      <header className="fields-section__header">
        <div>
          <h2 className="fields-section__title">Field Overview</h2>
          <p className="fields-section__desc">Status distribution and soil metrics across your estate</p>
        </div>
      </header>
      <div className="fields-metrics">
        {items.map((item) => {
          const Icon = item.icon;
          const trendClass =
            item.trend === 'up'
              ? 'fields-metric__delta--up'
              : item.trend === 'down'
                ? 'fields-metric__delta--down'
                : 'fields-metric__delta--neutral';
          return (
            <article key={item.id} className="fields-metric">
              <div className="fields-metric__top">
                <span className="fields-metric__label">{item.label}</span>
                <div className="fields-metric__icon">
                  <Icon size={18} />
                </div>
              </div>
              <span className="fields-metric__value">{item.value}</span>
              <span className={`fields-metric__delta ${trendClass}`}>{item.delta}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
};
