import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateSensorDto, UpdateSensorDto, CreateReadingDto } from './dto/sensors.dto';
import { AuthenticatedUser } from '../../common/types';
import { RealtimeGateway } from '../realtime/realtime.gateway';
import type { SensorUpdatePayload } from '../realtime/realtime.types';

@Injectable()
export class SensorsService {
  constructor(
    private prisma: PrismaService,
    private realtime: RealtimeGateway,
  ) {}

  async create(user: AuthenticatedUser, dto: CreateSensorDto) {
    await this.assertFieldAccess(dto.fieldId, user);

    return this.prisma.sensor.create({
      data: {
        fieldId: dto.fieldId,
        name: dto.name,
        type: dto.type,
        status: dto.status,
        unit: dto.unit,
      },
    });
  }

  async findAllForField(fieldId: string, user: AuthenticatedUser) {
    await this.assertFieldAccess(fieldId, user);

    return this.prisma.sensor.findMany({
      where: { fieldId },
      orderBy: { createdAt: 'desc' },
      include: {
        readings: { orderBy: { timestamp: 'desc' }, take: 1 },
        _count: { select: { readings: true } },
      },
    });
  }

  async findOne(id: string, user: AuthenticatedUser) {
    const sensor = await this.prisma.sensor.findUnique({
      where: { id },
      include: {
        field: {
          include: { farm: { select: { ownerId: true } } },
        },
        readings: { orderBy: { timestamp: 'desc' }, take: 50 },
        _count: { select: { readings: true } },
      },
    });

    if (!sensor) throw new NotFoundException('Sensor not found');
    this.assertAccess(sensor.field.farm.ownerId, user);
    return sensor;
  }

  async update(id: string, user: AuthenticatedUser, dto: UpdateSensorDto) {
    const sensor = await this.getOwnedSensor(id, user);

    return this.prisma.sensor.update({
      where: { id: sensor.id },
      data: dto,
    });
  }

  async remove(id: string, user: AuthenticatedUser) {
    const sensor = await this.getOwnedSensor(id, user);
    await this.prisma.sensor.delete({ where: { id: sensor.id } });
    return { id: sensor.id };
  }

  async addReading(sensorId: string, user: AuthenticatedUser, dto: CreateReadingDto) {
    const sensor = await this.getOwnedSensor(sensorId, user);

    const reading = await this.prisma.sensorReading.create({
      data: {
        sensorId: sensor.id,
        value: dto.value,
        unit: dto.unit ?? sensor.unit,
      },
    });

    // Auto-set sensor to ONLINE when a reading comes in
    await this.prisma.sensor.update({
      where: { id: sensor.id },
      data: { status: 'ONLINE' },
    });

    const fullSensor = await this.prisma.sensor.findUnique({
      where: { id: sensor.id },
      include: { field: { select: { id: true, farmId: true } } },
    });

    if (fullSensor) {
      const payload: SensorUpdatePayload = {
        sensorId: fullSensor.id,
        fieldId: fullSensor.field.id,
        farmId: fullSensor.field.farmId,
        name: fullSensor.name,
        type: fullSensor.type,
        value: reading.value,
        unit: reading.unit,
        timestamp: reading.timestamp.toISOString(),
      };
      this.realtime.emitSensorUpdate(fullSensor.field.farmId, payload);
    }

    return reading;
  }

  async getReadings(sensorId: string, user: AuthenticatedUser, limit = 100) {
    await this.getOwnedSensor(sensorId, user);

    return this.prisma.sensorReading.findMany({
      where: { sensorId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }

  private async getOwnedSensor(id: string, user: AuthenticatedUser) {
    const sensor = await this.prisma.sensor.findUnique({
      where: { id },
      include: { field: { include: { farm: { select: { ownerId: true } } } } },
    });

    if (!sensor) throw new NotFoundException('Sensor not found');
    this.assertAccess(sensor.field.farm.ownerId, user);
    return sensor;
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
