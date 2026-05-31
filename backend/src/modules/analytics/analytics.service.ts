import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { AuthenticatedUser } from '../../common/types';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getFarmPerformance(farmId: string, user: AuthenticatedUser) {
    const farm = await this.prisma.farm.findFirst({
      where: { id: farmId },
      include: {
        fields: {
          include: {
            crops: true,
            irrigations: true,
            sensors: { include: { readings: { take: 1, orderBy: { timestamp: 'desc' } } } },
          },
        },
      },
    });

    if (!farm) throw new NotFoundException('Farm not found');

    const totalWater = farm.fields.reduce(
      (sum, f) => sum + f.irrigations.reduce((s, i) => s + i.waterUsage, 0),
      0,
    );

    const avgYield =
      farm.fields.flatMap((f) => f.crops).reduce((sum, c, _, arr) => {
        return sum + (c.yieldPrediction ?? 0) / arr.length;
      }, 0) || 0;

    const sustainabilityScore = this.calculateSustainabilityScore(farm.healthScore, totalWater);

    return {
      farmId,
      healthScore: farm.healthScore,
      fieldCount: farm.fields.length,
      totalWaterUsage: totalWater,
      avgYieldPrediction: Math.round(avgYield * 10) / 10,
      sustainabilityScore,
      sensorCount: farm.fields.reduce((s, f) => s + f.sensors.length, 0),
    };
  }

  private calculateSustainabilityScore(health: number, waterUsage: number): number {
    const waterPenalty = Math.min(20, waterUsage / 1000);
    return Math.round(Math.max(0, Math.min(100, health * 0.7 + (100 - waterPenalty) * 0.3)));
  }
}
