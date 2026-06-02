import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
} from 'class-validator';
import {
  IrrigationRuleAction,
  IrrigationRuleMetric,
  IrrigationRuleOperator,
  IrrigationThresholdType,
} from '@prisma/client';

export class CreateIrrigationRuleDto {
  @IsUUID()
  fieldId!: string;

  @IsOptional()
  @IsUUID()
  irrigationId?: string;

  @IsString()
  name!: string;

  @IsEnum(IrrigationRuleMetric)
  metric!: IrrigationRuleMetric;

  @IsEnum(IrrigationRuleOperator)
  operator!: IrrigationRuleOperator;

  @IsEnum(IrrigationThresholdType)
  thresholdType!: IrrigationThresholdType;

  @IsNumber()
  threshold!: number;

  @IsEnum(IrrigationRuleAction)
  action!: IrrigationRuleAction;

  @IsString()
  conditionLabel!: string;

  @IsString()
  actionLabel!: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(480)
  durationMinutes?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(1440)
  cooldownMinutes?: number;

  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}

export class UpdateIrrigationRuleDto {
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsNumber()
  threshold?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(480)
  durationMinutes?: number;
}
