import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Menu, Search, Sparkles, PanelLeft, PanelLeftClose } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { NotificationsPanel } from '../NotificationsPanel';
import { UserMenu } from './UserMenu';
import { useShellShortcuts } from './useShellShortcuts';
import { getPageMeta } from './navConfig';

function useMobileSidebarInit() {
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setSidebarOpen(mq.matches);
    const onChange = () => setSidebarOpen(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [setSidebarOpen]);
}

export const ShellHeader: React.FC = () => {
  const { pathname } = useLocation();
  const { sidebarOpen, toggleSidebar, alerts, openCommandPalette, openGlobalScan } = useAppStore();
  const [notificationsOpen, setNotificationsOpen] = React.useState(false);
  const unreadCount = alerts.filter((a) => !a.read).length;
  const page = getPageMeta(pathname);

  useShellShortcuts();

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPod|iPad/i.test(navigator.platform);
  const modKey = isMac ? '⌘' : 'Ctrl';
  const PageIcon = page.icon;

  return (
    <header className="shell-header">
      <div className="shell-header__inner">
        <div className="shell-header__left">
          <button
            type="button"
            className="shell-header__menu"
            onClick={toggleSidebar}
            aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            aria-expanded={sidebarOpen}
          >
            <Menu size={20} className="shell-header__menu-icon shell-header__menu-icon--mobile" />
            {sidebarOpen ? (
              <PanelLeftClose size={20} className="shell-header__menu-icon shell-header__menu-icon--desktop" />
            ) : (
              <PanelLeft size={20} className="shell-header__menu-icon shell-header__menu-icon--desktop" />
            )}
          </button>

          <div className="shell-header__page">
            <span className="shell-header__page-icon" aria-hidden="true">
              <PageIcon size={18} strokeWidth={2} />
            </span>
            <div className="shell-header__page-text">
              <span className="shell-header__page-section">{page.section}</span>
              <h1 className="shell-header__page-title">{page.title}</h1>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="shell-header__search"
          onClick={openCommandPalette}
          aria-label="Open command search"
        >
          <Search size={16} className="shell-header__search-icon" aria-hidden="true" />
          <span className="shell-header__search-placeholder">Search fields, devices, pages…</span>
          <kbd className="shell-header__search-kbd">{modKey}K</kbd>
        </button>

        <div className="shell-header__actions">
          <button
            type="button"
            className="shell-header__action shell-header__action--search-mobile"
            onClick={openCommandPalette}
            aria-label="Search"
          >
            <Search size={20} strokeWidth={2} />
          </button>

          <div className="shell-header__notify-wrap">
            <button
              type="button"
              className={`shell-header__action ${notificationsOpen ? 'shell-header__action--active' : ''}`}
              onClick={() => setNotificationsOpen((o) => !o)}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
            >
              <Bell size={20} strokeWidth={2} />
              {unreadCount > 0 && (
                <span className="shell-header__action-badge shell-header__action-badge--pulse">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
            <NotificationsPanel open={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
          </div>

          <button
            type="button"
            className="shell-header__action shell-header__action--ai"
            onClick={openGlobalScan}
            aria-label="Run AI scan"
          >
            <Sparkles size={20} strokeWidth={2} />
            <span className="shell-header__action-label">AI Scan</span>
          </button>

          <UserMenu />
        </div>
      </div>
    </header>
  );
};

export const ShellHeaderWithInit: React.FC = () => {
  useMobileSidebarInit();
  return <ShellHeader />;
};
