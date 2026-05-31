import React from 'react';
import { Settings2 } from 'lucide-react';
import { settingsInsights } from '@/services/mock/mockSettingsPage';

const typeClass = {
  positive: 'settings-insight--positive',
  warning: 'settings-insight--warning',
  critical: 'settings-insight--critical',
};

export const SettingsInsights: React.FC = () => (
  <section className="settings-section">
    <header className="settings-section__header">
      <div>
        <h2 className="settings-section__title">Platform Recommendations</h2>
        <p className="settings-section__desc">Suggested improvements for account security and integrations</p>
      </div>
    </header>
    <div className="settings-insights">
      {settingsInsights.map((insight) => (
        <article key={insight.id} className={`settings-insight ${typeClass[insight.type]}`}>
          <div className="settings-insight__icon">
            <Settings2 size={18} />
          </div>
          <div className="settings-insight__body">
            <div className="settings-insight__top">
              <h3>{insight.title}</h3>
              <span className="settings-insight__confidence">{insight.confidence}% relevance</span>
            </div>
            <p>{insight.description}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
