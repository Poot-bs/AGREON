import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SensorType } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { RealtimeGateway } from './realtime.gateway';
import type { SensorUpdatePayload } from './realtime.types';

const BASE_VALUES: Record<SensorType, { min: number; max: number; unit: string }> = {
  TEMPERATURE: { min: 18, max: 32, unit: '°C' },
  HUMIDITY: { min: 42, max: 88, unit: '%' },
  SOIL_MOISTURE: { min: 28, max: 72, unit: '%' },
  PH: { min: 5.5, max: 7.5, unit: 'pH' },
  LIGHT: { min: 200, max: 1200, unit: 'lux' },
};

@Injectable()
export class SensorSimulatorService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(SensorSimulatorService.name);
  private interval?: NodeJS.Timeout;
  private readonly state = new Map<string, number>();

  constructor(
    private prisma: PrismaService,
    private realtime: RealtimeGateway,
    private config: ConfigService,
  ) {}

  onModuleInit() {
    const enabled =
      this.config.get<string>('sensorSimulator') !== 'false' &&
      (this.config.get<string>('nodeEnv') ?? 'development') !== 'production';

    if (!enabled) return;

    this.interval = setInterval(() => void this.tick(), 4000);
    this.logger.log('IoT sensor simulator active (4s interval)');
  }

  onModuleDestroy() {
    if (this.interval) clearInterval(this.interval);
  }

  private async tick() {
    const sensors = await this.prisma.sensor.findMany({
      include: { field: { select: { id: true, farmId: true } } },
      take: 50,
    });

    if (!sensors.length) return;

    const sensor = sensors[Math.floor(Math.random() * sensors.length)];
    const bounds = BASE_VALUES[sensor.type];
    if (!bounds) return;

    const prev = this.state.get(sensor.id) ?? (bounds.min + bounds.max) / 2;
    const delta = (Math.random() - 0.5) * 4;
    const value = Math.round(
      Math.min(bounds.max, Math.max(bounds.min, prev + delta)) * 10,
    ) / 10;
    this.state.set(sensor.id, value);

    const reading = await this.prisma.sensorReading.create({
      data: { sensorId: sensor.id, value, unit: bounds.unit },
    });

    await this.prisma.sensor.update({
      where: { id: sensor.id },
      data: { status: 'ONLINE' },
    });

    const payload: SensorUpdatePayload = {
      sensorId: sensor.id,
      fieldId: sensor.field.id,
      farmId: sensor.field.farmId,
      name: sensor.name,
      type: sensor.type,
      value: reading.value,
      unit: reading.unit,
      timestamp: reading.timestamp.toISOString(),
    };

    this.realtime.emitSensorUpdate(sensor.field.farmId, payload);
  }
}
