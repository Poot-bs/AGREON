import React from 'react';
import { Brain } from 'lucide-react';
import { useAppStore } from '@/store/appStore';

interface SidebarGlobalScanProps {
  collapsed: boolean;
  onAfterClick?: () => void;
}

export const SidebarGlobalScan: React.FC<SidebarGlobalScanProps> = ({ collapsed, onAfterClick }) => {
  const { openGlobalScan, fields } = useAppStore();

  const handleClick = () => {
    openGlobalScan();
    onAfterClick?.();
  };

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="sb-scan sb-scan--collapsed"
        title="Global AI Scan"
        aria-label="Run global AI scan"
      >
        <Brain size={20} strokeWidth={2.25} />
      </button>
    );
  }

  return (
    <div className="sb-scan-block">
      <button type="button" onClick={handleClick} className="sb-scan" aria-label="Run global AI scan">
        <span className="sb-scan__icon">
          <Brain size={20} strokeWidth={2.25} />
        </span>
        <span className="sb-scan__body">
          <span className="sb-scan__title">Global AI Scan</span>
          <span className="sb-scan__meta">{fields.length} fields · ~1 min</span>
        </span>
      </button>
    </div>
  );
};
