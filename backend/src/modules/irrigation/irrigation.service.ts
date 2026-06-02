import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import {
  UserRole,
  IrrigationStatus,
  IrrigationRuleMetric,
  SensorType,
} from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateIrrigationDto, UpdateIrrigationDto } from './dto/irrigation.dto';
import { AuthenticatedUser } from '../../common/types';
import { RealtimeGateway } from '../realtime/realtime.gateway';
import type { IrrigationStatusPayload } from '../realtime/realtime.types';

const METRIC_TO_SENSOR: Record<IrrigationRuleMetric, SensorType> = {
  [IrrigationRuleMetric.SOIL_MOISTURE]: SensorType.SOIL_MOISTURE,
  [IrrigationRuleMetric.TEMPERATURE]: SensorType.TEMPERATURE,
  [IrrigationRuleMetric.HUMIDITY]: SensorType.HUMIDITY,
};

@Injectable()
export class IrrigationService {
  constructor(
    private prisma: PrismaService,
    private realtime: RealtimeGateway,
  ) {}

  async create(user: AuthenticatedUser, dto: CreateIrrigationDto) {
    await this.assertFieldAccess(dto.fieldId, user);

    const zone = await this.prisma.irrigation.create({
      data: {
        fieldId: dto.fieldId,
        name: dto.name,
        status: dto.status,
        mode: dto.mode,
        targetMoisture: dto.targetMoisture ?? 60,
      },
      include: { field: { select: { id: true, name: true, farmId: true } } },
    });

    return this.enrichZone(zone);
  }

  async findAllForField(fieldId: string, user: AuthenticatedUser) {
    await this.assertFieldAccess(fieldId, user);

    const zones = await this.prisma.irrigation.findMany({
      where: { fieldId },
      orderBy: { createdAt: 'desc' },
      include: { field: { select: { id: true, name: true, farmId: true } } },
    });

    return Promise.all(zones.map((z) => this.enrichZone(z)));
  }

  async findOne(id: string, user: AuthenticatedUser) {
    const irrigation = await this.getZoneWithAccess(id, user);
    return this.enrichZone(irrigation);
  }

  async update(id: string, user: AuthenticatedUser, dto: UpdateIrrigationDto) {
    const irrigation = await this.findOne(id, user);

    const zone = await this.prisma.irrigation.update({
      where: { id: irrigation.id },
      data: dto,
      include: { field: { select: { id: true, name: true, farmId: true } } },
    });

    return this.enrichZone(zone);
  }

  async remove(id: string, user: AuthenticatedUser) {
    const irrigation = await this.getZoneWithAccess(id, user);
    await this.prisma.irrigation.delete({ where: { id: irrigation.id } });
    return { id: irrigation.id };
  }

  async start(id: string, user: AuthenticatedUser) {
    await this.getZoneWithAccess(id, user);
    return this.startInternal(id, { manual: true });
  }

  async stop(id: string, user: AuthenticatedUser) {
    await this.getZoneWithAccess(id, user);
    return this.stopInternal(id, 'Stopped manually');
  }

  async startInternal(
    id: string,
    options?: { ruleId?: string; ruleName?: string; durationMinutes?: number; manual?: boolean },
  ) {
    const zone = await this.prisma.irrigation.findUnique({
      where: { id },
      include: { field: { select: { id: true, name: true, farmId: true } } },
    });
    if (!zone) throw new NotFoundException('Irrigation zone not found');
    if (zone.status === IrrigationStatus.ACTIVE) {
      throw new BadRequestException('Irrigation is already active');
    }

    const autoStopAt = options?.durationMinutes
      ? new Date(Date.now() + options.durationMinutes * 60 * 1000)
      : null;

    const updated = await this.prisma.irrigation.update({
      where: { id },
      data: {
        status: IrrigationStatus.ACTIVE,
        startedAt: new Date(),
        stoppedAt: null,
        autoStopAt,
      },
      include: { field: { select: { id: true, name: true, farmId: true } } },
    });

    const enriched = await this.enrichZone(updated);
    this.emitIrrigationUpdate(updated.field.farmId, enriched, options?.ruleName ?? 'Irrigation started');
    return enriched;
  }

