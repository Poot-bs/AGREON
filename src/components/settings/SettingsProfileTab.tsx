import React, { useState } from 'react';
import { User, Building2, MapPin, Camera } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { useToastStore } from '@/store/toastStore';
import type { User as AppUser } from '@/types';
import { settingsTeam } from '@/services/mock/mockSettingsPage';

interface SettingsProfileTabProps {
  user: AppUser | null;
}

export const SettingsProfileTab: React.FC<SettingsProfileTabProps> = ({ user }) => {
  const showToast = useToastStore((s) => s.showToast);
  const [name, setName] = useState(user?.name || '');
  const [farmName, setFarmName] = useState(user?.farmName || '');
  const [location, setLocation] = useState(user?.location || '');

  const handleSave = () => {
    showToast('Profile saved successfully', 'success');
  };

  return (
    <div className="settings-panel">
      <header className="settings-panel__header">
        <h2>Profile & Farm Details</h2>
        <p>Manage your personal account and farm identity across AGREON</p>
      </header>

      <div className="settings-avatar-block">
        <div className="settings-avatar-block__avatar">{user?.name?.charAt(0) || 'U'}</div>
        <div>
          <Button variant="outline" size="sm" icon={<Camera size={14} />}>
            Change Avatar
          </Button>
          <p className="settings-avatar-block__hint">JPG, GIF or PNG. Max size 2MB.</p>
        </div>
      </div>

      <div className="settings-form-grid">
        <Input
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          icon={<User size={16} />}
        />
        <Input label="Email Address" defaultValue={user?.email} disabled icon={<User size={16} />} />
        <Input
          label="Farm Name"
          value={farmName}
          onChange={(e) => setFarmName(e.target.value)}
          icon={<Building2 size={16} />}
        />
        <Input
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          icon={<MapPin size={16} />}
        />
        <Select
          label="Language"
          options={[
            { value: 'en', label: 'English (US)' },
            { value: 'fr', label: 'Français' },
            { value: 'ar', label: 'العربية' },
          ]}
        />
        <Select
          label="Timezone"
          options={[
            { value: 'africa/casablanca', label: 'Africa/Casablanca (GMT+1)' },
            { value: 'utc', label: 'UTC' },
            { value: 'europe/paris', label: 'Europe/Paris' },
          ]}
        />
      </div>

      <div className="settings-team">
        <div className="settings-team__header">
          <h3>Team Members</h3>
          <Button variant="outline" size="sm">Invite Member</Button>
        </div>
        <ul className="settings-team__list">
          {settingsTeam.map((member) => (
            <li key={member.id} className="settings-team__item">
              <div className="settings-team__avatar">{member.name.charAt(0)}</div>
              <div className="settings-team__info">
                <strong>{member.name}</strong>
                <span>{member.email}</span>
              </div>
              <span className="settings-team__role">{member.role}</span>
              <span className={`settings-team__status settings-team__status--${member.status}`}>
                {member.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <footer className="settings-panel__footer">
        <Button variant="primary" glow onClick={handleSave}>
          Save Changes
        </Button>
      </footer>
    </div>
  );
};
