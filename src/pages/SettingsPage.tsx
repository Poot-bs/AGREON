import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageShell } from '@/components/ui/PageShell';
import { useAuthStore } from '@/store/authStore';
import { fadeUp } from '@/lib/animations';
import { SettingsHero } from '@/components/settings/SettingsHero';
import { SettingsMetrics } from '@/components/settings/SettingsMetrics';
import { SettingsSidebar, type SettingsTab } from '@/components/settings/SettingsSidebar';
import { SettingsProfileTab } from '@/components/settings/SettingsProfileTab';
import { SettingsAppearanceTab } from '@/components/settings/SettingsAppearanceTab';
import { SettingsNotificationsTab } from '@/components/settings/SettingsNotificationsTab';
import { SettingsIntegrationsTab } from '@/components/settings/SettingsIntegrationsTab';
import { SettingsSecurityTab } from '@/components/settings/SettingsSecurityTab';
import { SettingsInsights } from '@/components/settings/SettingsInsights';

export const SettingsPage: React.FC = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  const renderTab = () => {
    switch (activeTab) {
      case 'profile':
        return <SettingsProfileTab user={user} />;
      case 'appearance':
        return <SettingsAppearanceTab />;
      case 'notifications':
        return <SettingsNotificationsTab />;
      case 'integrations':
        return <SettingsIntegrationsTab />;
      case 'security':
        return <SettingsSecurityTab />;
      default:
        return null;
    }
  };

  return (
    <PageShell className="settings-page">
      <SettingsHero user={user} />
      <SettingsMetrics />

      <div className="settings-layout">
        <SettingsSidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="settings-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              {renderTab()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <SettingsInsights />
    </PageShell>
  );
};
