import React, { useMemo } from 'react';
import { Brain, ShieldAlert } from 'lucide-react';
import type { AIScan } from '@/types';
import { aiAnalysisSummary } from '@/services/mock/mockAIAnalysisPage';
import { confidenceToPercent } from '@/lib/confidence';

interface AIAnalysisHeroProps {
  scans: AIScan[];
}

export const AIAnalysisHero: React.FC<AIAnalysisHeroProps> = ({ scans }) => {
  const stats = useMemo(() => {
    const withDisease = scans.filter((s) => s.disease).length;
    const critical = scans.filter((s) => s.disease?.severity === 'critical').length;
    const avgConfidence = scans.filter((s) => s.disease).length
      ? Math.round(
          scans
            .filter((s) => s.disease)
            .reduce((sum, s) => sum + confidenceToPercent(s.disease?.confidence ?? 0), 0) /
            scans.filter((s) => s.disease).length
        )
      : 0;

    return { withDisease, critical, avgConfidence };
  }, [scans]);

  return (
    <section className="ai-hero">
      <div className="ai-hero__glow" aria-hidden />
      <div className="ai-hero__grid">
        <div>
          <div className="ai-hero__eyebrow">
            <span className="cmd-live-dot" />
            Computer Vision Engine
          </div>
          <h1 className="ai-hero__title">
            AI <span>Analysis</span>
          </h1>
          <p className="ai-hero__farm">
            Disease detection · {aiAnalysisSummary.patternsIndexed} patterns · {aiAnalysisSummary.modelAccuracy}% model accuracy
          </p>
          <div className="ai-hero__summary">
            <p>{aiAnalysisSummary.headline}</p>
            <ul>
              {aiAnalysisSummary.bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ai-hero__stats">
          <div className="ai-hero__stat">
            <Brain size={20} />
            <div>
              <span className="ai-hero__stat-label">Total Scans</span>
              <span className="ai-hero__stat-value">{scans.length}</span>
            </div>
          </div>
          <div className="ai-hero__stat">
            <ShieldAlert size={20} />
            <div>
              <span className="ai-hero__stat-label">Disease Detected</span>
              <span className="ai-hero__stat-value">{stats.withDisease}</span>
            </div>
          </div>
          <div className="ai-hero__accuracy">
            <div className="ai-hero__accuracy-top">
              <span>Avg Confidence</span>
              <strong>{stats.avgConfidence || '—'}%</strong>
            </div>
            <div className="ai-hero__accuracy-bar">
              <div
                className="ai-hero__accuracy-fill"
                style={{ width: `${stats.avgConfidence || 0}%` }}
              />
            </div>
            <span className="ai-hero__accuracy-label">
              {stats.critical} critical case{stats.critical !== 1 ? 's' : ''} requiring action
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
