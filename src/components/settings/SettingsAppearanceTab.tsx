import React from 'react';
import { Sun, Moon, Monitor, Check } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';
import { useToastStore } from '@/store/toastStore';
import { Button } from '@/components/ui/Button';
import type { ThemeMode } from '@/types';

export const SettingsAppearanceTab: React.FC = () => {
  const { theme, setTheme } = useThemeStore();
  const showToast = useToastStore((s) => s.showToast);

  const themes: { id: ThemeMode; label: string; desc: string; preview: string }[] = [
    { id: 'light', label: 'Light Mode', desc: 'Bright command center for daytime operations', preview: 'light' },
    { id: 'dark', label: 'Dark Mode', desc: 'Reduced glare for early-morning field monitoring', preview: 'dark' },
  ];

  const handleSave = () => {
    showToast('Appearance preferences saved', 'success');
  };

  return (
    <div className="settings-panel">
      <header className="settings-panel__header">
        <h2>Appearance</h2>
        <p>Customize how AGREON looks across your devices</p>
      </header>

      <div className="settings-theme-section">
        <h3>Theme Preference</h3>
        <div className="settings-theme-grid">
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              className={`settings-theme-card${theme === t.id ? ' settings-theme-card--active' : ''}`}
            >
              <div className={`settings-theme-card__preview settings-theme-card__preview--${t.preview}`}>
                <div className="settings-theme-card__bar" />
                <div className="settings-theme-card__lines">
                  <span /><span /><span />
                </div>
              </div>
              <div className="settings-theme-card__meta">
                <strong>
                  {t.id === 'light' ? <Sun size={14} /> : <Moon size={14} />}
                  {t.label}
                </strong>
                <span>{t.desc}</span>
              </div>
              {theme === t.id && (
                <span className="settings-theme-card__check">
                  <Check size={14} />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-density">
        <h3>Display Density</h3>
        <div className="settings-density__options">
          <label className="settings-density__option">
            <input type="radio" name="density" defaultChecked />
            <Monitor size={16} />
            <span>
              <strong>Comfortable</strong>
              <small>Default spacing for dashboards and maps</small>
            </span>
          </label>
          <label className="settings-density__option">
            <input type="radio" name="density" />
            <Monitor size={16} />
            <span>
              <strong>Compact</strong>
              <small>More data visible on large screens</small>
            </span>
          </label>
        </div>
      </div>

      <footer className="settings-panel__footer">
        <Button variant="primary" glow onClick={handleSave}>
          Save Preferences
        </Button>
      </footer>
    </div>
  );
};
