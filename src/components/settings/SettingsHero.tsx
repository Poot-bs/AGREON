import React from 'react';
import { Shield, UserCircle } from 'lucide-react';
import type { User } from '@/types';
import { settingsSummary } from '@/services/mock/mockSettingsPage';

interface SettingsHeroProps {
  user: User | null;
}

export const SettingsHero: React.FC<SettingsHeroProps> = ({ user }) => {
  const joined = user?.joinedAt
    ? new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : '—';
  const initials = user?.name?.charAt(0) || 'U';

  return (
    <section className="settings-hero">
      <div className="settings-hero__glow" aria-hidden />
      <div className="settings-hero__grid">
        <div>
          <div className="settings-hero__eyebrow">
            <span className="cmd-live-dot" />
            Control Center
          </div>
          <h1 className="settings-hero__title">
            Account & <span>Settings</span>
          </h1>
          <p className="settings-hero__farm">
            {user?.farmName || 'Your Farm'} · {user?.location || 'Meknès, Morocco'} · {settingsSummary.plan} plan
          </p>
          <div className="settings-hero__summary">
            <p>{settingsSummary.headline}</p>
            <ul>
              {settingsSummary.bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="settings-hero__stats">
          <div className="settings-hero__profile">
            <div className="settings-hero__avatar">{initials}</div>
            <div>
              <strong>{user?.name || 'Guest User'}</strong>
              <span>{user?.email || '—'}</span>
              <span className="settings-hero__role">{user?.role === 'admin' ? 'Administrator' : 'Farm Owner'}</span>
            </div>
          </div>
          <div className="settings-hero__stat">
            <UserCircle size={20} />
            <div>
              <span className="settings-hero__stat-label">Member Since</span>
              <span className="settings-hero__stat-value">{joined}</span>
            </div>
          </div>
          <div className="settings-hero__security">
            <div className="settings-hero__security-top">
              <Shield size={16} />
              <span>Security Score</span>
              <strong>{settingsSummary.securityScore}%</strong>
            </div>
            <div className="settings-hero__security-bar">
              <div
                className="settings-hero__security-fill"
                style={{ width: `${settingsSummary.securityScore}%` }}
              />
            </div>
            <span className="settings-hero__security-label">
              {settingsSummary.storageUsed}% storage used · {settingsSummary.apiCallsToday} API calls today
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
