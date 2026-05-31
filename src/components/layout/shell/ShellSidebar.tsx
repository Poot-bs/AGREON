import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Leaf, PanelLeft, Scan } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { NAV_GROUPS } from './navConfig';
import { SidebarNavGroup } from './SidebarNavGroup';

const MOCK_FARMS = [
  { id: '1', name: 'Green Valley Farm', health: 92 },
  { id: '2', name: 'Oasis Plot North', health: 87 },
  { id: '3', name: 'Meknès Heritage', health: 78 },
];

export const ShellSidebar: React.FC = () => {
  const { sidebarOpen, toggleSidebar, setSidebarOpen, alerts, openGlobalScan } = useAppStore();
  const [farmOpen, setFarmOpen] = useState(false);
  const [activeFarm, setActiveFarm] = useState(MOCK_FARMS[0]);

  const collapsed = !sidebarOpen;
  const unreadAlerts = alerts.filter((a) => !a.read).length;

  const healthScore = useMemo(() => {
    const avg = Math.round(
      MOCK_FARMS.reduce((s, f) => s + f.health, 0) / MOCK_FARMS.length
    );
    return activeFarm.health ?? avg;
  }, [activeFarm]);

  const closeMobile = () => {
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="shell-sidebar__overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <aside
        className={`shell-sidebar ${collapsed ? 'shell-sidebar--collapsed' : 'shell-sidebar--expanded'} ${
          sidebarOpen ? 'shell-sidebar--visible' : 'shell-sidebar--hidden'
        }`}
      >
        <div className="shell-sidebar__glow" aria-hidden="true" />

        <header className="shell-sidebar__workspace">
          <div className="shell-sidebar__brand">
            <motion.div
              className="shell-sidebar__logo"
              animate={{ rotate: [0, 4, 0, -4, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Leaf size={20} strokeWidth={2.25} />
              <span className="shell-sidebar__logo-pulse" aria-hidden="true" />
            </motion.div>
            {!collapsed && (
              <div className="shell-sidebar__brand-text">
                <span className="shell-sidebar__brand-name">AGREON</span>
                <span className="shell-sidebar__brand-tag">Agri Intelligence</span>
              </div>
            )}
          </div>

          {!collapsed && (
            <div className="shell-sidebar__farm">
              <button
                type="button"
                className="shell-sidebar__farm-trigger"
                onClick={() => setFarmOpen((o) => !o)}
                aria-expanded={farmOpen}
              >
                <div className="shell-sidebar__farm-info">
                  <span className="shell-sidebar__farm-name">{activeFarm.name}</span>
                  <span className="shell-sidebar__farm-health">
                    AI Health Score: <strong>{healthScore}%</strong>
                  </span>
                </div>
                <ChevronDown size={16} className={farmOpen ? 'shell-sidebar__farm-chevron--open' : ''} />
              </button>
              {farmOpen && (
                <ul className="shell-sidebar__farm-list">
                  {MOCK_FARMS.map((farm) => (
                    <li key={farm.id}>
                      <button
                        type="button"
                        className={`shell-sidebar__farm-option ${farm.id === activeFarm.id ? 'shell-sidebar__farm-option--active' : ''}`}
                        onClick={() => {
                          setActiveFarm(farm);
                          setFarmOpen(false);
                        }}
                      >
                        {farm.name}
                        <span>{farm.health}%</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

        </header>

        {!collapsed && (
          <button type="button" className="shell-sidebar__scan-cta" onClick={() => { openGlobalScan(); closeMobile(); }}>
            <Scan size={18} />
            <span>Run Global AI Scan</span>
            <span className="shell-sidebar__scan-cta-glow" aria-hidden="true" />
          </button>
        )}

        <nav className="shell-sidebar__nav" aria-label="Main">
          {NAV_GROUPS.map((group) => (
            <SidebarNavGroup
              key={group.id}
              group={group}
              collapsed={collapsed}
              onNavigate={closeMobile}
              alertBadge={unreadAlerts}
            />
          ))}
        </nav>

        <footer className="shell-sidebar__footer">
          {collapsed && (
            <>
              <button
                type="button"
                className="shell-sidebar__footer-btn shell-sidebar__footer-btn--ai"
                onClick={openGlobalScan}
                title="AI Scan"
                aria-label="Run AI scan"
              >
                <Scan size={18} />
              </button>
              <button
                type="button"
                className="shell-sidebar__footer-btn"
                onClick={toggleSidebar}
                title="Expand sidebar"
                aria-label="Expand sidebar"
              >
                <PanelLeft size={18} />
              </button>
            </>
          )}
        </footer>
      </aside>
    </>
  );
};
