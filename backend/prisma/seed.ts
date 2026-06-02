import {
  PrismaClient,
  SensorType,
  UserRole,
  IrrigationMode,
  IrrigationRuleMetric,
  IrrigationRuleOperator,
  IrrigationRuleAction,
  IrrigationThresholdType,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('demo123', 12);

  const farmer = await prisma.user.upsert({
    where: { email: 'yassine@agreon.ai' },
    update: {},
    create: {
      name: 'Yassine El Amrani',
      email: 'yassine@agreon.ai',
      password,
      role: UserRole.FARMER,
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@agreon.ai' },
    update: {},
    create: {
      name: 'Admin AGREON',
      email: 'admin@agreon.ai',
      password,
      role: UserRole.ADMIN,
    },
  });

  const farm = await prisma.farm.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Green Valley Farm',
      location: 'Meknès, Morocco',
      description: 'Primary demo farm for AGREON platform',
      healthScore: 92,
      ownerId: farmer.id,
    },
  });

  const field = await prisma.field.upsert({
    where: { id: '00000000-0000-0000-0000-000000000010' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000010',
      farmId: farm.id,
      name: 'North Wheat Field',
      area: 12.5,
      areaUnit: 'ha',
      latitude: 33.8935,
      longitude: -5.5473,
    },
  });

  const sensorDefs = [
    {
      id: '00000000-0000-0000-0000-000000000011',
      name: 'Soil Moisture Probe A',
      type: SensorType.SOIL_MOISTURE,
      unit: '%',
      value: 52,
    },
    {
      id: '00000000-0000-0000-0000-000000000012',
      name: 'Field Temperature Node',
      type: SensorType.TEMPERATURE,
      unit: '°C',
      value: 24.5,
    },
    {
      id: '00000000-0000-0000-0000-000000000013',
      name: 'Ambient Humidity Sensor',
      type: SensorType.HUMIDITY,
      unit: '%',
      value: 61,
    },
  ] as const;

  for (const def of sensorDefs) {
    const sensor = await prisma.sensor.upsert({
      where: { id: def.id },
      update: { status: 'ONLINE' },
      create: {
        id: def.id,
        fieldId: field.id,
        name: def.name,
        type: def.type,
        status: 'ONLINE',
        unit: def.unit,
      },
    });

    const existing = await prisma.sensorReading.count({ where: { sensorId: sensor.id } });
    if (existing === 0) {
      await prisma.sensorReading.create({
        data: {
          sensorId: sensor.id,
          value: def.value,
          unit: def.unit,
        },
      });
    }
  }

  const zone = await prisma.irrigation.upsert({
    where: { id: '00000000-0000-0000-0000-000000000020' },
    update: { name: 'Zone A — North Wheat', targetMoisture: 55, mode: IrrigationMode.AUTO },
    create: {
      id: '00000000-0000-0000-0000-000000000020',
      fieldId: field.id,
      name: 'Zone A — North Wheat',
      mode: IrrigationMode.AUTO,
      targetMoisture: 55,
    },
  });

  const ruleDefs = [
    {
      id: '00000000-0000-0000-0000-000000000030',
      name: 'Low Moisture Auto-Start',
      metric: IrrigationRuleMetric.SOIL_MOISTURE,
      operator: IrrigationRuleOperator.LT,
      thresholdType: IrrigationThresholdType.ABSOLUTE,
      threshold: 30,
      action: IrrigationRuleAction.START,
      durationMinutes: 45,
      conditionLabel: 'Soil moisture drops below 30%',
      actionLabel: 'Activate irrigation for 45 minutes',
      irrigationId: zone.id,
    },
    {
      id: '00000000-0000-0000-0000-000000000031',
      name: 'Target Moisture Reached',
      metric: IrrigationRuleMetric.SOIL_MOISTURE,
      operator: IrrigationRuleOperator.GTE,
      thresholdType: IrrigationThresholdType.TARGET_OFFSET,
      threshold: 0,
      action: IrrigationRuleAction.STOP,
      conditionLabel: 'Moisture reaches target level',
      actionLabel: 'Stop irrigation when target moisture is met',
      irrigationId: zone.id,
    },
    {
      id: '00000000-0000-0000-0000-000000000032',
      name: 'Greenhouse Optimal',
      metric: IrrigationRuleMetric.SOIL_MOISTURE,
      operator: IrrigationRuleOperator.GT,
      thresholdType: IrrigationThresholdType.TARGET_OFFSET,
      threshold: 10,
      action: IrrigationRuleAction.STOP,
      conditionLabel: 'Moisture above target moisture + 10%',
      actionLabel: 'Skip / stop irrigation when soil is saturated',
      irrigationId: zone.id,
    },
    {
      id: '00000000-0000-0000-0000-000000000033',
      name: 'Rain Delay',
      enabled: false,
      metric: IrrigationRuleMetric.SOIL_MOISTURE,
      operator: IrrigationRuleOperator.LT,
      thresholdType: IrrigationThresholdType.ABSOLUTE,
      threshold: 0,
      action: IrrigationRuleAction.STOP,
      conditionLabel: 'Rain detected or forecasted within 6 hours',
      actionLabel: 'Delay scheduled irrigation by 24 hours',
      irrigationId: null as string | null,
    },
  ] as const;

  for (const def of ruleDefs) {
    await prisma.irrigationRule.upsert({
      where: { id: def.id },
      update: { enabled: 'enabled' in def ? def.enabled : true },
      create: {
        id: def.id,
        fieldId: field.id,
        irrigationId: def.irrigationId,
        name: def.name,
        enabled: 'enabled' in def ? def.enabled : true,
        metric: def.metric,
        operator: def.operator,
        thresholdType: def.thresholdType,
        threshold: def.threshold,
        action: def.action,
        durationMinutes: 'durationMinutes' in def ? def.durationMinutes : null,
        conditionLabel: def.conditionLabel,
        actionLabel: def.actionLabel,
        cooldownMinutes: 2,
      },
    });
  }

  console.log('Seed complete:', {
    farmer: farmer.email,
    admin: admin.email,
    farm: farm.name,
    field: field.name,
    sensors: sensorDefs.length,
    irrigationZones: 1,
    irrigationRules: ruleDefs.length,
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
