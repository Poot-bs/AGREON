import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron } from '@nestjs/schedule';
import {
  Irrigation,
  IrrigationMode,
  IrrigationRule,
  IrrigationRuleAction,
  IrrigationRuleOperator,
  IrrigationStatus,
  IrrigationThresholdType,
} from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { IrrigationService } from './irrigation.service';

@Injectable()
export class IrrigationEngineService {
  private readonly logger = new Logger(IrrigationEngineService.name);

  constructor(
    private prisma: PrismaService,
    private irrigationService: IrrigationService,
    private config: ConfigService,
  ) {}

  /** Evaluates smart rules against live sensor data every 30 seconds. */
  @Cron('*/30 * * * * *')
  async evaluateRules() {
    if (this.config.get<string>('irrigationEngine') === 'false') return;

    await this.processAutoStops();
    await this.runRuleEvaluation();
  }

  private async processAutoStops() {
    const expired = await this.prisma.irrigation.findMany({
      where: {
        status: IrrigationStatus.ACTIVE,
        autoStopAt: { lte: new Date() },
      },
    });

    for (const zone of expired) {
      await this.irrigationService.stopInternal(zone.id, 'Auto-stop: duration elapsed');
      this.logger.log(`Auto-stopped zone ${zone.id} (duration limit)`);
    }
  }

  private async runRuleEvaluation() {
    const rules = await this.prisma.irrigationRule.findMany({
      where: { enabled: true },
      include: {
        irrigation: true,
        field: { include: { farm: { select: { id: true } } } },
      },
    });

    for (const rule of rules) {
      const zones = await this.resolveZones(rule);

      for (const zone of zones) {
        if (zone.mode !== IrrigationMode.AUTO) continue;

        const reading = await this.irrigationService.getMetricForField(
          zone.fieldId,
          rule.metric,
        );
        if (reading === null) continue;

        const threshold = this.resolveThreshold(rule, zone);
        if (!this.matches(rule.operator, reading, threshold)) continue;
        if (this.isInCooldown(rule)) continue;

        if (rule.action === IrrigationRuleAction.START) {
          if (zone.status === IrrigationStatus.ACTIVE) continue;
          await this.irrigationService.startInternal(zone.id, {
            ruleId: rule.id,
            ruleName: rule.name,
            durationMinutes: rule.durationMinutes ?? undefined,
          });
          await this.markTriggered(rule.id);
          this.logger.log(`Rule "${rule.name}" started zone ${zone.id}`);
        } else if (rule.action === IrrigationRuleAction.STOP) {
          if (zone.status !== IrrigationStatus.ACTIVE) continue;
          await this.irrigationService.stopInternal(zone.id, `Rule: ${rule.name}`);
          await this.markTriggered(rule.id);
          this.logger.log(`Rule "${rule.name}" stopped zone ${zone.id}`);
        }
      }
    }
  }

  private async resolveZones(rule: IrrigationRule & { irrigation: Irrigation | null }) {
    if (rule.irrigationId && rule.irrigation) {
      return [rule.irrigation];
    }
    return this.prisma.irrigation.findMany({
      where: { fieldId: rule.fieldId, mode: IrrigationMode.AUTO },
    });
  }

  private resolveThreshold(rule: IrrigationRule, zone: Irrigation): number {
    if (rule.thresholdType === IrrigationThresholdType.TARGET_OFFSET) {
      return zone.targetMoisture + rule.threshold;
    }
    return rule.threshold;
  }

  private matches(
    operator: IrrigationRuleOperator,
    value: number,
    threshold: number,
  ): boolean {
    switch (operator) {
      case IrrigationRuleOperator.LT:
        return value < threshold;
      case IrrigationRuleOperator.LTE:
        return value <= threshold;
      case IrrigationRuleOperator.GT:
        return value > threshold;
      case IrrigationRuleOperator.GTE:
        return value >= threshold;
      default:
        return false;
    }
  }

  private isInCooldown(rule: IrrigationRule): boolean {
    if (!rule.lastTriggeredAt) return false;
    const ms = rule.cooldownMinutes * 60 * 1000;
    return Date.now() - rule.lastTriggeredAt.getTime() < ms;
  }

  private async markTriggered(ruleId: string) {
    await this.prisma.irrigationRule.update({
      where: { id: ruleId },
      data: { lastTriggeredAt: new Date() },
    });
  }
}
