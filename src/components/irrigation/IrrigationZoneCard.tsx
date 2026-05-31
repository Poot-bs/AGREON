import React from 'react';
import { motion } from 'framer-motion';
import { Power, Clock, Calendar } from 'lucide-react';
import type { IrrigationZone } from '@/types';
import { Button } from '@/components/ui/Button';
import { StatusDot } from '@/components/ui/Badge';

interface IrrigationZoneCardProps {
  zone: IrrigationZone;
  onToggle: (id: string) => void;
  onModeChange: (id: string, mode: 'auto' | 'manual') => void;
}

const statusDotMap = {
  active: 'online' as const,
  scheduled: 'warning' as const,
  inactive: 'offline' as const,
};

function moistureColor(level: number, target: number): string {
  if (level < target - 15) return 'irrigation-zone__fill--critical';
  if (level < target) return 'irrigation-zone__fill--low';
  if (level > target + 15) return 'irrigation-zone__fill--high';
  return 'irrigation-zone__fill--optimal';
}

export const IrrigationZoneCard: React.FC<IrrigationZoneCardProps> = ({ zone, onToggle, onModeChange }) => (
  <article className={`irrigation-zone irrigation-zone--${zone.status}`}>
    <div className="irrigation-zone__header">
      <div>
        <h3 className="irrigation-zone__name">{zone.name}</h3>
        <div className="irrigation-zone__status-row">
          <StatusDot status={statusDotMap[zone.status]} />
          <span className="irrigation-zone__status">{zone.status}</span>
          <span className="irrigation-zone__mode-badge">{zone.mode} mode</span>
        </div>
      </div>
      <div className="irrigation-zone__mode-toggle" role="group" aria-label="Zone mode">
        <button
          type="button"
          onClick={() => onModeChange(zone.id, 'auto')}
          className={`irrigation-zone__mode-btn ${zone.mode === 'auto' ? 'irrigation-zone__mode-btn--active' : ''}`}
        >
          Auto
        </button>
        <button
          type="button"
          onClick={() => onModeChange(zone.id, 'manual')}
          className={`irrigation-zone__mode-btn ${zone.mode === 'manual' ? 'irrigation-zone__mode-btn--active' : ''}`}
        >
          Manual
        </button>
      </div>
    </div>

    <div className="irrigation-zone__moisture">
      <div className="irrigation-zone__moisture-head">
        <span>Soil Moisture</span>
        <strong>{zone.moistureLevel}%</strong>
      </div>
      <div className="irrigation-zone__bar-wrap">
        <motion.div
          className={`irrigation-zone__fill ${moistureColor(zone.moistureLevel, zone.targetMoisture)}`}
          initial={{ width: 0 }}
          animate={{ width: `${zone.moistureLevel}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="irrigation-zone__target" style={{ left: `${zone.targetMoisture}%` }} title={`Target: ${zone.targetMoisture}%`} />
      </div>
      <div className="irrigation-zone__bar-labels">
        <span>0%</span>
        <span className="irrigation-zone__target-label">Target: {zone.targetMoisture}%</span>
        <span>100%</span>
      </div>
    </div>

    <div className="irrigation-zone__stats">
      <div className="irrigation-zone__stat">
        <span className="irrigation-zone__stat-label">Water Used</span>
        <span className="irrigation-zone__stat-value">
          {zone.waterUsage.toLocaleString()} <small>L</small>
        </span>
      </div>
      <div className="irrigation-zone__stat">
        <span className="irrigation-zone__stat-label">Last Run</span>
        <span className="irrigation-zone__stat-value irrigation-zone__stat-value--time">
          <Clock size={14} />
          {new Date(zone.lastIrrigated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>

    {zone.schedule && (
      <div className="irrigation-zone__schedule">
        <Calendar size={14} />
        <span>
          {zone.schedule.startTime} · {zone.schedule.duration} min · {zone.schedule.days.join(', ')}
        </span>
      </div>
    )}

    <Button
      variant={zone.status === 'active' ? 'danger' : 'primary'}
      className="irrigation-zone__action"
      onClick={() => onToggle(zone.id)}
      icon={<Power size={16} />}
    >
      {zone.status === 'active' ? 'Stop Irrigation' : 'Start Irrigation'}
    </Button>
  </article>
);
