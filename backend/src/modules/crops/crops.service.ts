import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateCropDto, UpdateCropDto } from './dto/crops.dto';
import { AuthenticatedUser } from '../../common/types';

@Injectable()
export class CropsService {
  constructor(private prisma: PrismaService) {}

  async create(user: AuthenticatedUser, dto: CreateCropDto) {
    await this.assertFieldAccess(dto.fieldId, user);

    return this.prisma.crop.create({
      data: {
        fieldId: dto.fieldId,
        type: dto.type,
        variety: dto.variety,
        growthStage: dto.growthStage,
        healthStatus: dto.healthStatus,
        yieldPrediction: dto.yieldPrediction,
        plantedAt: dto.plantedAt ? new Date(dto.plantedAt) : undefined,
      },
    });
  }

  async findAllForField(fieldId: string, user: AuthenticatedUser) {
    await this.assertFieldAccess(fieldId, user);

    return this.prisma.crop.findMany({
      where: { fieldId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, user: AuthenticatedUser) {
    const crop = await this.prisma.crop.findUnique({
      where: { id },
      include: {
        field: {
          include: { farm: { select: { ownerId: true } } },
        },
      },
    });

    if (!crop) throw new NotFoundException('Crop not found');
    this.assertAccess(crop.field.farm.ownerId, user);
    return crop;
  }

  async update(id: string, user: AuthenticatedUser, dto: UpdateCropDto) {
    const crop = await this.findOne(id, user);

    return this.prisma.crop.update({
      where: { id: crop.id },
      data: {
        ...dto,
        plantedAt: dto.plantedAt ? new Date(dto.plantedAt) : undefined,
      },
    });
  }

  async remove(id: string, user: AuthenticatedUser) {
    const crop = await this.findOne(id, user);
    await this.prisma.crop.delete({ where: { id: crop.id } });
    return { id: crop.id };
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
