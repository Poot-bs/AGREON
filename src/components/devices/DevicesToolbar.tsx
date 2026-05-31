import React from 'react';
import { Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Input';

export type DeviceTypeFilter = 'all' | 'robot' | 'drone' | 'sensor';
export type DeviceStatusFilter = 'all' | 'online' | 'offline' | 'maintenance';

interface DevicesToolbarProps {
  typeFilter: DeviceTypeFilter;
  statusFilter: DeviceStatusFilter;
  resultCount: number;
  onTypeChange: (value: DeviceTypeFilter) => void;
  onStatusChange: (value: DeviceStatusFilter) => void;
  onConnect: () => void;
}

export const DevicesToolbar: React.FC<DevicesToolbarProps> = ({
  typeFilter,
  statusFilter,
  resultCount,
  onTypeChange,
  onStatusChange,
  onConnect,
}) => (
  <div className="devices-toolbar">
    <div className="devices-toolbar__filters">
      <Filter size={16} />
      <Select
        options={[
          { value: 'all', label: 'All Types' },
          { value: 'robot', label: 'Robots' },
          { value: 'drone', label: 'Drones' },
          { value: 'sensor', label: 'Sensors' },
        ]}
        value={typeFilter}
        onChange={(e) => onTypeChange(e.target.value as DeviceTypeFilter)}
        className="devices-toolbar__select"
      />
      <Select
        options={[
          { value: 'all', label: 'All Statuses' },
          { value: 'online', label: 'Online / Active' },
          { value: 'offline', label: 'Offline' },
          { value: 'maintenance', label: 'Maintenance' },
        ]}
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as DeviceStatusFilter)}
        className="devices-toolbar__select"
      />
      <span className="devices-toolbar__hint">
        {resultCount} device{resultCount !== 1 ? 's' : ''} shown
      </span>
    </div>
    <Button icon={<Plus size={18} />} variant="primary" glow onClick={onConnect}>
      Connect Device
    </Button>
  </div>
);
