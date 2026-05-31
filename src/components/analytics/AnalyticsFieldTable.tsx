import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useChartTheme } from '@/lib/chartTheme';
import { fieldPerformanceRows, productionBreakdown } from '@/services/mock/mockAnalytics';

const statusClass: Record<string, string> = {
  healthy: 'analytics-table__status--healthy',
  warning: 'analytics-table__status--warning',
  critical: 'analytics-table__status--critical',
};

export const AnalyticsFieldTable: React.FC = () => {
  const chart = useChartTheme();
  const totalProduction = productionBreakdown.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="analytics-section">
      <header className="analytics-section__header">
        <div>
          <h2 className="analytics-section__title">Field Performance</h2>
          <p className="analytics-section__desc">Per-field yield, water usage, and health comparison</p>
        </div>
      </header>

      <div className="analytics-bottom-grid">
        <div className="analytics-table-wrap">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Field</th>
                <th>Crop</th>
                <th>Area</th>
                <th>Health</th>
                <th>Yield</th>
                <th>Water</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {fieldPerformanceRows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div className="analytics-table__field">
                      <span className={`analytics-table__status ${statusClass[row.status]}`} />
                      <span>{row.name}</span>
                    </div>
                  </td>
                  <td>{row.crop}</td>
                  <td>{row.area} ha</td>
                  <td>
                    <span className="analytics-table__health">{row.healthScore}%</span>
                  </td>
                  <td>{row.yieldPerHa} t/ha</td>
                  <td>{(row.waterUsage / 1000).toFixed(1)}k L</td>
                  <td>
                    <span className={`analytics-table__trend ${row.trend >= 0 ? 'analytics-table__trend--up' : 'analytics-table__trend--down'}`}>
                      {row.trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {Math.abs(row.trend)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="analytics-chart-panel analytics-chart-panel--donut">
          <h3>Production Breakdown</h3>
          <p className="analytics-chart-panel__sub">Share of total harvest by crop</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={productionBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {productionBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={chart.tooltipStyle}
                formatter={(value) => [`${value ?? 0}%`, 'Share']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="analytics-donut-legend">
            {productionBreakdown.map((item) => (
              <div key={item.name} className="analytics-donut-legend__item">
                <span className="analytics-donut-legend__dot" style={{ background: item.color }} />
                <span className="analytics-donut-legend__name">{item.name}</span>
                <span className="analytics-donut-legend__value">{item.value}%</span>
              </div>
            ))}
          </div>
          <p className="analytics-donut-total">Total tracked production: {totalProduction}% of capacity</p>
        </div>
      </div>
    </section>
  );
};
