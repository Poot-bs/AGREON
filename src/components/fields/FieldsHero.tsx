import React, { useMemo } from 'react';
import { Map, AlertTriangle } from 'lucide-react';
import type { Field } from '@/types';

interface FieldsHeroProps {
  fields: Field[];
}

export const FieldsHero: React.FC<FieldsHeroProps> = ({ fields }) => {
  const stats = useMemo(() => {
    const totalArea = fields.reduce((sum, f) => sum + f.area, 0);
    const avgHealth = fields.length
      ? Math.round(fields.reduce((sum, f) => sum + f.healthScore, 0) / fields.length)
      : 0;
    const needsAttention = fields.filter((f) => f.status !== 'healthy').length;
    const critical = fields.filter((f) => f.status === 'critical').length;

    return { totalArea, avgHealth, needsAttention, critical };
  }, [fields]);

  return (
    <section className="fields-hero">
      <div className="fields-hero__glow" aria-hidden />
      <div className="fields-hero__grid">
        <div>
          <div className="fields-hero__eyebrow">
            <span className="cmd-live-dot" />
            Geographic Intelligence
          </div>
          <h1 className="fields-hero__title">
            Field <span>Operations</span>
          </h1>
          <p className="fields-hero__farm">
            Meknès Agricultural Estate · {fields.length} active plots · {stats.totalArea.toFixed(1)} ha total
          </p>
          <div className="fields-hero__summary">
            <p>
              {stats.critical > 0
                ? `${stats.critical} field${stats.critical > 1 ? 's require' : ' requires'} immediate intervention.`
                : 'All critical systems monitored — field health is stable across the estate.'}
            </p>
            <ul>
              <li>Average health score at {stats.avgHealth}% across all plots</li>
              <li>{stats.needsAttention} field{stats.needsAttention !== 1 ? 's' : ''} flagged for attention</li>
              <li>Interactive map with polygon boundaries and device overlays</li>
            </ul>
          </div>
        </div>

        <div className="fields-hero__stats">
          <div className="fields-hero__stat">
            <Map size={20} />
            <div>
              <span className="fields-hero__stat-label">Total Fields</span>
              <span className="fields-hero__stat-value">{fields.length}</span>
            </div>
          </div>
          <div className="fields-hero__stat">
            <AlertTriangle size={20} />
            <div>
              <span className="fields-hero__stat-label">Needs Attention</span>
              <span className="fields-hero__stat-value">{stats.needsAttention}</span>
            </div>
          </div>
          <div className="fields-hero__health">
            <div className="fields-hero__health-top">
              <span>Average Health</span>
              <strong>{stats.avgHealth}%</strong>
            </div>
            <div className="fields-hero__health-bar">
              <div className="fields-hero__health-fill" style={{ width: `${stats.avgHealth}%` }} />
            </div>
            <span className="fields-hero__health-label">{stats.totalArea.toFixed(1)} hectares under management</span>
          </div>
        </div>
      </div>
    </section>
  );
};
