import React from 'react';
import { Brain, Leaf, Activity, Sprout } from 'lucide-react';
import type { AIScan } from '@/types';
import { Badge } from '@/components/ui/Badge';

interface AIScanResultsProps {
  scan: AIScan;
}

const severityClass: Record<string, string> = {
  low: 'ai-result__severity--low',
  medium: 'ai-result__severity--medium',
  high: 'ai-result__severity--high',
  critical: 'ai-result__severity--critical',
};

export const AIScanResults: React.FC<AIScanResultsProps> = ({ scan }) => (
  <article className="ai-result">
    <div className="ai-result__hero">
      <div className="ai-result__hero-overlay" />
      <img
        src={scan.imageUrl}
        alt={`Scan of ${scan.fieldName}`}
        className="ai-result__hero-img"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            'https://images.unsplash.com/photo-1530836369250-ef71a3f5e48c?auto=format&fit=crop&q=80&w=800';
        }}
      />
      <div className="ai-result__hero-content">
        <Badge
          variant={scan.disease ? (scan.disease.severity === 'critical' ? 'danger' : 'warning') : 'success'}
          size="md"
          dot
        >
          {scan.disease ? 'Disease Detected' : 'Healthy Plant'}
        </Badge>
        <h2 className="ai-result__title">{scan.disease?.name || 'No Pathogens Detected'}</h2>
        <p className="ai-result__meta">
          {scan.fieldName} · {new Date(scan.scannedAt).toLocaleString()}
        </p>
      </div>
    </div>

    <div className="ai-result__body">
      {scan.disease ? (
        <>
          <div className="ai-result__kpis">
            <div className="ai-result__kpi ai-result__kpi--confidence">
              <span className="ai-result__kpi-label">AI Confidence</span>
              <span className="ai-result__kpi-value">
                {scan.disease.confidence <= 1 
                  ? (scan.disease.confidence * 100).toFixed(1) 
                  : scan.disease.confidence.toFixed(1)}%
              </span>
              <div className="ai-result__kpi-bar">
                <div 
                  className="ai-result__kpi-fill" 
                  style={{ width: `${scan.disease.confidence <= 1 ? scan.disease.confidence * 100 : scan.disease.confidence}%` }} 
                />
              </div>
            </div>
            <div className={`ai-result__kpi ai-result__kpi--severity ${severityClass[scan.disease.severity]}`}>
              <span className="ai-result__kpi-label">Severity</span>
              <span className="ai-result__kpi-value">{scan.disease.severity}</span>
            </div>
            <div className="ai-result__kpi ai-result__kpi--area">
              <span className="ai-result__kpi-label">Affected Area</span>
              <span className="ai-result__kpi-value">{scan.disease.affectedArea}%</span>
            </div>
          </div>

          {scan.disease.description && (
            <p className="ai-result__description">{scan.disease.description}</p>
          )}

          <div className="ai-result__treatments">
            <h3>
              <Brain size={18} /> AI Treatment Recommendations
            </h3>
            <ul className="ai-result__treatment-list">
              {scan.disease.treatments.map((treatment, i) => (
                <li key={treatment.id} className="ai-result__treatment">
                  <div className="ai-result__treatment-head">
                    <div className="ai-result__treatment-num">{i + 1}</div>
                    <h4>{treatment.name}</h4>
                    <Badge variant={treatment.type === 'chemical' ? 'warning' : 'info'}>{treatment.type}</Badge>
                  </div>
                  <p className="ai-result__treatment-desc">{treatment.description}</p>
                  <div className="ai-result__treatment-meta">
                    <span>
                      <Leaf size={14} /> {treatment.applicationMethod}
                    </span>
                    <span>
                      <Activity size={14} /> {treatment.frequency}
                    </span>
                    <span className="ai-result__treatment-cost">Est. ${treatment.estimatedCost}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <div className="ai-result__healthy">
          <div className="ai-result__healthy-icon">
            <Sprout size={40} />
          </div>
          <h3>Plant is Healthy</h3>
          <p>
            The AI scan found no signs of disease, pests, or nutrient deficiencies. Continue your current care
            regimen and schedule the next scan in 7–14 days.
          </p>
        </div>
      )}
    </div>
  </article>
);
