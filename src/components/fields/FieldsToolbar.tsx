import React from 'react';
import { Plus, Search, MapPin, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';

export type FieldsViewMode = 'map' | 'grid';

interface FieldsToolbarProps {
  searchTerm: string;
  statusFilter: string;
  viewMode: FieldsViewMode;
  resultCount: number;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onViewModeChange: (mode: FieldsViewMode) => void;
  onAddField: () => void;
}

export const FieldsToolbar: React.FC<FieldsToolbarProps> = ({
  searchTerm,
  statusFilter,
  viewMode,
  resultCount,
  onSearchChange,
  onStatusChange,
  onViewModeChange,
  onAddField,
}) => (
  <div className="fields-toolbar">
    <div className="fields-toolbar__filters">
      <div className="fields-toolbar__search">
        <Input
          placeholder="Search by field name or crop type..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          icon={<Search size={16} />}
        />
      </div>
      <Select
        options={[
          { value: 'all', label: 'All Statuses' },
          { value: 'healthy', label: 'Healthy' },
          { value: 'warning', label: 'Warning' },
          { value: 'critical', label: 'Critical' },
        ]}
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className="fields-toolbar__select"
      />
      <span className="fields-toolbar__hint">
        {resultCount} field{resultCount !== 1 ? 's' : ''} shown
      </span>
    </div>

    <div className="fields-toolbar__actions">
      <div className="fields-view-toggle" role="group" aria-label="View mode">
        <button
          type="button"
          onClick={() => onViewModeChange('map')}
          className={`fields-view-toggle__btn ${viewMode === 'map' ? 'fields-view-toggle__btn--active' : ''}`}
          aria-label="Map view"
          aria-pressed={viewMode === 'map'}
        >
          <MapPin size={18} strokeWidth={2.5} />
          Map
        </button>
        <button
          type="button"
          onClick={() => onViewModeChange('grid')}
          className={`fields-view-toggle__btn ${viewMode === 'grid' ? 'fields-view-toggle__btn--active' : ''}`}
          aria-label="Grid view"
          aria-pressed={viewMode === 'grid'}
        >
          <LayoutGrid size={18} strokeWidth={2.5} />
          Grid
        </button>
      </div>
      <Button icon={<Plus size={18} />} variant="primary" glow onClick={onAddField}>
        Add Field
      </Button>
    </div>
  </div>
);
