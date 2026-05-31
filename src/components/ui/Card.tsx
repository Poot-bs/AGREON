import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = true,
  padding = 'md',
}) => (
  <div
    className={`
      bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/50
      rounded-2xl shadow-sm transition-all duration-300 ease-out
      ${paddingMap[padding]}
      ${hoverable ? 'hover:-translate-y-1 hover:shadow-xl hover:border-emerald-500/30' : ''}
      ${className}
    `}
  >
    {children}
  </div>
);

export const CardHeader: React.FC<{
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}> = ({ title, subtitle, action, icon }) => (
  <div className="flex items-center justify-between mb-5">
    <div className="flex items-center gap-3">
      {icon && (
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
          {icon}
        </div>
      )}
      <div>
        <h3 className="text-base font-bold font-display text-slate-900 dark:text-white tracking-tight leading-none">
          {title}
        </h3>
        {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium">{subtitle}</p>}
      </div>
    </div>
    {action && <div>{action}</div>}
  </div>
);
