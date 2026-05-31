import React from 'react';
import { Brain } from 'lucide-react';
import { irrigationInsights } from '@/services/mock/mockIrrigationPage';

const typeClass = {
  positive: 'irrigation-insight--positive',
  warning: 'irrigation-insight--warning',
  critical: 'irrigation-insight--critical',
};

export const IrrigationInsights: React.FC = () => (
  <section className="irrigation-section">
    <header className="irrigation-section__header">
      <div>
        <h2 className="irrigation-section__title">AI Water Insights</h2>
        <p className="irrigation-section__desc">Model-driven recommendations to optimize irrigation efficiency</p>
      </div>
    </header>

    <div className="irrigation-insights">
      {irrigationInsights.map((insight) => (
        <article key={insight.id} className={`irrigation-insight ${typeClass[insight.type]}`}>
          <div className="irrigation-insight__icon">
            <Brain size={18} />
          </div>
          <div className="irrigation-insight__body">
            <div className="irrigation-insight__top">
              <h3>{insight.title}</h3>
              <span className="irrigation-insight__confidence">{insight.confidence}% confidence</span>
            </div>
            <p>{insight.description}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
