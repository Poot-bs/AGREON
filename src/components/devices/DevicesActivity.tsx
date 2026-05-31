import React from 'react';
import { Activity } from 'lucide-react';
import { deviceActivityFeed } from '@/services/mock/mockDevicesPage';

export const DevicesActivity: React.FC = () => (
  <section className="devices-section">
    <header className="devices-section__header">
      <div>
        <h2 className="devices-section__title">Live Telemetry Feed</h2>
        <p className="devices-section__desc">Recent device events and sensor readings</p>
      </div>
    </header>
    <ul className="devices-activity">
      {deviceActivityFeed.map((item) => (
        <li key={item.id} className={`devices-activity__item devices-activity__item--${item.status}`}>
          <span className="devices-activity__time">{item.time}</span>
          <div className="devices-activity__body">
            <strong>{item.device}</strong>
            <span>{item.event}</span>
          </div>
          <Activity size={14} className="devices-activity__icon" />
        </li>
      ))}
    </ul>
  </section>
);
