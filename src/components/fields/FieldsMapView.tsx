import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { Field } from '@/types';
import type { Device } from '@/types';
import { FieldMap } from '@/components/maps/FieldMap';
import { FieldDetailPanel } from '@/components/maps/FieldDetailPanel';
import { EmptyState } from '@/components/ui/EmptyState';
import { StatusDot } from '@/components/ui/Badge';
import { MapPin } from 'lucide-react';
import { formatArea } from '@/lib/mapUtils';

interface FieldsMapViewProps {
  fields: Field[];
  devices: Device[];
  selectedFieldId: string | null;
  sidebarOpen: boolean;
  onSelectField: (field: Field) => void;
  onClearSelection: () => void;
  onDeleteField: (field: Field) => void;
}

export const FieldsMapView: React.FC<FieldsMapViewProps> = ({
  fields,
  devices,
  selectedFieldId,
  sidebarOpen,
  onSelectField,
  onClearSelection,
  onDeleteField,
}) => {
  const [mapVisible, setMapVisible] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const selectedField = fields.find((f) => f.id === selectedFieldId) ?? null;

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMapVisible(true);
      },
      { rootMargin: '80px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="fields-section">
      <header className="fields-section__header">
        <div>
          <h2 className="fields-section__title">Interactive Field Map</h2>
          <p className="fields-section__desc">Select a plot to inspect boundaries, health, and device coverage</p>
        </div>
      </header>

      <div className="fields-map-workspace" ref={frameRef}>
        <div className="fields-map-workspace__map">
          {fields.length > 0 && mapVisible ? (
            <FieldMap
              fields={fields}
              devices={devices}
              height="100%"
              interactive
              showDevices
              showLegend
              selectedFieldId={selectedFieldId}
              onFieldSelect={onSelectField}
              flyToSelected
              layoutKey={sidebarOpen ? 'expanded' : 'collapsed'}
            />
          ) : fields.length > 0 ? (
            <div className="fields-map-workspace__loading">Loading map…</div>
          ) : (
            <EmptyState
              icon={<MapPin size={28} />}
              title="No fields match filters"
              description="Adjust search or status filters to see fields on the map."
            />
          )}
        </div>

        <aside className="fields-map-workspace__sidebar">
          <div className="fields-map-workspace__sidebar-head">
            <h3>Field List</h3>
            <span className="fields-map-workspace__count">{fields.length}</span>
          </div>
          <ul className="fields-map-workspace__list">
            {fields.map((field) => (
              <li key={field.id}>
                <button
                  type="button"
                  onClick={() => onSelectField(field)}
                  className={`fields-map-workspace__item ${selectedFieldId === field.id ? 'fields-map-workspace__item--active' : ''}`}
                >
                  <StatusDot
                    status={field.status === 'healthy' ? 'online' : field.status === 'warning' ? 'warning' : 'critical'}
                  />
                  <div className="fields-map-workspace__item-body">
                    <p className="fields-map-workspace__item-name">{field.name}</p>
                    <p className="fields-map-workspace__item-meta">
                      {field.cropType} · {field.healthScore}% · {formatArea(field)}
                    </p>
                  </div>
                  <ChevronRight size={16} className="fields-map-workspace__item-chevron" />
                </button>
              </li>
            ))}
            {fields.length === 0 && (
              <li className="fields-map-workspace__empty">No fields found</li>
            )}
          </ul>
        </aside>

        <AnimatePresence>
          {selectedField && (
            <motion.div
              key={selectedField.id}
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fields-map-workspace__detail"
            >
              <FieldDetailPanel
                field={selectedField}
                onClose={onClearSelection}
                onDelete={() => onDeleteField(selectedField)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
