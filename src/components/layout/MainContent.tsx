import React from 'react';
import { useAppStore } from '@/store/appStore';

interface MainContentProps {
  children: React.ReactNode;
}

export const MainContent: React.FC<MainContentProps> = ({ children }) => {
  const { sidebarOpen } = useAppStore();

  return (
    <main
      className="main-content"
      data-sidebar={sidebarOpen ? 'expanded' : 'collapsed'}
    >
      <div className="main-content-inner">{children}</div>
    </main>
  );
};
