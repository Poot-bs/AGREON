import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';
import { analyticsSummary } from '@/services/mock/mockAnalytics';

export const AnalyticsHero: React.FC = () => (
  <section className="analytics-hero">
    <div className="analytics-hero__glow" aria-hidden />
    <div className="analytics-hero__grid">
      <div>
        <div className="analytics-hero__eyebrow">
          <span className="cmd-live-dot" />
          Performance Intelligence
        </div>
        <h1 className="analytics-hero__title">
          Farm <span>Analytics</span>
        </h1>
        <p className="analytics-hero__farm">Meknès Agricultural Estate · Season 2025/2026</p>
        <div className="analytics-hero__summary">
          <p>{analyticsSummary.headline}</p>
          <ul>
            {analyticsSummary.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="analytics-hero__stats">
        <div className="analytics-hero__stat">
          <BarChart3 size={20} />
          <div>
            <span className="analytics-hero__stat-label">Regional Rank</span>
            <span className="analytics-hero__stat-value">{analyticsSummary.benchmarkRank}</span>
          </div>
        </div>
        <div className="analytics-hero__stat">
          <TrendingUp size={20} />
          <div>
            <span className="analytics-hero__stat-label">Season Progress</span>
            <span className="analytics-hero__stat-value">{analyticsSummary.seasonProgress}%</span>
          </div>
        </div>
        <div className="analytics-hero__progress">
          <div className="analytics-hero__progress-bar">
            <div
              className="analytics-hero__progress-fill"
              style={{ width: `${analyticsSummary.seasonProgress}%` }}
            />
          </div>
          <span className="analytics-hero__progress-label">Harvest cycle completion</span>
        </div>
      </div>
    </div>
  </section>
);
