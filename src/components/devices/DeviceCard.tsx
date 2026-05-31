import React from 'react';
import { Bot, Plane, Radio, Battery, Wifi, Clock, Cpu } from 'lucide-react';
import type { Device } from '@/types';
import { Badge, StatusDot } from '@/components/ui/Badge';

interface DeviceCardProps {
  device: Device;
}

const typeConfig = {
  robot: { icon: Bot, label: 'Robot', className: 'devices-card--robot' },
  drone: { icon: Plane, label: 'Drone', className: 'devices-card--drone' },
  sensor: { icon: Radio, label: 'Sensor', className: 'devices-card--sensor' },
};

function statusDot(status: Device['status']) {
  if (status === 'online' || status === 'active') return 'online' as const;
  if (status === 'maintenance') return 'warning' as const;
  return 'offline' as const;
}

function batteryVariant(battery: number) {
  if (battery > 50) return 'success' as const;
  if (battery > 20) return 'warning' as const;
  return 'danger' as const;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({ device }) => {
  const config = typeConfig[device.type];
  const Icon = config.icon;
  const dataEntries = device.data ? Object.entries(device.data).slice(0, 4) : [];

  return (
    <article className={`devices-card ${config.className} devices-card--${device.status === 'offline' ? 'offline' : device.status === 'maintenance' ? 'maint' : 'live'}`}>
      <div className="devices-card__header">
        <div className="devices-card__identity">
          <div className="devices-card__icon">
            <Icon size={22} />
          </div>
          <div>
            <h3 className="devices-card__name">{device.name}</h3>
            <div className="devices-card__status-row">
              <StatusDot status={statusDot(device.status)} />
              <span>{device.status}</span>
              <span className="devices-card__type">{config.label}</span>
            </div>
          </div>
        </div>
        <Badge variant={batteryVariant(device.battery)}>
          <Battery size={14} /> {device.battery}%
        </Badge>
      </div>

      {device.task && (
        <div className="devices-card__task">
          <Cpu size={14} />
          <div>
            <span className="devices-card__task-label">Current Task</span>
            <span className="devices-card__task-text">{device.task}</span>
          </div>
        </div>
      )}

      {dataEntries.length > 0 && (
        <div className="devices-card__data">
          {dataEntries.map(([key, value]) => (
            <div key={key} className="devices-card__data-item">
              <span className="devices-card__data-label">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </span>
              <span className="devices-card__data-value">{String(value)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="devices-card__footer">
        <span className="devices-card__signal">
          <Wifi size={14} />
          {device.status === 'offline' ? 'No signal' : 'Signal strong'}
        </span>
        <span className="devices-card__seen">
          <Clock size={12} />
          {new Date(device.lastSeen).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </article>
  );
};
