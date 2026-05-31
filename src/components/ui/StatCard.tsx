import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

type IconTone = 'green' | 'blue' | 'amber' | 'red' | 'violet';

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  hintVariant?: 'positive' | 'negative' | 'neutral' | 'warning';
  icon: React.ReactNode;
  iconTone?: IconTone;
  className?: string;
}

const iconTones: Record<IconTone, string> = {
  green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
  amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  red: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
  violet: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
};

const hintColors: Record<string, string> = {
  positive: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
  negative: 'text-red-600 dark:text-red-400 bg-red-500/10 border border-red-500/20',
  neutral: 'text-slate-500 dark:text-slate-400 bg-slate-500/10 border border-slate-500/20',
  warning: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20',
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  hint,
  hintVariant = 'neutral',
  icon,
  iconTone = 'green',
  className = '',
}) => (
  <article className={`p-5 rounded-2xl bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-emerald-500/30 ${className}`}>
    <div className="flex items-start justify-between mb-4">
      <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</span>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${iconTones[iconTone]}`}>
        {icon}
      </div>
    </div>
    <div className="flex flex-col gap-2">
      <p className="text-3xl font-bold font-display text-slate-900 dark:text-white leading-none tracking-tight">{value}</p>
      {hint && (
        <p className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-md w-fit ${hintColors[hintVariant]}`}>
          {hintVariant === 'positive' && <TrendingUp size={12} strokeWidth={2.5} />}
          {hintVariant === 'negative' && <TrendingDown size={12} strokeWidth={2.5} />}
          {hint}
        </p>
      )}
    </div>
  </article>
);
