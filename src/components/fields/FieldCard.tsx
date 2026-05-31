import React from 'react';
import { Activity, Droplets, Edit2, Trash2, ChevronRight, Brain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Field } from '@/types';
import { Badge, StatusDot } from '@/components/ui/Badge';
import { formatArea } from '@/lib/mapUtils';

interface FieldCardProps {
  field: Field;
  onSelect: (field: Field) => void;
  onDelete: (field: Field) => void;
}

export const FieldCard: React.FC<FieldCardProps> = ({ field, onSelect, onDelete }) => {
  const navigate = useNavigate();
  const statusVariant =
    field.status === 'healthy' ? 'success' : field.status === 'warning' ? 'warning' : 'danger';

  return (
    <article className={`fields-card fields-card--${field.status}`}>
      <div className="fields-card__header">
        <div className="fields-card__identity">
          <StatusDot
            status={field.status === 'healthy' ? 'online' : field.status === 'warning' ? 'warning' : 'critical'}
          />
          <div>
            <h3 className="fields-card__name">{field.name}</h3>
            <p className="fields-card__meta">
              {field.cropType} · {formatArea(field)}
            </p>
          </div>
        </div>
        <div className="fields-card__actions">
          <button
            type="button"
            onClick={() => navigate(`/fields/${field.id}/edit`)}
            className="fields-card__action"
            aria-label={`Edit ${field.name}`}
          >
            <Edit2 size={16} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(field)}
            className="fields-card__action fields-card__action--danger"
            aria-label={`Delete ${field.name}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="fields-card__metrics">
        <div className="fields-card__metric">
          <div className="fields-card__metric-label">
            <Activity size={14} />
            Health
          </div>
          <span className="fields-card__metric-value">{field.healthScore}%</span>
          <div className="fields-card__bar">
            <div className="fields-card__bar-fill fields-card__bar-fill--health" style={{ width: `${field.healthScore}%` }} />
          </div>
        </div>
        <div className="fields-card__metric">
          <div className="fields-card__metric-label">
            <Droplets size={14} />
            Moisture
          </div>
          <span className="fields-card__metric-value">{field.soilMoisture}%</span>
          <div className="fields-card__bar">
            <div className="fields-card__bar-fill fields-card__bar-fill--moisture" style={{ width: `${field.soilMoisture}%` }} />
          </div>
        </div>
      </div>

      {field.notes && <p className="fields-card__notes">{field.notes}</p>}

      <div className="fields-card__footer">
        <Badge variant={statusVariant}>{field.status.charAt(0).toUpperCase() + field.status.slice(1)}</Badge>
        <div className="fields-card__links">
          <button
            type="button"
            onClick={() => navigate(`/ai-analysis?field=${field.id}`)}
            className="fields-card__link"
          >
            <Brain size={14} /> AI Scan
          </button>
          <button type="button" onClick={() => onSelect(field)} className="fields-card__link fields-card__link--primary">
            View on map <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
};
