import React, { useMemo } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { mockDashboardStats } from '@/services/mock/mockDashboard';
import { formatSensorValue } from '@/lib/sensorUtils';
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
  live?: boolean;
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
  live,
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
          <Area type="monotone" dataKey="v" stroke={sparkColor} strokeWidth={2} fill={`url(#grad-${label})`} isAnimationActive={live} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <p className="cmd-metric__context">{trendLabel}</p>
  </article>
);

function buildSparkFromHistory(history: number[] | undefined, fallback: { v: number }[]) {
  if (!history?.length) return fallback;
  return history.map((v) => ({ v }));
}

export const LiveMetrics: React.FC = () => {
  const {
    fields,
    devices,
    irrigationZones,
    realtimeConnected,
    getLiveReadingByType,
    sensorSparkHistory,
    liveSensorReadings,
  } = useAppStore();

  const activeSensors = devices.filter((d) => d.type === 'sensor' && d.status === 'online').length;
  const activeZones = irrigationZones.filter((z) => z.status === 'active').length;
  const avgHealth = Math.round(fields.reduce((s, f) => s + (f.healthScore ?? 0), 0) / (fields.length || 1));
  const waterUsage = (mockDashboardStats.totalWaterUsage / 1000).toFixed(1);

  const soilReading = getLiveReadingByType('SOIL_MOISTURE');
  const tempReading = getLiveReadingByType('TEMPERATURE');
  const humidityReading = getLiveReadingByType('HUMIDITY');

  const soilSpark = useMemo(
    () =>
      buildSparkFromHistory(
        soilReading ? sensorSparkHistory[soilReading.sensorId] : undefined,
        [{ v: 45 }, { v: 48 }, { v: 50 }, { v: 52 }, { v: 51 }, { v: 53 }],
      ),
    [soilReading, sensorSparkHistory],
  );

  const tempSpark = useMemo(
    () =>
      buildSparkFromHistory(
        tempReading ? sensorSparkHistory[tempReading.sensorId] : undefined,
        [{ v: 22 }, { v: 23 }, { v: 24 }, { v: 24.5 }, { v: 25 }, { v: 24 }],
      ),
    [tempReading, sensorSparkHistory],
  );

  const liveCount = Object.keys(liveSensorReadings).length;
  const connectionLabel = realtimeConnected
    ? `Live stream · ${liveCount} sensor${liveCount !== 1 ? 's' : ''} reporting`
    : 'Connecting to sensor stream…';

  return (
    <section className="cmd-section">
      <header className="cmd-section__header">
        <div>
          <h2 className="cmd-section__title">Live Farm Overview</h2>
          <p className="cmd-section__desc">Real-time operational intelligence across your ecosystem</p>
        </div>
        <span className={`cmd-section__live ${realtimeConnected ? '' : 'cmd-section__live--pending'}`}>
          <span className="cmd-live-dot" /> {connectionLabel}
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
          value={String(activeSensors || devices.filter((d) => d.type === 'sensor').length)}
          sub={`${devices.length} devices · ${realtimeConnected ? 'WebSocket live' : 'awaiting connection'}`}
          trend={12}
          trendLabel={realtimeConnected ? 'Telemetry streaming in real time' : 'Start backend for live updates'}
          status="good"
          sparkData={sparkHealth}
          sparkColor="#3b82f6"
          live={realtimeConnected}
        />
        {soilReading ? (
          <MetricWidget
            label="Soil Moisture"
            value={formatSensorValue(soilReading.value, soilReading.unit, soilReading.type)}
            sub={soilReading.name}
            trend={soilReading.value >= 40 ? 3 : -2}
            trendLabel={realtimeConnected ? 'Updated via IoT stream' : 'Last known reading'}
            status={soilReading.value >= 35 ? 'good' : 'warn'}
            sparkData={soilSpark}
            sparkColor="#06b6d4"
            live={realtimeConnected}
          />
        ) : (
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
        )}
        {tempReading ? (
          <MetricWidget
            label="Field Temperature"
            value={formatSensorValue(tempReading.value, tempReading.unit, tempReading.type)}
            sub={
              humidityReading
                ? `Humidity ${formatSensorValue(humidityReading.value, humidityReading.unit, humidityReading.type)}`
                : tempReading.name
            }
            trend={tempReading.value >= 20 ? 2 : -1}
            trendLabel={realtimeConnected ? 'Live temperature node' : 'Cached reading'}
            status={tempReading.value <= 35 ? 'good' : 'warn'}
            sparkData={tempSpark}
            sparkColor="#f59e0b"
            live={realtimeConnected}
          />
        ) : (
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
        )}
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
