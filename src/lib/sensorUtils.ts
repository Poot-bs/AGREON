/** Map backend SensorType to a display key for device cards. */
export function sensorTypeToDataKey(type: string): string {
  switch (type) {
    case 'TEMPERATURE':
      return 'temperature';
    case 'HUMIDITY':
      return 'humidity';
    case 'SOIL_MOISTURE':
      return 'soilMoisture';
    case 'PH':
      return 'ph';
    case 'LIGHT':
      return 'light';
    default:
      return 'value';
  }
}

export function formatSensorValue(value: number, unit: string | null, type: string): string {
  const u = unit ?? '';
  if (type === 'TEMPERATURE') return `${value.toFixed(1)}${u || '°C'}`;
  if (type === 'SOIL_MOISTURE' || type === 'HUMIDITY') return `${value.toFixed(1)}${u || '%'}`;
  return `${value}${u ? ` ${u}` : ''}`;
}
