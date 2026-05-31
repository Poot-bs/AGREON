import React, { useState } from 'react';
import { PageShell } from '@/components/ui/PageShell';
import { useToastStore } from '@/store/toastStore';
import { AnalyticsHero } from '@/components/analytics/AnalyticsHero';
import { AnalyticsToolbar } from '@/components/analytics/AnalyticsToolbar';
import { AnalyticsMetrics } from '@/components/analytics/AnalyticsMetrics';
import { AnalyticsCharts } from '@/components/analytics/AnalyticsCharts';
import { AnalyticsFieldTable } from '@/components/analytics/AnalyticsFieldTable';
import { AnalyticsInsights } from '@/components/analytics/AnalyticsInsights';
import { analyticsRangeLabels, type AnalyticsRange } from '@/services/mock/mockAnalytics';

export const AnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<AnalyticsRange>('6m');
  const [cropFilter, setCropFilter] = useState('all');
  const [exporting, setExporting] = useState(false);
  const showToast = useToastStore((s) => s.showToast);

  const handleExport = async () => {
    setExporting(true);
    await new Promise((r) => setTimeout(r, 1200));
    showToast(`Analytics report exported (${analyticsRangeLabels[timeRange]})`, 'success');
    setExporting(false);
  };

  return (
    <PageShell className="analytics-page">
      <AnalyticsHero />

      <AnalyticsToolbar
        timeRange={timeRange}
        cropFilter={cropFilter}
        onTimeRangeChange={setTimeRange}
        onCropFilterChange={setCropFilter}
        onExport={handleExport}
        exporting={exporting}
      />

      <AnalyticsMetrics />
      <AnalyticsCharts />
      <AnalyticsFieldTable />
      <AnalyticsInsights />
    </PageShell>
  );
};
