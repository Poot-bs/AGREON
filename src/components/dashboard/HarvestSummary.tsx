import React from 'react';
import { mockHarvestSummary } from '@/services/mock/mockDashboard';
import { Card, CardHeader } from '@/components/ui/Card';

export const HarvestSummary: React.FC = () => (
  <Card className="flex flex-col h-full">
    <CardHeader title="Crop Harvest Summary" />
    <ul className="flex flex-col gap-3 mt-1">
      {mockHarvestSummary.map((item, index) => (
        <li key={item.crop} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50 hover:bg-emerald-500/5 dark:hover:bg-emerald-500/10 hover:border-emerald-500/20 transition-all cursor-default">
          <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-700/50 text-2xl">
            {item.icon}
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-sm font-bold text-slate-900 dark:text-white">{item.crop}</span>
            <div className="flex items-end justify-between mt-1">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">{item.unit}</span>
              <span className="text-lg font-black font-display leading-none text-emerald-600 dark:text-emerald-400">
                {item.amount.toLocaleString()}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  </Card>
);
