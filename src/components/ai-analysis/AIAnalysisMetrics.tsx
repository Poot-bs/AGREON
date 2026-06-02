import React, { useMemo } from 'react';
import { Brain, CheckCircle2, AlertTriangle, ShieldAlert, Zap, Target } from 'lucide-react';
import type { AIScan } from '@/types';
import { aiAnalysisSummary } from '@/services/mock/mockAIAnalysisPage';
import { confidenceToPercent } from '@/lib/confidence';

interface AIAnalysisMetricsProps {
  scans: AIScan[];
}

export const AIAnalysisMetrics: React.FC<AIAnalysisMetricsProps> = ({ scans }) => {
  const metrics = useMemo(() => {
    const healthy = scans.filter((s) => !s.disease).length;
    const diseased = scans.filter((s) => s.disease).length;
    const critical = scans.filter((s) => s.disease?.severity === 'critical').length;
    const avgConfidence = diseased
      ? Math.round(
          scans
            .filter((s) => s.disease)
            .reduce((sum, s) => sum + confidenceToPercent(s.disease?.confidence ?? 0), 0) / diseased
        )
      : 0;
    const today = scans.filter((s) => {
      const d = new Date(s.scannedAt);
      const now = new Date();
      return d.toDateString() === now.toDateString();
    }).length;

    return { healthy, diseased, critical, avgConfidence, today };
  }, [scans]);

  const items = [
    { id: 'total', label: 'Total Scans', value: String(scans.length), delta: 'All time', trend: 'neutral' as const, icon: Brain },
    { id: 'healthy', label: 'Healthy', value: String(metrics.healthy), delta: 'No pathogens found', trend: 'up' as const, icon: CheckCircle2 },
    { id: 'disease', label: 'Diseased', value: String(metrics.diseased), delta: 'Requires attention', trend: metrics.diseased > 0 ? ('down' as const) : ('up' as const), icon: AlertTriangle },
    { id: 'critical', label: 'Critical', value: String(metrics.critical), delta: 'Immediate action', trend: metrics.critical > 0 ? ('down' as const) : ('up' as const), icon: ShieldAlert },
    { id: 'confidence', label: 'Avg Confidence', value: metrics.avgConfidence ? `${metrics.avgConfidence}%` : '—', delta: 'Detection accuracy', trend: 'up' as const, icon: Target },
    { id: 'today', label: 'Scans Today', value: String(metrics.today), delta: 'Last 24 hours', trend: 'neutral' as const, icon: Zap },
  ];

  return (
    <section className="ai-section">
      <header className="ai-section__header">
        <div>
          <h2 className="ai-section__title">Detection Overview</h2>
          <p className="ai-section__desc">
            Scan statistics · Model accuracy {aiAnalysisSummary.modelAccuracy}%
          </p>
        </div>
      </header>
      <div className="ai-metrics">
        {items.map((item) => {
          const Icon = item.icon;
          const trendClass =
            item.trend === 'up'
              ? 'ai-metric__delta--up'
              : item.trend === 'down'
                ? 'ai-metric__delta--down'
                : 'ai-metric__delta--neutral';
          return (
            <article key={item.id} className="ai-metric">
              <div className="ai-metric__top">
                <span className="ai-metric__label">{item.label}</span>
                <div className="ai-metric__icon">
                  <Icon size={18} />
                </div>
              </div>
              <span className="ai-metric__value">{item.value}</span>
              <span className={`ai-metric__delta ${trendClass}`}>{item.delta}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
};
