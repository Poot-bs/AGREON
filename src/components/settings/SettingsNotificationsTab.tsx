import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useToastStore } from '@/store/toastStore';
import { notificationDefaults } from '@/services/mock/mockSettingsPage';

export const SettingsNotificationsTab: React.FC = () => {
  const showToast = useToastStore((s) => s.showToast);
  const [prefs, setPrefs] = useState(
    notificationDefaults.map((n) => ({ ...n }))
  );

  const toggle = (id: string) => {
    setPrefs((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p))
    );
  };

  const handleSave = () => {
    showToast('Notification preferences saved', 'success');
  };

  const enabledCount = prefs.filter((p) => p.enabled).length;

  return (
    <div className="settings-panel">
      <header className="settings-panel__header">
        <h2>Notification Preferences</h2>
        <p>
          {enabledCount} of {prefs.length} alert types enabled — control what reaches you in real time
        </p>
      </header>

      <ul className="settings-notifications">
        {prefs.map((notif) => (
          <li key={notif.id} className="settings-notifications__item">
            <div>
              <h4>{notif.title}</h4>
              <p>{notif.desc}</p>
            </div>
            <label className="settings-toggle">
              <input
                type="checkbox"
                checked={notif.enabled}
                onChange={() => toggle(notif.id)}
              />
              <span className="settings-toggle__track" />
            </label>
          </li>
        ))}
      </ul>

      <footer className="settings-panel__footer">
        <Button variant="primary" glow onClick={handleSave}>
          Save Preferences
        </Button>
      </footer>
    </div>
  );
};
