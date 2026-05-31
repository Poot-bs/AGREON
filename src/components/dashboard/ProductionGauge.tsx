import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { mockProductionBreakdown } from '@/services/mock/mockDashboard';
import { Card, CardHeader } from '@/components/ui/Card';

export const ProductionGauge: React.FC = () => {
  const total = 1000;

  return (
    <Card className="flex flex-col h-full">
      <CardHeader title="Production Overview" />
      <div className="relative h-[160px] mt-2 mb-1">
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie
              data={mockProductionBreakdown}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius={70}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
              cornerRadius={4}
            >
              {mockProductionBreakdown.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center pointer-events-none flex flex-col items-center">
          <span className="text-[1.75rem] font-black font-display text-slate-900 dark:text-white leading-none tracking-tight">{total.toLocaleString()}</span>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">tons</span>
        </div>
      </div>
      <ul className="flex flex-wrap justify-center gap-3 mt-4">
        {mockProductionBreakdown.filter((d) => d.name !== 'Other').map((item) => (
          <li key={item.name} className="flex items-center text-[11px] font-bold text-slate-500 dark:text-slate-400 tracking-wide">
            <span className="w-2.5 h-2.5 rounded-full mr-1.5 shadow-inner border border-black/5" style={{ background: item.color }} />
            {item.name} ({item.value}%)
          </li>
        ))}
      </ul>
    </Card>
  );
};
