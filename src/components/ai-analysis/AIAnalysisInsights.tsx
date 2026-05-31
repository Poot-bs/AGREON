import React from 'react';
import { Brain } from 'lucide-react';
import { aiAnalysisInsights } from '@/services/mock/mockAIAnalysisPage';

const typeClass = {
  positive: 'ai-insight--positive',
  warning: 'ai-insight--warning',
  critical: 'ai-insight--critical',
};

export const AIAnalysisInsights: React.FC = () => (
  <section className="ai-section">
    <header className="ai-section__header">
      <div>
        <h2 className="ai-section__title">Active AI Alerts</h2>
        <p className="ai-section__desc">Priority detections requiring field attention</p>
      </div>
    </header>
    <div className="ai-insights">
      {aiAnalysisInsights.map((insight) => (
        <article key={insight.id} className={`ai-insight ${typeClass[insight.type]}`}>
          <div className="ai-insight__icon">
            <Brain size={18} />
          </div>
          <div className="ai-insight__body">
            <div className="ai-insight__top">
              <h3>{insight.title}</h3>
              <span className="ai-insight__confidence">{insight.confidence}% confidence</span>
            </div>
            <p>{insight.description}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
