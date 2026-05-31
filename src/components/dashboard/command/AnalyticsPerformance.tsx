import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  ComposedChart,
  Bar,
} from 'recharts';
import { mockYieldProjection, sustainabilityTrend } from '@/services/mock/mockIntelligence';
import { useChartTheme } from '@/lib/chartTheme';
import { Leaf, TrendingUp } from 'lucide-react';

export const AnalyticsPerformance: React.FC = () => {
  const chart = useChartTheme();

  return (
    <section className="cmd-section cmd-analytics">
      <header className="cmd-section__header">
        <div>
          <h2 className="cmd-section__title">Analytics & Performance</h2>
          <p className="cmd-section__desc">Executive intelligence — yield, efficiency, sustainability</p>
        </div>
        <span className="cmd-chip">
          <TrendingUp size={14} /> +7% projected yield
        </span>
      </header>

      <div className="cmd-analytics__kpis">
        <div className="cmd-analytics__kpi">
          <span className="cmd-analytics__kpi-label">Yield Projection</span>
          <span className="cmd-analytics__kpi-value">4.5 t/ha</span>
          <span className="cmd-analytics__kpi-delta cmd-analytics__kpi-delta--up">+7.2% vs forecast</span>
        </div>
        <div className="cmd-analytics__kpi">
          <span className="cmd-analytics__kpi-label">Water Efficiency</span>
          <span className="cmd-analytics__kpi-value">88%</span>
          <span className="cmd-analytics__kpi-delta cmd-analytics__kpi-delta--up">+4 pts this month</span>
        </div>
        <div className="cmd-analytics__kpi">
          <span className="cmd-analytics__kpi-label">Sustainability Score</span>
          <span className="cmd-analytics__kpi-value">82</span>
          <span className="cmd-analytics__kpi-delta cmd-analytics__kpi-delta--up">
            <Leaf size={12} /> Improving
          </span>
        </div>
      </div>

      <div className="cmd-analytics__charts">
        <div className="cmd-analytics__chart-panel">
          <h3>Yield Trajectory</h3>
          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={mockYieldProjection} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="month" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={chart.tooltipStyle} />
              <Area type="monotone" dataKey="projected" stroke="#94a3b8" fill="none" strokeDasharray="4 4" name="Projected" />
              <Area type="monotone" dataKey="actual" stroke="#10b981" fill="url(#yieldGrad)" strokeWidth={2.5} name="Actual" />
              <Bar dataKey="efficiency" fill="#10b981" fillOpacity={0.15} radius={[4, 4, 0, 0]} name="Efficiency %" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="cmd-analytics__chart-panel">
          <h3>Sustainability Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={sustainabilityTrend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="week" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={chart.tooltipStyle} />
              <Area type="monotone" dataKey="score" stroke="#22c55e" fill="#22c55e" fillOpacity={0.12} strokeWidth={2} name="Overall" />
              <Line type="monotone" dataKey="water" stroke="#06b6d4" strokeWidth={1.5} dot={false} name="Water" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};
