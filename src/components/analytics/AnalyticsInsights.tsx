import React from 'react';
import { Brain, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { analyticsInsights } from '@/services/mock/mockAnalytics';

const typeClass = {
  positive: 'analytics-insight--positive',
  warning: 'analytics-insight--warning',
  critical: 'analytics-insight--critical',
};

export const AnalyticsInsights: React.FC = () => (
  <section className="analytics-section">
    <header className="analytics-section__header">
      <div>
        <h2 className="analytics-section__title">AI Performance Insights</h2>
        <p className="analytics-section__desc">Model-driven recommendations from your analytics data</p>
      </div>
      <Link to="/ai-analysis" className="analytics-section__link">
        Open AI Analysis <ArrowRight size={14} />
      </Link>
    </header>

    <div className="analytics-insights">
      {analyticsInsights.map((insight) => (
        <article key={insight.id} className={`analytics-insight ${typeClass[insight.type]}`}>
          <div className="analytics-insight__icon">
            <Brain size={18} />
          </div>
          <div className="analytics-insight__body">
            <div className="analytics-insight__top">
              <h3>{insight.title}</h3>
              <span className="analytics-insight__confidence">{insight.confidence}% confidence</span>
            </div>
            <p>{insight.description}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
