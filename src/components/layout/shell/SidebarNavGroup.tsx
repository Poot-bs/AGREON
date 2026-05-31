import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { NavGroup } from './navConfig';
import { useAppStore } from '@/store/appStore';

interface SidebarNavGroupProps {
  group: NavGroup;
  collapsed: boolean;
  onNavigate?: () => void;
  alertBadge?: number;
}

export const SidebarNavGroup: React.FC<SidebarNavGroupProps> = ({
  group,
  collapsed,
  onNavigate,
  alertBadge,
}) => {
  const [open, setOpen] = useState(group.defaultOpen ?? true);
  const openGlobalScan = useAppStore((s) => s.openGlobalScan);

  if (collapsed) {
    return (
      <div className="shell-nav-group shell-nav-group--collapsed">
        {group.items.map((item) => {
          const Icon = item.icon;
          const badge = item.path === '/' && alertBadge ? alertBadge : item.badge;

          if (item.action === 'global-scan') {
            return (
              <button
                key={item.id}
                type="button"
                className="shell-nav-link shell-nav-link--collapsed shell-nav-link--ai"
                title={item.label}
                onClick={() => {
                  openGlobalScan();
                  onNavigate?.();
                }}
              >
                <Icon size={20} strokeWidth={2} />
              </button>
            );
          }

          return (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.end}
              title={item.label}
              onClick={onNavigate}
              className={({ isActive }) =>
                `shell-nav-link shell-nav-link--collapsed ${isActive ? 'shell-nav-link--active' : ''}`
              }
            >
              <Icon size={20} strokeWidth={2} />
              {badge !== undefined && badge > 0 && <span className="shell-nav-link__dot" />}
            </NavLink>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`shell-nav-group ${open ? 'shell-nav-group--open' : ''}`}>
      <button
        type="button"
        className="shell-nav-group__header"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="shell-nav-group__label">{group.label}</span>
        <ChevronDown size={14} className="shell-nav-group__chevron" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="shell-nav-group__items"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {group.items.map((item) => {
              const Icon = item.icon;
              const badge =
                item.path === '/' && item.id === 'dashboard' && alertBadge
                  ? alertBadge
                  : item.badge;

              if (item.action === 'global-scan') {
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="shell-nav-link shell-nav-link--ai"
                    onClick={() => {
                      openGlobalScan();
                      onNavigate?.();
                    }}
                  >
                    <span className="shell-nav-link__glow" aria-hidden="true" />
                    <span className="shell-nav-link__indicator" aria-hidden="true" />
                    <span className="shell-nav-link__icon">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <span className="shell-nav-link__label">{item.label}</span>
                  </button>
                );
              }

              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.end}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `shell-nav-link ${isActive ? 'shell-nav-link--active' : ''}`
                  }
                >
                  <span className="shell-nav-link__glow" aria-hidden="true" />
                  <span className="shell-nav-link__indicator" aria-hidden="true" />
                  <span className="shell-nav-link__icon">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <span className="shell-nav-link__label">{item.label}</span>
                  {badge !== undefined && badge > 0 && (
                    <span className="shell-nav-link__badge">{badge > 9 ? '9+' : badge}</span>
                  )}
                </NavLink>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
