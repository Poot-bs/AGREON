import type { IrrigationZone, IrrigationRule } from '@/types';

/** Map API irrigation zone to frontend IrrigationZone. */
export function mapIrrigationZone(z: Record<string, unknown>): IrrigationZone {
  const status = String(z.status ?? 'IDLE');
  const mode = String(z.mode ?? 'AUTO');

  return {
    id: String(z.id),
    name: String(z.name ?? 'Irrigation Zone'),
    fieldId: String(z.fieldId),
    status:
      status === 'ACTIVE'
        ? 'active'
        : status === 'SCHEDULED'
          ? 'scheduled'
          : 'inactive',
    mode: mode === 'MANUAL' ? 'manual' : 'auto',
    moistureLevel: Math.round(Number(z.currentMoisture ?? 0)),
    targetMoisture: Number(z.targetMoisture ?? 60),
    waterUsage: Number(z.waterUsage ?? 0),
    lastIrrigated: String(
      z.lastIrrigated ?? z.stoppedAt ?? z.startedAt ?? z.updatedAt ?? new Date().toISOString(),
    ),
  };
}

/** Map API irrigation rule to frontend IrrigationRule. */
export function mapIrrigationRule(r: Record<string, unknown>): IrrigationRule {
  return {
    id: String(r.id),
    name: String(r.name),
    condition: String(r.condition ?? r.conditionLabel),
    action: String(r.action ?? r.actionLabel),
    enabled: Boolean(r.enabled),
    zoneId: r.zoneId ? String(r.zoneId) : 'all',
  };
}
