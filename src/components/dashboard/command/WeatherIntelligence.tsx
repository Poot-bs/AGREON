import React from 'react';
import { CloudRain, Droplets, Sun, Wind } from 'lucide-react';
import { mockWeather } from '@/services/mock/mockDashboard';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { useChartTheme } from '@/lib/chartTheme';

const conditionLabels: Record<string, string> = {
  sunny: 'Clear skies',
  cloudy: 'Overcast',
  'partly-cloudy': 'Partly cloudy',
  rainy: 'Rain expected',
  stormy: 'Storm conditions',
};

export const WeatherIntelligence: React.FC = () => {
  const chart = useChartTheme();
  const forecastChart = mockWeather.forecast.map((d) => ({
    day: d.day,
    high: d.high,
    low: d.low,
    rain: d.condition === 'rainy' ? 78 : d.condition === 'cloudy' ? 35 : 12,
  }));

  return (
    <section className="cmd-panel cmd-weather">
      <header className="cmd-panel__header">
        <div>
          <h2 className="cmd-panel__title">Weather Intelligence</h2>
          <p className="cmd-panel__desc">Forecast + AI crop impact analysis</p>
        </div>
        <Sun size={20} className="text-amber-500" />
      </header>

      <div className="cmd-weather__now">
        <div className="cmd-weather__temp-block">
          <span className="cmd-weather__temp">{Math.round(mockWeather.temperature)}°</span>
          <span className="cmd-weather__condition">{conditionLabels[mockWeather.condition]}</span>
        </div>
        <div className="cmd-weather__stats">
          <div><Droplets size={14} /> {mockWeather.humidity}% humidity</div>
          <div><Wind size={14} /> {mockWeather.windSpeed} km/h wind</div>
          <div><CloudRain size={14} /> 18% rain probability</div>
        </div>
      </div>

      <div className="cmd-weather__ai">
        <span className="cmd-weather__ai-label">AI Interpretation</span>
        <p>Expected rainfall Wednesday may reduce irrigation needs by <strong>18%</strong>. Ideal conditions for olive grove moisture recovery in Zone B.</p>
      </div>

      <div className="cmd-weather__chart">
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={forecastChart} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
            <XAxis dataKey="day" stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke={chart.axis} fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={chart.tooltipStyle} />
            <Area type="monotone" dataKey="high" stroke="#f59e0b" fill="url(#tempGrad)" strokeWidth={2} name="High °C" />
            <Area type="monotone" dataKey="rain" stroke="#3b82f6" fill="none" strokeWidth={1.5} strokeDasharray="4 4" name="Rain %" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};
