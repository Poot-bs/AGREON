import React from 'react';
import { Cpu } from 'lucide-react';
import { deviceInsights } from '@/services/mock/mockDevicesPage';

const typeClass = {
  positive: 'devices-insight--positive',
  warning: 'devices-insight--warning',
  critical: 'devices-insight--critical',
};

export const DevicesInsights: React.FC = () => (
  <section className="devices-section">
    <header className="devices-section__header">
      <div>
        <h2 className="devices-section__title">IoT Intelligence</h2>
        <p className="devices-section__desc">AI-driven alerts from your connected device fleet</p>
      </div>
    </header>
    <div className="devices-insights">
      {deviceInsights.map((insight) => (
        <article key={insight.id} className={`devices-insight ${typeClass[insight.type]}`}>
          <div className="devices-insight__icon">
            <Cpu size={18} />
          </div>
          <div className="devices-insight__body">
            <div className="devices-insight__top">
              <h3>{insight.title}</h3>
              <span className="devices-insight__confidence">{insight.confidence}% confidence</span>
            </div>
            <p>{insight.description}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
