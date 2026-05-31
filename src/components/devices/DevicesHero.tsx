import React, { useMemo } from 'react';
import { Cpu, Radio } from 'lucide-react';
import type { Device } from '@/types';
import { devicesSummary } from '@/services/mock/mockDevicesPage';

interface DevicesHeroProps {
  devices: Device[];
}

export const DevicesHero: React.FC<DevicesHeroProps> = ({ devices }) => {
  const stats = useMemo(() => {
    const online = devices.filter((d) => d.status === 'online' || d.status === 'active').length;
    const offline = devices.filter((d) => d.status === 'offline').length;
    const maintenance = devices.filter((d) => d.status === 'maintenance').length;
    const positioned = devices.filter((d) => d.location).length;
    const avgBattery = devices.length
      ? Math.round(devices.reduce((sum, d) => sum + d.battery, 0) / devices.length)
      : 0;

    return { online, offline, maintenance, positioned, avgBattery };
  }, [devices]);

  return (
    <section className="devices-hero">
      <div className="devices-hero__glow" aria-hidden />
      <div className="devices-hero__grid">
        <div>
          <div className="devices-hero__eyebrow">
            <span className="cmd-live-dot" />
            IoT Ecosystem
          </div>
          <h1 className="devices-hero__title">
            Connected <span>Devices</span>
          </h1>
          <p className="devices-hero__farm">
            Meknès Agricultural Estate · {devices.length} devices · {stats.online} online · {devicesSummary.meshCoverage}% mesh coverage
          </p>
          <div className="devices-hero__summary">
            <p>{devicesSummary.headline}</p>
            <ul>
              {devicesSummary.bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="devices-hero__stats">
          <div className="devices-hero__stat">
            <Cpu size={20} />
            <div>
              <span className="devices-hero__stat-label">Online Now</span>
              <span className="devices-hero__stat-value">
                {stats.online}/{devices.length}
              </span>
            </div>
          </div>
          <div className="devices-hero__stat">
            <Radio size={20} />
            <div>
              <span className="devices-hero__stat-label">On Map</span>
              <span className="devices-hero__stat-value">{stats.positioned}</span>
            </div>
          </div>
          <div className="devices-hero__battery">
            <div className="devices-hero__battery-top">
              <span>Avg Battery</span>
              <strong>{stats.avgBattery}%</strong>
            </div>
            <div className="devices-hero__battery-bar">
              <div className="devices-hero__battery-fill" style={{ width: `${stats.avgBattery}%` }} />
            </div>
            <span className="devices-hero__battery-label">
              {stats.maintenance} in maintenance · {stats.offline} offline · {devicesSummary.dataPointsToday} readings today
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
