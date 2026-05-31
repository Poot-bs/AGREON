import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md';
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', size = 'sm', dot }) => {
  const variants: Record<string, string> = {
    default: 'bg-[var(--border-subtle)] text-[var(--text-secondary)]',
    success: 'bg-emerald-500/10 text-emerald-500',
    warning: 'bg-amber-500/10 text-amber-500',
    danger: 'bg-red-500/10 text-red-500',
    info: 'bg-blue-500/10 text-blue-500',
  };

  const sizes: Record<string, string> = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md font-medium ${variants[variant]} ${sizes[size]}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full bg-current`} />}
      {children}
    </span>
  );
};

export const StatusDot: React.FC<{ status: 'online' | 'offline' | 'warning' | 'critical'; size?: 'sm' | 'md' }> = ({ status, size = 'md' }) => {
  const colors: Record<string, string> = {
    online: 'bg-emerald-500',
    offline: 'bg-gray-400',
    warning: 'bg-amber-500',
    critical: 'bg-red-500',
  };

  const s = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  return <span className={`${s} rounded-full ${colors[status]} flex-shrink-0`} />;
};
