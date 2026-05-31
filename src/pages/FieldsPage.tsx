import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Field } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { PageShell } from '@/components/ui/PageShell';
import { useAppStore } from '@/store/appStore';
import { FieldsHero } from '@/components/fields/FieldsHero';
import { FieldsMetrics } from '@/components/fields/FieldsMetrics';
import { FieldsToolbar, type FieldsViewMode } from '@/components/fields/FieldsToolbar';
import { FieldsMapView } from '@/components/fields/FieldsMapView';
import { FieldsGridView } from '@/components/fields/FieldsGridView';

export const FieldsPage: React.FC = () => {
  const { fields, deleteField, devices, sidebarOpen } = useAppStore();
  const { id: routeFieldId } = useParams<{ id?: string }>();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [fieldToDelete, setFieldToDelete] = useState<Field | null>(null);
  const [viewMode, setViewMode] = useState<FieldsViewMode>('map');
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  const filteredFields = useMemo(
    () =>
      fields.filter((f) => {
        const matchesSearch =
          f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.cropType.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || f.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [fields, searchTerm, statusFilter]
  );

  useEffect(() => {
    if (routeFieldId && routeFieldId !== 'new') {
      const exists = fields.some((f) => f.id === routeFieldId);
      if (exists) {
        setSelectedFieldId(routeFieldId);
        setViewMode('map');
      }
    }
  }, [routeFieldId, fields]);

  const selectField = (field: Field) => {
    setSelectedFieldId(field.id);
    setViewMode('map');
    navigate(`/fields/${field.id}`, { replace: true });
  };

  const clearSelection = () => {
    setSelectedFieldId(null);
    navigate('/fields', { replace: true });
  };

  const handleDelete = () => {
    if (fieldToDelete) {
      deleteField(fieldToDelete.id);
      if (selectedFieldId === fieldToDelete.id) clearSelection();
      setDeleteModalOpen(false);
      setFieldToDelete(null);
    }
  };

  const promptDelete = (field: Field) => {
    setFieldToDelete(field);
    setDeleteModalOpen(true);
  };

  return (
    <PageShell className="fields-page">
      <FieldsHero fields={fields} />

      <FieldsToolbar
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        viewMode={viewMode}
        resultCount={filteredFields.length}
        onSearchChange={setSearchTerm}
        onStatusChange={setStatusFilter}
        onViewModeChange={setViewMode}
        onAddField={() => navigate('/fields/new')}
      />

      <FieldsMetrics fields={fields} />

      {viewMode === 'map' ? (
        <FieldsMapView
          fields={filteredFields}
          devices={devices}
          selectedFieldId={selectedFieldId}
          sidebarOpen={sidebarOpen}
          onSelectField={selectField}
          onClearSelection={clearSelection}
          onDeleteField={promptDelete}
        />
      ) : (
        <FieldsGridView
          fields={filteredFields}
          onSelectField={selectField}
          onDeleteField={promptDelete}
        />
      )}

      <Modal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Field">
        <p className="text-slate-500 dark:text-slate-400 mb-6 font-medium">
          Are you sure you want to delete{' '}
          <span className="font-bold text-slate-900 dark:text-white">{fieldToDelete?.name}</span>? This action
          cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete Field</Button>
        </div>
      </Modal>
    </PageShell>
  );
};
