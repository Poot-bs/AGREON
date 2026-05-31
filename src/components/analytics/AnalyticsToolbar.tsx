import React from 'react';
import { Download, Calendar, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Input';
import { analyticsRangeLabels, type AnalyticsRange } from '@/services/mock/mockAnalytics';

interface AnalyticsToolbarProps {
  timeRange: AnalyticsRange;
  cropFilter: string;
  onTimeRangeChange: (range: AnalyticsRange) => void;
  onCropFilterChange: (crop: string) => void;
  onExport: () => void;
  exporting: boolean;
}

const cropOptions = [
  { value: 'all', label: 'All Crops' },
  { value: 'wheat', label: 'Wheat' },
  { value: 'olives', label: 'Olives' },
  { value: 'tomatoes', label: 'Tomatoes' },
  { value: 'oranges', label: 'Oranges' },
];

export const AnalyticsToolbar: React.FC<AnalyticsToolbarProps> = ({
  timeRange,
  cropFilter,
  onTimeRangeChange,
  onCropFilterChange,
  onExport,
  exporting,
}) => (
  <div className="analytics-toolbar">
    <div className="analytics-toolbar__filters">
      <div className="analytics-toolbar__group">
        <Calendar size={16} />
        <Select
          options={Object.entries(analyticsRangeLabels).map(([value, label]) => ({ value, label }))}
          value={timeRange}
          onChange={(e) => onTimeRangeChange(e.target.value as AnalyticsRange)}
          className="analytics-toolbar__select"
        />
      </div>
      <div className="analytics-toolbar__group">
        <Filter size={16} />
        <Select
          options={cropOptions}
          value={cropFilter}
          onChange={(e) => onCropFilterChange(e.target.value)}
          className="analytics-toolbar__select"
        />
      </div>
      <span className="analytics-toolbar__hint">
        Showing {analyticsRangeLabels[timeRange].toLowerCase()}
        {cropFilter !== 'all' ? ` · ${cropOptions.find((c) => c.value === cropFilter)?.label}` : ''}
      </span>
    </div>
    <Button
      variant="outline"
      icon={<Download size={16} />}
      onClick={onExport}
      isLoading={exporting}
    >
      Export Report
    </Button>
  </div>
);