  async stopInternal(id: string, reason: string) {
    const zone = await this.prisma.irrigation.findUnique({
      where: { id },
      include: { field: { select: { id: true, name: true, farmId: true } } },
    });
    if (!zone) throw new NotFoundException('Irrigation zone not found');
    if (zone.status !== IrrigationStatus.ACTIVE) {
      return this.enrichZone(zone);
    }

    const startedAt = zone.startedAt ?? new Date();
    const durationHours = (Date.now() - startedAt.getTime()) / (1000 * 60 * 60);
    const additionalWater = Math.round(durationHours * 150 * 100) / 100;

    const updated = await this.prisma.irrigation.update({
      where: { id },
      data: {
        status: IrrigationStatus.IDLE,
        stoppedAt: new Date(),
        autoStopAt: null,
        waterUsage: { increment: additionalWater },
      },
      include: { field: { select: { id: true, name: true, farmId: true } } },
    });

    const enriched = await this.enrichZone(updated);
    this.emitIrrigationUpdate(updated.field.farmId, enriched, reason);
    return enriched;
  }

  async getMetricForField(
    fieldId: string,
    metric: IrrigationRuleMetric,
  ): Promise<number | null> {
    const sensorType = METRIC_TO_SENSOR[metric];
    const sensor = await this.prisma.sensor.findFirst({
      where: { fieldId, type: sensorType },
      orderBy: { updatedAt: 'desc' },
    });
    if (!sensor) return null;

    const reading = await this.prisma.sensorReading.findFirst({
      where: { sensorId: sensor.id },
      orderBy: { timestamp: 'desc' },
    });
    return reading?.value ?? null;
  }

  async getSoilMoisture(fieldId: string): Promise<number | null> {
    return this.getMetricForField(fieldId, IrrigationRuleMetric.SOIL_MOISTURE);
  }

  private async enrichZone(
    zone: {
      id: string;
      fieldId: string;
      name: string | null;
      status: IrrigationStatus;
      mode: string;
      targetMoisture: number;
      waterUsage: number;
      startedAt: Date | null;
      stoppedAt: Date | null;
      autoStopAt?: Date | null;
      updatedAt: Date;
      field?: { id: string; name: string; farmId: string };
    },
  ) {
    const moisture = await this.getSoilMoisture(zone.fieldId);
    return {
      id: zone.id,
      fieldId: zone.fieldId,
      name: zone.name ?? `Zone — ${zone.field?.name ?? 'Field'}`,
      status: zone.status,
      mode: zone.mode,
      targetMoisture: zone.targetMoisture,
      waterUsage: zone.waterUsage,
      startedAt: zone.startedAt,
      stoppedAt: zone.stoppedAt,
      autoStopAt: zone.autoStopAt,
      updatedAt: zone.updatedAt,
      currentMoisture: moisture,
      lastIrrigated: zone.stoppedAt ?? zone.startedAt ?? zone.updatedAt,
    };
  }

  private emitIrrigationUpdate(
    farmId: string,
    zone: { id: string; fieldId: string; status: string; currentMoisture: number | null },
    reason: string,
  ) {
    const payload: IrrigationStatusPayload = {
      zoneId: zone.id,
      fieldId: zone.fieldId,
      farmId,
      status: zone.status,
      moistureLevel: zone.currentMoisture ?? undefined,
      timestamp: new Date().toISOString(),
      reason,
    };
    this.realtime.emitIrrigationStatus(farmId, payload);
  }

  private async getZoneWithAccess(id: string, user: AuthenticatedUser) {
    const irrigation = await this.prisma.irrigation.findUnique({
      where: { id },
      include: {
        field: {
          include: { farm: { select: { ownerId: true } } },
        },
      },
    });

    if (!irrigation) throw new NotFoundException('Irrigation zone not found');
    this.assertAccess(irrigation.field.farm.ownerId, user);
    return irrigation;
  }

  private async assertFieldAccess(fieldId: string, user: AuthenticatedUser) {
    const field = await this.prisma.field.findUnique({
      where: { id: fieldId },
      include: { farm: { select: { ownerId: true } } },
    });
    if (!field) throw new NotFoundException('Field not found');
    this.assertAccess(field.farm.ownerId, user);
  }

  private assertAccess(ownerId: string, user: AuthenticatedUser) {
    if (user.role !== UserRole.ADMIN && ownerId !== user.id) {
      throw new ForbiddenException('Access denied');
    }
  }
}
