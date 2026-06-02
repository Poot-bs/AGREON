import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateFieldDto, UpdateFieldDto } from './dto/fields.dto';
import { AuthenticatedUser } from '../../common/types';

@Injectable()
export class FieldsService {
  constructor(private prisma: PrismaService) {}

  async create(user: AuthenticatedUser, dto: CreateFieldDto) {
    await this.assertFarmAccess(dto.farmId, user);

    return this.prisma.field.create({
      data: {
        farmId: dto.farmId,
        name: dto.name,
        area: dto.area,
        areaUnit: dto.areaUnit ?? 'ha',
        status: dto.status,
        latitude: dto.latitude,
        longitude: dto.longitude,
      },
      include: {
        _count: { select: { crops: true, sensors: true, irrigations: true } },
      },
    });
  }

  async findAllForFarm(farmId: string, user: AuthenticatedUser) {
    await this.assertFarmAccess(farmId, user);

    return this.prisma.field.findMany({
      where: { farmId },
      orderBy: { createdAt: 'desc' },
      include: {
        crops: { select: { id: true, type: true, healthStatus: true, growthStage: true } },
        sensors: { select: { id: true, type: true, status: true } },
        _count: { select: { crops: true, sensors: true, irrigations: true } },
      },
    });
  }

  async findOne(id: string, user: AuthenticatedUser) {
    const field = await this.prisma.field.findUnique({
      where: { id },
      include: {
        farm: { select: { id: true, name: true, ownerId: true } },
        crops: true,
        sensors: {
          include: {
            readings: { orderBy: { timestamp: 'desc' }, take: 10 },
          },
        },
        irrigations: { orderBy: { createdAt: 'desc' }, take: 5 },
        _count: { select: { crops: true, sensors: true, irrigations: true } },
      },
    });

    if (!field) {
      throw new NotFoundException('Field not found');
    }

    this.assertAccess(field.farm.ownerId, user);
    return field;
  }

  async update(id: string, user: AuthenticatedUser, dto: UpdateFieldDto) {
    const field = await this.getOwnedField(id, user);

    return this.prisma.field.update({
      where: { id: field.id },
      data: dto,
      include: {
        _count: { select: { crops: true, sensors: true, irrigations: true } },
      },
    });
  }

  async remove(id: string, user: AuthenticatedUser) {
    const field = await this.getOwnedField(id, user);
    await this.prisma.field.delete({ where: { id: field.id } });
    return { id: field.id };
  }

  private async getOwnedField(id: string, user: AuthenticatedUser) {
    const field = await this.prisma.field.findUnique({
      where: { id },
      include: { farm: { select: { ownerId: true } } },
    });

    if (!field) {
      throw new NotFoundException('Field not found');
    }

    this.assertAccess(field.farm.ownerId, user);
    return field;
  }

  private async assertFarmAccess(farmId: string, user: AuthenticatedUser) {
    const farm = await this.prisma.farm.findUnique({ where: { id: farmId } });
    if (!farm) throw new NotFoundException('Farm not found');
    this.assertAccess(farm.ownerId, user);
  }

  private assertAccess(ownerId: string, user: AuthenticatedUser) {
    if (user.role !== UserRole.ADMIN && ownerId !== user.id) {
      throw new ForbiddenException('Access denied');
    }
  }
}
