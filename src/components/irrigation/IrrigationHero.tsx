import React, { useMemo } from 'react';
import { Droplets, Gauge } from 'lucide-react';
import type { IrrigationZone } from '@/types';
import { irrigationSummary } from '@/services/mock/mockIrrigationPage';

interface IrrigationHeroProps {
  zones: IrrigationZone[];
}

export const IrrigationHero: React.FC<IrrigationHeroProps> = ({ zones }) => {
  const stats = useMemo(() => {
    const active = zones.filter((z) => z.status === 'active').length;
    const belowTarget = zones.filter((z) => z.moistureLevel < z.targetMoisture).length;
    const waterToday = zones.reduce((sum, z) => sum + z.waterUsage, 0);
    const avgMoisture = zones.length
      ? Math.round(zones.reduce((sum, z) => sum + z.moistureLevel, 0) / zones.length)
      : 0;

    return { active, belowTarget, waterToday, avgMoisture };
  }, [zones]);

  return (
    <section className="irrigation-hero">
      <div className="irrigation-hero__glow" aria-hidden />
      <div className="irrigation-hero__grid">
        <div>
          <div className="irrigation-hero__eyebrow">
            <span className="cmd-live-dot" />
            Water Intelligence
          </div>
          <h1 className="irrigation-hero__title">
            Smart <span>Irrigation</span>
          </h1>
          <p className="irrigation-hero__farm">
            Meknès Agricultural Estate · {zones.length} zones · {(stats.waterToday / 1000).toFixed(1)}k L consumed today
          </p>
          <div className="irrigation-hero__summary">
            <p>{irrigationSummary.headline}</p>
            <ul>
              {irrigationSummary.bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="irrigation-hero__stats">
          <div className="irrigation-hero__stat">
            <Droplets size={20} />
            <div>
              <span className="irrigation-hero__stat-label">Active Zones</span>
              <span className="irrigation-hero__stat-value">
                {stats.active}/{zones.length}
              </span>
            </div>
          </div>
          <div className="irrigation-hero__stat">
            <Gauge size={20} />
            <div>
              <span className="irrigation-hero__stat-label">Efficiency Score</span>
              <span className="irrigation-hero__stat-value">{irrigationSummary.efficiencyScore}%</span>
            </div>
          </div>
          <div className="irrigation-hero__efficiency">
            <div className="irrigation-hero__efficiency-top">
              <span>Avg Moisture</span>
              <strong>{stats.avgMoisture}%</strong>
            </div>
            <div className="irrigation-hero__efficiency-bar">
              <div className="irrigation-hero__efficiency-fill" style={{ width: `${stats.avgMoisture}%` }} />
            </div>
            <span className="irrigation-hero__efficiency-label">
              {stats.belowTarget} zone{stats.belowTarget !== 1 ? 's' : ''} below target · {irrigationSummary.savingsToday} saved via AI
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
