import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  BarChart3,
  ScanSearch,
  Sprout,
  Droplets,
  Cpu,
  Settings,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
  badge?: number;
  end?: boolean;
  action?: 'global-scan';
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
  defaultOpen?: boolean;
}

/** Sidebar navigation — one entry per platform page, no duplicate routes. */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'main',
    label: 'Main',
    defaultOpen: true,
    items: [
      { id: 'dashboard', label: 'Dashboard', path: '/', icon: LayoutDashboard, end: true },
      { id: 'analytics', label: 'Analytics', path: '/analytics', icon: BarChart3 },
      { id: 'ai-analysis', label: 'AI Analysis', path: '/ai-analysis', icon: ScanSearch },
    ],
  },
  {
    id: 'farm',
    label: 'Farm Operations',
    defaultOpen: true,
    items: [
      { id: 'fields', label: 'Fields', path: '/fields', icon: Sprout },
      { id: 'irrigation', label: 'Irrigation', path: '/irrigation', icon: Droplets },
      { id: 'devices', label: 'Devices', path: '/devices', icon: Cpu },
    ],
  },
  {
    id: 'account',
    label: 'Account',
    defaultOpen: true,
    items: [{ id: 'settings', label: 'Settings', path: '/settings', icon: Settings }],
  },
];

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  path?: string;
  category: string;
  icon: LucideIcon;
  action?: 'global-scan';
}

export function buildCommandItems(): CommandItem[] {
  return NAV_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      id: `nav-${item.id}`,
      label: item.label,
      description: group.label,
      path: item.path,
      category: 'Pages',
      icon: item.icon,
      action: item.action,
    }))
  );
}

export interface PageMeta {
  title: string;
  section: string;
  icon: LucideIcon;
}

/** Resolve header title from current route. */
export function getPageMeta(pathname: string): PageMeta {
  if (pathname.startsWith('/fields/new')) {
    return { title: 'Add Field', section: 'Farm Operations', icon: Sprout };
  }
  if (pathname.includes('/fields/') && pathname.endsWith('/edit')) {
    return { title: 'Edit Field', section: 'Farm Operations', icon: Sprout };
  }
  if (/^\/fields\/[^/]+$/.test(pathname)) {
    return { title: 'Field Detail', section: 'Farm Operations', icon: Sprout };
  }

  for (const group of NAV_GROUPS) {
    for (const item of group.items) {
      const matches =
        item.end === true
          ? pathname === item.path
          : pathname === item.path || pathname.startsWith(`${item.path}/`);
      if (matches) {
        return { title: item.label, section: group.label, icon: item.icon };
      }
    }
  }

  return { title: 'Dashboard', section: 'Main', icon: LayoutDashboard };
}
