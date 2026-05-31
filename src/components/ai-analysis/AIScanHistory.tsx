import React from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import type { AIScan } from '@/types';
import { StatusDot } from '@/components/ui/Badge';

interface AIScanHistoryProps {
  scans: AIScan[];
  activeScanId: string | null;
  onSelect: (scan: AIScan) => void;
}

export const AIScanHistory: React.FC<AIScanHistoryProps> = ({ scans, activeScanId, onSelect }) => (
  <div className="ai-history">
    <header className="ai-history__header">
      <h3>Recent Scans</h3>
      <span className="ai-history__count">{scans.length}</span>
    </header>
    <ul className="ai-history__list">
      {scans.slice(0, 6).map((scan) => (
        <li key={scan.id}>
          <button
            type="button"
            onClick={() => onSelect(scan)}
            className={`ai-history__item ${activeScanId === scan.id ? 'ai-history__item--active' : ''}`}
          >
            <div className="ai-history__thumb">
              {scan.disease ? (
                <AlertTriangle size={18} className="ai-history__thumb-icon ai-history__thumb-icon--warn" />
              ) : (
                <CheckCircle2 size={18} className="ai-history__thumb-icon ai-history__thumb-icon--ok" />
              )}
            </div>
            <div className="ai-history__body">
              <p className="ai-history__name">{scan.disease?.name || 'Healthy Plant'}</p>
              <p className="ai-history__meta">
                {scan.fieldName} · {new Date(scan.scannedAt).toLocaleDateString()}
              </p>
            </div>
            <StatusDot status={scan.disease ? (scan.disease.severity === 'critical' ? 'critical' : 'warning') : 'online'} />
          </button>
        </li>
      ))}
      {scans.length === 0 && (
        <li className="ai-history__empty">No scans yet. Upload an image to begin.</li>
      )}
    </ul>
  </div>
);
