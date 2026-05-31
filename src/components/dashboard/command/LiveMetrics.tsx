import React from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { mockDashboardStats } from '@/services/mock/mockDashboard';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from 'recharts';

const sparkWater = [
  { v: 1800 }, { v: 2100 }, { v: 1500 }, { v: 1900 }, { v: 1700 }, { v: 1400 },
];

const sparkHealth = [
  { v: 78 }, { v: 80 }, { v: 79 }, { v: 82 }, { v: 84 }, { v: 85 },
];

interface MetricProps {
  label: string;
  value: string;
  sub: string;
  trend: number;
  trendLabel: string;
  status?: 'good' | 'warn' | 'neutral';
  sparkData: { v: number }[];
  sparkColor: string;
}

const MetricWidget: React.FC<MetricProps> = ({
  label,
  value,
  sub,
  trend,
  trendLabel,
  status = 'neutral',
  sparkData,
  sparkColor,
}) => (
  <article className={`cmd-metric cmd-metric--${status}`}>
    <div className="cmd-metric__head">
      <span className="cmd-metric__label">{label}</span>
      <span className={`cmd-metric__trend ${trend >= 0 ? 'cmd-metric__trend--up' : 'cmd-metric__trend--down'}`}>
        {trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {Math.abs(trend)}%
      </span>
    </div>
    <p className="cmd-metric__value">{value}</p>
    <p className="cmd-metric__sub">{sub}</p>
    <div className="cmd-metric__spark">
      <ResponsiveContainer width="100%" height={40}>
        <AreaChart data={sparkData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${label}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={sparkColor} stopOpacity={0.35} />
              <stop offset="100%" stopColor={sparkColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="v" stroke={sparkColor} strokeWidth={2} fill={`url(#grad-${label})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <p className="cmd-metric__context">{trendLabel}</p>
  </article>
);

export const LiveMetrics: React.FC = () => {
  const { fields, devices, irrigationZones } = useAppStore();
  const activeSensors = devices.filter((d) => d.type === 'sensor' && d.status === 'online').length;
  const activeZones = irrigationZones.filter((z) => z.status === 'active').length;
  const avgHealth = Math.round(fields.reduce((s, f) => s + f.healthScore, 0) / (fields.length || 1));
  const waterUsage = (mockDashboardStats.totalWaterUsage / 1000).toFixed(1);

  return (
    <section className="cmd-section">
      <header className="cmd-section__header">
        <div>
          <h2 className="cmd-section__title">Live Farm Overview</h2>
          <p className="cmd-section__desc">Real-time operational intelligence across your ecosystem</p>
        </div>
        <span className="cmd-section__live">
          <span className="cmd-live-dot" /> Monitoring active
        </span>
      </header>
      <div className="cmd-metrics-grid">
        <MetricWidget
          label="Fields Monitored"
          value={String(fields.length)}
          sub={`${mockDashboardStats.healthyFields} healthy · ${mockDashboardStats.warningFields} warning`}
          trend={8}
          trendLabel="2 new zones mapped this month"
          status="good"
          sparkData={sparkHealth}
          sparkColor="#10b981"
        />
        <MetricWidget
          label="Active Sensors"
          value={String(activeSensors || devices.length)}
          sub={`${devices.length} total devices online`}
          trend={12}
          trendLabel="Sensor network expanded in Zone B"
          status="good"
          sparkData={sparkHealth}
          sparkColor="#3b82f6"
        />
        <MetricWidget
          label="Water Usage"
          value={`${waterUsage}k L`}
          sub={`${activeZones} irrigation zones active`}
          trend={-6}
          trendLabel="6% reduction vs last week — AI optimized"
          status="good"
          sparkData={sparkWater}
          sparkColor="#06b6d4"
        />
        <MetricWidget
          label="Crop Health Index"
          value={`${avgHealth}%`}
          sub="Weighted across all crop types"
          trend={4.2}
          trendLabel="Improved after irrigation adjustments"
          status={avgHealth >= 80 ? 'good' : 'warn'}
          sparkData={sparkHealth}
          sparkColor="#22c55e"
        />
        <MetricWidget
          label="Productivity Index"
          value="94.2"
          sub="vs regional benchmark 88.0"
          trend={7}
          trendLabel="Predicted yield up 7% this season"
          status="good"
          sparkData={sparkHealth}
          sparkColor="#8b5cf6"
        />
      </div>
    </section>
  );
};
