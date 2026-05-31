import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Play, Pause, Gauge } from 'lucide-react';
import { useAppStore } from '@/store/appStore';

export const IrrigationControlCenter: React.FC = () => {
  const { irrigationZones, toggleZone } = useAppStore();
  const active = irrigationZones.filter((z) => z.status === 'active').length;
  const totalWater = irrigationZones.reduce((s, z) => s + z.waterUsage, 0);
  const efficiency = 88;

  return (
    <section className="cmd-section cmd-irrigation">
      <header className="cmd-section__header">
        <div>
          <h2 className="cmd-section__title">Irrigation Control Center</h2>
          <p className="cmd-section__desc">Smart water management — automation & efficiency</p>
        </div>
        <Link to="/irrigation" className="cmd-btn-ghost">Full control</Link>
      </header>

      <div className="cmd-irrigation__summary">
        <div className="cmd-irrigation__stat">
          <Droplets size={18} />
          <div>
            <span className="cmd-irrigation__stat-value">{active}/{irrigationZones.length}</span>
            <span className="cmd-irrigation__stat-label">Active systems</span>
          </div>
        </div>
        <div className="cmd-irrigation__stat">
          <Gauge size={18} />
          <div>
            <span className="cmd-irrigation__stat-value">{efficiency}%</span>
            <span className="cmd-irrigation__stat-label">Efficiency score</span>
          </div>
        </div>
        <div className="cmd-irrigation__stat">
          <span className="cmd-irrigation__stat-value">{(totalWater / 1000).toFixed(1)}k L</span>
          <span className="cmd-irrigation__stat-label">Water consumed today</span>
        </div>
      </div>

      <div className="cmd-irrigation__zones">
        {irrigationZones.slice(0, 4).map((zone) => (
          <article key={zone.id} className={`cmd-zone ${zone.status === 'active' ? 'cmd-zone--active' : ''}`}>
            <div className="cmd-zone__head">
              <h3>{zone.name}</h3>
              <span className={`cmd-zone__badge cmd-zone__badge--${zone.status}`}>{zone.status}</span>
            </div>
            <div className="cmd-zone__moisture">
              <div className="cmd-zone__moisture-bar">
                <div
                  className="cmd-zone__moisture-fill"
                  style={{ width: `${zone.moistureLevel}%` }}
                />
              </div>
              <span>{zone.moistureLevel}% / {zone.targetMoisture}% target</span>
            </div>
            <div className="cmd-zone__footer">
              <span className="cmd-zone__mode">{zone.mode} mode</span>
              <button
                type="button"
                className="cmd-zone__toggle"
                onClick={() => toggleZone(zone.id)}
                aria-label={zone.status === 'active' ? 'Pause zone' : 'Activate zone'}
              >
                {zone.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
              </button>
            </div>
          </article>
        ))}
      </div>

      <p className="cmd-irrigation__rec">
        AI Recommendation: Reduce Zone D duration by 15 min — soil moisture trending above target.
      </p>
    </section>
  );
};
