import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { AuthenticatedUser } from '../../common/types';
import { CreateIrrigationRuleDto, UpdateIrrigationRuleDto } from './irrigation-rules.dto';

@Injectable()
export class IrrigationRulesService {
  constructor(private prisma: PrismaService) {}

  async findAllForField(fieldId: string, user: AuthenticatedUser) {
    await this.assertFieldAccess(fieldId, user);

    const rules = await this.prisma.irrigationRule.findMany({
      where: { fieldId },
      orderBy: { createdAt: 'asc' },
      include: { irrigation: { select: { id: true, name: true } } },
    });

    return rules.map((r) => ({
      id: r.id,
      name: r.name,
      condition: r.conditionLabel,
      action: r.actionLabel,
      enabled: r.enabled,
      zoneId: r.irrigationId ?? 'all',
      metric: r.metric,
      operator: r.operator,
      threshold: r.threshold,
      thresholdType: r.thresholdType,
      actionType: r.action,
      durationMinutes: r.durationMinutes,
      lastTriggeredAt: r.lastTriggeredAt,
    }));
  }

  async create(user: AuthenticatedUser, dto: CreateIrrigationRuleDto) {
    await this.assertFieldAccess(dto.fieldId, user);

    if (dto.irrigationId) {
      const zone = await this.prisma.irrigation.findFirst({
        where: { id: dto.irrigationId, fieldId: dto.fieldId },
      });
      if (!zone) throw new NotFoundException('Irrigation zone not found for this field');
    }

    return this.prisma.irrigationRule.create({
      data: {
        fieldId: dto.fieldId,
        irrigationId: dto.irrigationId,
        name: dto.name,
        enabled: dto.enabled ?? true,
        metric: dto.metric,
        operator: dto.operator,
        thresholdType: dto.thresholdType,
        threshold: dto.threshold,
        action: dto.action,
        conditionLabel: dto.conditionLabel,
        actionLabel: dto.actionLabel,
        durationMinutes: dto.durationMinutes,
        cooldownMinutes: dto.cooldownMinutes ?? 15,
      },
    });
  }

  async update(id: string, user: AuthenticatedUser, dto: UpdateIrrigationRuleDto) {
    const rule = await this.getRuleWithAccess(id, user);
    return this.prisma.irrigationRule.update({
      where: { id: rule.id },
      data: dto,
    });
  }

  async toggle(id: string, user: AuthenticatedUser, enabled: boolean) {
    const rule = await this.getRuleWithAccess(id, user);
    return this.prisma.irrigationRule.update({
      where: { id: rule.id },
      data: { enabled },
    });
  }

  private async getRuleWithAccess(id: string, user: AuthenticatedUser) {
    const rule = await this.prisma.irrigationRule.findUnique({
      where: { id },
      include: { field: { include: { farm: { select: { ownerId: true } } } } },
    });
    if (!rule) throw new NotFoundException('Irrigation rule not found');
    this.assertAccess(rule.field.farm.ownerId, user);
    return rule;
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
