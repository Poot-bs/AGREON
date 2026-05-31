import React, { useState } from 'react';
import { CloudSun } from 'lucide-react';
import { mockWeather } from '@/services/mock/mockDashboard';
import { Card } from '@/components/ui/Card';

const conditionLabels: Record<string, string> = {
  sunny: 'Sunny',
  cloudy: 'Cloudy',
  'partly-cloudy': 'Cloudy',
  rainy: 'Rainy',
  stormy: 'Stormy',
};

export const WeatherCard: React.FC = () => {
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const tempC = Math.round(mockWeather.temperature);
  const temp = unit === 'C' ? tempC : Math.round(tempC * 1.8 + 32);
  const high = unit === 'C' ? 30 : 86;
  const low = unit === 'C' ? 18 : 64;

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Card className="flex flex-col h-full bg-gradient-to-br from-blue-50/50 to-white dark:from-slate-800/80 dark:to-slate-900/50 border-blue-100 dark:border-slate-700/50">
      <div className="flex justify-between items-center mb-2">
        <span className="inline-flex px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider rounded-full">
          Meknès
        </span>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg">
          <button
            type="button"
            className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all ${unit === 'C' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
            onClick={() => setUnit('C')}
          >
            °C
          </button>
          <button
            type="button"
            className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all ${unit === 'F' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
            onClick={() => setUnit('F')}
          >
            °F
          </button>
        </div>
      </div>
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-6">{today}</p>
      <div className="flex justify-between items-center flex-1">
        <div className="flex flex-col justify-center">
          <p className="text-[2.75rem] font-black font-display leading-none text-slate-900 dark:text-white tracking-tighter">
            {temp}°
          </p>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-2">
            H:{high}° L:{low}°
          </p>
        </div>
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-inner">
          <CloudSun size={40} strokeWidth={2} />
        </div>
      </div>
      <p className="text-base font-bold text-slate-800 dark:text-slate-200 mt-4">
        {conditionLabels[mockWeather.condition] ?? 'Cloudy'}
      </p>
    </Card>
  );
};
