export interface SensorUpdatePayload {
  sensorId: string;
  fieldId: string;
  farmId: string;
  name: string;
  type: string;
  value: number;
  unit: string | null;
  timestamp: string;
}

export interface IrrigationStatusPayload {
  zoneId: string;
  fieldId: string;
  farmId: string;
  status: string;
  moistureLevel?: number;
  timestamp: string;
  reason?: string;
}
