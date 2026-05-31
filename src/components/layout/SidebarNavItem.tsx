import React from 'react';
import { NavLink } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';

export interface SidebarNavItemConfig {
  path: string;
  icon: LucideIcon;
  label: string;
  badge?: number;
}

interface SidebarNavItemProps {
  item: SidebarNavItemConfig;
  collapsed: boolean;
  end?: boolean;
  onNavigate?: () => void;
}

export const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
  item,
  collapsed,
  end,
  onNavigate,
}) => {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={end}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      className={({ isActive }) =>
        [
          'sb-nav-item',
          collapsed && 'sb-nav-item--collapsed',
          isActive && 'sb-nav-item--active',
        ]
          .filter(Boolean)
          .join(' ')
      }
    >
      <span className="sb-nav-item__indicator" aria-hidden="true" />
      <span className="sb-nav-item__icon">
        <Icon size={20} strokeWidth={2} />
      </span>
      {!collapsed && <span className="sb-nav-item__label">{item.label}</span>}
      {!collapsed && item.badge !== undefined && item.badge > 0 && (
        <span className="sb-nav-item__badge">{item.badge > 9 ? '9+' : item.badge}</span>
      )}
      {collapsed && item.badge !== undefined && item.badge > 0 && (
        <span className="sb-nav-item__dot" aria-label={`${item.badge} notifications`} />
      )}
    </NavLink>
  );
};
