import { Injectable, NotFoundException } from '@nestjs/common';
import { AIInsightType } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

export interface AIRecommendation {
  type: AIInsightType;
  title: string;
  message: string;
  confidence: number;
}

@Injectable()
export class AIService {
  constructor(private prisma: PrismaService) {}

  async generateRecommendations(farmId: string): Promise<AIRecommendation[]> {
    await this.ensureFarm(farmId);

    const recommendations: AIRecommendation[] = [
      {
        type: AIInsightType.IRRIGATION,
        title: 'Optimize irrigation schedule',
        message: 'Soil moisture trending low in 2 fields. Consider shifting irrigation window to early morning.',
        confidence: 0.89,
      },
      {
        type: AIInsightType.DISEASE,
        title: 'Monitor humidity levels',
        message: 'Elevated humidity detected. Increase scouting frequency for fungal disease indicators.',
        confidence: 0.76,
      },
      {
        type: AIInsightType.YIELD,
        title: 'Yield outlook positive',
        message: 'Current crop health metrics suggest 8–12% above seasonal average yield potential.',
        confidence: 0.82,
      },
    ];

    for (const rec of recommendations) {
      await this.prisma.aIInsight.create({
        data: {
          farmId,
          type: rec.type,
          title: rec.title,
          message: rec.message,
          confidence: rec.confidence,
        },
      });
    }

    return recommendations;
  }

  async predictYield(cropId: string) {
    const crop = await this.prisma.crop.findUnique({ where: { id: cropId } });
    if (!crop) throw new NotFoundException('Crop not found');

    const prediction = crop.yieldPrediction ?? this.mockYield(crop.healthStatus);
    return {
      cropId,
      yieldPrediction: prediction,
      unit: 'tons/ha',
      confidence: 0.78,
      factors: ['healthStatus', 'growthStage', 'historicalAverage'],
    };
  }

  async detectDisease(fieldId: string) {
    await this.ensureField(fieldId);

    return {
      fieldId,
      riskLevel: 'moderate',
      confidence: 0.71,
      findings: [
        { type: 'leaf_spot', probability: 0.42, severity: 'low' },
        { type: 'powdery_mildew', probability: 0.18, severity: 'minimal' },
      ],
      recommendation: 'Schedule visual inspection within 48 hours. Consider preventive fungicide if humidity remains high.',
    };
  }

  async optimizeIrrigation(fieldId: string) {
    await this.ensureField(fieldId);

    return {
      fieldId,
      recommendedMode: 'AUTO',
      schedule: [
        { day: 'Mon', durationMinutes: 45, startTime: '05:30' },
        { day: 'Thu', durationMinutes: 30, startTime: '05:30' },
      ],
      estimatedWaterSaving: '18%',
      confidence: 0.85,
    };
  }

  private mockYield(health: string): number {
    const base: Record<string, number> = {
      EXCELLENT: 12.5,
      GOOD: 10.2,
      FAIR: 7.8,
      POOR: 5.1,
      CRITICAL: 2.4,
    };
    return base[health] ?? 8.0;
  }

  private async ensureFarm(farmId: string) {
    const farm = await this.prisma.farm.findUnique({ where: { id: farmId } });
    if (!farm) throw new NotFoundException('Farm not found');
    return farm;
  }

  private async ensureField(fieldId: string) {
    const field = await this.prisma.field.findUnique({ where: { id: fieldId } });
    if (!field) throw new NotFoundException('Field not found');
    return field;
  }
}
