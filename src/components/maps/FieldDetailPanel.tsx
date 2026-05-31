import React from 'react';
import { Link } from 'react-router-dom';
import { X, Activity, Droplets, MapPin, Edit2, Brain, BarChart3, Calendar } from 'lucide-react';
import type { Field } from '@/types';
import { Badge, StatusDot } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatArea } from '@/lib/mapUtils';

interface FieldDetailPanelProps {
  field: Field;
  onClose: () => void;
  onDelete?: () => void;
}

export const FieldDetailPanel: React.FC<FieldDetailPanelProps> = ({ field, onClose, onDelete }) => {
  const planted = new Date(field.createdAt).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <aside className="field-detail-panel">
      <div className="field-detail-panel__header">
        <div className="field-detail-panel__title-row">
          <StatusDot
            status={field.status === 'healthy' ? 'online' : field.status === 'warning' ? 'warning' : 'critical'}
          />
          <div className="min-w-0">
            <h3 className="field-detail-panel__title">{field.name}</h3>
            <p className="field-detail-panel__subtitle">
              {field.cropType} · {formatArea(field)}
            </p>
          </div>
        </div>
        <button type="button" onClick={onClose} className="field-detail-panel__close" aria-label="Close">
          <X size={18} />
        </button>
      </div>

      <div className="field-detail-panel__health-ring">
        <div className="field-detail-panel__health-score">
          <span className="field-detail-panel__health-value">{field.healthScore}</span>
          <span className="field-detail-panel__health-unit">%</span>
        </div>
        <div className="field-detail-panel__health-info">
          <span className="field-detail-panel__health-label">Health Score</span>
          <Badge variant={field.status === 'healthy' ? 'success' : field.status === 'warning' ? 'warning' : 'danger'}>
            {field.status.charAt(0).toUpperCase() + field.status.slice(1)}
          </Badge>
        </div>
      </div>

      <div className="field-detail-panel__metrics">
        <div className="field-detail-panel__metric">
          <div className="field-detail-panel__metric-label">
            <Activity size={14} />
            Health
          </div>
          <div className="field-detail-panel__metric-value">{field.healthScore}%</div>
          <div className="field-detail-panel__bar">
            <div className="field-detail-panel__bar-fill field-detail-panel__bar-fill--health" style={{ width: `${field.healthScore}%` }} />
          </div>
        </div>
        <div className="field-detail-panel__metric">
          <div className="field-detail-panel__metric-label">
            <Droplets size={14} />
            Moisture
          </div>
          <div className="field-detail-panel__metric-value">{field.soilMoisture}%</div>
          <div className="field-detail-panel__bar">
            <div className="field-detail-panel__bar-fill field-detail-panel__bar-fill--moisture" style={{ width: `${field.soilMoisture}%` }} />
          </div>
        </div>
      </div>

      <div className="field-detail-panel__meta-grid">
        <div className="field-detail-panel__meta-item">
          <Calendar size={14} />
          <div>
            <span>Planted</span>
            <strong>{planted}</strong>
          </div>
        </div>
        <div className="field-detail-panel__meta-item">
          <MapPin size={14} />
          <div>
            <span>Coordinates</span>
            <strong>
              {field.location.lat.toFixed(4)}, {field.location.lng.toFixed(4)}
            </strong>
          </div>
        </div>
      </div>

      {field.notes && (
        <div className="field-detail-panel__notes-wrap">
          <span className="field-detail-panel__notes-label">Field Notes</span>
          <p className="field-detail-panel__notes">{field.notes}</p>
        </div>
      )}

      <div className="field-detail-panel__quick-links">
        <Link to={`/analytics`} className="field-detail-panel__quick-link">
          <BarChart3 size={14} /> Analytics
        </Link>
        <Link to={`/irrigation`} className="field-detail-panel__quick-link">
          <Droplets size={14} /> Irrigation
        </Link>
      </div>

      <div className="field-detail-panel__actions">
        <Link to={`/ai-analysis?field=${field.id}`} className="flex-1">
          <Button variant="primary" className="w-full" icon={<Brain size={16} />}>
            Run AI Scan
          </Button>
        </Link>
        <Link to={`/fields/${field.id}/edit`}>
          <Button variant="outline" icon={<Edit2 size={16} />} aria-label="Edit field" />
        </Link>
        {onDelete && (
          <Button variant="ghost" onClick={onDelete} className="field-detail-panel__delete">
            Delete
          </Button>
        )}
      </div>

      <p className="field-detail-panel__updated">
        Last updated {new Date(field.lastUpdated).toLocaleDateString()}
      </p>
    </aside>
  );
};
