import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { FieldStatus, UserRole } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateFarmDto, UpdateFarmDto } from './dto/farms.dto';
import { AuthenticatedUser } from '../../common/types';

@Injectable()
export class FarmsService {
  constructor(private prisma: PrismaService) {}

  async create(ownerId: string, dto: CreateFarmDto) {
    const healthScore = this.calculateInitialHealthScore();

    return this.prisma.farm.create({
      data: {
        ...dto,
        ownerId,
        healthScore,
      },
      include: {
        _count: { select: { fields: true, aiInsights: true } },
      },
    });
  }

  async findAllForUser(user: AuthenticatedUser) {
    const where =
      user.role === UserRole.ADMIN
        ? {}
        : { ownerId: user.id };

    return this.prisma.farm.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { fields: true, aiInsights: true } },
      },
    });
  }

  async findOne(id: string, user: AuthenticatedUser) {
    const farm = await this.prisma.farm.findUnique({
      where: { id },
      include: {
        fields: {
          include: {
            _count: { select: { crops: true, sensors: true } },
          },
        },
        aiInsights: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
        _count: { select: { fields: true } },
      },
    });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    this.assertAccess(farm.ownerId, user);
    return farm;
  }

  async update(id: string, user: AuthenticatedUser, dto: UpdateFarmDto) {
    const farm = await this.getOwnedFarm(id, user);

    const updated = await this.prisma.farm.update({
      where: { id: farm.id },
      data: dto,
      include: {
        _count: { select: { fields: true, aiInsights: true } },
      },
    });

    if (!dto.healthScore) {
      const score = await this.recalculateHealthScore(farm.id);
      return this.prisma.farm.update({
        where: { id: farm.id },
        data: { healthScore: score },
        include: { _count: { select: { fields: true, aiInsights: true } } },
      });
    }

    return updated;
  }

  async remove(id: string, user: AuthenticatedUser) {
    const farm = await this.getOwnedFarm(id, user);
    await this.prisma.farm.delete({ where: { id: farm.id } });
    return { id: farm.id };
  }

  async recalculateHealthScore(farmId: string): Promise<number> {
    const fields = await this.prisma.field.findMany({
      where: { farmId },
      include: {
        crops: { select: { healthStatus: true } },
        sensors: { select: { status: true } },
      },
    });

    if (fields.length === 0) {
      return 75;
    }

    let score = 0;
    for (const field of fields) {
      let fieldScore = 70;

      if (field.status === FieldStatus.ACTIVE) fieldScore += 10;
      if (field.status === FieldStatus.HARVESTING) fieldScore += 5;
      if (field.status === FieldStatus.INACTIVE) fieldScore -= 15;

      const onlineSensors = field.sensors.filter((s) => s.status === 'ONLINE').length;
      if (field.sensors.length > 0) {
        fieldScore += (onlineSensors / field.sensors.length) * 15;
      }

      const healthyCrops = field.crops.filter(
        (c) => c.healthStatus === 'EXCELLENT' || c.healthStatus === 'GOOD',
      ).length;
      if (field.crops.length > 0) {
        fieldScore += (healthyCrops / field.crops.length) * 10;
      }

      score += Math.min(100, Math.max(0, fieldScore));
    }

    return Math.round(score / fields.length);
  }

  private calculateInitialHealthScore(): number {
    return 80;
  }

  private async getOwnedFarm(id: string, user: AuthenticatedUser) {
    const farm = await this.prisma.farm.findUnique({ where: { id } });
    if (!farm) {
      throw new NotFoundException('Farm not found');
    }
    this.assertAccess(farm.ownerId, user);
    return farm;
  }

  private assertAccess(ownerId: string, user: AuthenticatedUser) {
    if (user.role !== UserRole.ADMIN && ownerId !== user.id) {
      throw new ForbiddenException('Access denied to this farm');
    }
  }
}
