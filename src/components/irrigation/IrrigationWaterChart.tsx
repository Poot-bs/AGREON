import React from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useChartTheme } from '@/lib/chartTheme';
import { mockWaterUsageHistory } from '@/services/mock/mockIrrigation';
import { zoneSchedulePreview } from '@/services/mock/mockIrrigationPage';

export const IrrigationWaterChart: React.FC = () => {
  const chart = useChartTheme();

  return (
    <section className="irrigation-section">
      <header className="irrigation-section__header">
        <div>
          <h2 className="irrigation-section__title">Water Analytics</h2>
          <p className="irrigation-section__desc">Weekly consumption trends and today&apos;s schedule</p>
        </div>
      </header>

      <div className="irrigation-analytics-grid">
        <div className="irrigation-chart-panel irrigation-chart-panel--wide">
          <h3>Weekly Water Usage</h3>
          <p className="irrigation-chart-panel__sub">Total liters consumed per week across all zones</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={mockWaterUsageHistory} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="name" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: chart.cursor }} contentStyle={chart.tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={chart.legendStyle} />
              <Bar dataKey="zoneA" name="Zone A" fill="#10b981" stackId="a" radius={[0, 0, 0, 0]} />
              <Bar dataKey="zoneB" name="Zone B" fill="#06b6d4" stackId="a" />
              <Bar dataKey="zoneC" name="Zone C" fill="#3b82f6" stackId="a" />
              <Bar dataKey="zoneD" name="Zone D" fill="#f59e0b" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="irrigation-chart-panel">
          <h3>Total Consumption Trend</h3>
          <p className="irrigation-chart-panel__sub">Aggregate weekly usage (liters)</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={mockWaterUsageHistory} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
              <XAxis dataKey="name" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={chart.tooltipStyle} />
              <Area type="monotone" dataKey="total" stroke="#06b6d4" fill="url(#waterGrad)" strokeWidth={2.5} name="Total (L)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="irrigation-chart-panel irrigation-schedule-panel">
          <h3>Today&apos;s Schedule</h3>
          <p className="irrigation-chart-panel__sub">Irrigation cycles for the current day</p>
          <ul className="irrigation-schedule">
            {zoneSchedulePreview.map((item) => (
              <li key={`${item.time}-${item.zone}`} className={`irrigation-schedule__item irrigation-schedule__item--${item.status}`}>
                <span className="irrigation-schedule__time">{item.time}</span>
                <span className="irrigation-schedule__zone">{item.zone}</span>
                <span className="irrigation-schedule__status">{item.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
