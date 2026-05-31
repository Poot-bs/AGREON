import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, ChevronRight, Zap } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { mockAIInsights, type InsightPriority } from '@/services/mock/mockIntelligence';

const priorityStyles: Record<InsightPriority, string> = {
  critical: 'cmd-insight__priority--critical',
  high: 'cmd-insight__priority--high',
  medium: 'cmd-insight__priority--medium',
  low: 'cmd-insight__priority--low',
};

export const AIInsightsCenter: React.FC = () => {
  const navigate = useNavigate();
  const openGlobalScan = useAppStore((s) => s.openGlobalScan);

  const handleAction = (insight: (typeof mockAIInsights)[0]) => {
    if (insight.actionType === 'scan') {
      openGlobalScan();
      return;
    }
    if (insight.actionPath) navigate(insight.actionPath);
  };

  return (
    <section className="cmd-section cmd-insights">
      <header className="cmd-section__header">
        <div className="cmd-insights__title-row">
          <div className="cmd-insights__icon">
            <Brain size={22} />
          </div>
          <div>
            <h2 className="cmd-section__title">AI Insights Center</h2>
            <p className="cmd-section__desc">Your agricultural intelligence advisor — updated in real time</p>
          </div>
        </div>
        <span className="cmd-chip cmd-chip--ai">
          <Zap size={14} /> Engine Active
        </span>
      </header>

      <ul className="cmd-insights__list">
        {mockAIInsights.map((insight, i) => (
          <li
            key={insight.id}
            className="cmd-insight"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="cmd-insight__top">
              <span className={`cmd-insight__priority ${priorityStyles[insight.priority]}`}>
                {insight.priority}
              </span>
              <span className="cmd-insight__confidence">{insight.confidence}% confidence</span>
            </div>
            <h3 className="cmd-insight__title">{insight.title}</h3>
            <p className="cmd-insight__desc">{insight.description}</p>
            <button type="button" className="cmd-insight__action" onClick={() => handleAction(insight)}>
              {insight.actionLabel}
              <ChevronRight size={16} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};
