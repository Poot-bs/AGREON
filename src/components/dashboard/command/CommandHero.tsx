import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Brain, CloudSun, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { useAuthStore } from '@/store/authStore';
import { mockCommandSummary, mockAIInsights } from '@/services/mock/mockIntelligence';
import { mockWeather } from '@/services/mock/mockDashboard';

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export const CommandHero: React.FC = () => {
  const { fields, alerts } = useAppStore();
  const { user } = useAuthStore();

  const healthScore = useMemo(() => {
    if (!fields.length) return 0;
    return Math.round(fields.reduce((s, f) => s + f.healthScore, 0) / fields.length);
  }, [fields]);

  const criticalAlerts = alerts.filter((a) => !a.read && (a.type === 'critical' || a.type === 'warning')).length;
  const aiInsightsCount = mockAIInsights.length;
  const firstName = user?.name?.split(' ')[0] ?? 'Farmer';

  return (
    <section className="cmd-hero">
      <div className="cmd-hero__glow" aria-hidden="true" />
      <div className="cmd-hero__grid">
        <div className="cmd-hero__main">
          <div className="cmd-hero__eyebrow">
            <span className="cmd-live-dot" />
            Live Farm Intelligence
          </div>
          <h1 className="cmd-hero__title">
            {greeting()}, <span>{firstName}</span>
          </h1>
          <p className="cmd-hero__farm">{user?.farmName ?? 'Your Farm'} · Meknès Region</p>

          <div className="cmd-hero__summary">
            {mockCommandSummary.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="cmd-hero__chips">
            <span className="cmd-chip cmd-chip--status">
              <Activity size={14} />
              Systems {mockCommandSummary.status === 'optimal' ? 'Optimal' : 'Attention'}
            </span>
            <span className="cmd-chip">
              <Brain size={14} />
              {aiInsightsCount} AI insights
            </span>
            {criticalAlerts > 0 && (
              <span className="cmd-chip cmd-chip--alert">
                <AlertTriangle size={14} />
                {criticalAlerts} alerts
              </span>
            )}
            <span className="cmd-chip">
              <CloudSun size={14} />
              {Math.round(mockWeather.temperature)}°C · {mockWeather.humidity}% humidity
            </span>
          </div>
        </div>

        <motion.div
          className="cmd-hero__score"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cmd-score-ring" style={{ '--score': healthScore } as React.CSSProperties}>
            <svg viewBox="0 0 120 120" className="cmd-score-ring__svg">
              <circle cx="60" cy="60" r="52" className="cmd-score-ring__track" />
              <circle cx="60" cy="60" r="52" className="cmd-score-ring__fill" />
            </svg>
            <div className="cmd-score-ring__center">
              <span className="cmd-score-ring__value">{healthScore}</span>
              <span className="cmd-score-ring__label">Farm Health</span>
            </div>
          </div>
          <div className="cmd-hero__score-meta">
            <Sparkles size={16} className="text-emerald-500" />
            <span>AI-calibrated from {fields.length} active fields</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
