import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBarWithInit } from './TopBar';
import { MainContent } from './MainContent';
import { GlobalAIScan } from '@/components/features/GlobalAIScan';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { BottomNav } from './BottomNav';
import { CommandPalette } from './shell/CommandPalette';
import { useAppStore } from '@/store/appStore';
import { useRealtime } from '@/hooks/useRealtime';

export const DashboardLayout: React.FC = () => {
  const { sidebarOpen, globalScanOpen, closeGlobalScan, fetchFarms, fetchAlerts } = useAppStore();

  useRealtime();

  useEffect(() => {
    fetchFarms();
    fetchAlerts();
  }, [fetchFarms, fetchAlerts]);

  return (
    <div className="app-shell app-shell--agreon app-shell--farmvista min-h-screen relative overflow-x-hidden">
      <Sidebar />

      <GlobalAIScan isOpen={globalScanOpen} onClose={closeGlobalScan} />
      <CommandPalette />
      <ToastContainer />

      <div
        className="app-main"
        data-sidebar={sidebarOpen ? 'expanded' : 'collapsed'}
      >
        <TopBarWithInit />
        <MainContent>
          <Outlet />
        </MainContent>
        <BottomNav />
      </div>
    </div>
  );
};
