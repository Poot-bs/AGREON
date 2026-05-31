import React from 'react';
import { Shield, Smartphone, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToastStore } from '@/store/toastStore';
import { settingsSummary } from '@/services/mock/mockSettingsPage';

export const SettingsSecurityTab: React.FC = () => {
  const showToast = useToastStore((s) => s.showToast);

  const handlePasswordUpdate = () => {
    showToast('Password updated successfully', 'success');
  };

  const handleEnable2FA = () => {
    showToast('Two-factor setup initiated — check your email', 'info');
  };

  return (
    <div className="settings-panel">
      <header className="settings-panel__header">
        <h2>Security Settings</h2>
        <p>Protect your account, farm data, and device control access</p>
      </header>

      <div className="settings-security-score">
        <Shield size={24} />
        <div>
          <strong>Security Score: {settingsSummary.securityScore}%</strong>
          <span>Enable 2FA to reach 98% and unlock admin device actions</span>
        </div>
        <Button variant="outline" size="sm" onClick={handleEnable2FA}>
          Enable 2FA
        </Button>
      </div>

      <div className="settings-security-section">
        <h3>
          <KeyRound size={16} />
          Change Password
        </h3>
        <div className="settings-security-form">
          <Input label="Current Password" type="password" placeholder="••••••••" />
          <Input label="New Password" type="password" placeholder="••••••••" />
          <Input label="Confirm New Password" type="password" placeholder="••••••••" />
          <Button variant="primary" glow onClick={handlePasswordUpdate}>
            Update Password
          </Button>
        </div>
      </div>

      <div className="settings-security-section">
        <h3>
          <Smartphone size={16} />
          Active Sessions
        </h3>
        <ul className="settings-sessions">
          <li className="settings-sessions__item settings-sessions__item--current">
            <div>
              <strong>Windows · Chrome</strong>
              <span>Meknès, Morocco · Current session</span>
            </div>
            <span className="settings-sessions__badge">Active</span>
          </li>
          <li className="settings-sessions__item">
            <div>
              <strong>iPhone · Safari</strong>
              <span>Last active 2 days ago</span>
            </div>
            <button
              type="button"
              className="settings-sessions__revoke"
              onClick={() => showToast('Session revoked', 'info')}
            >
              Revoke
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};
