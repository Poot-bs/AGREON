import React from 'react';
import { Leaf, Droplets, Activity, DollarSign, Sprout, Gauge } from 'lucide-react';
import { analyticsKPIs } from '@/services/mock/mockAnalytics';

const iconMap = {
  yield: Leaf,
  water: Droplets,
  disease: Activity,
  cost: DollarSign,
  sustainability: Sprout,
  efficiency: Gauge,
};

export const AnalyticsMetrics: React.FC = () => (
  <section className="analytics-section">
    <header className="analytics-section__header">
      <div>
        <h2 className="analytics-section__title">Key Performance Indicators</h2>
        <p className="analytics-section__desc">Executive metrics across yield, efficiency, and sustainability</p>
      </div>
    </header>
    <div className="analytics-metrics">
      {analyticsKPIs.map((kpi) => {
        const Icon = iconMap[kpi.icon];
        const isPositive = kpi.trend === 'up';
        return (
          <article key={kpi.id} className="analytics-metric">
            <div className="analytics-metric__top">
              <span className="analytics-metric__label">{kpi.label}</span>
              <div className="analytics-metric__icon">
                <Icon size={18} />
              </div>
            </div>
            <span className="analytics-metric__value">{kpi.value}</span>
            <span
              className={`analytics-metric__delta ${isPositive ? 'analytics-metric__delta--up' : 'analytics-metric__delta--down'}`}
            >
              {kpi.delta}
            </span>
          </article>
        );
      })}
    </div>
  </section>
);
