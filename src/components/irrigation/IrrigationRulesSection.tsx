import React from 'react';
import { Brain } from 'lucide-react';
import type { IrrigationRule } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

interface IrrigationRulesSectionProps {
  rules: IrrigationRule[];
  onViewAll: () => void;
}

export const IrrigationRulesSection: React.FC<IrrigationRulesSectionProps> = ({ rules, onViewAll }) => {
  const activeRules = rules.filter((r) => r.enabled);

  return (
    <section className="irrigation-section">
      <header className="irrigation-section__header">
        <div>
          <h2 className="irrigation-section__title">Smart Rules</h2>
          <p className="irrigation-section__desc">Automated irrigation logic based on soil, weather, and conditions</p>
        </div>
        <button type="button" className="irrigation-section__link" onClick={onViewAll}>
          Manage all rules
        </button>
      </header>

      {activeRules.length === 0 ? (
        <EmptyState
          icon={<Brain size={28} />}
          title="No active rules"
          description="Configure smart rules to automate irrigation based on soil moisture and weather."
          action={<Button variant="outline" size="sm" onClick={onViewAll}>View all rules</Button>}
        />
      ) : (
        <div className="irrigation-rules-grid">
          {activeRules.map((rule) => (
            <article key={rule.id} className="irrigation-rule">
              <div className="irrigation-rule__head">
                <div className="irrigation-rule__icon">
                  <Brain size={16} />
                </div>
                <h3>{rule.name}</h3>
                <Badge variant="success">Active</Badge>
              </div>
              <div className="irrigation-rule__logic">
                <p>
                  If <span className="irrigation-rule__chip irrigation-rule__chip--condition">{rule.condition}</span>
                </p>
                <p>
                  Then <span className="irrigation-rule__chip irrigation-rule__chip--action">{rule.action}</span>
                </p>
              </div>
              <span className="irrigation-rule__zone">
                {rule.zoneId === 'all' ? 'All zones' : `Zone: ${rule.zoneId}`}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
