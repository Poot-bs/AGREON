import React from 'react';
import { CommandHero } from '@/components/dashboard/command/CommandHero';
import { LiveMetrics } from '@/components/dashboard/command/LiveMetrics';
import { AIInsightsCenter } from '@/components/dashboard/command/AIInsightsCenter';
import { FarmMapSection } from '@/components/dashboard/command/FarmMapSection';
import { WeatherIntelligence } from '@/components/dashboard/command/WeatherIntelligence';
import { CropHealthMonitor } from '@/components/dashboard/command/CropHealthMonitor';
import { IrrigationControlCenter } from '@/components/dashboard/command/IrrigationControlCenter';
import { AnalyticsPerformance } from '@/components/dashboard/command/AnalyticsPerformance';
import { ActivityTimeline } from '@/components/dashboard/command/ActivityTimeline';
import { QuickActions } from '@/components/dashboard/command/QuickActions';

export const DashboardPage: React.FC = () => (
  <div className="cmd-center">
    <CommandHero />

    <LiveMetrics />

    <div className="cmd-center__split">
      <AIInsightsCenter />
      <QuickActions />
    </div>

    <FarmMapSection />

    <div className="cmd-center__split cmd-center__split--weather">
      <WeatherIntelligence />
      <CropHealthMonitor />
    </div>

    <IrrigationControlCenter />

    <AnalyticsPerformance />

    <ActivityTimeline />
  </div>
);
