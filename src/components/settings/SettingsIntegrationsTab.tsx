import React from 'react';
import {
  Cloud,
  Radio,
  Satellite,
  MessageSquare,
  CreditCard,
  Globe,
  Link2,
  Unlink,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useToastStore } from '@/store/toastStore';
import { settingsIntegrations } from '@/services/mock/mockSettingsPage';

const iconMap = {
  cloud: Cloud,
  radio: Radio,
  satellite: Satellite,
  message: MessageSquare,
  credit: CreditCard,
  globe: Globe,
};

export const SettingsIntegrationsTab: React.FC = () => {
  const showToast = useToastStore((s) => s.showToast);

  const handleAction = (name: string, status: string) => {
    if (status === 'connected') {
      showToast(`${name} sync triggered`, 'info');
    } else {
      showToast(`Connecting ${name}…`, 'info');
    }
  };

  return (
    <div className="settings-panel">
      <header className="settings-panel__header">
        <h2>Integrations</h2>
        <p>Connect external services for weather, telemetry, billing, and alerts</p>
      </header>

      <div className="settings-integrations">
        {settingsIntegrations.map((integration) => {
          const Icon = iconMap[integration.icon as keyof typeof iconMap] || Globe;
          return (
            <article
              key={integration.id}
              className={`settings-integration settings-integration--${integration.status}`}
            >
              <div className="settings-integration__icon">
                <Icon size={20} />
              </div>
              <div className="settings-integration__body">
                <div className="settings-integration__top">
                  <h3>{integration.name}</h3>
                  <span className={`settings-integration__badge settings-integration__badge--${integration.status}`}>
                    {integration.status}
                  </span>
                </div>
                <p>{integration.description}</p>
                <span className="settings-integration__sync">Last sync: {integration.lastSync}</span>
              </div>
              <div className="settings-integration__actions">
                {integration.status === 'connected' ? (
                  <Button
                    variant="outline"
                    size="sm"
                    icon={<Link2 size={14} />}
                    onClick={() => handleAction(integration.name, integration.status)}
                  >
                    Sync Now
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    glow
                    icon={<Link2 size={14} />}
                    onClick={() => handleAction(integration.name, integration.status)}
                  >
                    Connect
                  </Button>
                )}
                {integration.status === 'connected' && (
                  <button
                    type="button"
                    className="settings-integration__disconnect"
                    onClick={() => showToast(`${integration.name} disconnected`, 'info')}
                  >
                    <Unlink size={14} />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
