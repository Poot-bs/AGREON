import React, { useMemo } from 'react';
import {
  Cpu,
  Wifi,
  WifiOff,
  Wrench,
  Battery,
  MapPin,
  Bot,
  Plane,
  Radio,
} from 'lucide-react';
import type { Device } from '@/types';

interface DevicesMetricsProps {
  devices: Device[];
}

export const DevicesMetrics: React.FC<DevicesMetricsProps> = ({ devices }) => {
  const metrics = useMemo(() => {
    const online = devices.filter((d) => d.status === 'online' || d.status === 'active').length;
    const offline = devices.filter((d) => d.status === 'offline').length;
    const maintenance = devices.filter((d) => d.status === 'maintenance').length;
    const robots = devices.filter((d) => d.type === 'robot').length;
    const drones = devices.filter((d) => d.type === 'drone').length;
    const sensors = devices.filter((d) => d.type === 'sensor').length;
    const avgBattery = devices.length
      ? Math.round(devices.reduce((sum, d) => sum + d.battery, 0) / devices.length)
      : 0;
    const positioned = devices.filter((d) => d.location).length;

    return { online, offline, maintenance, robots, drones, sensors, avgBattery, positioned };
  }, [devices]);

  const items = [
    { id: 'total', label: 'Total Fleet', value: String(devices.length), delta: `${metrics.robots}R · ${metrics.drones}D · ${metrics.sensors}S`, trend: 'neutral' as const, icon: Cpu },
    { id: 'online', label: 'Online', value: String(metrics.online), delta: 'Active telemetry', trend: 'up' as const, icon: Wifi },
    { id: 'offline', label: 'Offline', value: String(metrics.offline), delta: 'Needs attention', trend: metrics.offline > 0 ? ('down' as const) : ('up' as const), icon: WifiOff },
    { id: 'maint', label: 'Maintenance', value: String(metrics.maintenance), delta: 'Scheduled service', trend: 'neutral' as const, icon: Wrench },
    { id: 'battery', label: 'Avg Battery', value: `${metrics.avgBattery}%`, delta: 'Fleet average', trend: metrics.avgBattery > 50 ? ('up' as const) : ('down' as const), icon: Battery },
    { id: 'map', label: 'Positioned', value: String(metrics.positioned), delta: 'On live map', trend: 'up' as const, icon: MapPin },
  ];

  return (
    <section className="devices-section">
      <header className="devices-section__header">
        <div>
          <h2 className="devices-section__title">Fleet Overview</h2>
          <p className="devices-section__desc">Robots, drones, and sensors across the estate</p>
        </div>
        <div className="devices-type-legend">
          <span><Bot size={14} /> Robots</span>
          <span><Plane size={14} /> Drones</span>
          <span><Radio size={14} /> Sensors</span>
        </div>
      </header>
      <div className="devices-metrics">
        {items.map((item) => {
          const Icon = item.icon;
          const trendClass =
            item.trend === 'up'
              ? 'devices-metric__delta--up'
              : item.trend === 'down'
                ? 'devices-metric__delta--down'
                : 'devices-metric__delta--neutral';
          return (
            <article key={item.id} className="devices-metric">
              <div className="devices-metric__top">
                <span className="devices-metric__label">{item.label}</span>
                <div className="devices-metric__icon">
                  <Icon size={18} />
                </div>
              </div>
              <span className="devices-metric__value">{item.value}</span>
              <span className={`devices-metric__delta ${trendClass}`}>{item.delta}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
};
