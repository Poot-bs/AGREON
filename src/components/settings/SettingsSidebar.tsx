import React from 'react';
import { User, Moon, Bell, Shield, Plug } from 'lucide-react';

export type SettingsTab = 'profile' | 'appearance' | 'notifications' | 'integrations' | 'security';

interface SettingsSidebarProps {
  activeTab: SettingsTab;
  onTabChange: (tab: SettingsTab) => void;
}

const tabs: { id: SettingsTab; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: 'profile', label: 'Profile & Farm', icon: <User size={18} />, desc: 'Account and farm details' },
  { id: 'appearance', label: 'Appearance', icon: <Moon size={18} />, desc: 'Theme and display' },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={18} />, desc: 'Alerts and digests' },
  { id: 'integrations', label: 'Integrations', icon: <Plug size={18} />, desc: 'Connected services' },
  { id: 'security', label: 'Security', icon: <Shield size={18} />, desc: 'Password and access' },
];

export const SettingsSidebar: React.FC<SettingsSidebarProps> = ({ activeTab, onTabChange }) => (
  <nav className="settings-sidebar" aria-label="Settings sections">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        type="button"
        onClick={() => onTabChange(tab.id)}
        className={`settings-sidebar__item${activeTab === tab.id ? ' settings-sidebar__item--active' : ''}`}
        aria-current={activeTab === tab.id ? 'page' : undefined}
      >
        <span className="settings-sidebar__icon">{tab.icon}</span>
        <span className="settings-sidebar__text">
          <strong>{tab.label}</strong>
          <span>{tab.desc}</span>
        </span>
      </button>
    ))}
  </nav>
);
