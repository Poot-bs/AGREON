import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useChartTheme } from '@/lib/chartTheme';
import {
  cropHealthTrend,
  waterUsageAnalytics,
  yieldForecastData,
} from '@/services/mock/mockAnalytics';
import { mockYieldProjection, sustainabilityTrend } from '@/services/mock/mockIntelligence';

export const AnalyticsCharts: React.FC = () => {
  const chart = useChartTheme();

  return (
    <section className="analytics-section">
      <header className="analytics-section__header">
        <div>
          <h2 className="analytics-section__title">Performance Trends</h2>
          <p className="analytics-section__desc">Yield trajectory, crop health, water usage, and sustainability</p>
        </div>
      </header>

      <div className="analytics-charts-grid">
        <div className="analytics-chart-panel analytics-chart-panel--wide">
          <h3>Yield Trajectory</h3>
          <p className="analytics-chart-panel__sub">Actual vs projected yield with efficiency overlay</p>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={mockYieldProjection} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="analyticsYieldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="month" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} domain={[70, 100]} />
              <Tooltip contentStyle={chart.tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={chart.legendStyle} />
              <Area yAxisId="left" type="monotone" dataKey="projected" stroke="#94a3b8" fill="none" strokeDasharray="4 4" name="Projected (t/ha)" />
              <Area yAxisId="left" type="monotone" dataKey="actual" stroke="#10b981" fill="url(#analyticsYieldGrad)" strokeWidth={2.5} name="Actual (t/ha)" />
              <Bar yAxisId="right" dataKey="efficiency" fill="#10b981" fillOpacity={0.15} radius={[4, 4, 0, 0]} name="Efficiency %" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-chart-panel">
          <h3>Crop Health Trends</h3>
          <p className="analytics-chart-panel__sub">Average health score by crop type</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={cropHealthTrend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="month" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={chart.tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={chart.legendStyle} />
              <Line type="monotone" dataKey="wheat" name="Wheat" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="tomatoes" name="Tomatoes" stroke="#f43f5e" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="olives" name="Olives" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="oranges" name="Oranges" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-chart-panel">
          <h3>Water Usage vs Target</h3>
          <p className="analytics-chart-panel__sub">Daily consumption in liters</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={waterUsageAnalytics} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="day" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: chart.cursor }} contentStyle={chart.tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={chart.legendStyle} />
              <Bar dataKey="usage" name="Usage (L)" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" name="Target (L)" fill="rgba(6, 182, 212, 0.2)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-chart-panel">
          <h3>Yield Forecast vs Actual</h3>
          <p className="analytics-chart-panel__sub">Model accuracy tracking (tons/hectare)</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={yieldForecastData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="month" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: chart.cursor }} contentStyle={chart.tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={chart.legendStyle} />
              <Bar dataKey="actual" name="Actual" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="predicted" name="Predicted" fill="rgba(16, 185, 129, 0.2)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-chart-panel">
          <h3>Sustainability Trend</h3>
          <p className="analytics-chart-panel__sub">Overall score and water efficiency index</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={sustainabilityTrend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="week" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={chart.tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={chart.legendStyle} />
              <Area type="monotone" dataKey="score" stroke="#22c55e" fill="#22c55e" fillOpacity={0.12} strokeWidth={2} name="Overall" />
              <Area type="monotone" dataKey="water" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.08} strokeWidth={1.5} name="Water" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};
