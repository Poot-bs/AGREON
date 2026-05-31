import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Brain,
  Droplets,
  FileText,
  MapPin,
  Plus,
  Radio,
  Calendar,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { useToastStore } from '@/store/toastStore';

const actions = [
  { id: 'crop', label: 'Add Crop', icon: Plus, path: '/fields/new', variant: 'primary' as const },
  { id: 'irrigate', label: 'Start Irrigation', icon: Droplets, path: '/irrigation', variant: 'default' as const },
  { id: 'report', label: 'Generate Report', icon: FileText, path: '/analytics', variant: 'default' as const },
  { id: 'ai', label: 'Run AI Analysis', icon: Brain, action: 'scan' as const, variant: 'ai' as const },
  { id: 'sensor', label: 'Add Sensor', icon: Radio, path: '/devices', variant: 'default' as const },
  { id: 'inspect', label: 'Schedule Inspection', icon: Calendar, path: '/fields', variant: 'default' as const },
];

export const QuickActions: React.FC = () => {
  const navigate = useNavigate();
  const openGlobalScan = useAppStore((s) => s.openGlobalScan);
  const showToast = useToastStore((s) => s.showToast);

  const handle = (action: (typeof actions)[0]) => {
    if (action.action === 'scan') {
      openGlobalScan();
      return;
    }
    if (action.id === 'report') {
      showToast('Generating farm performance report…', 'info');
    }
    if (action.path) navigate(action.path);
  };

  return (
    <section className="cmd-quick">
      <h2 className="cmd-quick__title">Quick Actions</h2>
      <div className="cmd-quick__grid">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              type="button"
              className={`cmd-quick__btn cmd-quick__btn--${action.variant}`}
              onClick={() => handle(action)}
            >
              <span className="cmd-quick__icon">
                <Icon size={20} strokeWidth={2} />
              </span>
              <span className="cmd-quick__label">{action.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
