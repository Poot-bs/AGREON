import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import type { Field } from '@/types';
import { EmptyState } from '@/components/ui/EmptyState';
import { FieldCard } from '@/components/fields/FieldCard';
import { fadeUp, stagger } from '@/lib/animations';

interface FieldsGridViewProps {
  fields: Field[];
  onSelectField: (field: Field) => void;
  onDeleteField: (field: Field) => void;
}

export const FieldsGridView: React.FC<FieldsGridViewProps> = ({ fields, onSelectField, onDeleteField }) => (
  <section className="fields-section">
    <header className="fields-section__header">
      <div>
        <h2 className="fields-section__title">Field Grid</h2>
        <p className="fields-section__desc">Manage all plots with health, moisture, and quick actions</p>
      </div>
    </header>

    {fields.length > 0 ? (
      <motion.div variants={stagger} initial="hidden" animate="show" className="fields-grid">
        {fields.map((field) => (
          <motion.div key={field.id} variants={fadeUp}>
            <FieldCard field={field} onSelect={onSelectField} onDelete={onDeleteField} />
          </motion.div>
        ))}
      </motion.div>
    ) : (
      <EmptyState
        icon={<MapPin size={28} />}
        title="No fields found"
        description="Try adjusting your search or filters, or add a new field to get started."
      />
    )}
  </section>
);
