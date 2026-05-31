import React from 'react';
import { Power, Settings2, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Input';

export type IrrigationStatusFilter = 'all' | 'active' | 'scheduled' | 'inactive';

interface IrrigationToolbarProps {
  statusFilter: IrrigationStatusFilter;
  totalActive: number;
  onStatusChange: (value: IrrigationStatusFilter) => void;
  onOpenRules: () => void;
  onBulkToggle: () => void;
}

export const IrrigationToolbar: React.FC<IrrigationToolbarProps> = ({
  statusFilter,
  totalActive,
  onStatusChange,
  onOpenRules,
  onBulkToggle,
}) => (
  <div className="irrigation-toolbar">
    <div className="irrigation-toolbar__filters">
      <Filter size={16} />
      <Select
        options={[
          { value: 'all', label: 'All Zones' },
          { value: 'active', label: 'Active' },
          { value: 'scheduled', label: 'Scheduled' },
          { value: 'inactive', label: 'Inactive' },
        ]}
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as IrrigationStatusFilter)}
        className="irrigation-toolbar__select"
      />
      <span className="irrigation-toolbar__hint">
        {totalActive > 0 ? `${totalActive} zone${totalActive !== 1 ? 's' : ''} irrigating` : 'No active irrigation'}
      </span>
    </div>

    <div className="irrigation-toolbar__actions">
      <Button variant="outline" icon={<Settings2 size={16} />} onClick={onOpenRules}>
        Smart Rules
      </Button>
      <Button
        icon={<Power size={16} />}
        variant={totalActive > 0 ? 'danger' : 'primary'}
        glow={totalActive === 0}
        onClick={onBulkToggle}
      >
        {totalActive > 0 ? 'Stop All Active' : 'Start Scheduled'}
      </Button>
    </div>
  </div>
);
