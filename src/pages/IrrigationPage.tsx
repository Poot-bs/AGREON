import React, { useMemo, useState } from 'react';
import { useAppStore } from '@/store/appStore';
import { useToastStore } from '@/store/toastStore';
import { PageShell } from '@/components/ui/PageShell';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { IrrigationHero } from '@/components/irrigation/IrrigationHero';
import { IrrigationToolbar, type IrrigationStatusFilter } from '@/components/irrigation/IrrigationToolbar';
import { IrrigationMetrics } from '@/components/irrigation/IrrigationMetrics';
import { IrrigationZonesGrid } from '@/components/irrigation/IrrigationZonesGrid';
import { IrrigationWaterChart } from '@/components/irrigation/IrrigationWaterChart';
import { IrrigationRulesSection } from '@/components/irrigation/IrrigationRulesSection';
import { IrrigationInsights } from '@/components/irrigation/IrrigationInsights';

export const IrrigationPage: React.FC = () => {
  const { irrigationZones, toggleZone, setZoneMode, irrigationRules } = useAppStore();
  const showToast = useToastStore((s) => s.showToast);
  const [statusFilter, setStatusFilter] = useState<IrrigationStatusFilter>('all');
  const [rulesOpen, setRulesOpen] = useState(false);

  const totalActive = irrigationZones.filter((z) => z.status === 'active').length;

  const filteredZones = useMemo(
    () => (statusFilter === 'all' ? irrigationZones : irrigationZones.filter((z) => z.status === statusFilter)),
    [irrigationZones, statusFilter]
  );

  const handleBulkToggle = () => {
    if (totalActive > 0) {
      irrigationZones.filter((z) => z.status === 'active').forEach((z) => toggleZone(z.id));
      showToast('All active zones stopped', 'info');
    } else {
      showToast('Scheduled irrigation started for auto zones', 'success');
    }
  };

  return (
    <PageShell className="irrigation-page">
      <IrrigationHero zones={irrigationZones} />

      <IrrigationToolbar
        statusFilter={statusFilter}
        totalActive={totalActive}
        onStatusChange={setStatusFilter}
        onOpenRules={() => setRulesOpen(true)}
        onBulkToggle={handleBulkToggle}
      />

      <IrrigationMetrics zones={irrigationZones} />
      <IrrigationZonesGrid
        zones={filteredZones}
        onToggle={toggleZone}
        onModeChange={setZoneMode}
      />
      <IrrigationWaterChart />
      <IrrigationRulesSection rules={irrigationRules} onViewAll={() => setRulesOpen(true)} />
      <IrrigationInsights />

      <Modal isOpen={rulesOpen} onClose={() => setRulesOpen(false)} title="Irrigation Rules" size="lg">
        <div className="irrigation-rules-modal">
          {irrigationRules.map((rule) => (
            <div
              key={rule.id}
              className={`irrigation-rules-modal__item ${rule.enabled ? 'irrigation-rules-modal__item--active' : ''}`}
            >
              <div className="irrigation-rules-modal__head">
                <h4>{rule.name}</h4>
                <Badge variant={rule.enabled ? 'success' : 'default'}>{rule.enabled ? 'Active' : 'Disabled'}</Badge>
              </div>
              <div className="irrigation-rule__logic">
                <p>
                  If <span className="irrigation-rule__chip irrigation-rule__chip--condition">{rule.condition}</span>
                </p>
                <p>
                  Then{' '}
                  <span
                    className={`irrigation-rule__chip ${rule.enabled ? 'irrigation-rule__chip--action' : 'irrigation-rule__chip--condition'}`}
                  >
                    {rule.action}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </PageShell>
  );
};
