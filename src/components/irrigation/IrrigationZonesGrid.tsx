import React from 'react';
import { motion } from 'framer-motion';
import type { IrrigationZone } from '@/types';
import { IrrigationZoneCard } from '@/components/irrigation/IrrigationZoneCard';
import { fadeUp, stagger } from '@/lib/animations';
import { EmptyState } from '@/components/ui/EmptyState';
import { Droplets } from 'lucide-react';

interface IrrigationZonesGridProps {
  zones: IrrigationZone[];
  onToggle: (id: string) => void;
  onModeChange: (id: string, mode: 'auto' | 'manual') => void;
}

export const IrrigationZonesGrid: React.FC<IrrigationZonesGridProps> = ({ zones, onToggle, onModeChange }) => (
  <section className="irrigation-section">
    <header className="irrigation-section__header">
      <div>
        <h2 className="irrigation-section__title">Zone Control</h2>
        <p className="irrigation-section__desc">Monitor moisture levels and control each irrigation zone</p>
      </div>
    </header>

    {zones.length > 0 ? (
      <motion.div variants={stagger} initial="hidden" animate="show" className="irrigation-zones-grid">
        {zones.map((zone) => (
          <motion.div key={zone.id} variants={fadeUp}>
            <IrrigationZoneCard zone={zone} onToggle={onToggle} onModeChange={onModeChange} />
          </motion.div>
        ))}
      </motion.div>
    ) : (
      <EmptyState
        icon={<Droplets size={28} />}
        title="No zones match filter"
        description="Adjust the status filter to view irrigation zones."
      />
    )}
  </section>
);
