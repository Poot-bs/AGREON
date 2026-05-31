import React from 'react';
import { Link } from 'react-router-dom';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import { useAppStore } from '@/store/appStore';
import { cropHealthRadar } from '@/services/mock/mockIntelligence';
import { useChartTheme } from '@/lib/chartTheme';

export const CropHealthMonitor: React.FC = () => {
  const { fields } = useAppStore();
  const chart = useChartTheme();
  const atRisk = fields.filter((f) => f.status !== 'healthy').length;
  const avgGrowth = 78;

  return (
    <section className="cmd-panel cmd-crop-health">
      <header className="cmd-panel__header">
        <div>
          <h2 className="cmd-panel__title">Crop Health Monitor</h2>
          <p className="cmd-panel__desc">Scientific health assessment across all zones</p>
        </div>
        <Link to="/fields" className="cmd-btn-ghost">View fields</Link>
      </header>

      <div className="cmd-crop-health__grid">
        <div className="cmd-crop-health__radar">
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={cropHealthRadar} cx="50%" cy="50%" outerRadius="70%">
              <PolarGrid stroke={chart.grid} />
              <PolarAngleAxis dataKey="metric" tick={{ fill: chart.axis, fontSize: 10 }} />
              <Radar
                name="Health"
                dataKey="value"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.25}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="cmd-crop-health__metrics">
          <div className="cmd-health-gauge">
            <div className="cmd-health-gauge__ring" style={{ '--pct': avgGrowth } as React.CSSProperties}>
              <span>{avgGrowth}%</span>
            </div>
            <div>
              <p className="cmd-health-gauge__label">Growth Progress</p>
              <p className="cmd-health-gauge__sub">On track for season target</p>
            </div>
          </div>

          <div className="cmd-risk-card">
            <span className="cmd-risk-card__label">Risk Assessment</span>
            <span className="cmd-risk-card__value">{atRisk} fields</span>
            <span className="cmd-risk-card__sub">Require monitoring or intervention</span>
          </div>

          <div className="cmd-risk-card cmd-risk-card--disease">
            <span className="cmd-risk-card__label">Disease Monitoring</span>
            <span className="cmd-risk-card__value">Low</span>
            <span className="cmd-risk-card__sub">Last AI scan: 2 hours ago</span>
          </div>
        </div>
      </div>
    </section>
  );
};
